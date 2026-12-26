import { bikes as drawBikes, bins as drawBins, column, parked, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { banded, laid, routeSign } from '../richmondLay'
import { bikes, bins, cars, lamps, posts, sign, warning } from './plans/newParkStreet'

// The photographs stand in plans/newParkStreet.ts and richmondStreets.ts.
const red = 'enamel:#b3242b',
  white = '#eceae4',
  black = '#1d2022'

export default {
  *paint(k) {
    yield* laid(k, 'newParkStreet')
    // The gravel way to the back lies from gable to gable.
    pave(k, [[79.3, -704.7], [82.8, -708.5], [84.2, -710.1], [88, -709.6], [82.7, -701.5], [82, -699.6], [81, -702.3]], -0.045, 'aggregate:#baa382') // prettier-ignore
    parked(k, cars)
    yield
    drawBikes(k, bikes)
    drawBins(k, bins)
    yield
    for (const { at, yaw } of lamps) column(k, at, yaw, 6)
    for (const p of posts) banded(k, p)
    routeSign(k, sign.at, sign.yaw)
    stand(k, warning.at, warning.yaw, () => {
      k.cyl(0, 1.25, 0, 0.034, 0.034, 2.6, 'metal:#8d9294', 8)
      const side = (r: number, z: number, finish: string) => {
        const at = (i: number): [number, number, number] => [
          r * Math.sin((i * 2 * Math.PI) / 3),
          2.24 + r * Math.cos((i * 2 * Math.PI) / 3),
          z,
        ]
        k.tri(at(0), at(2), at(1), finish)
      }
      side(0.4, 0.036, 'metal:#8d9294')
      side(0.4, 0.05, red)
      side(0.29, 0.056, white)
      // Two children who run hand in hand.
      for (const [x, h] of [
        [-0.07, 0.2],
        [0.06, 0.16],
      ]) {
        k.ball(x, 2.15 + h, 0.062, 0.022, 0.022, 0.006, black)
        k.box(x, 2.14 + h * 0.5, 0.062, 0.035, h * 0.5, 0.006, black)
        for (const s of [-1, 1]) k.rod(x, 2.14 + h * 0.3, 0.062, x + s * 0.045, 2.12, 0.062, 0.009, black, 4)
      }
      k.rod(-0.07, 2.26, 0.062, 0.06, 2.24, 0.062, 0.008, black, 4)
      k.box(0, 1.92, 0.038, 0.56, 0.2, 0.008, 'metal:#8d9294')
      k.box(0, 1.92, 0.05, 0.56, 0.2, 0.014, white)
      k.sign(0, 1.92, 0.059, 0.5, 0.15, 'School', white, black, 0, {
        border: false,
        height: 0.8,
        font: 'Arial, sans-serif',
        pixelsPerMetre: 400,
      })
    })
  },
} satisfies Place
