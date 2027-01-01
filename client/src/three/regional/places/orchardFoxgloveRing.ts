import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import { coat, panel, shaded } from '../homeFinish'
import { balustrade } from '../homeModern'
import { casement, frame } from '../orchardAsterParts'
import { carport, door, garageDoor, pipe, slate, stock } from '../orchardFacades'
import { bentRoof } from '../orchardSweetpeaBends'
import type { Place } from '../placePainters'
import { lampColumn, pitched, sheet, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import {
  bridgeDepth,
  bridgeWidth,
  depth,
  garden,
  head,
  hood,
  jamb,
  lamps,
  opening,
  plots,
  step,
  stop,
} from './plans/orchardFoxgloveRing'

const white = 'enamel:#e4dfd6',
  blue = 'enamel:#334a65'
const eaves = 8.215,
  ridge = 11.478
const brick = coat('gault:#dec79e')
const inner = shaded(brick, 0.8)
const cream = coat('render:#eddbbc')

// Three parts to the entrance bay. Its two piers return to the door
// and the first-floor window is directly under the terrace balustrade.
function porch(k: Kit, x: number, base: number) {
  const top = 5.48
  k.at(x, 0, 0, 0, () => {
    for (const sign of [-1, 1]) {
      const [a, b] = sign === 1 ? [opening, jamb] : [-jamb, -opening]
      panel(k, a, b, base, head, hood, brick)
      k.at(sign * jamb, 0, hood / 2, (sign * Math.PI) / 2, () =>
        panel(k, -hood / 2, hood / 2, base, top, 0, brick)
      )
      k.at(sign * opening, 0, (hood + step) / 2, (-sign * Math.PI) / 2, () =>
        panel(k, (step - hood) / 2, (hood - step) / 2, base, head, 0, inner)
      )
    }
    panel(k, -jamb, jamb, head, top, hood, brick)
    panel(k, -opening, opening, base, head, step, inner)
    k.box(0, head + 0.039, (hood + step) / 2, 2 * opening + 0.028, 0.078, hood - step + 0.029, '#9a8664')
    k.box(0, head, 0.984, 1.473, 0.07, 0.112, white)
    k.at(0, 0, step, 0, () => door(k, 0, 'enamel:#20312c', 'single', false))
    k.at(0, 0, hood, 0, () => casement(k, 0, 4.101, 0.947, 1.222, 2, 'none'))
    k.box(0, top + 0.027, hood / 2, 2 * jamb + 0.128, 0.115, hood + 0.122, white)
    casement(k, 0, 6.604, 1.391, 2.112, 2, 'none')
    balustrade(k, -0.955, 0.955, top + 0.081, hood - 0.072, 'glass:#53575d', 0.987)
    for (const side of [-1, 1]) k.box(side * 0.954, top + 1.069, hood / 2, 0.047, 0.055, hood - 0.063, frame)
  })
}

// At Nos. 34 and 36 a cross gable rises out of the common front slope.
function gable(k: Kit, w: number) {
  const half = w / 2,
    tip = 10.735,
    reach = ((depth / 2) * (tip - eaves)) / (ridge - eaves)
  sheet(
    k,
    [
      [-half, eaves, 0.051],
      [half, eaves, 0.051],
      [0, tip, 0.051],
    ],
    cream.tint
  )
  for (const s of [-1, 1]) {
    const a = s * (half + 0.152),
      y = eaves - 0.077
    const front: [number, number, number] = [0, tip + 0.128, 0.218]
    const back: [number, number, number] = [0, tip + 0.128, -reach - 0.162]
    const corner: [number, number, number] = [a, y, 0.218]
    sheet(k, s === 1 ? [corner, back, front] : [front, back, corner], slate)
    k.rod(...corner, ...front, 0.14, white, 4)
  }
}
function parking(k: Kit, base: number, hand: number) {
  const h = 2.34,
    half = bridgeWidth / 2,
    d = bridgeDepth / 2
  const upper = coat('render:#b96850')
  const lip = 0.149
  k.box(0, 4.039, -d, bridgeWidth, 3.398, bridgeDepth, upper.tint)
  pitchedBridge(k, hand)
  for (const u of [-half + lip, 0, half - lip])
    k.box(u, (h + base) / 2, -d, 2 * lip, h - base, 2 * d, brick.tint)
  for (const sign of [-1, 1]) {
    const x = (sign * (half - lip)) / 2,
      w = half - 2 * lip
    carport(k, x - w / 2, x + w / 2, base, h, d * 2, brick)
    // Locked folding gates behind the lintel. The space above remains open
    // to the shadow of the soffit and back wall.
    for (let j = -9; j <= 9; j++)
      k.box(x + (w * j) / 20, 1.019, -0.105, j === 0 ? 0.064 : 0.021, 2.026, 0.034, frame)
    for (const y of [0.156, 1.821, 2.008]) k.box(x, y, -0.103, w, 0.039, 0.052, frame)
    k.box(x, h + 0.034, 0.027, w + 0.051, 0.084, 0.126, white)
    casement(k, sign * 1.863, 4.493, 0.687, 1.346, 1)
  }
  casement(k, 0, 4.063, 1.363, 2.075, 2)
  balustrade(k, -0.95, 0.95, 2.993, 0.328, 'glass:#434548', 1.078)
  k.at(0, 0, -bridgeDepth, Math.PI, () => casement(k, 0, 4.118, 1.44, 1.217))
  pipe(k, hand * (half - 0.135), 5.579)
}
function pitchedBridge(k: Kit, hand: number) {
  k.at(0, 0, -bridgeDepth / 2, 0, () =>
    pitched(k, {
      w: bridgeWidth / 2,
      d: bridgeDepth / 2,
      eaves: 5.743,
      ridge: 7.623,
      hips: hand === 1 ? [0, 2.893] : [2.893, 0],
      finish: slate,
      wall: 'render:#b96850',
      over: 0.191,
    })
  )
}
function garage(k: Kit, w: number, hand: number, base: number) {
  k.box(0, (2.438 + base) / 2, -2.66, w, 2.438 - base, 5.32, stock.tint)
  k.at(0, 0, -2.66, 0, () =>
    pitched(k, {
      w: w / 2,
      d: 2.66,
      eaves: 2.438,
      ridge: 3.87,
      finish: slate,
      wall: stock.tint,
      over: 0.119,
      verge: 0.023,
    })
  )
  garageDoor(k, -hand * (w / 2 - 1.633), 2.397, 'enamel:#706f69')
}
function home(k: Kit, site: Feature) {
  const { shell, hand, gable: cross, end, garageWidth } = plots[site.id]
  const left = cross ? hand < 0 : hand > 0
  bentRoof(k, shell, eaves, ridge, cream.tint, slate, end || cross ? (left ? 'left' : 'right') : undefined)
  walls(
    k,
    site,
    eaves,
    ({ w }, base, i) => {
      const l = -w / 2,
        r = w / 2
      if (i === 1 || i === 3) {
        if (!(end || cross) || i !== (left ? 3 : 1)) return
        panel(k, l, r, base, 2.237, 0, brick)
        panel(k, l, r, 2.237, eaves, 0, cream)
        return
      }
      panel(k, l, r, base, 2.237, 0, brick)
      panel(k, l, r, 2.237, eaves, 0, cream)
      if (!cross || i !== 0) {
        k.box(0, eaves - 0.093, 0.075, w, 0.144, 0.176, white)
        k.box(0, eaves - 0.012, 0.167, w, 0.073, 0.138, frame)
      }
      if (i === 2) {
        for (const y of [4.12, 6.93]) {
          casement(k, hand * 0.996, y, 1.156, 1.112)
          casement(k, -hand * 0.996, y, 0.91, 1.107, 1)
        }
        casement(k, hand * 0.876, 1.141, 1.724, 2.086)
        casement(k, -hand * 1.131, 1.48, 1.013, 1.142)
        pipe(k, r - 0.14, eaves)
        return
      }
      if (cross) gable(k, w)
      const x = -hand * 1.133
      casement(k, x, 1.474, 0.978, 1.053)
      casement(k, x, 4.076, 0.611, 1.131, 1)
      casement(k, x, 7.373, 0.576, 0.607, 1, 'none')
      porch(k, hand * 0.843, base)
      pipe(k, l + 0.159, eaves)
      if ((cross || end) && !left) pipe(k, r - 0.138, eaves)
      const stack = hand * 0.506
      k.box(stack, 11.423, -depth / 2, 0.544, 1.104, 0.591, 'render:#c9b597')
      k.box(stack, 11.982, -depth / 2, 0.643, 0.091, 0.691, 'castConcrete:#a59c86')
      if (cross) k.at((hand * (w + bridgeWidth)) / 2, 0, 0, 0, () => parking(k, base, hand))
      if (end) k.at((-hand * (w + garageWidth)) / 2, 0, 0, 0, () => garage(k, garageWidth, hand, base))
    },
    shell
  )
}
export default {
  homes: Object.fromEntries(Object.keys(plots).map((id) => [id, home])),
  *paint(k) {
    yield* paintYard(k, garden)
    for (const [at, yaw] of lamps) {
      lampColumn(k, ...at, yaw, 7.461, blue)
      onGround(k, at, yaw, () => {
        k.box(0, 3.026, 0.089, 0.323, 0.397, 0.056, 'enamel:#cfa33b')
        k.box(0, 3.078, 0.124, 0.283, 0.144, 0.023, white)
      })
    }
    onGround(k, stop, -1.424, () => {
      k.box(0, 1.732, 0, 0.113, 3.682, 0.12, blue)
      k.box(0, 0.672, 0, 0.168, 1.413, 0.171, blue)
      k.box(0, 3.191, 0, 0.127, 0.443, 0.698, white)
      for (const s of [-1, 1]) {
        k.box(s * 0.067, 3.342, 0, 0.054, 0.116, 0.71, blue)
        k.box(s * 0.067, 3.132, 0, 0.048, 0.082, 0.581, 'enamel:#bf6140')
      }
    })
  },
} satisfies Place
