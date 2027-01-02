import { Mesh, MeshStandardMaterial, PlaneGeometry } from 'three'
import { rng } from '../../../art/pixel'
import { region } from '../../../geo/region'
import { paintedSheet, rigid, terrain, type Kit } from '../../kit'
import { foliage, leafSprays, leafyShrub } from '../../plants'
import { yawOf } from '../../streetPlan'
import { bushes } from '../margaretPlants'
import { alongParts, gravelUV, hedge, pave, sheet, shrub, type P3 } from '../placeParts'
import type { Place } from '../placePainters'
import { roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import { cycleStand } from '../stEdmundsCycles'
import {
  bed,
  chapel,
  directoryCentre,
  edge,
  fence,
  front,
  gate,
  lowWall,
  maple,
  porch,
  porchYaw,
  side,
  slope,
  stands,
} from './plans/castleHill'

// Forecourt of Westfield House on Huntingdon Road.
// Waymarking WMAP2X and Wikimedia Commons, 30 January 2011: gravel up to the walls,
// iron gates, a white picket fence and a black board with gold lettering.
// https://www.waymarking.com/waymarks/WMAP2X_Evangelical_Lutheran_Church_of_England_28_Huntingdon_Road_Cambridge_Cambridgeshire_UK
// N Chadwick, 24 September 2019, https://www.geograph.org.uk/photo/6674891
// shows brown palings and the separate slats of the directory. The fence line,
// open gate and planting are estimates. The large cedar and the tree by the gate
// follow the Environment Agency surface of 11 December 2019.
const gravel = 'looseGravel:#d1b590',
  picket = '#624633',
  iron = '#26282a'

function directory(k: Kit) {
  for (const x of [-1.34, 0.075, 1.34]) k.box(x, 1.24, -0.045, 0.067, 2.67, 0.075, iron)
  // The lettering shares one sheet. Leave the gaps between the slats open.
  const panel = (left: number, right: number, top: number, bottom: number) =>
    k.box(
      (left + right) / 640 - 1.4,
      2.6 - (top + bottom) / 748,
      0,
      (right - left) / 320,
      (bottom - top) / 374,
      0.045,
      '#201f1f'
    )
  panel(0, 896, 0, 70)
  panel(472, 896, 73, 448)
  panel(0, 472, 113, 166)
  panel(0, 472, 216, 268)
  panel(0, 472, 315, 448)
  // Keep the confirmed names and activities. Omit the 2019 programme and
  // service times. See https://www.westfield.cam.ac.uk/
  // and https://lutheranchurch.org.uk/directory/cambridge/
  const { map, onBeforeRender } = paintedSheet(896, 448, (c) => {
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillStyle = '#c3a05e'
    const line = (x: number, y: number, width: number, size: number, words: string) => {
      c.font = `${size}px Georgia, serif`
      c.fillText(words, x, y, width)
    }
    line(448, 36, 760, 35, 'EVANGELICAL LUTHERAN CHURCH OF ENGLAND')
    line(236, 140, 348, 32, 'WESTFIELD HOUSE')
    line(236, 242, 352, 28, 'STUDY ABROAD')
    line(236, 336, 416, 29, 'THE EVANGELICAL LUTHERAN')
    line(236, 367, 386, 29, 'CHURCH OF ENGLAND')
    line(236, 398, 354, 29, 'CENTRAL OFFICE')
    line(236, 428, 334, 17, '30 HUNTINGDON ROAD CAMBRIDGE')
    line(684, 112, 308, 36, 'RESURRECTION')
    line(684, 152, 356, 36, 'LUTHERAN CHURCH')
    line(684, 192, 350, 24, 'ENTRANCE IN WESTFIELD LANE')
    line(684, 246, 316, 23, 'SUNDAY SCHOOL')
    line(684, 278, 316, 23, 'BIBLE STUDY')
    line(684, 310, 316, 23, 'DIVINE SERVICE')
  })
  const ink = new MeshStandardMaterial({ map, roughness: 0.76, alphaTest: 0.35 })
  ink.onBeforeRender = onBeforeRender
  const sign = new Mesh(new PlaneGeometry(2.8, 1.2), ink)
  sign.position.set(0, 2, 0.026)
  k.mountSign(sign)
}

// The lowest side branch crosses the directory, well below the main crown.
function bough(k: Kit) {
  const random = rng(730)
  const leaves = foliage('#64813f')
  k.rod(0, 3.72, 0, -1.48, 4.54, 0.14, 0.092, '#625342', 6)
  k.rod(-1.48, 4.54, 0.14, -4.62, 4.62, -0.14, 0.061, '#5b4b3c', 5)
  for (const [x, y, z] of [
    [-2.56, 4.6, -0.67],
    [-3.6, 4.35, 0.59],
    [-4.98, 4.44, -0.05],
    [-5.63, 4.23, 0.98],
  ]) {
    const t = (-x * 0.7 - 1.48) / 3.14
    k.rod(x * 0.7, 4.54 + 0.08 * t, 0.14 - 0.28 * t, x, y, z, 0.03, '#664e3a', 5)
    leafSprays(k, [x, y, z], 1.22, leaves, random, 68)
  }
}

// Ben Harris, https://www.geograph.org.uk/photo/836621, 8 June 2008.
// Steps beside a ramp, both from the footway to the same raised landing.
// The modelled entrance is closed. The public path along the lane stays level.
function chapelSteps(k: Kit) {
  const flags = 'castConcrete:#858078'
  const block = 'concreteBlock:#857963'
  for (let i = 0; i < 4; i++) {
    const reach = 1.95 - i * 0.325
    const top = 0.13 * (i + 1)
    k.box(0.975, top - 0.115, (reach + 0.12) / 2, 1.95, 0.18, reach - 0.12, block)
    k.box(0.975, top - 0.025, (reach + 0.12) / 2, 1.95, 0.05, reach - 0.08, flags)
  }
  const [a, b, c, d] = slope.map(([x, z]): P3 => [x, x === 0 ? 0.52 : 0.04, z])
  sheet(k, [a, d, c, b], flags)
  const base = (p: P3): P3 => [p[0], -0.16, p[2]]
  for (const [p, q] of [
    [d, c],
    [a, d],
    [b, a],
    [c, b],
  ])
    sheet(k, [base(p), base(q), q, p], block)
  // Kerb along the outer edge of the ramp, on the side facing the steps.
  const lip = (p: P3, offset: number, high: number): P3 => [p[0], p[1] + high, p[2] + offset]
  sheet(k, [d, c, lip(c, 0, 0.16), lip(d, 0, 0.16)], block)
  sheet(k, [lip(d, 0, 0.16), lip(c, 0, 0.16), lip(c, -0.13, 0.16), lip(d, -0.13, 0.16)], flags)
  sheet(k, [lip(d, -0.13, 0.16), lip(c, -0.13, 0.16), lip(c, -0.13, 0), lip(d, -0.13, 0)], block)
  sheet(k, [lip(d, -0.13, 0), d, lip(d, 0, 0.16), lip(d, -0.13, 0.16)], block)
  k.rod(-1.61, 0.78, 1.51, -0.06, 1.28, 0.28, 0.024, 'metal:#a3a7ab', 7)
  for (const t of [0.15, 0.65, 0.91]) {
    const x = -1.61 + 1.55 * t,
      y = 0.78 + 0.5 * t,
      z = 1.51 - 1.23 * t
    k.rod(x, y, z, x - 0.13, y, z - 0.17, 0.014, 'metal:#747477', 5)
  }
  k.box(2.975, 0.19, 1.1, 2.05, 0.75, 1.68, 'concreteBlock:#9a9282')
  for (const [i, x] of [2.33, 2.99, 3.64].entries()) {
    leafyShrub(k, [x, 0.47, 1.17], 0.99, 0.76, foliage(i === 1 ? '#829146' : '#799345'), { seed: i })
  }
}

// Bay outlines either side of the ramp and steps, Geograph 836621.
// Both ends are estimates. Follow the fitted kerbs across the bend.
function bays(k: Kit) {
  const way = region.roads.find((f) => f.id === 'w108508527')!
  const white = 'marking:#d8d5c3'
  const yellow = 'marking:#d7b653'
  let start = 0
  for (const index of [0, 1]) {
    const section = roadSection(way, index)
    const { d, half, bends = [] } = section
    const line = (s: number, t: number, l: number, r: number, tint: string) => {
      const a = Math.max(0, (s - start) / d)
      const b = Math.min(1, (t - start) / d)
      if (a >= b) return
      const cuts = [a, ...bends.filter((x) => x > a && x < b), b]
      for (let i = 1; i < cuts.length; i++)
        strip(k, section, l - half, r - half, tint, -0.002, cuts[i - 1], cuts[i])
    }
    for (const [s, t] of [
      [10.7, 27.5],
      [31, 37],
    ]) {
      for (let x = s; x + 0.56 <= t; x += 1.2) line(x, x + 0.56, 2.18, 2.27, white)
      for (const x of [s, t]) {
        line(x - 0.035, x + 0.035, 0.18, 0.78, white)
        line(x - 0.035, x + 0.035, 1.58, 2.27, white)
      }
    }
    for (const x of [0.21, 0.36]) line(27.65, 30.85, x, x + 0.07, yellow)
    for (const s of [27.65, 30.85]) line(s - 0.03, s + 0.03, 0.18, 0.46, yellow)
    start += d
  }
}

function* paint(k: Kit) {
  // The gravel runs through the gate to the mapped footway.
  pave(
    k,
    [front(0.6, 0.05), front(18.2, 0.05), front(20.4, 6.3), front(19.6, edge), front(0.6, edge)],
    0.006,
    gravel,
    gravelUV
  )
  pave(
    k,
    [front(gate[0], edge), front(gate[1], edge), front(gate[1], 10.4), front(gate[0], 10.4)],
    0.006,
    gravel,
    gravelUV
  )
  yield
  for (const line of fence)
    yield* alongParts(k, line, 1.9, (size, _, last) => {
      for (const x of last ? [-size / 2, size / 2] : [-size / 2])
        k.box(x, 0.65, -0.035, 0.09, 1.42, 0.09, picket)
      for (const y of [0.32, 0.84]) k.box(0, y, -0.01, size, 0.085, 0.045, picket)
      const count = Math.round(size / 0.16)
      for (let i = 0; i < count; i++) {
        const x = ((i + 0.5) / count - 0.5) * size
        k.box(x, 0.7, 0.03, 0.086, 1.28, 0.033, [picket, '#563c2c', '#654937', '#684934'][i % 4])
      }
    })
  yield
  // Both gates stand open against the gravel.
  const yaw = yawOf(front(0, edge), front(1, edge))
  // The congregation confirms cycle parking to the right of the iron gates.
  // https://www.cambridgepres.org.uk/activities/sunday-services
  for (const [i, [x, z]] of stands.entries()) {
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw + Math.PI / 2, () => cycleStand(k, i + 1, i === 1 ? 0 : 1))
    )
    yield
  }
  for (const [i, u] of gate.entries()) {
    const [x, z] = front(u, edge)
    terrain(k, () => k.at(x, 0, z, yaw, () => k.box(0, 0.7, 0, 0.14, 1.5, 0.14, iron)))
    const [gx, gz] = front(u + (i ? 0.06 : -0.06), edge - 0.95)
    terrain(k, () =>
      k.at(gx, 0, gz, yaw + Math.PI / 2, () => {
        for (const y of [0.15, 0.75, 1.2]) k.box(0, y, 0, 1.6, 0.04, 0.03, iron)
        for (let j = 0; j < 12; j++) k.box(-0.75 + j * 0.136, 0.7, 0, 0.02, 1.15, 0.02, iron)
      })
    )
  }
  yield
  const [sx, sz] = directoryCentre
  rigid(k, k.ground(sx, sz), () => k.at(sx, 0, sz, yaw, () => directory(k)))
  const [tx, tz] = maple
  rigid(k, k.ground(tx, tz), () => k.at(tx, 0, tz, yaw, () => bough(k)))
  yield
  hedge(k, side, 1.3, 0.6)
  bushes(k, bed, 1.62, 2.13, {
    core: ['#839956', '#839463'],
    tints: ['#72934b', '#7e8f63', '#889c68', '#7a914a'],
  })
  yield
  for (const [u, v, size] of [
    [2.1, 0.75, 0.8],
    [4.6, 0.7, 0.65],
    [13.7, 0.7, 0.85],
    [19.9, 8.05, 1.2],
    [15.6, 8.8, 0.8],
  ]) {
    const [x, z] = front(u, v)
    shrub(k, x, z, size)
  }
  yield
  const [x, z] = porch(0.92, 0.64)
  const [px, pz] = porch(0, 0)
  // Apron visible between the ramp and steps, just under the back of the footway.
  pave(k, [porch(-1.75, 0.36), porch(4, 0.36), porch(4, 2.57), porch(-1.75, 2.57)], 0.018, 'aggregate:#968e7f')
  rigid(k, k.ground(x, z), () => k.at(px, 0, pz, porchYaw, () => chapelSteps(k)))
  terrain(k, () => bays(k))
  yield
  yield* alongParts(k, lowWall, 2.5, (w) => k.box(0, 0.19, 0, w, 0.56, 0.21, 'concreteBlock:#877f73'))
  for (const [u, h] of [
    [-4.95, 3.5],
    [-3.25, 3.85],
  ]) {
    const [bx, bz] = chapel(u, -1.22)
    rigid(k, k.ground(bx, bz), () => leafyShrub(k, [bx, 0, bz], 2.35, h, foliage('#7f9e52')))
    yield
  }
  for (const [u, v, size] of [
    [-1.97, -1.08, 2.35],
    [-1.21, -0.54, 1.04],
  ]) {
    shrub(k, ...chapel(u, v), size, '#7a943e')
    yield
  }
}

export default { paint } satisfies Place
