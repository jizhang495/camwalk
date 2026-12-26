import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { aged, iron, quad } from './oldPress'
import { grille } from './oldPressCourt'

// The enclosed bridge between the former Board Room and the Pitt Building.
// Its two round lights and curved soffit are visible at the left of the
// October 2008 court photograph. Mill Lane is the lower approach.
// https://www.greatercambridgeplanning.org/media/fe1ii40k/mill-lane-historic-environment-analysis.pdf#page=49
// https://www.greatercambridgeplanning.org/media/1522/historic-core-appraisal-2016-mill-lane.pdf#page=1
const render = 'plaster:#c2a575'
const copper = 'metal:#75a69a'
const soffit = 'portland:#cfc2ac'
const base = 4.312
const rise = 1.061
const height = 3.955

type Point = [number, number, number]

function lift(t: number) {
  return base + (rise * (1 - Math.cos(Math.PI * t))) / 2
}

// The two ends have different depths. Keep the curved deck on the
// surveyed wall edges even where they drift visibly out of parallel.
function profile(t: number, rear: boolean, y: number, out = 0): Point {
  return [rear ? -2.089 + 4.036 * t : -2.024 + 4.048 * t, lift(t) + y, rear ? -2.595 - 0.08 * t - out : out]
}

function span(k: Kit) {
  for (let i = 0; i < 10; i++) {
    const a = i / 10,
      b = (i + 1) / 10
    for (const rear of [false, true]) {
      const l = rear ? b : a,
        r = rear ? a : b
      const band = (y: number, top: number, tint: string, out = 0) => {
        quad(
          k,
          profile(l, rear, y, out),
          profile(r, rear, y, out),
          profile(r, rear, top, out),
          profile(l, rear, top, out),
          tint
        )
      }
      band(0, 0.247, soffit)
      band(0.247, height, render)
      band(0.239, 0.288, aged, 0.025)
      band(height - 0.139, height + 0.024, copper, 0.037)
    }
    quad(k, profile(a, true, 0), profile(b, true, 0), profile(b, false, 0), profile(a, false, 0), soffit)
    quad(
      k,
      profile(a, false, height + 0.024, 0.037),
      profile(b, false, height + 0.024, 0.037),
      profile(b, true, height + 0.024, 0.037),
      profile(a, true, height + 0.024, 0.037),
      copper
    )
  }
  for (const t of [0.312, 0.691]) {
    for (const rear of [false, true]) {
      const [x, y, z] = profile(t, rear, height - 1.064, 0.021)
      const dir = rear ? -1 : 1
      k.cyl(x, y, z, 0.299, 0.299, 0.119, aged, 20, Math.PI / 2)
      k.cyl(x, y, z + dir * 0.046, 0.247, 0.247, 0.109, 'metal:#535b58', 20, Math.PI / 2)
      k.cyl(x, y, z + dir * 0.092, 0.221, 0.221, 0.061, 'glass:#314143', 20, Math.PI / 2)
    }
  }
  const [x, y, z] = profile(0.726, true, 0.933, 0.132)
  k.box(x, y, z, 0.811, 0.44, 0.354, 'metal:#909292')
  k.box(x, y - 0.187, z - 0.185, 0.713, 0.076, 0.125, iron)
}

export default {
  id: 'w136331005',
  name: 'Swan-necked bridge into the Pitt court',
  view: [20.84, 242.084, 16.87, 233.035, 4.417],
  eaves: base + height,
  roofRise: rise,
  wall: render,
  roof: copper,
  mass(k, { points }) {
    const [x, z] = points[2],
      [u, v] = points[0]
    k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () => {
      span(k)
      // Fence w136330987 already joins the two walls 3.1 m south of
      // this span. A grille on the court edge marks the solid outline.
      k.at(-0.071, 0, -2.602, Math.PI + 0.02, () => grille(k, 3.988, 2.138))
    })
    return true
  },
} satisfies BuildingDetail
