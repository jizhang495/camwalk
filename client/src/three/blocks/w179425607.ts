import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { pitched, stack } from '../regional/placeParts'
import { run } from './grantchesterCottages'
import { plainSash, sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// The slate entrance wing hides an older steep clay roof. Its side
// veranda is recessed within the private house and faces the garden.
// https://historicengland.org.uk/listing/the-list/list-entry/1331095
const clay = 'agedClay:#81533a'
const roof = 'slate:#655d55'
const wall = 'render:#d9b676'
const brick = 'gault:#b3955f'
const frame = '#e4ddc5'
const trim = '#474239'
const eaves = 6.131
const ridge = 8.297

function sash(k: Kit, x: number, y: number) {
  k.box(x, y, 0.013, 1.324, 2.039, 0.064, brick)
  for (let i = -5; i <= 5; i++)
    for (const s of [-1, 1])
      k.box(
        x + s * 0.598,
        y + i * 0.173,
        0.054,
        i % 2 ? 0.253 : 0.172,
        0.151,
        0.083,
        i % 3 === 0 ? 'gault:#bf9c60' : brick
      )
  k.box(x, y, 0.048, 1.001, 1.903, 0.076, '#685338')
  sashWindow(k, x, y, 0.081, 0.973, 1.812, 3, frame)
  k.box(x, y - 0.978, 0.107, 1.317, 0.104, 0.251, 'stone:#bdad86')
}

function streetWing(k: Kit, w: number) {
  const d = 5.586
  k.box(w / 2, (eaves - 0.686) / 2, -d / 2, w, eaves + 0.686, d, wall)
  k.at(w / 2, 0, -d / 2, 0, () =>
    pitched(k, {
      w: w / 2,
      d: d / 2,
      eaves,
      ridge: 7.676,
      hips: [2.703, 2.717],
      over: 0.448,
      verge: 0.341,
      trim,
      wall,
      finish: roof,
    })
  )
  k.box(w / 2, 5.887, -d / 2, w + 0.761, 0.116, d + 0.776, '#bc9b65')
  for (let i = 0; i <= 12; i++)
    k.box(0.212 + ((w - 0.424) * i) / 12, 5.799, 0.12, 0.079, 0.136, 0.468, trim, 0.433)
  for (let i = 0; i <= 6; i++)
    k.box(w + 0.148, 5.798, -0.121 - 0.863 * i, 0.449, 0.136, 0.085, trim, 0, 0, -0.412)
  k.cyl(w + 0.092, 2.745, -2.894, 0.057, 0.057, 6.216, trim, 8)
  for (const x of [2.464, 6.328]) sash(k, x, 4.691)
  sash(k, 2.464, 1.921)
  // Partly glazed former entrance, with the old moulded case retained.
  k.box(6.314, 1.219, 0.047, 1.263, 2.477, 0.107, 'render:#c8ae78')
  k.box(6.314, 1.886, 0.108, 0.952, 0.923, 0.042, 'glass:#3d4541')
  for (const s of [-1, 1]) {
    k.box(6.314 + s * 0.563, 1.326, 0.14, 0.128, 2.442, 0.161, frame)
    k.box(6.314 + s * 0.155, 1.886, 0.168, 0.028, 0.909, 0.051, frame)
  }
  k.box(6.314, 1.862, 0.171, 0.975, 0.032, 0.047, frame)
  k.box(6.314, 2.536, 0.156, 1.479, 0.107, 0.278, frame)
  stack(k, w - 2.413, -2.757, 6.683, 8.238, 'gault:#987046', 3)
}

function rearRange(k: Kit) {
  const w = 7.976
  const render = 'render:#d9c6a3'
  k.box(w / 2, 3.94, -17.123, w, 2.901, 23.362, render)
  k.box((w + 0.857) / 2, 1.127, -17.129, w - 0.857, 2.827, 23.352, render)
  k.box(0.396, 1.115, -24.927, 0.927, 2.868, 7.716, 'gault:#b79356')
  k.at(w / 2, 0, -17.115, Math.PI / 2, () =>
    pitched(k, { w: 11.698, d: w / 2, eaves: 5.371, ridge, over: 0.175, trim, wall: render, finish: clay })
  )
  for (const z of [-7.673, -20.811]) stack(k, w / 2, z, 7.286, 9.137, 'gault:#95744f', 2)
  k.at(w, 0, -5.558, Math.PI / 2, () => {
    for (const x of [2.167, 6.767, 11.612, 16.09, 20.614])
      for (const y of [1.485, 3.984]) plainSash(k, x, y, 0.014, 1.146, 1.469)
  })
  k.at(0, 0, -21.091, -Math.PI / 2, () => {
    k.box(7.841, 2.662, 0.047, 15.804, 0.156, 0.347, 'slate:#655951', 0.279)
    for (let i = 0; i <= 4; i++) k.box(3.87 * i, 1.261, 0.004, 0.114, 2.757, 0.123, frame)
    for (let i = 0; i < 4; i++) {
      const x = (i + 0.5) * 3.871
      sashWindow(k, x, 4.084, 0.036, 1.197, 1.678, 4, frame)
      plainSash(k, x, 1.442, -0.851, 1.248, 1.735)
    }
  })
  k.at(w, 0, -28.814, Math.PI, () => {
    for (const x of [1.913, 5.945]) for (const y of [1.527, 4.056]) plainSash(k, x, y, 0.018, 0.985, 1.396)
  })
}

export default {
  id: 'w179425607',
  name: 'Yew Garth, Grantchester',
  view: [-1493.258, 2981.973, -1482.042, 2981.299, 3.827],
  wall,
  roof,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    const base = k.scope === 'district' ? k.ground(-1480.881, 2982.536) - foundationLevel(site) : 0
    k.at(0, base, 0, 0, () =>
      run(k, p[4], p[5], (w) => {
        streetWing(k, w)
        rearRange(k)
      })
    )
    return true
  },
} satisfies BuildingDetail
