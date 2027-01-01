import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import { coat, panel, shaded } from '../homeFinish'
import { casement, frame } from '../orchardAsterParts'
import { pipe } from '../orchardFacades'
import { balcony, barge, boards, foyer, mullions, roofPlane } from '../orchardFoxgloveParts'
import type { Place } from '../placePainters'
import { sheet, walls, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import {
  centre,
  clear,
  east,
  end,
  front,
  garden,
  head,
  origin,
  rear,
  side,
  signs,
  west,
  yaw,
} from './plans/orchardFoxgloveNorth'

const buff = coat('gault:#d2ac7d')
const apricot = coat('render:#d9996c')
const red = coat('render:#c66c59')
const eaves = 8.815,
  top = 11.512
const timber = 'matte:#856447'

// The slate roof turns over each stair. Two raised verges meet at the
// hopper above the corner light, with a lower valley between them.
function roof(k: Kit, right: boolean) {
  const p = (x: number, y: number, z: number): P3 => [right ? 2 * centre - x : x, y, z]
  const h = eaves - 0.142,
    f = front + 0.211,
    a = side - 0.21,
    b = side + 8.347,
    t = end - 0.14
  const ridge = side + 4.066,
    apex = (front + rear) / 2
  const peak = p(ridge, top, apex)
  const tip = p(centre, top, apex)
  // Return both eaves into the entrance reveals. A continuous hip
  // would project through the taller stair and across its windows.
  const frontStop = p(7.209, h, f),
    sideStop = p(a, h, -5.866),
    corner = p(3.36, h, -2.015)
  roofPlane(k, [frontStop, p(centre, h, f), tip, peak])
  roofPlane(k, [p(centre, h, rear - 0.21), p(b, h, rear - 0.21), peak, tip])
  roofPlane(k, [p(a, h, t), sideStop, peak, p(ridge, top, t)])
  roofPlane(k, [p(b, h, rear - 0.21), p(b, h, t), p(ridge, top, t), peak])
  roofPlane(k, [corner, frontStop, peak])
  roofPlane(k, [corner, sideStop, peak])
  const gable = [p(a, h, t + 0.14), p(b, h, t + 0.14), p(ridge, top, t + 0.14)]
  sheet(k, right ? gable : gable.reverse(), buff.tint)
  const valley = p(side - 0.868, 9.903, front + 0.868)
  const frontTip = p(4.707, 11.707, front + 0.868),
    sideTip = p(side - 0.868, 11.707, -3.364)
  const shoulder = p(8.146, h, front + 0.868),
    returnEnd = p(side - 0.868, h, -6.801)
  const meet = p(4.707, 11.707, -3.364)
  roofPlane(k, [valley, frontTip, meet], true)
  roofPlane(k, [valley, meet, sideTip], true)
  roofPlane(k, [frontTip, shoulder, p(8.146, h, f), p(4.707, 11.707, apex)], true)
  roofPlane(k, [sideTip, returnEnd, p(a, h, -6.801), p(ridge, 11.707, -3.364)], true)
  barge(k, frontTip, valley)
  barge(k, valley, sideTip)
  barge(k, frontTip, shoulder)
  barge(k, sideTip, returnEnd)
  // The third gable faces along the clear opening, with a high timber
  // spandrel on each side of the centre line.
  const outer = p(centre - 3.3, h, front + 0.798),
    high = p(centre, 11.116, front + 0.798)
  roofPlane(k, [outer, high, p(centre, 11.116, apex), p(centre - 3.3, h, f)], true)
  barge(k, outer, high)
}

function tower(k: Kit, w: number, hand: number, westEnd: boolean) {
  const x = hand * (w / 2 - 0.843)
  panel(k, -w / 2, w / 2, 2.187, eaves, 0.021, apricot)
  sheet(
    k,
    [
      [-w / 2, eaves, 0.021],
      [w / 2, eaves, 0.021],
      [w / 2, hand > 0 ? 10.261 : 11.496, 0.021],
      [-w / 2, hand > 0 ? 11.496 : 10.261, 0.021],
    ],
    apricot.tint
  )
  if (!westEnd) boards(k, x, 1.703, 5.146, 1.179)
  else boards(k, x, 1.308, 5.146, 1.179, true)
  for (const y of [3.384, 6.737]) mullions(k, x, y, westEnd ? 1.149 : 1.674, 2.154, 2)
  pipe(k, hand * (w / 2 - 0.047), 9.836)
}
function wallRun(k: Kit, w: number, hand: number, returning: boolean) {
  const stripe = hand * (1.986 - w / 2)
  panel(k, stripe - 0.895, stripe + 0.908, 2.766, eaves - 0.132, 0.02, red)
  for (const y of [1.281, 4.362, 7.327]) {
    mullions(k, stripe, y, y < 2 ? 0.858 : 1.022, y < 2 ? 1.145 : 1.481)
    mullions(k, hand * (4.039 - w / 2), y, 0.762, 1.442, 1)
    if (!returning) mullions(k, hand * (6.655 - w / 2), y, 0.763, 1.427, 1)
  }
  pipe(k, hand * (4.683 - w / 2), eaves)
  if (returning) {
    const x = hand * (w / 2 - 2.164)
    casement(k, x, 1.183, 1.747, 2.15, 2, 'none')
    for (const y of [2.981, 5.986]) {
      casement(k, x, y + 1.081, 1.769, 2.151, 2, 'none')
      balcony(k, x, y, 2.574)
    }
  } else casement(k, hand * (w / 2 - 0.934), 1.235, 1.168, 2.158, 2, 'none')
}

// Leave the road mouth open. The floor and glazed balconies above are
// one continuous span between the two wings.
function bridge(k: Kit) {
  const d = front - rear
  k.at(centre, 0, front, 0, () => {
    k.box(0, (head + eaves) / 2, -d / 2, clear + 0.017, eaves - head, d, timber)
    k.box(0, head + 0.061, -d / 2, clear + 0.013, 0.124, d, 'render:#c8b08a')
    boards(k, 0, clear, 5.841, eaves - head)
    sheet(
      k,
      [
        [-clear / 2, eaves, 0.081],
        [clear / 2, eaves, 0.081],
        [0, 10.973, 0.081],
      ],
      timber
    )
    for (const y of [2.966, 5.975]) {
      for (const sign of [-1, 1]) {
        k.at(0, 0, 0.086, 0, () => casement(k, sign * 1.069, y + 1.045, 1.73, 2.103, 2, 'none'))
        k.at(0, 0, -d, Math.PI, () => mullions(k, sign * 1.079, y + 1.388, 1.172))
      }
      balcony(k, 0, y, clear + 0.817, true)
    }
  })
}
function home(k: Kit, site: Feature) {
  const right = site.id === 'w262206619',
    ring = right ? west : east
  k.at(origin[0], 0, origin[1], yaw, () => {
    roof(k, right)
    if (!right) bridge(k)
  })
  walls(
    k,
    site,
    eaves,
    ({ w }, base, index) => {
      const i = right ? (26 - index) % 14 : index
      const l = -w / 2,
        r = w / 2,
        hand = right ? -1 : 1
      panel(k, l, r, base, eaves, 0, i === 5 ? shaded(buff, 0.76) : buff)
      switch (i) {
        case 0:
          tower(k, w, -hand, right)
          break
        case 13:
          tower(k, w, hand, right)
          break
        case 1:
        case 3:
        case 10:
        case 12:
          panel(k, l, r, eaves, i === 1 || i === 12 ? 11.398 : 9.171, 0, apricot)
          break
        case 2:
        case 11:
          boards(k, 0, w, 5.763, 6.129)
          {
            const highLeft = i === 2 ? !right : right
            sheet(
              k,
              [
                [l, eaves, 0],
                [r, eaves, 0],
                [r, highLeft ? 9.137 : 11.375, 0],
                [l, highLeft ? 11.375 : 9.137, 0],
              ],
              timber
            )
          }
          foyer(k, w, i === 11, 1.638)
          for (const y of [3.942, 7.203]) k.at(0, 0, 0.083, 0, () => mullions(k, 0, y, 1.227, 1.642))
          break
        case 4:
        case 9:
          wallRun(k, w, i === 4 ? hand : -hand, i === 9)
          k.box(0, eaves - 0.133, 0.083, w, 0.155, 0.257, frame)
          break
        case 6:
        case 7:
          for (let j = 0; j < 3; j++)
            for (const y of [1.418, 4.483, 7.398]) mullions(k, ((j - 1) * w) / 3, y, j === 1 ? 0.733 : 1.114)
          pipe(k, w / 2 - 0.19, eaves)
      }
    },
    ring
  )
}
export default {
  homes: { w262206619: home, w262206621: home },
  *paint(k) {
    yield* paintYard(k, garden)
    for (const [p, angle] of signs)
      onGround(k, p, angle, () => {
        for (const s of [-1, 1]) k.box(s * 0.628, 0.324, 0, 0.064, 0.911, 0.068, frame)
        k.box(0, 0.676, 0, 1.262, 0.183, 0.057, frame)
        k.box(0, 0.676, 0.027, 1.154, 0.125, 0.059, '#ebe8dd')
      })
  },
} satisfies Place
