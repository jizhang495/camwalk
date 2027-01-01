import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { box, on } from './churchillCollegeGrids'
import { ranges } from './girtonWaterhouse'
import { parkedCar } from './parking'
import { gravelUV, pave, pitched, shrub } from './placeParts'
import { ashBeds, ashCars, colonnade, lengthOfWalk, postHalf, postX, postZ } from './places/plans/girtonCourts'
import { glass, hole, pierced } from './wychfieldParts'

// Open Ash Court walk w274229458 along the gym and accommodation.
// https://www.cambridge2000.com/cambridge2000/html/2014/P31563869e.html
// https://www.alliesandmorrison.com/projects/ash-court
const chalk = 'concrete:#e3ded4',
  zinc = 'metal:#777a7c',
  wall = 'brick:#c58361:#a87852:0.76'
export function coveredWalk(k: Kit) {
  k.at(colonnade.at[0], 0, colonnade.at[1], colonnade.yaw, () => {
    const mid = lengthOfWalk / 2
    k.box(mid, 3.229, -1.476, lengthOfWalk, 0.19, 2.964, chalk)
    k.box(mid, 3.346, -1.476, lengthOfWalk + 0.036, 0.064, 3.003, zinc)
    for (const z of postZ) {
      k.box(mid, 3.002, z, lengthOfWalk - 0.117, 0.282, 0.238, chalk)
      for (const x of postX) {
        k.box(x, 1.391, z, 2 * postHalf, 3.073, 2 * postHalf, chalk)
        k.box(x, 0.069, z, 0.254, 0.245, 0.254, 'stone:#928979')
      }
    }
    for (const x of postX) {
      k.box(x, 3.049, -1.485, 0.205, 0.178, 2.856, chalk)
      k.box(x, 2.947, -1.485, 0.093, 0.033, 0.787, 'light:#ebd8af')
    }
  })
}

export function* ashCourt(k: Kit) {
  pave(k, box(colonnade, 0, -2.952, lengthOfWalk, 0.382), 0.019, 'concrete:#d7c6a9')
  pave(k, box(colonnade, -3.423, 0.382, 27.7, 15.863), 0.012, 'looseGravel:#b6a38e', gravelUV)
  pave(k, box(colonnade, -3.423, -11.086, 5.86, 0.382), 0.012, 'looseGravel:#ad9e82', gravelUV)
  pave(k, box(colonnade, -3.423, -1.74, 0, 0.373), 0.019, 'concrete:#d7c6a9')
  for (const car of ashCars) parkedCar(k, car)
  yield
  for (const [l, b, r, f] of ashBeds) {
    pave(k, box(colonnade, l, b, r, f), 0.022, 'matte:#635037')
    const n = Math.round((r - l) / 0.533)
    for (let j = 0; j < n; j++) {
      const u = l + ((j + 0.5) * (r - l)) / n,
        v = (b + f) / 2
      shrub(k, ...on(colonnade, u, v), 0.597 + (j % 3) * 0.053, '#687a42')
      if (f - b > 2) shrub(k, ...on(colonnade, u - 0.216, v + 0.561), 0.55, '#8a8e55')
    }
    yield
  }
}

// The gym sits behind the covered walk. A thin strip of high glazing
// faces the court below the metal kerb. Retain the closed lower wall.
// https://www.girton.cam.ac.uk/sports-facilities
export function ashGym(k: Kit, site: Feature) {
  return ranges(k, site, {
    eaves: 3.58,
    ridge: 3.58,
    wall,
    roofs: [],
    bays: {},
    side(k, { w }, base, i) {
      if (i !== 3) return false
      const pane = hole(0, w - 1.122, 2.391, 0.967, 0.144)
      pierced(k, [-w / 2, w / 2], [base, 3.58], [pane], wall)
      glass(k, pane, -0.13, { tint: 'glass:#576468', frame: '#babeb9', lights: 11, bar: 0.089 })
      k.box(0, 3.433, 0.055, w, 0.171, 0.323, zinc)
      k.box(0, 3.713, -1.992, w + 0.132, 0.334, 4.491, zinc)
      for (const x of [-w / 2 + 0.275, w / 2 - 0.275])
        k.box(x, 1.512, 0.012, 0.146, 3.216, 0.181, 'metal:#81776d')
      return true
    },
  })
}

// The 2013 pool roof, visible from the service road. The ridge follows
// the local EA crest, offset from the centre of this irregular footprint.
// The interior photograph shows one bright opening in a solid pool wall.
// https://www.alliesandmorrison.com/projects/ash-court
export function swimmingPool(k: Kit, site: Feature) {
  const eaves = 3.855
  return ranges(k, site, {
    eaves,
    ridge: eaves,
    wall,
    roofs: [],
    bays: { 1: 3, 3: 1 },
    floors: 1,
    side(k, { w }, base, i) {
      if (i !== 6) return false
      const g = hole(4.278, 0.936, 0.537, 2.18, 0.136)
      pierced(k, [-w / 2, w / 2], [base, eaves], [g], wall)
      glass(k, g, -0.118, { tint: 'glass:#859199', frame: '#b2b2a7', bar: 0.071, bars: [0.19] })
      k.box(4.278, 0.486, 0.046, 1.082, 0.101, 0.194, zinc)
      k.at(-1.944, 0, -8.461, Math.PI / 2, () => {
        pitched(k, {
          w: 8.457,
          d: 4.255,
          eaves,
          ridge: 6.538,
          over: 0.127,
          verge: 0.074,
          trim: '#88533d',
          finish: 'metal:#757b82',
          wall,
        })
        // Standing seams run up both slopes.
        for (let i = 0; i < 27; i++)
          for (const s of [-1, 1]) {
            const x = (i - 13) * 0.627
            k.rod(x, 6.552, 0, x, 3.796, s * 4.363, 0.023, 'metal:#515d67', 4)
          }
      })
      return true
    },
  })
}
