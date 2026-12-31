import type { Kit } from '../kit'
import { on } from '../regional/groveParts'
import { deck, flat } from '../regional/hillsVillas'
import { crates, grocery } from './brookfieldsGroceries'
import { counter, lining } from './displayJoinery'
import { backDoor, fascia, iron, leaf, white, window } from './miltonShopfronts'
import type { BuildingDetail } from './types'

// Low, nearly flat shop with a broad pale fascia at the alley.
// The December map puts the entrance near the right corner and a
// Cashzone machine about two metres in from the door.
// https://www.geograph.org.uk/photo/6835259
// https://www.coop.co.uk/store-finder/CB4-1XE/129-milton-road
const brick = 'brick:#79513d',
  cap = 'metal:#676765',
  tile = '#545252'
const teal = '#23645e',
  frame = '#373c3b',
  pale = '#b9d593'
const top = 3.697,
  head = 2.641

function machines(k: Kit) {
  const red = '#832d39'
  for (const [i, x] of [6.764, 7.749].entries()) {
    const paint = i ? iron : red
    k.box(x, 0.974, -2.091, 0.873, 1.948, 0.562, paint)
    k.box(x, 1.386, -1.782, 0.548, 0.402, 0.067, '#242f32')
    k.box(x, 1.396, -1.744, 0.451, 0.307, 0.027, i ? '#6997a7' : '#c37960')
    k.box(x, 0.935, -1.777, 0.644, 0.049, 0.227, cap)
    k.box(x, 1.814, -1.795, 0.764, 0.077, 0.041, i ? teal : white)
    if (i === 0) k.cyl(x, 1.056, -1.736, 0.053, 0.043, 0.169, white, 8)
    else k.box(x, 1.134, -1.788, 0.362, 0.053, 0.066, '#171b1b')
  }
}

function shop(k: Kit, w: number, base: number) {
  // Keep the room within the splayed wall on the service lane.
  const l = 0.797,
    door = 8.232,
    r = door + 1.031
  flat(k, 0, l, base, top, 0, brick)
  flat(k, r, w, base, top, 0, brick)
  flat(k, l, r, base, -0.014, 0, brick)
  window(k, l, door - 1.031, head, frame, 0.516)
  for (const x of [door - 0.515, door + 0.515]) {
    leaf(k, x, head, frame)
    k.box(x, 0.949, 0.064, 0.988, 0.103, 0.027, teal)
  }
  fascia(k, w, top - 0.058, top - head - 0.058, { name: 'Co-op Food', paint: pale, ink: '#25473c' })
  k.box(w / 2, head + 0.069, 0.214, w + 0.064, 0.137, 0.542, frame)
  k.box(w / 2, head + 0.194, 0.165, w, 0.073, 0.038, white)
  k.at((l + r) / 2, 0, -0.025, 0, () => lining(k, r - l, head + 0.047, 4.158, '#cfcdc2', '#98948a'))
  for (let j = 0; j < 3; j++)
    k.at(2.307 + 2.773 * j, 0, -3.919, 0, () => grocery(k, 2.656, j % 2 ? teal : frame))
  k.at(2.232, 0, -0.846, 0, () => crates(k, 2.237, 1.006))
  k.at(3.947, 0, -2.25, 0, () => counter(k, 3.375, teal, '#ada497'))
  for (const s of [-1, 1]) {
    k.box(3.147 + s * 0.21, 1.093, -2.246, 0.391, 0.294, 0.286, '#b68e69')
    k.box(3.147 + s * 0.21, 1.094, -2.095, 0.059, 0.294, 0.015, '#e7d8b6')
  }
  machines(k)
}

const model: BuildingDetail = {
  id: 'w28410568',
  name: 'Co-op Food, Milton Road',
  view: [1102.234, -1817.368, 1097.565, -1823.088, 2.05],
  wall: brick,
  roof: tile,
  eaves: top,
  roofRise: 0,
  mass(k, { points }) {
    if (points.length !== 7) return false
    const base = k.scope === 'building' ? -0.12 : -0.457
    points.forEach((p, i) =>
      on(k, p, points[(i + 1) % points.length], (w) => {
        if (i === 0) shop(k, w, base)
        else {
          flat(k, 0, w, base, top, 0, brick)
          if (i === 3 || i === 6) backDoor(k, w * 0.382)
          if (i === 6) {
            k.cyl(w * 0.739, top / 2, 0.077, 0.064, 0.068, top, iron, 7)
            for (let j = 0; j < 8; j++) k.box(w * 0.466, 2.114 + j * 0.067, 0.039, 0.896, 0.039, 0.075, cap)
          }
        }
        k.box(w / 2, top - 0.036, 0.039, w, 0.095, 0.145, cap)
      })
    )
    deck(k, points, top - 0.041, tile)
    return true
  },
}
export default model
