import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { arch, brass, cream, dormer, freestone, lead, shadow, sides, stack, white, worn } from './christsCourts'
import type { BuildingDetail } from './types'

// Christ's, 1640–42. Eleven bays to Second Court, but only five dormers
// on the garden side. The paired windows also turn onto Milton's Walk.
const slate = 'slate:#8e8d83'
const honey = 'portland:#deccaa'
const dark = 'portland:#897051'
const wet = 'portland:#af9577'
const pitch = 3.47

function pediment(k: Kit, x: number, y: number, w: number, round: boolean) {
  const r = w / 2
  const rise = w * 0.194
  k.box(x, y, 0.14, w + 0.06, 0.106, 0.36, dark)
  if (round) {
    arch(k, x, y + 0.036, 0.268, r - 0.087, rise, 0.107, worn, dark)
  } else {
    k.tri([x - r, y, 0.252], [x + r, y, 0.252], [x, y + rise, 0.252], worn)
    for (const s of sides)
      k.box(
        x + (s * r) / 2,
        y + rise / 2,
        0.18,
        Math.hypot(r, rise) + 0.1,
        0.101,
        0.293,
        dark,
        0,
        0,
        -s * Math.atan2(rise, r)
      )
  }
}

function portal(k: Kit, x: number, gate: boolean) {
  const r = gate ? 1.065 : 0.775
  const y = 2.094
  const fill = gate ? '#1f2523' : '#28201b'
  const crown = gate ? 3.42 : 3.155
  k.box(x, crown / 2, 0.036, 2 * r + 0.82, crown, 0.218, wet)
  panel(k, x, y / 2, 0.162, 2 * r, y, fill)
  arch(k, x, y, 0.162, r, gate ? 0.77 : r, 0.15, fill, dark)
  for (const s of sides) {
    const u = x + s * (r + 0.274)
    k.box(x + s * (r + 0.074), y / 2, 0.147, 0.148, y, 0.079, dark)
    k.box(u, crown / 2, 0.146, 0.25, crown, 0.161, freestone)
    k.box(u, 0.382, 0.149, 0.406, 0.764, 0.192, worn)
    k.box(u, crown - 0.187, 0.18, 0.414, 0.148, 0.289, cream)
    k.box(x + s * (r + 0.136), y, 0.16, 0.405, 0.102, 0.162, dark)
    if (!gate) {
      panel(k, x + s * 0.354, 1.139, 0.176, 0.68, 2.21, '#553b2b')
      for (const v of [0.565, 1.604]) panel(k, x + s * 0.354, v, 0.19, 0.491, 0.837, '#402c21')
      k.box(x + s * 0.095, 1.111, 0.211, 0.054, 0.138, 0.034, brass)
    }
  }
  if (gate) {
    // The mapped solid is unbroken. Back both leaves of the garden grille.
    for (let i = -8; i <= 8; i++) {
      const h = y + 0.72 * Math.sqrt(1 - (i / 8.7) ** 2)
      panel(k, x + 0.122 * i, h / 2, 0.18, i % 8 === 0 ? 0.08 : 0.038, h, 'metal:#625d54')
    }
    for (const v of [0.32, 1.32, 2.067]) k.box(x, v, 0.205, 2 * r, 0.079, 0.053, 'metal:#514c42')
    for (const s of sides) k.box(x + s * 0.112, 2.284, 0.205, 0.159, 0.159, 0.052, brass, 0, 0, Math.PI / 4)
  }
  pediment(k, x, crown, 2 * r + 1.131, !gate)
}

// The high middle storey has the deepest dressings. Paint the fine bars
// on the glass plane while keeping sills and the drip mouldings in relief.
function casement(k: Kit, x: number, floor: number, overGate: boolean, overStair: boolean) {
  const low = floor === 0 ? 1.017 : floor === 1 ? (overGate ? 4.214 : overStair ? 3.91 : 3.769) : 7.425
  const high = [2.617, 6.048, 9.249][floor]
  const h = high - low,
    y = (high + low) / 2
  const middle = floor === 1
  panel(k, x, y, 0.056, 1.982, h + 0.482, middle ? wet : worn)
  panel(k, x, y, 0.069, 1.698, h + 0.125, shadow)
  panel(k, x, y, 0.081, 1.562, h, white)
  const cross = low + h * (middle ? 0.586 : 0.545)
  for (const s of sides) {
    const u = x + s * 0.412
    panel(k, u, y, 0.092, 0.643, h - 0.108, 'glass:#43505a')
    panel(k, u, y, 0.105, 0.036, h - 0.093, white)
    if (floor === 0) {
      for (const dy of [-0.525, 0, 0.525]) panel(k, x + s * 0.996, y + dy, 0.098, 0.139, 0.259, honey)
      panel(k, x + s * 0.443, high + 0.235, 0.103, 0.186, 0.47, cream)
    }
  }
  panel(k, x, y, 0.101, 0.108, h + 0.112, middle ? dark : freestone)
  for (const v of [(cross + low) / 2, cross, (cross + high) / 2])
    panel(k, x, v, 0.115, 1.516, v === cross ? 0.09 : 0.033, white)
  if (floor === 0) panel(k, x, high + 0.249, 0.101, 0.215, 0.53, cream)
  k.box(x, low - 0.079, 0.08, 1.991, 0.127, 0.261, middle ? dark : cream)
  if (middle) {
    if (!overStair && !overGate) panel(k, x, low - 0.335, 0.067, 1.78, 0.374, wet)
    k.box(x, high + 0.157, 0.082, 1.947, 0.227, 0.216, dark)
    if (overStair || overGate) pediment(k, x, high + 0.327, 2.294, overGate)
    else k.box(x, high + 0.313, 0.099, 2.22, 0.132, 0.374, worn)
  }
}

function parapet(k: Kit, x: number) {
  // Four dark openings per bay between the carved balusters.
  panel(k, x, 10.936, 0.183, 1.422, 0.611, '#554d40')
  for (const dx of [-0.35, 0, 0.35]) {
    panel(k, x + dx, 10.94, 0.2, 0.097, 0.623, cream)
    panel(k, x + dx, 10.993, 0.21, 0.169, 0.223, freestone)
  }
}

function bands(k: Kit, w: number) {
  k.box(0, 0.276, 0.006, w, 0.607, 0.151, worn)
  k.box(0, 0.617, 0.026, w + 0.04, 0.126, 0.183, freestone)
  k.box(0, 3.185, 0.024, w + 0.06, 0.169, 0.211, cream)
  k.box(0, 9.729, 0.035, w + 0.18, 0.154, 0.335, wet)
  k.box(0, 9.89, 0.021, w + 0.475, 0.168, 0.479, cream)
  k.box(0, 10.631, -0.024, w + 0.126, 1.362, 0.386, honey)
  k.box(0, 10.373, 0.075, w + 0.266, 0.112, 0.361, freestone)
  k.box(0, 11.329, 0.061, w + 0.229, 0.13, 0.37, worn)
  for (const s of sides) {
    k.box(s * (w / 2 - 0.562), 5.01, 0.011, 1.088, 9.419, 0.173, freestone)
    k.box(s * (w / 2 - 0.572), 9.362, 0.035, 1.193, 0.139, 0.245, worn)
  }
}

function hip(k: Kit, w: number) {
  const a = w / 2,
    d = 4.376,
    run = a - d,
    y = 10.222,
    top = 13.8
  const slope = Math.hypot(d, top - y)
  for (const s of sides) {
    const z = -d + s * d
    k.tri([-a, y, z], [a, y, z], [run, top, -d], slate, [
      [-a, 0],
      [a, 0],
      [run, slope],
    ])
    k.tri([-a, y, z], [run, top, -d], [-run, top, -d], slate, [
      [-a, 0],
      [run, slope],
      [-run, slope],
    ])
    k.tri([s * a, y, 0], [s * a, y, -2 * d], [s * run, top, -d], slate, [
      [-d, 0],
      [d, 0],
      [0, slope],
    ])
    for (const corner of [0, -2 * d]) k.rod(s * a, y, corner, s * run, top, -d, 0.082, lead, 5)
    stack(k, s * 9.62, -d, 12.78, 3.302, 1.278, freestone)
    k.box(s * 9.62, 13.983, -d, 1.39, 0.128, 1.169, worn)
  }
  k.box(0, top, -d, run * 2, 0.122, 0.143, lead)
}

export default {
  id: 'w147487969',
  name: "Christ's College Fellows' Garden arch",
  view: [370.487, -184.582, 387.151, -207.158, 5.83],
  wall: honey,
  roof: slate,
  roofRise: 0,
  facade(k, { w, z }) {
    bands(k, w)
    if (w < 10) {
      for (const s of sides) {
        const x = s * 1.58
        for (let f = 0; f < 3; f++) casement(k, x, f, false, false)
        parapet(k, x)
        dormer(k, x, 11.32, -0.388, 1.415, false, slate)
      }
      arch(k, 0, 11.389, 0.191, 0.254, 0.303, 0.087, honey, worn)
      return true
    }
    const court = z > -210
    if (court) hip(k, w)
    for (let bay = -5; bay <= 5; bay++) {
      const x = bay * pitch
      const centre = bay === 0,
        stair = Math.abs(bay) === 3
      if (centre || (court && stair)) portal(k, x, centre)
      else casement(k, x, 0, false, false)
      casement(k, x, 1, centre, stair)
      casement(k, x, 2, false, false)
      parapet(k, x)
      if (court || centre || stair || Math.abs(bay) === 5)
        dormer(k, x, 11.32, -0.388, 1.415, centre || stair, slate)
    }
    for (let i = -5.5; i <= 5.5; i++) arch(k, i * pitch, 11.389, 0.191, 0.254, 0.303, 0.087, honey, worn)
    for (const s of sides)
      for (const n of [1.5, 4.5]) {
        const x = s * n * pitch
        k.box(x, 5.157, 0.159, 0.127, 9.191, 0.133, 'metal:#625d53')
        k.box(x, 9.492, 0.163, 0.387, 0.352, 0.289, 'metal:#565147')
        for (const y of [1.435, 3.63, 5.83, 8.014]) panel(k, x, y, 0.24, 0.213, 0.158, lead)
      }
    return true
  },
} satisfies BuildingDetail
