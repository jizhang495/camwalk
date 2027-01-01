import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { alongParts, pave } from '../placeParts'
import { clubhouse, fitness } from '../rugbyClubhouse'
import { stand, stripe } from '../yardParts'
import { across, club, ends, goals, middle, rails, yaw } from './plans/cambridgeRugby'

// The 2025 club pitch plan shows Pitch 1 in front of the raised stand.
// Fit a full-sized field with ten-metre in-goals inside the perimeter.
// https://passport.world.rugby/laws-of-the-game/laws-by-number/1-the-ground
function* markings(k: Kit) {
  const paint = { wide: 0.098, finish: 'marking:#dddcc2', y: 0.003 }
  const dashes = { ...paint, dash: 5, gap: 5 }
  const acrossField = (x: number) => [club(middle + x, across - 35), club(middle + x, across + 35)]
  const alongField = (v: number) => [club(middle - 60, across + v), club(middle + 60, across + v)]
  for (const u of [-60, -50, -28, 0, 28, 50, 60]) stripe(k, acrossField(u), [0, 70], 0, paint)
  for (const u of [-45, -10, 10, 45]) stripe(k, acrossField(u), [2.5, 67.5], 0, dashes)
  yield
  for (const v of [-35, 35]) stripe(k, alongField(v), [0, 120], 0, { ...paint, y: 0.004 })
  for (const v of [-30, -20, 20, 30]) stripe(k, alongField(v), [12.5, 107.5], 0, { ...dashes, y: 0.004 })
  stripe(k, alongField(0), [59.75, 60.25], 0, { ...paint, y: 0.004 })
  yield
}

function uprights(k: Kit) {
  const white = 'enamel:#d9dada'
  for (const p of goals)
    stand(k, p, yaw, () => {
      k.cyl(0, 5.794, 0, 0.045, 0.071, 11.71, white, 8)
      k.box(0, 0.893, 0, 0.357, 1.849, 0.357, 'matte:#283951')
      k.box(0, 1.598, 0, 0.363, 0.127, 0.363, 'enamel:#e2dac9')
    })
  for (const u of ends) stand(k, club(u, across), yaw, () => k.rod(0, 2.95, -2.8, 0, 2.95, 2.8, 0.05, white, 8))
}

// Timber rails, with panels on the pitch side of the clubhouse barrier.
// The sponsors on the 2012 and 2015 photographs were temporary.
function* boundary(k: Kit) {
  const panels = ['#d6d5ca', '#295485', '#e4ded2', '#e4ded2', '#504849']
  for (const [i, line] of rails.entries()) {
    const oak = 'weatheredOak:#736452'
    yield* alongParts(k, line, 2.724, (w, j, last) => {
      for (const u of last ? [-w / 2, w / 2] : [-w / 2]) k.box(u, 0.44, 0, 0.111, 1.211, 0.111, oak)
      for (const y of [0.34, 0.658, 0.945]) k.box(0, y, 0.065, w, 0.104, 0.046, oak)
      if (i === 1 || i === 2 || (i >= 4 && (j + 3 * i) % 8 < 2)) {
        const face = i < 4 || i === 7 ? 1 : -1
        k.box(
          0,
          0.475,
          0.105 * face,
          w - 0.045,
          0.914,
          0.028,
          'matte:' + panels[(3 * i + Math.floor(j / 2)) % panels.length]
        )
      }
    })
  }
}

export default {
  homes: { w3997835: clubhouse, w1429233323: fitness },
  *paint(k) {
    // The footpath behind the clubhouse and the mapped service lane
    // retain their own surfaces. Hardstanding meets the lane at its end.
    const path = (a: number, b: number, near: number, far: number) => [
      club(a, near),
      club(b, near),
      club(b, far),
      club(a, far),
    ]
    pave(k, path(-13.1, 66.9, -0.02, 5.23), -0.013, 'asphalt:#8e877d')
    pave(k, path(66.85, 78.16, -9.88, 5.2), -0.014, 'asphalt:#928a81')
    pave(k, path(78.15, 120, -2.99, 4.96), -0.015, 'aggregate:#ad9b89')
    pave(k, path(-10.98, -6.58, 5.21, 83.12), -0.018, 'aggregate:#a99883')
    yield
    yield* markings(k)
    uprights(k)
    yield
    yield* boundary(k)
  },
} satisfies Place
