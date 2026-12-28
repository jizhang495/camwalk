import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'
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

// Dark trails beneath the sills are strongest at the projecting ends.
function sillApron(k: Kit, x: number, y: number) {
  const stains = [0.46, 0.28, 0.66, 0.53, 0.74, 0.49, 0.68, 0.56, 0.37, 0.69, 0.41, 0.27]
  const foot = y - 0.303
  for (let i = 1; i < stains.length; i++) {
    const l = x - 0.99 + (i - 1) * 0.18,
      r = l + 0.18
    const a = stains[i - 1],
      b = stains[i]
    k.tri([l, foot, 0.075], [r, foot, 0.075], [r, y, 0.075], honey, undefined, [0.94, 0.94, b])
    k.tri([l, foot, 0.075], [r, y, 0.075], [l, y, 0.075], honey, undefined, [0.94, b, a])
  }
}

// The high middle storey has the deepest dressings. Paint the fine bars
// on the glass plane while keeping sills and the drip mouldings in relief.
function casement(k: Kit, x: number, floor: number, overGate: boolean, overStair: boolean, milton = false) {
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
    if (milton && floor > 0) {
      windowGlass(k, u, y, 0.092, 0.643, h - 0.108, Math.round(6 * u), middle)
      for (const edge of sides) k.box(u + edge * 0.317, y, 0.12, 0.044, h - 0.068, 0.057, '#eee7d8')
      for (const v of [low + 0.053, high - 0.053]) k.box(u, v, 0.12, 0.652, 0.057, 0.058, '#eee7d8')
    } else panel(k, u, y, 0.092, 0.643, h - 0.108, 'glass:#43505a')
    panel(k, u, y, 0.105, 0.036, h - 0.093, white)
    if (floor === 0) {
      for (const dy of [-0.525, 0, 0.525]) panel(k, x + s * 0.996, y + dy, 0.098, 0.139, 0.259, honey)
      panel(k, x + s * 0.443, high + 0.235, 0.103, 0.186, 0.47, cream)
    }
  }
  panel(k, x, y, 0.101, 0.108, h + 0.112, middle ? dark : freestone)
  const rows = milton && floor > 0 ? (middle ? 4 : 3) : 2
  for (let i = 1; i < rows; i++) panel(k, x, low + ((cross - low) * i) / rows, 0.115, 1.516, 0.033, white)
  panel(k, x, cross, 0.115, 1.516, 0.09, white)
  panel(k, x, (cross + high) / 2, 0.115, 1.516, 0.033, white)
  if (milton && floor > 0) {
    sillApron(k, x, low - 0.123)
    k.box(x, y, 0.116, 0.115, h + 0.032, 0.089, wet)
    k.box(x, cross, 0.133, 1.64, 0.1, 0.076, worn)
    for (const s of sides) {
      k.box(x + s * 0.898, y, 0.089, 0.171, h + 0.237, 0.124, wet)
      if (middle) {
        k.box(x + s * 1.017, high - 0.018, 0.161, 0.139, 0.489, 0.169, worn, 0.265)
        k.box(x + s * 1.017, high + 0.183, 0.19, 0.202, 0.128, 0.235, wet)
      }
    }
  }
  if (floor === 0) panel(k, x, high + 0.249, 0.101, 0.215, 0.53, cream)
  k.box(x, low - 0.079, 0.08, 1.991, 0.127, 0.261, middle ? dark : cream)
  if (middle) {
    if (!overStair && !overGate && !milton) panel(k, x, low - 0.335, 0.067, 1.78, 0.374, wet)
    k.box(x, high + 0.157, 0.082, 1.947, 0.227, 0.216, dark)
    if (overStair || overGate) pediment(k, x, high + 0.327, 2.294, overGate)
    else if (milton) {
      k.box(x, high + 0.33, 0.129, 2.387, 0.145, 0.407, dark)
      k.box(x, high + 0.439, 0.138, 2.512, 0.084, 0.44, worn)
    } else k.box(x, high + 0.313, 0.099, 2.22, 0.132, 0.374, worn)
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

// Milton's Walk, p4 to p2 in the outward-facing wall frame. Both Chadwick
// views (Geograph 6922991 and 4326736) show a single white pediment in the
// gap between the last dormers on the long pitches.
function endDormer(k: Kit) {
  const timber = '#eae8e1'
  k.at(0, 11.25, -1.61, 0, () => {
    k.box(0, 0.739, -1.09, 1.711, 1.6, 2.18, white)
    panel(k, 0, 0.743, 0.014, 1.496, 1.174, shadow)
    for (const s of sides) {
      const x = s * 0.357
      panel(k, x, 0.734, 0.024, 0.634, 1.002, 'glass:#545c62')
      panel(k, x, 0.743, 0.032, 0.031, 1.032, timber)
      k.box(s * 0.697, 0.722, 0.056, 0.074, 1.16, 0.109, timber)
    }
    for (const y of [0.569, 0.924, 1.264]) panel(k, 0, y, 0.042, 1.368, 0.047, timber)
    k.box(0, 0.741, 0.05, 0.067, 1.143, 0.104, timber)
    k.box(0, 1.464, 0.027, 1.931, 0.169, 0.334, white)
    k.box(0, 1.578, 0.048, 2.066, 0.075, 0.38, lead)
    k.tri([-0.993, 1.61, 0.094], [0.993, 1.61, 0.094], [0, 2.476, 0.094], white)
    k.cyl(0, 1.925, 0.106, 0.06, 0.06, 0.027, 'metal:#67686a', 8, Math.PI / 2)
    for (const s of sides) {
      const slope = -s * Math.atan2(0.871, 1.025)
      k.box(s * 0.514, 2.025, -1.363, 1.405, 0.111, 3.112, slate, 0, 0, slope)
      k.box(s * 0.506, 2.007, 0.145, 1.359, 0.146, 0.149, timber, 0, 0, slope)
      k.box(s * 0.516, 2.079, 0.179, 1.385, 0.06, 0.128, lead, 0, 0, slope)
    }
  })
  // Low slate returns behind the pediment. They die into the existing hip
  // before the two side dormers. Their precise depth is obscured from below.
  for (const s of sides) {
    const u = 0.74 * s,
      v = 2.387 * s,
      end = 2.774 * s
    const ridge = 13.051,
      base = 11.224
    const a: [number, number, number] = [u, ridge, -2.841],
      b: [number, number, number] = [v, ridge, -2.841],
      toe: [number, number, number] = [end, base, -2.841]
    for (const z of [-1.386, -3.758]) {
      const l: [number, number, number] = [u, base, z],
        r: [number, number, number] = [end, base, z]
      const forward = (z - a[2]) * s > 0
      const [p, q] = forward ? [l, r] : [r, l]
      const [m, n] = forward ? [a, b] : [b, a]
      const slope = Math.hypot(ridge - base, z - a[2])
      k.tri(p, q, n, slate, [
        [p[0], 0],
        [q[0], 0],
        [n[0], slope],
      ])
      k.tri(p, n, m, slate, [
        [p[0], 0],
        [n[0], slope],
        [m[0], slope],
      ])
      const [start, finish] = forward ? [r, toe] : [toe, r]
      k.tri(start, finish, b, slate, [
        [start[2], 0],
        [finish[2], 0],
        [b[2], Math.hypot(ridge - base, end - v)],
      ])
    }
    k.rod(...a, ...b, 0.055, lead, 6)
  }
  // Right of the pediment from the park, clear of the last side dormer.
  stack(k, 1.57, -6.3, 11.724, 3.743, 1.145, freestone)
  k.box(1.57, 15.105, -6.3, 1.217, 0.106, 1.026, worn)
  k.box(1.57, 15.583, -6.3, 1.255, 0.086, 1.07, dark)
}

function endParapet(k: Kit, w: number) {
  // The balustrade is pierced. The sloping roof is visible between the turned stones.
  k.box(0, 10.171, -0.024, w + 0.126, 0.446, 0.386, wet)
  k.box(0, 10.858, 0.014, 1.652, 0.925, 0.414, worn)
  for (const s of sides) {
    const end = w / 2 + 0.063
    k.box((s * (end + 2.338)) / 2, 10.858, -0.024, end - 2.338, 0.925, 0.386, worn)
    k.box(s * (end - 0.593), 10.858, 0.098, 1.193, 0.932, 0.28, wet)
    k.box(s * 1.582, 11.213, 0.049, 1.535, 0.117, 0.282, dark)
    for (const x of [1.23, 1.582, 1.934]) {
      k.cyl(s * x, 10.526, 0.08, 0.059, 0.118, 0.229, freestone, 6)
      k.cyl(s * x, 10.755, 0.08, 0.111, 0.059, 0.236, cream, 6)
      k.cyl(s * x, 10.952, 0.08, 0.061, 0.111, 0.174, freestone, 6)
      k.box(s * x, 11.089, 0.08, 0.174, 0.135, 0.179, freestone)
    }
  }
  // The centre tablet rises through the coping in a low half-round.
  k.cyl(0, 11.241, 0.019, 0.504, 0.504, 0.38, wet, 20, Math.PI / 2)
  arch(k, 0, 11.241, 0.259, 0.401, 0.393, 0.112, wet, dark)
}

function bands(k: Kit, w: number, milton: boolean) {
  k.box(0, 0.276, 0.006, w, 0.607, 0.151, worn)
  k.box(0, 0.617, 0.026, w + 0.04, 0.126, 0.183, freestone)
  k.box(0, 3.185, 0.024, w + 0.06, 0.169, 0.211, cream)
  k.box(0, 9.729, 0.035, w + 0.18, 0.154, 0.335, wet)
  k.box(0, 9.89, 0.021, w + 0.475, 0.168, 0.479, milton ? dark : cream)
  if (milton) endParapet(k, w)
  else k.box(0, 10.631, -0.024, w + 0.126, 1.362, 0.386, honey)
  k.box(0, 10.373, 0.075, w + 0.266, 0.112, 0.361, freestone)
  k.box(0, 11.329, 0.061, w + 0.229, 0.13, 0.37, worn)
  for (const s of sides) {
    k.box(s * (w / 2 - 0.562), 5.01, 0.011, 1.088, 9.419, 0.173, freestone)
    k.box(s * (w / 2 - 0.572), 9.362, 0.035, 1.193, 0.139, 0.245, worn)
    if (milton) {
      const u = s * (w / 2 - 0.568)
      k.box(u, 9.184, 0.097, 1.181, 0.23, 0.247, wet)
      k.box(u, 9.035, 0.101, 1.241, 0.085, 0.272, dark)
      k.cyl(u - s * 0.552, 9.187, 0.222, 0.096, 0.096, 0.112, worn, 10, Math.PI / 2)
      k.cyl(u - s * 0.552, 9.187, 0.283, 0.049, 0.049, 0.022, dark, 8, Math.PI / 2)
    }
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
  facade(k, { w, x, z }) {
    const milton = w < 10 && x > 400
    bands(k, w, milton)
    if (w < 10) {
      for (const s of sides) {
        const x = s * 1.58
        for (let f = 0; f < 3; f++) casement(k, x, f, false, false, milton)
        if (milton) continue
        parapet(k, x)
        dormer(k, x, 11.32, -0.388, 1.415, false, slate)
      }
      if (milton) endDormer(k)
      else arch(k, 0, 11.389, 0.191, 0.254, 0.303, 0.087, honey, worn)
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
