import { collegeGlazing } from '../../blocks/collegeGlazing'
import { rigid, type Kit } from '../../kit'
import { blockPlans, type Opening, type Wall } from '../homeBlockPlan'
import { sheet } from '../homeFinish'
import { alongEdge } from '../homeRoof'
import type { Place } from '../placePainters'
import { sheet as surface, type P3 } from '../placeParts'

// Parkside Place, seen across Parker's Piece. Mr Ignavy, 27 October 2025.
// https://commons.wikimedia.org/wiki/File:Cambridge_Fire_Station_-_geograph.org.uk_-_8220138.jpg
// The apartment windows follow the floor levels and openings of w992027356.
// Dark bronze links only the upper pair. The light fabric behind the curved
// glass changes from flat to flat. Colours in the afternoon sun are estimates.
const stone = 'castConcrete:#e4ca9d',
  bronze = 'metal:#c99462',
  fascia = 'metal:#373336',
  rim = 'metal:#51483e',
  darkFrame = 'enamel:#282629'

// The main light has a narrow dark leaf on the right. Leave the block's
// glazing visible to its left, with a projecting mullion and a thin head.
function joinery(k: Kit, { x, low, top, w, deep }: Opening) {
  const l = x - w / 2,
    r = x + w / 2,
    post = r - 0.54
  sheet(k, post, r - 0.04, low + 0.04, top - 0.04, 0.04 - deep, 'metal:#463d36')
  k.box(post, (low + top) / 2, 0.065 - deep, 0.075, top - low - 0.04, 0.105, darkFrame)
  sheet(k, l, r, top - 0.083, top, 0.135 - deep, darkFrame)
}

function frontage(k: Kit, wall: Wall) {
  alongEdge(k, wall.p, wall.q, (w) => {
    if (!wall.source.includes(5)) {
      k.box(w / 2, 4.42, 0.047, w + 0.025, 1.48, 0.13, fascia)
      k.box(w / 2, 3.67, -0.058, w + 0.025, 0.058, 0.36, rim)
      for (const x of wall.bays.slice(1, -1)) k.box(x, 4.42, 0.12, 0.023, 1.46, 0.032, rim)
    }
    for (const light of wall.openings) {
      if (light.letter !== 'F') continue
      joinery(k, light)
      if (light.floor === 7) {
        const below = wall.openings.find((o) => o.floor === 6 && o.x === light.x)!
        const span = light.low - below.top
        k.box(light.x, below.top + span / 2, 0.029, light.w + 0.04, span, 0.1, fascia)
        k.box(light.x, light.low - 0.03, 0.063, light.w + 0.08, 0.058, 0.107, rim)
      }
      if (light.cell[0] === 0) {
        for (const y of [light.low - 0.055, light.top + 0.014]) sheet(k, 0, w, y, y + 0.024, 0.009, '#89795f')
      }
    }
  })
}

// The circle through p0, p1 and p2 has a radius of 2.75 m. Close the
// shallow curved facing against the two solid chords of the mapped plan.
// Each strip uses local +Z outwards with zero at the centre of the circle.
function corner(k: Kit, lights: Opening[]) {
  const stops = [-1.051, -0.85, -0.637, -0.502, -0.367, -0.232, -0.097, 0.038, 0.24, 0.458]
  for (let i = 1; i < stops.length; i++) {
    const turn = (stops[i] + stops[i - 1]) / 2
    const half = (stops[i] - stops[i - 1]) / 2
    const c = Math.cos(half),
      s = Math.sin(half)
    const open = i >= 3 && i <= 7
    k.at(919.486, 0, 136.833, turn, () => {
      const edge = (side: number, y: number, r: number): P3 => [side * s * r, y, c * r]
      const strip = (lo: number, hi: number, r: number, tint: string) =>
        sheet(k, -s * r, s * r, lo, hi, c * r, tint)
      const lip = (y: number, r: number, tint: string) =>
        surface(k, [edge(-1, y, r), edge(1, y, r), edge(1, y, 2.86), edge(-1, y, 2.86)], tint)
      const end = (side: number, lo: number, hi: number, r: number) =>
        surface(k, [edge(side, lo, r), edge(side, lo, 2.86), edge(side, hi, 2.86), edge(side, hi, r)], stone)

      if (open)
        collegeGlazing(k, 0, 1.77, c * 2.79, 2 * s * 2.79, 3.78, {
          style: 'sash',
          seed: 1,
          curtain: 'drawn',
        })
      else strip(-0.12, 3.66, 2.79, 'glass:#798785')
      if (i % 2) k.box(-s * 2.8, 1.8, c * 2.8, 0.061, 3.72, 0.075, rim)
      lip(3.66, 2.79, rim)
      strip(3.66, 5.16, 2.86, i <= 7 ? bronze : fascia)
      if (open) {
        let y = 5.16
        for (const { low, top, floor } of lights) {
          strip(y, low, 2.86, floor === 7 ? bronze : stone)
          lip(low, 2.79, rim)
          const drawn = floor < 7
          if (drawn)
            collegeGlazing(k, 0, (top + low) / 2, c * 2.79, 2 * s * 2.79, top - low, {
              style: 'sash',
              seed: floor === 6 ? 2 : 1,
              curtain: 'drawn',
            })
          else strip(low, top, 2.79, 'glass:#536779')
          strip(low, low + 0.055, 2.82, rim)
          strip(top - 0.065, top, 2.82, darkFrame)
          lip(top, 2.79, rim)
          if (i === 3 || i === 7) {
            const side = i === 3 ? -1 : 1
            end(side, low, top, 2.79)
            k.box(side * (s * 2.82 - 0.043), (low + top) / 2, c * 2.82, 0.086, top - low, 0.07, rim)
          }
          y = top
        }
        strip(y, 27.55, 2.86, stone)
      } else {
        strip(5.16, 27.55, 2.86, stone)
        for (const { low, top } of lights) {
          strip(low - 0.055, low - 0.031, 2.873, '#a18a67')
          strip(top + 0.014, top + 0.038, 2.873, '#a18a67')
        }
      }
      strip(27.55, 27.68, 2.86, rim)
      lip(27.68, 2.44, rim)
      if (i === 1 || i === stops.length - 1) end(i === 1 ? -1 : 1, -0.12, 27.68, 2.72)
    })
  }
}

export default {
  *paint(k) {
    const { datum, frame, volumes } = blockPlans.get('w992027356')!
    const walls = volumes[0].walls.filter((w) => w.source.some((i) => i >= 2 && i <= 5))
    const side = walls.find((w) => w.source.includes(2))!
    rigid(k, datum, () =>
      corner(
        k,
        side.openings.filter((o) => o.letter === 'F' && o.cell[0] === 0)
      )
    )
    yield
    for (const wall of walls) {
      rigid(k, datum, () => k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => frontage(k, wall)))
      yield
    }
  },
} satisfies Place
