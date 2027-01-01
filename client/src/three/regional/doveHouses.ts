import type { Feature, Vec2 } from '../../geo'
import { panel } from '../blocks/botolphMasonry'
import { edge } from '../blocks/kestrelRiseFlats'
import { rigid, type Kit } from '../kit'
import { front, back } from './doveOpenings'
import { at, jamb, rearWall, type DoveHouse } from './dovePlots'
import { coat } from './homeFinish'
import { sheet } from './placeParts'
import { ploughWall } from './ploughmanHouses'
import { ploughRoof } from './ploughmanRoofs'
import { light, metal, store, wall } from './railwayLights'
import { opening, pipe } from './renardLights'

const buff = coat('gault:#d4ac76:#ddc8a8:0.48')
const sand = coat('gault:#d1ae83:#e0c9a8:0.472')

function shutter(k: Kit, w: number, h: number) {
  const door = opening(w / 2, w - 2 * jamb, 0.064, 2.245, 'door')
  wall(k, w, h, buff, [door], 1)
  panel(k, door.x, 1.141, -0.126, door.w, 2.186, 'metal:#dedddd', 0.667, 1.018)
  for (let j = 0; j < 16; j++)
    panel(k, door.x, 0.173 + j * 0.131, -0.118, door.w - 0.079, 0.013, 'metal:#aca9a3')
  for (const x of [jamb, w - jamb]) k.box(x, 1.128, -0.046, 0.054, 2.261, 0.164, 'metal:#aaa89e')
}

function parking(k: Kit, h: DoveHouse) {
  const { n, link, wide, eaves, ridge, front, rear, right } = h
  const [a, b, c, d] = link
  const high = wide ? 2.864 : eaves
  ploughRoof(k, link, high, wide ? 5.109 : ridge, false, 0)
  edge(k, a, b, (w) => {
    if (n === 1) {
      shutter(k, w, high)
      pipe(k, 0.155, high)
      return
    }
    const span = w - 2 * jamb,
      depth = front - rear
    const openingTop = h.soffit
    const o = opening(w / 2, span, -0.291, openingTop, 'passage')
    const upper = opening(w / 2, 1.444, 3.257, 4.848)
    wall(k, w, high, buff, wide ? [o] : [o, upper], n)
    // No. 3 looks open to the drive. The back wall and private
    // garden stay closed behind each parking space.
    const inner = depth - rearWall
    k.box(w / 2, openingTop + 0.044, -inner / 2, span, 0.088, inner, 'matte:#b7aea4')
    k.box(
      w / 2,
      1.027,
      -depth + rearWall / 2 + 0.009,
      span,
      2.901,
      rearWall - 0.018,
      'gault:#ab8658:#b99e78:0.469'
    )
    for (const x of [jamb / 2, w - jamb / 2])
      k.box(x, 0.953, -inner / 2 - 0.015, jamb, 2.669, inner - 0.031, 'gault:#b18c62:#bea17a:0.494')
    if (!wide) pipe(k, right ? w - 0.121 : 0.121, high)
  })
  edge(k, c, d, (w) => {
    if (n === 1) shutter(k, w, high)
    else wall(k, w, high, buff, wide ? [] : [opening(w / 2, 1.245, 3.456, 4.794)], n + 2)
  })
}

// The rear pitch of the street roof meets two smaller gables.
// Run each slate valley down to the eaves at the rear corner.
function wing(k: Kit, h: DoveHouse) {
  const {
    body: [, , c, d],
    rear,
    back,
    a,
    front,
    width,
    eaves,
    ridge,
  } = h
  const cap = 7.436
  const middle = a + width / 2
  const start = at(middle, rear + ((front - rear) * 0.5 * (cap - eaves)) / (ridge - eaves))
  const end = at(middle, back)
  for (const [i, q] of [d, c].entries()) {
    const r = at(a + width * i, rear)
    sheet(
      k,
      [
        [r[0], eaves, r[1]],
        [q[0], eaves, q[1]],
        [end[0], cap, end[1]],
        [start[0], cap, start[1]],
      ],
      'slate:#827c77'
    )
    k.rod(r[0], eaves - 0.035, r[1], q[0], eaves - 0.035, q[1], 0.076, metal, 7)
  }
  k.rod(start[0], cap + 0.022, start[1], end[0], cap + 0.022, end[1], 0.082, 'slate:#716966', 6)
}

export function doveHouse(k: Kit, h: DoveHouse) {
  const { n, main, body, right, wide, eaves, ridge } = h
  const brick = n > 7 ? sand : buff
  const [a, b, c, d] = main
  ploughRoof(k, main, eaves, ridge, false, wide ? 4 : 2)
  edge(k, a, b, () => front(k, h, brick))
  edge(k, body[2], body[3], () => back(k, h, brick))
  function end(w: number) {
    ploughWall(k, w, eaves, brick, [], n, ridge)
  }
  if (wide || right) edge(k, b, c, end)
  if (wide || !right) edge(k, d, a, end)
  if (!wide) {
    wing(k, h)
    const side = (w: number) => wall(k, w, eaves, brick, [], n)
    edge(k, c, body[2], side)
    edge(k, body[3], d, side)
  }
  if (wide) {
    // Nos. 1 and 3 share a continuous lower pitch. Both halves
    // meet at the same threshold between shutter and parking bay.
    // https://www.onthemarket.com/details/20818066/#/photos/1
    const joint = h.link[right ? 0 : 1]
    rigid(k, k.ground(...joint), () => parking(k, h))
  } else parking(k, h)
}

// Detached outbuildings behind the last two pairs. Retain the two
// different roof heights, without assigning a residential use.
export function garages(k: Kit, { points: p }: Feature, tall: boolean) {
  const top = tall ? 5.091 : 2.652,
    peak = tall ? 7.251 : 4.911
  const [a, b, c, d] = p
  ploughRoof(k, [b, c, d, a], top, peak, false, 0)
  edge(k, b, c, (w) => {
    const doors = [0.261, 0.739].map((t) => opening(w * t, w * 0.413, 0.042, 2.237, 'door'))
    // The garden photograph from No. 83 looks straight onto a
    // single tall opening breaking through the eaves of the studio.
    // https://images.portalimages.com/35351/30220856/brochure/s1/637417606865442237/d425a45d78eb59d9159e8b37af49c1530f2c0f25.pdf#page=4
    wall(k, w, top, sand, doors, 3)
    if (tall) {
      const x = w / 2
      const glass = opening(x, 1.53, 3.663, 6.088)
      k.at(0, 0, 0.318, 0, () => light(k, glass, 1, true))
      panel(k, x, 4.694, 0.291, 1.511, 0.073, metal)
      for (const dx of [-0.792, 0.792]) {
        k.box(x + dx, 4.874, 0.137, 0.086, 2.464, 0.328, metal)
        k.box(x + dx, 5.568, -0.848, 0.088, 1.132, 1.804, 'metal:#b3b8ba')
      }
      k.box(x, 6.134, -0.758, 1.865, 0.098, 2.276, 'metal:#929c9d')
      k.box(x, 3.644, 0.148, 1.704, 0.078, 0.365, 'metal:#b3b8ba')
    }
    for (const door of doors) store(k, door, true)
    pipe(k, w - 0.116, top)
  })
  edge(k, d, a, (w) => wall(k, w, top, sand, [], 3))
  const end = (x: Vec2, y: Vec2) => edge(k, x, y, (w) => ploughWall(k, w, top, sand, [], 2, peak))
  end(a, b)
  end(c, d)
}
