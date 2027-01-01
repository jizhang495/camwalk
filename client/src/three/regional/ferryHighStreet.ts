import { rigid, type Kit } from '../kit'
import { coat, roof, slope, stack, wall, white, type Light, type Look } from './defrevilleParts'
import { door, opening, pipe } from './gwydirParts'
import { panel } from './homeFinish'
import { cuts, depth, eaves, ridge, slate, wings, wingDepth, rowPoint, rowYaw } from './places/plans/ferryLane'

// The TL4555 returns drop from 5.5 m to just over 4.2 m
// behind the row. Two wings meet along one party wall.
export function highStreetRoof(k: Kit, i: number, look: Look) {
  const width = cuts[i + 1] - cuts[i]
  const [l, r] = wings[i],
    rear = depth + wingDepth
  const start = l === 0 ? width : l,
    end = l === 0 ? r : 0
  const x = (start - end) / 2
  wall(k, [start, depth], [end, depth], eaves, look, {
    lights: [
      { x, w: 0.845, low: 0.986, top: 2.441 },
      { x, w: 0.832, low: 3.659, top: 5.039 },
    ],
  })
  const cover = coat(slate)
  roof(k, {
    u: [0, width],
    v: [0, depth],
    along: 'u',
    eaves,
    ridge,
    ends: ['plain', i === 2 ? 'gable' : 'plain'],
    over: 0.134,
    verge: 0.089,
    cover,
    board: look.stone,
  })
  const high = eaves - 0.061,
    low = 4.223
  wall(
    k,
    [l, rear],
    [l, depth],
    [
      [0, low],
      [wingDepth, high],
    ],
    look
  )
  wall(
    k,
    [r, depth],
    [r, rear],
    [
      [0, high],
      [wingDepth, low],
    ],
    look
  )
  wall(k, [r, rear], [l, rear], low, look, {
    lights: [
      { x: (r - l) / 2, w: 0.941, low: 1.019, top: 2.29 },
      { x: (r - l) / 2, w: 0.819, low: 3.04, top: 3.849 },
    ],
  })
  slope(
    k,
    [
      [l, high, -depth],
      [r, high, -depth],
      [r, low, -rear],
      [l, low, -rear],
    ],
    cover
  )
  k.box((l + r) / 2, low - 0.059, -rear - 0.036, r - l, 0.117, 0.112, '#3b3836')
}

// The frontage next to the club is pale gault with narrow red window
// surrounds. The downpipe separates two colours of cornice and lintel.
// https://www.rightmove.co.uk/house-prices/details/6edd2b77-516d-4c76-a38f-f9487e4a291c
function shapedTrim(k: Kit, x: number, y: number, tint: string) {
  // Two shallow scallops cut into the underside of the lintel.
  for (const sign of [-1, 1]) {
    const centre = x + sign * 0.181
    k.box(centre, y - 0.016, 0.092, 0.157, 0.038, 0.052, tint)
    for (const end of [-1, 1])
      k.box(centre + end * 0.114, y - 0.033, 0.092, 0.095, 0.04, 0.052, tint, 0, 0, -end * 0.431)
  }
}
export function highStreetPair(k: Kit, mint: boolean) {
  const left = mint ? cuts[2] : cuts[1],
    right = mint ? cuts[3] : cuts[2],
    w = right - left
  const lintel = mint ? '#eee8e2' : '#c7ae8c'
  const look: Look = {
    brick: coat(mint ? 'gault:#a38d6e' : 'gault:#99866c'),
    red: coat('brick:#954d3e:#aa836a:.65'),
    stone: white,
  }
  const facing = mint ? w - 1.054 : 0.723
  const front = opening(facing, mint ? 0.931 : 0.855, 0.125, 2.643, 0.136)
  const windows: Light[] = [
    { x: mint ? 1.174 : w - 1.946, w: 1.081, low: 0.864, top: 2.635, panes: [3, 2], head: 'none' },
    { x: mint ? 0.978 : 1.128, w: 0.864, low: 3.719, top: 5.267, panes: [3, 2], head: 'none' },
    { x: mint ? w - 1.532 : w - 1.591, w: 0.881, low: 3.719, top: 5.267, panes: [3, 2], head: 'none' },
  ]
  const [x, z] = rowPoint(left, 0)
  rigid(k, k.ground(...rowPoint(cuts[2], 0)), () => k.at(x, 0, z, rowYaw, paint))
  function paint() {
    wall(k, [0, 0], [w, 0], eaves, look, {
      lights: [...windows, { ...front, panes: 'open' }],
      more: () => {
        for (const o of [...windows, front]) {
          for (const s of [-1, 1]) {
            const side = o.x + s * (o.w / 2 + 0.106)
            panel(k, side - 0.106, side + 0.106, o.low, o.top, 0.009, look.red, left)
          }
          if (o.low < 1) {
            k.box(o.x, o.top + 0.121, 0.038, o.w + 0.543, 0.258, 0.106, lintel)
            shapedTrim(k, o.x, o.top, lintel)
          } else if (mint) {
            k.box(o.x, o.low - 0.083, 0.057, o.w + 0.431, 0.074, 0.204, white)
            k.box(o.x, o.low - 0.146, 0.042, o.w + 0.261, 0.069, 0.192, white)
          }
        }
        door(k, front, {
          kind: 'panels',
          paint: mint ? '#bbd0c5' : '#2a5843',
          frame: mint ? white : '#254838',
          over: 0.341,
        })
        if (mint) {
          k.box(facing, 1.096, -0.075, 0.29, 0.075, 0.027, 'metal:#756032')
          k.cyl(facing, 1.879, -0.069, 0.057, 0.053, 0.037, 'metal:#95773b', 7, Math.PI / 2)
          pipe(k, 0.028, 0.081, eaves, 0.089, '#d8d6cc', 0.041)
        } else k.box(w - 0.277, 0.343, 0.083, 0.213, 0.298, 0.194, 'metal:#5e5750')
        k.box(w / 2, eaves - 0.235, 0.036, w - 0.119, 0.246, 0.148, lintel)
        k.box(w / 2, eaves - 0.367, 0.092, w - 0.169, 0.059, 0.112, mint ? white : '#374634')
      },
    })
    highStreetRoof(k, mint ? 2 : 1, look)
    if (mint) {
      wall(
        k,
        [w, 0],
        [w, depth],
        [
          [0, eaves],
          [depth / 2, ridge],
          [depth, eaves],
        ],
        look
      )
      stack(k, {
        u: [-0.463, 0.253],
        v: [depth / 2 - 0.677, depth / 2 + 0.677],
        top: ridge + 1.575,
        foot: ridge - 0.654,
        brick: look.brick,
        red: look.red,
        bands: [ridge + 0.92],
        pots: 2,
        rows: 2,
        high: 0.298,
        flare: 0.102,
      })
    }
  }
}
