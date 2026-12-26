import type { Vec2 } from '../../geo'
import { rigid, type Kit } from '../kit'
import { foliage, leafCard, leafyShrub, type Foliage } from '../plants'
import type { Point } from './homeFinish'
import { homePlans, type HomePlan } from './homePlan'
import { openings } from './suburbanHome'

// What stands and grows on the fronts of the homes of Sturton Street, for its three places.

export type Rect = [x0: number, x1: number, y0: number, y1: number]
/** Work on the front of a home: X from its left end, Z out over the pavement. */
export function front(k: Kit, id: string, paint: (plan: HomePlan, holes: Rect[]) => void) {
  const plan = homePlans.get(id)![0]
  const { frame, main, datum } = plan
  const wall = main.edges.find((e) => e.face === 'front')!
  const holes = openings(plan, main, wall).map(
    ({ x, w, low, top }): Rect => [x - w / 2 - 0.08, x + w / 2 + 0.08, low - 0.12, top + 0.1]
  )
  rigid(k, datum, () => k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => paint(plan, holes)))
}
/** Uneven edge of a climber. */
export const wave = (x: number, seed: number) =>
  0.26 * Math.sin(x * 2.3 + seed) + 0.17 * Math.sin(x * 5.9 + seed * 2)

export const leaf = foliage('#5d7a3a')
/** Box on the sill of a window, with flowers in it if they are given. */
export function flowers(k: Kit, [l, r, low]: Rect, bloom: Foliage | undefined, box = '#3a332d') {
  const x = (l + r) / 2,
    w = r - l - 0.12
  k.box(x, low + 0.2, 0.14, w, 0.17, 0.17, box)
  if (bloom)
    for (const s of [-0.26, 0.26])
      leafyShrub(
        k,
        [x + s * w, low + 0.25, 0.15],
        w * 0.55,
        0.26,
        { ...bloom, core: leaf.core },
        { size: 0.17, cards: 26, seed: x + s }
      )
}

/** Lettering in several lines on the name stone of a home. */
export function named(k: Kit, id: string, words: string[]) {
  front(k, id, ({ options, side, wide }) => {
    const [at, y, w = 0.5, h = 0.3] = options.plaque!
    const step = (h - 0.08) / words.length
    words.forEach((word, i) =>
      k.sign(
        side > 0 ? wide * (1 - at) : wide * at,
        y + h / 2 - 0.04 - (i + 0.5) * step,
        0.041,
        w - 0.09,
        step,
        word,
        '#cdc3ab',
        '#5d5443',
        0,
        { border: false, height: 0.74, pixelsPerMetre: 420 }
      )
    )
  })
}

/**
 * Round mass of leaves, seen from its front. `size` gives its half width, height and depth. Loose shoots
 * hang over it. A clipped shrub has short ones, which stand out evenly.
 */
export function thicket(
  k: Kit,
  [x, y, z]: Point,
  size: Point,
  { core, tints, light = 1 }: Foliage,
  {
    cards,
    seed = 0,
    shoots = 0.5,
    clipped = false,
  }: { cards: number; seed?: number; shoots?: number; clipped?: boolean }
) {
  const [a, b, c] = size
  k.ball(x, y, z, a * 0.8, b * 0.8, c * 0.8, core)
  for (let i = 0; i < cards; i++) {
    // Even over the ball. The wall hides its back.
    const v = 1 - (2 * (i + 0.5)) / cards,
      turn = seed + i * 2.39996,
      n: Point = [Math.sqrt(1 - v * v) * Math.cos(turn), v, Math.sqrt(1 - v * v) * Math.sin(turn)]
    if (n[2] < -0.45) continue
    const swing = (((i * 0.7549) % 1) - 0.5) * 1.7,
      reach = shoots * (0.8 + 0.45 * ((i * 0.5698) % 1)),
      hang = clipped ? 0 : 1
    // Shoots leave the mass and hang over.
    const stem: Point = [
        n[0] * 0.55 + swing * 0.6,
        n[1] * 0.55 + 0.35 - 0.65 * hang,
        n[2] * 0.45 + 0.18 * hang,
      ],
      side: Point = [
        n[1] * stem[2] - n[2] * stem[1],
        n[2] * stem[0] - n[0] * stem[2],
        n[0] * stem[1] - n[1] * stem[0],
      ],
      half = (0.2 * reach) / Math.max(0.2, Math.hypot(...side)),
      shade = light * (0.72 + 0.3 * v)
    leafCard(
      k,
      (across, along) => [
        x + n[0] * a * 0.86 + stem[0] * reach * (along - 0.25) + side[0] * half * across,
        y + n[1] * b * 0.86 + stem[1] * reach * (along - 0.25) + side[1] * half * across,
        z + n[2] * c * 0.86 + stem[2] * reach * (along - 0.25) + side[2] * half * across,
      ],
      tints[i % tints.length],
      [0.6 * shade, 1.1 * shade] as Vec2
    )
  }
}
