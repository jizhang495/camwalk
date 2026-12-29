import { BufferGeometry, Float32BufferAttribute, Matrix4, Quaternion, Vector3 } from 'three'
import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { rigid, stamp, terrain, type Kit } from '../../kit'
import { foliage, leafCard } from '../../plants'
import { leafDrift } from '../groveParts'
import type { Place } from '../placePainters'
import { pave, type P3 } from '../placeParts'
import { at, bin, lamps, planes, yaw, type Plane } from './plans/jesusGreenPlanes'

// Alan Murray-Rust's view along the cycleway, Geograph 8219008. The
// winter photograph resolves the low forks. The shared trees still supply
// the green upper canopy and continue to draw beyond the detailed ground.
type Ring = [x: number, y: number, z: number, radius: number]
const tau = 2 * Math.PI

// A few reusable, rotated forms. The sections of each limb turn with
// its axis. Keep the normals continuous across the bark's UV seam too.
function planeForm(near: boolean, seed: number) {
  const positions: number[] = [],
    uv: number[] = [],
    colours: number[] = [],
    faces: number[] = []
  const seams: [number, number][] = []
  const tips: Ring[] = []
  const up = new Vector3(0, 1, 0)
  function timber(rings: Ring[], n: number, turn: number, trunk = false) {
    const repeats = Math.max(1, Math.round((tau * rings[0][3]) / 1.4))
    const centres = rings.map(([x, y, z]) => new Vector3(x, y, z))
    let distance = 0
    rings.forEach(([, y, , radius], i) => {
      const centre = centres[i]
      const before = centres[i - 1] ?? centre,
        after = centres[i + 1] ?? centre
      distance += centre.distanceTo(before)
      const tilt = new Quaternion().setFromUnitVectors(up, after.clone().sub(before).normalize())
      const start = positions.length / 3
      seams.push([start, start + n])
      for (let j = 0; j <= n; j++) {
        const a = turn + (tau * j) / n
        const fold = Math.sin(a * 5 + y * 0.6) + 0.62 * Math.cos(3 * a - y)
        const flare = trunk ? Math.max(0, 1 - Math.max(y, 0) / 1.5) ** 3 : 0
        const ridge = 0.5 + 0.5 * Math.cos((near ? 7 : 5) * a + Math.sin(3 * a))
        const reach = radius * flare * (0.18 + ridge * (0.84 + 0.26 * Math.sin(4 * a)))
        const radial = radius * (1 + 0.064 * fold) + reach
        const rise = trunk ? Math.min(0.18, Math.max(y, 0) * 0.17) * fold : 0
        const p = new Vector3(Math.cos(a) * radial, rise, Math.sin(a) * radial)
        if (!trunk) p.applyQuaternion(tilt)
        p.add(centre)
        positions.push(p.x, p.y, p.z)
        // Follow the mean flare. Using each buttress's reach here made
        // adjacent triangles drag the grain in opposite directions.
        // The willow scan itself has a diagonal grain.
        const along = (distance + rise - radius * flare * 0.6) / 1.4
        uv.push((j * repeats) / n - along * 0.52, along)
        const light = (trunk ? 1 : 1.24) * (1 + 0.09 * fold) * (1 - flare * (0.53 - 0.38 * ridge))
        colours.push(light, light, light)
        if (!i || !j) continue
        const top = start + j,
          bottom = top - n - 1
        faces.push(bottom - 1, top - 1, top, bottom - 1, top, bottom)
      }
    })
  }

  const rand = rng(seed)
  const turn = rand(tau)
  const r = 0.65
  const dx = rand(0.42) - 0.21
  const dz = rand(0.38) - 0.19
  const fork = 2.38 + rand(0.48)
  timber(
    [
      [0, -0.18, 0, r * 1.31],
      [0, 0.04, 0, r * 1.28],
      [0, 0.22, 0, r * 1.17],
      [0.02, 0.56, 0, r * 1.08],
      [dx * 0.4, 1.12, dz * 0.4, r],
      [dx, fork - 0.6, dz, r * 0.99],
      [dx, fork, dz, r * 1.08],
      [dx * 1.3, fork + 0.54, dz * 1.4, r * 1.15],
      [dx, fork + 1.12, dz, r * 0.86],
      [0, fork + 2.2, 0, r * 0.29],
    ],
    near ? 30 : 14,
    turn,
    true
  )
  const forks = near ? 5 : 4
  for (let i = 0; i < forks; i++) {
    const a = turn + (i * tau) / forks + rand(0.36)
    const c = Math.cos(a),
      s = Math.sin(a)
    const length = 19 * (0.21 + rand(0.11))
    const bend = rand(1.1) - 0.55
    const high = 7.85 + rand(1.85)
    const start = fork - 0.17 + rand(0.5)
    const point = (t: number, h: number, offset: number, radius: number): Ring => [
      dx + c * length * t - s * offset,
      h,
      dz + s * length * t + c * offset,
      radius * r,
    ]
    const joint = point(0.4, start + 2.34, bend, 0.38)
    const end = point(1, high, -bend, 0.07)
    timber(
      [
        point(0.02, start, 0, 0.68),
        point(0.17, start + 0.95, bend * 0.51, 0.55),
        joint,
        point(0.76, high - 1.37, bend * 0.47, 0.24),
        end,
      ],
      near ? 8 : 6,
      a
    )
    tips.push(end)
    if (i % 2 === 0) {
      const side = point(0.62, high + 0.14, bend + 1.87, 0.045)
      timber([point(0.4, start + 2.34, bend, 0.24), point(0.56, start + 3.31, bend + 1.18, 0.19), side], 5, a)
      tips.push(side)
    }
  }

  const shape = new BufferGeometry()
  shape.setAttribute('position', new Float32BufferAttribute(positions, 3))
  shape.setAttribute('color', new Float32BufferAttribute(colours, 3))
  shape.setAttribute('uv', new Float32BufferAttribute(uv, 2))
  shape.setIndex(faces)
  shape.computeVertexNormals()
  const normal = shape.attributes.normal
  for (const [a, b] of seams) {
    const v = new Vector3().fromBufferAttribute(normal, a)
    v.add(new Vector3().fromBufferAttribute(normal, b)).normalize()
    normal.setXYZ(a, v.x, v.y, v.z)
    normal.setXYZ(b, v.x, v.y, v.z)
  }
  return { wood: shape.toNonIndexed(), tips }
}

const forms: ReturnType<typeof planeForm>[] = []
const lower = foliage('#607d3c')
// A few side shoots continue each rising limb towards the next tree.
function shoots(k: Kit, [x, y, z]: P3, angle: number, rand: ReturnType<typeof rng>) {
  for (let i = 0; i < 7; i++) {
    const a = angle + i * 2.4
    const c = Math.cos(a),
      s = Math.sin(a)
    const reach = 1.1 + rand(1.45)
    const lift = rand(2.2) - 0.55
    leafCard(
      k,
      (u, v) => [x + c * reach * v - s * 0.43 * u, y + lift * v + 0.45 * u, z + s * reach * v + c * 0.43 * u],
      lower.tints[i % lower.tints.length],
      [0.62, 1.1]
    )
  }
}

function plane(k: Kit, tree: Plane) {
  const [x, z, , width, diameter] = tree
  const rand = rng(Math.round(x * 419 + z * 107))
  const near = x > 370
  const id = (near ? 0 : 2) + Math.floor(rand(2))
  const { wood, tips } = (forms[id] ??= planeForm(near, 362 + id * 71))
  const scale = diameter / 1.3
  const pose = new Matrix4().makeRotationY(rand(tau)).scale(new Vector3(scale, width / 19, scale))
  // At r464 the shared stem leans towards the viewer. Follow it above
  // ground so its darker bark stays inside the flare up to the fork.
  if (tree === planes[0]) pose.premultiply(new Matrix4().makeShear(0, 0, -0.14, 0.115, 0, 0))
  const bark = ['bark:#76674e', 'bark:#73634d', 'bark:#655c48'][Math.floor(rand(3))]
  stamp(k, wood, pose, bark)
  for (const [x, y, z] of tips) {
    const end = new Vector3(x, y, z).applyMatrix4(pose)
    shoots(k, [end.x, end.y, end.z], Math.atan2(end.z, end.x), rand)
  }
}

// Keep bare earth between the buttresses. Fragments of leaf litter
// break up its edge where the turf comes back over the outer roots.
function wear(k: Kit, [x, z]: Vec2, diameter: number) {
  const rand = rng(Math.round(150 * x + z))
  const shape = Array.from({ length: 16 }, (_, i): Vec2 => {
    const a = (tau * i) / 16
    const r = diameter * (0.68 + rand(0.5))
    return [x + r * Math.cos(a), z + r * Math.sin(a)]
  })
  pave(k, shape, -0.032, 'aggregate:#857656')
  if (x > 370)
    terrain(k, () => {
      for (let i = 0; i < 16; i += 2) leafDrift(k, [shape[i + 1], shape[i]], 0.35 + rand(0.45), -0.019)
    })
}

const iron = 'enamel:#23292a'
function lantern(k: Kit) {
  k.cyl(0, 0.22, 0, 0.077, 0.118, 0.6, iron)
  for (const y of [0.04, 0.52, 0.67]) k.cyl(0, y, 0, 0.117, 0.117, 0.043, iron)
  k.ball(0, 0.59, 0, 0.117, 0.095, 0.117, iron)
  k.cyl(0, 0.78, 0, 0.046, 0.082, 0.22, iron)
  k.cyl(0, 3.22, 0, 0.033, 0.05, 4.72, iron, 8)
  for (const y of [0.9, 2.58, 5.35]) k.cyl(0, y, 0, 0.063, 0.063, 0.068, iron, 8)
  // The crook returns over the walk. Keep the whole head above 4.9 m.
  const atAngle = (t: number): P3 => [0, 5.58 + 0.49 * Math.sin(t), 0.49 - 0.49 * Math.cos(t)]
  for (let i = 0; i < 10; i++) {
    k.rod(...atAngle((i * Math.PI) / 10), ...atAngle(((i + 1) * Math.PI) / 10), 0.028, iron, 6)
  }
  k.cyl(0, 5.49, 0.98, 0.045, 0.24, 0.2, iron, 4, 0, Math.PI / 4)
  k.cyl(0, 5.18, 0.98, 0.219, 0.135, 0.42, 'glass:#afbaaf', 4, 0, Math.PI / 4)
  for (const x of [-1, 1])
    for (const z of [-1, 1])
      k.rod(x * 0.095, 4.97, 0.98 + z * 0.095, x * 0.155, 5.39, 0.98 + z * 0.155, 0.014, iron, 5)
  k.box(0, 4.96, 0.98, 0.212, 0.037, 0.212, iron)
}

function litterBin(k: Kit) {
  k.cyl(0, 0.44, 0, 0.176, 0.176, 0.96, 'metal:#656962')
  for (let i = 0; i < 12; i++) {
    const a = (i * tau) / 12
    k.box(Math.sin(a) * 0.181, 0.45, Math.cos(a) * 0.181, 0.062, 0.91, 0.024, 'enamel:#28413a', 0, a)
  }
  k.cyl(0, 0.949, 0, 0.206, 0.182, 0.09, 'enamel:#498798')
  k.cyl(0, 0.998, 0, 0.173, 0.173, 0.014, '#161e1f')
}

export default {
  *paint(k) {
    for (const tree of planes) {
      const [x, z, , , d] = tree
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, () => plane(k, tree)))
      wear(k, [x, z], d)
      yield
    }
    for (const [x, z] of lamps) {
      terrain(k, () => k.at(x, 0, z, yaw, () => lantern(k)))
      yield
    }
    terrain(k, () => k.at(bin[0], 0, bin[1], yaw, () => litterBin(k)))
    terrain(k, () => {
      for (const s of [74, 81, 93, 111, 141]) {
        leafDrift(k, [at(s + 6, -1.54), at(s, -1.54)], 0.92, -0.018)
        leafDrift(k, [at(s + 1, 1.54), at(s + 4, 1.54)], 0.35, -0.018)
      }
    })
  },
} satisfies Place
