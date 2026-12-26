import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { archBehind, type Room } from './jesusPassage'
import {
  archLine,
  both,
  courtHole,
  courtLight,
  courtStone,
  courtString,
  courtWorn,
  haunches,
  moulding,
  openLeaf,
  wall,
  type Arch,
  type CourtLight,
  type Hole,
} from './jesusWork'

// Bays of the claustral ranges of Jesus College that look on Chapel Court,
// Pump Court and the Master’s Garden. The strings run at the sills here, and
// the arched windows of the top floor have a thin stone label.

/** Brown brick of about 1500, weathered grey. */
export const rangeBrown = 'stock:#dfddd6',
  /** Grey-white gault of 1822. */
  rangeGault = 'stock:#e4efec',
  /** Brown and red bricks of the tall stacks. */
  rangeStack = 'stock:#b89a8a'

export type Bay = CourtLight & { sill: number; h: number }
const wide = (o: CourtLight) => o.w ?? 0.45 * (o.lights ?? 2) + 0.1 * ((o.lights ?? 2) - 1)

/** Arched stone label that turns out at the springing. */
function label(k: Kit, o: CourtLight) {
  const w = wide(o),
    j = o.jamb ?? 0.2,
    rise = o.rise ?? 0.26 * Math.min(w, 1.6),
    main: Arch = { half: w / 2, spring: o.h - rise, rise }
  k.at(o.x, o.sill, 0, 0, () => {
    const line = (g: number) => archLine(main, main.spring - 0.03, g, 4)
    moulding(k, [line(j + 0.1), line(j + 0.08), line(j)], [0, 0.1, 0.05], courtWorn)
    for (const s of both) k.box(s * (w / 2 + j + 0.13), main.spring - 0.05, 0.045, 0.2, 0.075, 0.13, courtWorn)
  })
}

/** Brick wall with the stone windows of the college. The openings in `more`
 * stay clear to their full depth. */
export function rangeWall(
  k: Kit,
  w: number,
  base: number,
  top: Vec2[],
  brick: string,
  lights: Bay[],
  more: Hole[] = []
) {
  wall(openLeaf(k, w, more), w, base, top, brick, [...lights.map(courtHole), ...more])
  for (const o of lights) {
    courtLight(k, o.arch ? { ...o, hood: 'none' } : o, brick)
    if (o.arch) label(k, o)
  }
}

/** Plinth of dark brick under a chamfered stone course. */
export function brickPlinth(k: Kit, w: number, base: number, gaps: Vec2[], top: number, brick: string) {
  let x = 0
  for (const [a, b] of [...gaps, [w, w]]) {
    if (a > x + 0.02) {
      k.box((x + a) / 2, (base + top - 0.1) / 2, -0.02, a - x, top - 0.1 - base, 0.16, brick)
      k.box((x + a) / 2, top - 0.055, -0.03, a - x, 0.12, 0.17, courtStone, 0.35)
    }
    x = b
  }
}

/** A string at the foot of the windows, which stand on it. */
export function sillString(k: Kit, w: number, y: number, lights: Bay[], more: Vec2[] = []) {
  const gaps = lights
    .map((o): Vec2 => [o.x - wide(o) / 2 - (o.jamb ?? 0.2), o.x + wide(o) / 2 + (o.jamb ?? 0.2)])
    .concat(more)
    .sort((a, b) => a[0] - b[0])
  courtString(k, w, y, gaps)
}

/** How far the stonework of a mouth reaches in. */
export const wayDeep = 0.55
export type Way = { x: number; half: number; spring: number; rise: number; deep?: number }
export const wayHole = ({ x, half, spring, rise }: Way, base: number, step: number): Hole => ({
  x,
  w: 2 * (half + 0.4),
  low: base,
  high: spring + rise + 0.4 + step,
})
/** Mouth of a passage under the range with a four-centred arch. */
export function passage(k: Kit, o: Way, base: number, step: number, brick: string, room: Room) {
  const { x, half, rise, deep = wayDeep } = o,
    spring = o.spring + step,
    arch: Arch = { half, spring, rise },
    at = (g: number) => archLine(arch, base, g, 5),
    outer = at(0.4)
  k.at(x, 0, 0, 0, () => {
    moulding(k, [outer, at(0.3), at(0.2), at(0.12), at(0)], [0.02, 0.05, -0.02, -0.06, -0.3], courtStone)
    moulding(k, [at(0), at(0)], [-0.3, -deep], 'portland:#a99c82')
    const top = (g: number) => archLine(arch, spring - 0.1, g, 5)
    moulding(k, [top(0.52), top(0.49), top(0.4)], [0, 0.11, 0.04], courtWorn)
    for (const s of both) {
      k.box(s * (half + 0.56), spring - 0.1, 0.05, 0.24, 0.1, 0.14, courtWorn)
      // Moulded foot of each jamb and the stones that bond into the brick.
      k.box(s * (half + 0.22), (base + 0.42 + step) / 2, -0.06, 0.44, 0.42 + step - base, 0.26, courtStone)
      for (let i = 0; i < 4; i++)
        k.box(s * (half + 0.47), step + 0.62 + i * 0.44, -0.045, 0.16, 0.22, 0.115, courtStone)
    }
    archBehind(k, arch, base, deep, room)
    // Worn stone threshold.
    k.box(
      0,
      (step - 0.02 + base) / 2,
      -deep / 2 + 0.04,
      2 * half,
      step - 0.02 - base,
      deep + 0.04,
      'flags:#b9b1a1'
    )
  })
  haunches(k, x, outer, spring + rise + 0.4, brick)
}

/** Square-headed doorway of the 19th century in a moulded stone frame. */
export const squareHole = (x: number, base: number, step: number, w = 1.1, h = 2.2): Hole => ({
  x,
  w: w + 0.44,
  low: base,
  high: step + h + 0.24,
})
export function squareDoor(
  k: Kit,
  x: number,
  base: number,
  step: number,
  { w = 1.1, h = 2.2, leaf = '#30383a' } = {}
) {
  k.at(x, step, 0, 0, () => {
    const line = (g: number): Vec2[] => [
      [-w / 2 - g, base - step],
      [-w / 2 - g, h + g],
      [w / 2 + g, h + g],
      [w / 2 + g, base - step],
    ]
    moulding(k, [line(0.22), line(0.14), line(0.07), line(0)], [0.03, 0.03, -0.05, -0.28], courtStone)
    k.box(0, h + 0.28, 0.05, w + 0.7, 0.1, 0.17, courtWorn)
    for (const s of both) k.box(s * (w / 2 + 0.3), h + 0.1, 0.045, 0.1, 0.34, 0.14, courtWorn)
    k.box(0, h / 2, -0.3, w, h, 0.05, leaf)
    // Glass in the upper half, panels below.
    for (const s of both) {
      k.box(s * w * 0.21, h * 0.68, -0.268, w * 0.32, h * 0.46, 0.015, 'glass:#39434a')
      k.box(s * w * 0.21, h * 0.24, -0.268, w * 0.32, h * 0.3, 0.02, '#3b4446')
    }
    for (const y of [0.56, 0.72]) k.box(0, h * y, -0.262, w * 0.78, 0.03, 0.03, leaf)
    k.ball(w * 0.4, 1.02, -0.24, 0.035, 0.035, 0.035, 'metal:#b9a36b')
    k.box(0, -0.07, 0.02, w + 0.3, 0.14, 0.7, 'portland:#b9ad96')
  })
}
