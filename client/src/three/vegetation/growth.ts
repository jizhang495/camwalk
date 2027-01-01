import { terrainHeight } from '@camwalk/shared'
import * as T from 'three'
import { rng } from '../../art/pixel'
import type { Marker } from '../../geo'
import { canopySizes, grantaTrees, regionalBranchRadius, trinityTrees, trunkRadius } from '../../geo/trees'
import { formOf, type Form } from './forms'
import { clearHeight, distanceToEdge, canopyLimits, type Limit } from './headroom'
import { trunkFoot, willowClearance } from './planting'
import { TreeInstances } from './treeInstances'

const up = new T.Vector3(0, 1, 0)
const tau = Math.PI * 2

export class Grove {
  trunks = new TreeInstances()
  stems = new TreeInstances()
  wood = new TreeInstances()
  leaves = new TreeInstances()
  trails = new TreeInstances()
  blades = new TreeInstances()
  detail = new TreeInstances()
  clear() {
    this.trunks.clear()
    this.stems.clear()
    this.wood.clear()
    this.leaves.clear()
    this.trails.clear()
    this.blades.clear()
    this.detail.clear()
  }
}
/** Every plain mapped tree. Its size and spread are estimates. */
const mapped: Form = { branches: 8, base: 0.29, span: 0.64 }
const clearOfPaths = (x: number, z: number) => terrainHeight(x, z) + Math.max(0.3, clearHeight(x, z))
const polar = (angle: number, length: number, height: number) =>
  new T.Vector3(Math.sin(angle) * length, height, Math.cos(angle) * length)

export function woodShape(trunk: boolean, distant = false) {
  const g = distant
    ? new T.CylinderGeometry(1.05, 1.05, 1, trunk ? 6 : 4, trunk ? 3 : 2, true)
    : new T.CylinderGeometry(1, 1, 1, trunk ? 16 : 6, trunk ? 9 : 3, true)
  const p = g.getAttribute('position')
  const colors = []
  for (let i = 0; i < p.count; i++) {
    // Keep the flare of a distant trunk within its lowest ring.
    if (trunk && distant) {
      const t = (p.getY(i) + 0.5) ** 2
      p.setY(i, t - 0.5)
      g.getAttribute('uv').setY(i, t)
    }
    const y = p.getY(i),
      t = y + 0.5,
      a = Math.atan2(p.getX(i), p.getZ(i))
    const folds = 0.066 * Math.sin(a * 5 + t * 3) + 0.081 * Math.cos(a * 3 - t * 5)
    const flare = (1 - t) ** 15
    const width = trunk
      ? (1 - 0.7 * t + 0.59 * flare) * (1 + folds + flare * 0.2 * Math.cos(a * 6))
      : 1 - 0.63 * t
    const bend = Math.sin(t * Math.PI)
    p.setXYZ(
      i,
      p.getX(i) * width + bend * (trunk ? 0.12 : 0.44),
      y,
      p.getZ(i) * width + bend * (trunk ? 0.06 : -0.22)
    )
    const v = trunk ? 0.95 + folds - 0.43 * flare : 1 - t * 0.28
    colors.push(v, v, v)
  }
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.computeVertexNormals()
  return g
}

function leafPoint(x: number, t: number, trailing: boolean, p: T.Vector3) {
  const droop = trailing ? 0.078 * Math.sin(t * 3.35) : 0.32 * t * t
  return p.set(x + (trailing ? 0.1 * Math.sin(t * 5.6) : 0), t, -0.49 * x * x - droop + 0.19 * t * x)
}

const tips = (trailing: boolean) => [-0.5, 0, 0.5].map((x) => leafPoint(x, 1, trailing, new T.Vector3()))
const willowTips = tips(true)

export function leafyShape(trailing: boolean, rows = trailing ? 5 : 3, columns = 2) {
  const g = new T.PlaneGeometry(1, 1, columns, rows)
  const flat = columns === 1
  const p = g.getAttribute('position')
  const colors = []
  const point = new T.Vector3()
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      t = p.getY(i) + 0.5
    // Bend both across the spray and along the growth direction. Colour and
    // orientation vary from the sheltered centre to the outermost tips.
    leafPoint(x, t, trailing, point)
    // A single column has no fold down the middle. Keep the average of both halves.
    p.setXYZ(i, point.x, point.y, point.z + (flat ? 0.08 : 0))
    const c = 0.51 + t * 0.65 + (flat ? 0.055 : Math.abs(x) * 0.22)
    colors.push(c, c, c)
  }
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.computeVertexNormals()
  return g
}

/** A fan of narrow leaves that bend at the tip, for palms. */
export function bladeShape() {
  const positions: number[] = [],
    colors: number[] = []
  for (let i = 0; i < 9; i++) {
    const a = (i - 4) * 0.33,
      s = Math.sin(a),
      c = Math.cos(a)
    const root = [0, 0, 0],
      left = [0.5 * s - 0.035 * c, 0.5 * c + 0.035 * s, 0.02],
      right = [0.5 * s + 0.035 * c, 0.5 * c - 0.035 * s, -0.02],
      tip = [0.96 * s, 0.96 * c, -0.2]
    positions.push(...root, ...right, ...left, ...left, ...right, ...tip)
    for (const v of [0.6, 0.85, 0.85, 0.85, 0.85, 1.15]) colors.push(v, v, v)
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.computeVertexNormals()
  return g
}

// Project a spray onto the normal from the path edge to its root. Its
// entire bent mesh must stay outside that corner, including both LODs
// and the full sway of the foliage shader. Shorten at the root.
function trimSpray(m: T.Matrix4, limits: Limit[], trailing = false) {
  const p = m.elements
  const bottom = trailing
    ? -Infinity
    : p[13] - (0.52 * Math.abs(p[1]) + Math.max(0, -p[5]) + Math.max(0, 0.55 * p[9]))
  let fit = 1
  for (const line of limits) {
    if (bottom >= line.height) continue
    const above = Math.max(0, p[13] - line.height)
    const outside = Math.max(0, distanceToEdge(line, p[12], p[14]))
    const distance = above * above + outside * outside
    if (!distance) return false
    const x = line.x * outside,
      z = line.z * outside
    const u = p[0] * x + p[1] * above + p[2] * z
    const v = p[4] * x + p[5] * above + p[6] * z
    const w = p[8] * x + p[9] * above + p[10] * z
    // Wind adds at most 0.020 and 0.009 in local X and Z. The single
    // column sits 0.08 forward but stays behind the root plane.
    const reach = trailing
      ? 0.62 * Math.abs(u) + Math.max(0, -v) + Math.max(0.31 * w, -0.19 * w)
      : 0.52 * Math.abs(u) + Math.max(0, -v) + Math.max(0.55 * w, 0)
    if (reach > distance) fit = Math.min(fit, distance / reach)
  }
  if (fit < 0.1) return false
  if (fit < 1) for (let i = 0; i < 12; i++) p[i] *= fit
  return true
}

export function grow(g: Grove, { id, point: [x, z], tags }: Marker, simple = false) {
  const r = rng(Number(id.slice(1)))
  const chestnut = id === 'n1106279121',
    yew = tags.genus === 'Taxus',
    orchard = !!tags.name?.includes('Newton') || tags.genus === 'Magnolia'
  const willow = tags.genus === 'Salix' || (x === -154.86 && z === 260.84)
  const pendulous = willow && tags.crown === 'pendulous'
  const profile = canopySizes[id]
  const gate = trinityTrees.some((tree) => tree.id === id)
  const height = Number(tags.height) || (orchard ? 6.2 : (profile?.[0] ?? 8.3 + r(6.6)))
  const radius =
    Number(tags.diameter_crown) / 2 ||
    (orchard ? 2.41 : (profile?.[1] ?? height * (yew ? 0.23 : 0.294 + r(0.118))))
  // Only the regional layer reads these. Nearby trees keep their fuller structure.
  const form = simple ? formOf(tags) : undefined
  // Include the full length of a leaning spray beyond its branch tip.
  const reachOfCrown = (form?.size ?? 1) > 2 ? radius * 2.5 : form?.weeping ? radius + 3 : radius * 2.2
  const limits = simple ? canopyLimits(x, z, reachOfCrown) : []
  let highest = -Infinity
  for (const line of limits) highest = Math.max(highest, line.height)
  const tuft = form ? Math.min(height * 0.25, radius * 0.66) * (form.pointed ? 0.5 : 1) : height * 0.263
  // End the trunk so that the top spray reaches the surveyed height.
  const crest = form ? ((form.heads ?? 1) > 1 ? height * 0.55 : height - tuft * 0.96) : height * 0.754
  let girth = chestnut ? 0.67 : Math.min(0.52, height * (0.014 + r(0.01)))
  // Young trees and narrow crowns have thin trunks.
  if (form)
    girth *= Math.max(0.5, Math.min(1, height / 14)) * Math.max(0.6, Math.min(1, (3.2 * radius) / height))
  girth = trunkRadius(tags, girth)
  const angle = r(tau)
  const tint = form?.leaf
    ? new T.Color(form.leaf)
    : willow
      ? new T.Color(tags.leaf_tint ?? '#f1e4b5')
      : chestnut
        ? new T.Color('#bfccae')
        : yew
          ? new T.Color('#739689')
          : new T.Color().setHSL(0.18 + r(0.13), 0.14 + r(0.21), 0.64 + r(0.19))
  const grey = 1.02 + r(0.51)
  const barkTint = new T.Color(grey, grey * (0.93 + r(0.13)), grey * (0.86 + r(0.22)))
  if (form?.bark) barkTint.setRGB(...form.bark)
  const m = new T.Matrix4(),
    q = new T.Quaternion(),
    spin = new T.Quaternion(),
    angles = new T.Euler()
  const d = new T.Vector3(),
    midpoint = new T.Vector3(),
    scale = new T.Vector3(),
    color = new T.Color()
  function limb(a: T.Vector3, b: T.Vector3, width: number, batch = g.wood) {
    d.subVectors(b, a)
    const length = d.length()
    q.setFromUnitVectors(up, d.normalize())
    const overlap = batch === g.trunks ? 0 : width * 0.7
    m.compose(midpoint.copy(a).lerp(b, 0.5), q, scale.set(width, length + overlap, width))
    batch.add(m, barkTint)
  }
  function spray(start: T.Vector3, yaw: number, tilt: number, size: number, brightness: number, extra = false) {
    q.setFromEuler(angles.set(tilt, yaw, r(0.66) - 0.33, 'YXZ'))
    q.multiply(spin.setFromAxisAngle(up, r(Math.PI)))
    scale.set(size * (0.85 + r(0.32)), size, size)
    color.copy(tint).multiplyScalar(brightness * (0.89 + r(0.53)))
    m.compose(start, q, scale)
    if (start.y - 1.3 * size < highest && !trimSpray(m, limits)) return
    ;(extra ? g.detail : g.leaves).add(m, color)
  }

  // Trailing strands end above the ground, the water and any path below.
  function hang(
    end: T.Vector3,
    yaw: number,
    turn: number,
    longest = 7.4,
    floor = (x: number, z: number) => willowClearance(id, x, z)
  ) {
    const anchor = end.clone().add(polar(yaw + turn, r(0.95), r(0.52)))
    q.setFromEuler(angles.set(Math.PI - 0.07, yaw + r(Math.PI), r(0.21) - 0.105, 'YXZ'))
    // Narrower, longer curtains can follow the bank without turning the
    // lower crown into one broad sheet. Trim each strand independently.
    const drop = pendulous ? 0.82 + r(0.18) : 0.51 + r(0.49)
    const length = Math.max(0.2, Math.min(longest, anchor.y - floor(anchor.x, anchor.z))) * drop
    const width = pendulous ? 0.63 + r(0.43) : 0.82 + r(0.74)
    m.compose(anchor, q, scale.set(width, length, 0.98))
    // A tilted spray can start over the water and end on the bank.
    let trim = 0
    for (const tip of willowTips) {
      d.copy(tip).applyMatrix4(m)
      trim = Math.max(trim, floor(d.x, d.z) - d.y)
    }
    if (trim > 0) {
      scale.y = Math.max(0.1, length - trim * 1.01)
      m.compose(anchor, q, scale)
    }
    color.copy(tint).multiplyScalar((pendulous ? 1.02 : 0.64) + r(0.61))
    if (!limits.length || trimSpray(m, limits, true)) g.trails.add(m, color)
  }

  const ground = terrainHeight(x, z)
  const base = new T.Vector3(x, ground - 0.125, z)
  // Low cover may spread several metres uphill or downhill from the trunk.
  function bed(offset: T.Vector3) {
    offset.x += x
    offset.z += z
    offset.y += terrainHeight(offset.x, offset.z) - 0.125
    return offset
  }
  // A layered understorey hides the western cut edge behind the shared-use
  // path. It borrows the leaf atlas and instance batches of the tree above.
  if (tags.understorey === 'clare') {
    for (let i = 0; i < 37; i++) {
      const start = bed(new T.Vector3(r(5.2) - 2.6, r(3.4), -1.7 - r(0.69)))
      spray(start, angle + i * 2.4, 0.23 + r(0.91), 1.32 + r(1.56), 0.61 + r(0.32))
    }
  } else if (tags.understorey === 'yes') {
    for (let j = 0; j < 21; j++) {
      const offset = (j - 10) * 0.532
      const tip = bed(new T.Vector3(0.22 * offset + r(2) - 1, 0.21 + r(0.9), offset))
      spray(tip, angle + j * 2.4, 0.12 + r(1.15), 1.24 + r(1.58), 0.53 + r(0.35))
      spray(tip, angle + j * 1.2, 0.22 + r(1.3), 0.82 + r(1.16), 0.51 + r(0.4))
    }
  }
  const offset = radius * (0.08 + r(0.19))
  const top = base.clone().add(polar(angle, offset, crest))
  const leanX = Number(tags.crown_lean_x)
  if (leanX) top.x = x + leanX
  const trunkOffset = leanX ? Math.hypot(leanX, top.z - z) : offset
  const foot = trunkFoot(x, z, girth, trunkOffset / (top.y - base.y))
  // Thin stems use the branch shape but must outlast the side branches.
  limb(new T.Vector3(x, foot, z), top, girth, form && girth <= 0.09 ? g.stems : g.trunks)
  // Reuse the centre's scanned bark and foliage but keep a much smaller
  // branch structure for the thousands of individual mapped outer trees.
  if (simple) {
    const { branches, base: low, span, width, lean, size = 1, pointed, hidden, weeping, heads } = form ?? mapped
    if (heads) {
      // Bare stems, each with a ball of long leaves. The oldest hang.
      for (let i = 0; i < heads; i++) {
        const a = angle + i * 2.4,
          fork = base.clone().lerp(top, low)
        const head =
          heads === 1 ? top : fork.clone().add(polar(a, radius * (0.25 + r(0.35)), height * (0.12 + r(0.2))))
        if (heads > 1) limb(fork, head, girth * 0.5)
        for (let j = 0; j < branches; j++) {
          const t = j / branches,
            yaw = a + j * 2.4,
            lean = 0.15 + 2.3 * t,
            stalk = heads === 1 ? radius * 0.3 : 0.05
          const start = head.clone().add(polar(yaw, Math.sin(lean) * stalk, Math.cos(lean) * stalk))
          q.setFromEuler(angles.set(lean, yaw, r(0.6) - 0.3, 'YXZ'))
          const size = radius * (heads === 1 ? 0.62 : 0.5) * (0.9 + r(0.2))
          g.blades.add(
            m.compose(start, q, scale.setScalar(size)),
            color.copy(tint).multiplyScalar(1.15 - 0.5 * t)
          )
        }
      }
      return
    }
    // Sprays extend beyond their branch tips. For surveyed crowns, limit
    // the combined spread to about the measured radius.
    const reach = form ? radius * 0.57 : radius
    // Dense crowns need fewer of the extra sprays.
    const sparse = Math.ceil(branches / 12)
    const tilt = (least: number, range: number) => (lean ? lean[0] + r(lean[1]) : least + r(range))
    for (let i = 0; i < branches; i++) {
      const t = i / branches
      const a = angle + i * 2.4
      let spread = regionalBranchRadius(x, z, a, reach) * (width?.(t) ?? 1)
      const end = polar(a, (0.63 - t * t * 0.34) * spread, height * (0.08 + r(0.09)))
      const fork = base.clone().lerp(top, low + span * t)
      // Keep the fork attached to the leaning trunk. Include the thick
      // end and the bend of the branch mesh in the clearance.
      const girthAtFork = girth * 0.76
      if (fork.y < highest + girthAtFork) {
        let level = low + span * t
        for (const line of limits) {
          const y = line.height + girthAtFork
          if (fork.y > y || top.y < y) continue
          const toward = Math.max(0, -(end.x * line.x + end.z * line.z))
          const gap = Math.min(distanceToEdge(line, fork.x, fork.z), distanceToEdge(line, top.x, top.z))
          if (gap > toward + girthAtFork) continue
          const first = (y - base.y) / crest
          level = Math.max(level, first + Math.max(0, low + span - first) * t)
        }
        fork.lerpVectors(base, top, level)
        // Where a young tree cannot reach above a way, let the branch
        // stop short of it. Its leaves get their own limit below.
        for (const line of limits) {
          if (fork.y >= line.height + girthAtFork) continue
          const gap = distanceToEdge(line, fork.x, fork.z) - girthAtFork
          const toward = -(end.x * line.x + end.z * line.z)
          if (gap > 0 && toward > gap) {
            const factor = gap / toward
            end.x *= factor
            end.z *= factor
            spread *= factor
          }
        }
      }
      const tip = fork.clone().add(end)
      if (!hidden) limb(fork, tip, girth * (0.47 - 0.26 * t))
      for (const side of [-1, 1]) {
        spray(tip, a + side * 0.74, tilt(0.4, 0.69), spread * size * (0.71 + r(0.28)), 0.67 + 0.52 * t)
        if (i % sparse === 0)
          spray(tip, a + side * 1.33, tilt(0, 1.15), spread * size * 0.66, 0.79 + 0.28 * t, true)
      }
      spray(fork, a, 0.69, spread * size * 0.95, 0.57 + t * 0.4)
      if (weeping) {
        // Long sprays on the weeping willows reach the bank between
        // paths. The ordinary pollards keep their shorter, open crown.
        const sprays = pendulous ? 7 : 4
        const drop = height * (pendulous ? 0.83 : 0.6)
        for (let j = 0; j < sprays; j++) hang(tip, a, (j * 2 * Math.PI) / sprays, drop, clearOfPaths)
      }
    }
    for (let i = 0; i < 6; i++) spray(top, angle + i * 2.4, r(pointed ? 0.3 : 0.83), tuft, 1.2)
    return
  }
  for (let i = 0; i < (chestnut ? 10 : 5); i++) {
    const a = angle + i * 2.4 + r(0.38)
    const start = base.clone().add(polar(a, girth * 0.77, girth * (0.67 + r(0.81))))
    const end = bed(polar(a, girth * (1.78 + r(1.21)), -0.03))
    limb(start, end, girth * (0.24 + r(0.23)))
  }

  const count = chestnut ? 20 : gate ? 17 : willow ? 13 : height > 15 ? 10 : 8
  for (let i = 0; i < count; i++) {
    const t = (i + r(0.76)) / count
    const a = angle + i * 2.39996 + r(0.36)
    // Keep the woody forks high when the long sprays hang over water.
    const fork = pendulous
      ? 0.35 + t * 0.55
      : (chestnut || gate ? 0.152 : willow ? 0.235 : 0.257) + t * (chestnut || gate ? 0.795 : 0.67)
    const start = base.clone().lerp(top, fork)
    const range = radius * (0.9 + r(0.22)) * (1 - 0.51 * t ** 2)
    const shoulder = start.clone().add(polar(a, range * 0.32, height * (0.028 + r(0.107))))
    // The lower forks also grow towards the light above the water.
    if (leanX) shoulder.x += leanX * (1 - fork) * 0.7
    const knee = shoulder.clone().add(polar(a + r(1.21) - 0.605, range * 0.225, height * (0.026 + r(0.084))))
    const thick = girth * (0.46 - 0.265 * t)
    limb(start, shoulder, thick)
    limb(shoulder, knee, thick * 0.63)
    const length = Math.min(radius * 0.68, height * 0.214) * (1 + r(0.18))
    const shade = 0.61 + t * 0.61
    spray(shoulder, a + r(0.77) - 0.38, 0.19 + r(0.57), length * 1.17, shade * 0.84)
    for (const s of [-1, 1]) {
      const yaw = a + s * (0.34 + r(0.87))
      const end = knee.clone().add(polar(yaw, range * (0.193 + r(0.13)), height * (0.01 + r(0.064))))
      limb(knee, end, thick * 0.41)
      const tilt = r(0.82) + 0.31
      if (gate && t < 0.5) spray(end, yaw, 1.88 + r(0.53), length * 0.91, shade * 0.9)
      spray(knee, yaw, tilt, length * 1.08, shade)
      spray(end, yaw + s * 0.66, 0.42 + r(0.97), length, shade * 1.19)
      spray(end, yaw - s * 1.21, 0.51 + r(1.05), length * 0.78, shade)
      spray(end, yaw + s * 0.24, 1.41 + r(0.86), length * 0.78, shade * 0.74, true)
      if (chestnut || height > 16) {
        const twig = end.clone().add(polar(yaw, radius * 0.155, height * (r(0.055) - 0.034)))
        limb(end, twig, thick * 0.205)
        spray(twig, yaw, 1.13 + r(1.27), length * 0.67, shade)
        spray(twig, yaw - s * 1.13, 0.77 + r(0.5), length * 0.78, shade * 1.08, true)
      }
      if (willow && t < (pendulous ? 0.93 : 0.79)) {
        for (let j = 0; j < 4; j++) hang(end, yaw, j * 1.57)
        if (pendulous) hang(knee, a, s * 0.76)
      }
    }
  }
  for (let i = 0; i < 11; i++) spray(top, angle + i * 2.4, r(0.88), height * (0.153 + r(0.116)), 1.32)
  // Keep low shoots on unmanaged banks clear of lawns and the tree pits
  // in the asphalt hire yard at Granta Place.
  const bank = id[0] === 't' && x < -100 && !grantaTrees.some((tree) => tree.id === id)
  if (bank || id[0] === 'l')
    for (let i = 0; i < 12; i++) {
      const a = angle + i * 2.4
      const tip = bed(polar(a, girth + r(0.8), 0.108))
      spray(tip, a, 0.41 + r(0.97), 0.49 + r(0.69), 0.88, true)
    }
}
