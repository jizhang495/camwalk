import { rigid, type Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { beside, blockPlans, type Opening } from './homeBlockPlan'
import { flat, panel, sheet } from './homeFinish'
import { toWorld } from './homePlan'
import { along } from './wallFrame'

// Logan’s Way, looking upstream from Riverside. David Smith, 14 September 2023.
// https://www.geograph.org.uk/photo/7659637
// Work in the actual recesses of the street model. Its five horizontal door
// sections form the backing and leave their edges visible between the lights.
const steel = 'metal:#bfcccf'
const white = 'enamel:#e6e8e6'
const dark = 'enamel:#2c373e'
const oak = '#573921'
const frost = 'glass:#9eb9bc'

function boatDoor(k: Kit, { x, w, deep, top }: Opening, foot: number, workshop: boolean) {
  const z = -deep + 0.019
  const pitch = (w - 0.12) / 3
  for (let i = 0; i < 3; i++) {
    const at = x + (i - 1) * pitch
    for (let row = 0; row < 5; row++) {
      const y = foot + (row * top) / 5
      // The lower lights catch the pale apron. The head is under the deck.
      const tint = row === 0 ? '#788589' : row < 3 ? '#516472' : '#3c4b56'
      panel(
        k,
        at - pitch / 2 + 0.047,
        at + pitch / 2 - 0.047,
        y + 0.06,
        y + top / 5 - 0.03,
        z,
        flat('glass:' + tint),
        0,
        1.06,
        0.78
      )
    }
  }
  for (let j = 0; j <= 3; j++) {
    const outer = j === 0 || j === 3
    k.box(
      x + (j - 1.5) * pitch,
      foot + top / 2,
      z + 0.018,
      outer ? 0.11 : 0.066,
      top,
      0.075,
      outer ? dark : 'metal:#66737a'
    )
  }
  k.box(x, foot + top - 0.057, z + 0.021, w, 0.114, 0.088, dark)
  k.box(x, foot + top * 0.42, z + 0.055, 0.59, 0.078, 0.072, white)
  if (workshop) {
    // The drain runs down the right pier, outside the workshop opening.
    const right = x + w / 2 + 0.17
    k.rod(right, foot - 0.14, 0.09, right, 3.43, 0.09, 0.068, white, 8)
    for (const y of [foot + 0.52, foot + 1.94, 3.18]) k.box(right, y, 0.075, 0.16, 0.046, 0.18, steel)
    return
  }
  // Shield shapes and rims only. The individual arms are indistinct at this distance.
  const y = foot + top + 0.34
  k.box(x, y, 0.038, 0.52, 0.56, 0.076, white)
  sheet(k, x - 0.215, x + 0.215, y - 0.05, y + 0.23, 0.081, '#383938')
  k.tri([x - 0.215, y - 0.05, 0.081], [x, y - 0.236, 0.081], [x + 0.215, y - 0.05, 0.081], '#383938')
}

// The sill, two long clubroom openings and short workshop light belong to
// the block. Stop the oak joints at the real heads, even on the taller fold.
function boards(k: Kit, lights: Opening[], w: number, deck: number, ceiling: number) {
  for (const { x, w: width, top, low, deep } of lights) {
    // The shared bay grid joins the two clubroom lights over pairs of
    // doors. Their left jambs have a batten screen inside the bay.
    const left = x - width / 2
    if (width > 4) {
      for (let j = 0; j < 8; j++)
        k.box(
          left + (j + 0.5) * 0.19,
          (low + top) / 2,
          -0.012,
          0.163,
          top - low,
          0.113,
          j % 3 ? '#694830' : '#735438'
        )
    }
    k.box(x, top - 0.73, 0.037 - deep, width, 0.084, 0.08, dark)
  }
  const count = Math.round(w / 0.18)
  for (let i = 1; i < count; i++) {
    const x = (w * i) / count
    const bottom = lights.find((o) => Math.abs(o.x - x) < o.w / 2 + 0.015)?.top ?? deck + 0.12
    sheet(k, x - 0.011, x + 0.011, bottom, ceiling, 0.014, '#3e2a1d')
    if (i % 5 === 1 && !lights.some((o) => Math.abs(o.x - x - 0.08) < o.w / 2 + 0.08))
      sheet(k, x + 0.012, x + 0.148, bottom, ceiling, 0.012, '#735438')
  }
  for (const x of [2.22, 12.44, 22.24, 28.1]) {
    k.box(x, deck + 1.85, 0.086, 0.19, 0.28, 0.16, dark)
    k.box(x, deck + 1.77, 0.17, 0.15, 0.051, 0.023, white)
  }
}

function gallery(k: Kit, w: number, y: number, roof: number) {
  const corner = w * 0.777
  const front = 1.16,
    end = 2.16
  for (const [left, right, out] of [
    [0, corner, front],
    [corner, w, end],
  ]) {
    const x = (left + right) / 2,
      span = right - left
    k.box(x, y - 0.12, out / 2, span, 0.24, out, steel)
    k.box(x, y - 0.085, out + 0.022, span, 0.22, 0.074, white)
    k.box(x, y + 0.09, out - 0.04, span, 0.125, 0.079, steel)
    k.box(x, y + 1.08, out - 0.04, span, 0.058, 0.064, white)
    const panes = Math.ceil(span / 1.38)
    for (let j = 0; j <= panes; j++) {
      const post = left + (span * j) / panes
      k.box(post, y + 0.535, out - 0.04, 0.032, 1.07, 0.05, steel)
      if (j === panes) continue
      // Leave the silver shoe and cap clear of the etched blue-green glass.
      const a = post + 0.012,
        b = post + span / panes - 0.012
      const glass = flat(j % 3 === 1 ? 'glass:#a8bfbd' : frost)
      panel(k, a, b, y + 0.15, y + 0.42, out - 0.026, glass, 0, 0.7, 1.3)
      panel(k, a, b, y + 0.42, y + 1.053, out - 0.026, glass, 0, 1.3, 0.75)
    }
    k.at(right, y, out - 0.054, Math.PI, () => sheet(k, 0, span, 0.15, 1.053, 0, frost))
  }
  for (const [x, start, stop] of [
    [0.03, 0, front],
    [corner, front, end],
    [w - 0.03, 0, end],
  ]) {
    const z = (start + stop) / 2 - 0.04
    k.box(x, y + 0.535, z, 0.03, 1.07, stop - start, frost)
    k.box(x, y + 1.08, z, 0.06, 0.046, stop - start, white)
  }

  // The balcony steps out at the workshop, but the zinc leading edge
  // runs straight across the roof. Fall from the measured high fold.
  const width = w + 0.94,
    mid = width / 2
  k.box(mid, roof - 0.365, 0.746, width, 0.31, 1.54, oak, 0.17)
  k.box(mid, roof - 0.187, 0.776, width, 0.05, 1.54, 'metal:#70797c', 0.17)
  k.box(mid, roof - 0.55, 1.54, width, 0.22, 0.11, white)
  k.box(mid, roof - 0.35, 1.54, width, 0.19, 0.14, 'metal:#5e676d')
  // Fine horizontal solar screen, hung on the four main bays only.
  const left = 1.04,
    z = front - 0.17,
    ceiling = roof - 0.55
  for (let j = 0; j <= 4; j++) {
    const x = left + ((corner - left) * j) / 4
    k.box(x, (y + ceiling) / 2, z, 0.085, ceiling - y, 0.104, white)
    k.box(x, y - 0.33, z, 0.11, 0.19, 0.19, white)
    if (j === 4) continue
    for (const r of [1 / 3, 2 / 3])
      k.box(x + ((corner - left) * r) / 4, ceiling - 1.12, z - 0.042, 0.032, 2.24, 0.04, steel)
  }
  for (let i = 0; i < 10; i++)
    k.box((left + corner) / 2, ceiling - 0.15 - i * 0.227, z - 0.098, corner - left, 0.054, 0.118, oak, -0.2)

  const x = w - 1.17
  k.box(x, y + 0.87, 1.07, 0.19, 1.74, 0.21, oak)
  for (const to of [x - 1.09, x + 1.09]) k.rod(x, y + 1.73, 1.07, to, ceiling, 1.07, 0.064, white, 6)
}

export function combinedBoathouse(k: Kit) {
  const hall = blockPlans.get('w14022162')!
  const main = hall.volumes[0]
  const front = main.walls.find((wall) => wall.source.includes(0))!
  const deck = main.floors[1],
    roof = main.options.bars![0].ridge!
  const a = toWorld(hall.frame, front.p),
    b = toWorld(hall.frame, front.q)
  rigid(k, hall.datum, () =>
    along(k, a, b, (w) => {
      const doors = front.openings.filter((o) => o.letter === 'G')
      for (const o of doors) {
        const p = toWorld(hall.frame, beside(front, o.x, 0.4))
        const foot = walkHeight(...p) - hall.datum + 0.06
        boatDoor(k, o, foot, o === doors.at(-1))
      }
      boards(
        k,
        front.openings.filter((o) => o.letter === 'X'),
        w,
        deck,
        roof - 0.4
      )
      gallery(k, w, deck, roof)
    })
  )
}
