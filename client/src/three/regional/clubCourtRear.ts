import { rigid, type Kit } from '../kit'
import { brickHead, coat, roof, slope, wall, type Light, type Look } from './defrevilleParts'
import { door, opening, pipe, sash, type Opening } from './gwydirParts'
import {
  courtBlock,
  stairLeft as a,
  stairRight as b,
  yardAt,
  yardOrigin,
  yardYaw,
} from './places/plans/chestertonClubCourt'

// Beyond the drive the same red stock runs up to a much lower gutter.
// The steep tiled apron and five roof lights conceal the upper floor.
// https://www.rightmove.co.uk/house-prices/details/5aa2255a-9239-4e60-b37a-703cfc04c334
const { left: l, right: r, front: f, rear: d } = courtBlock
const tile = coat('concrete:#59544f')
const dark = '#342f31'
const concrete = 'castConcrete:#978e83'
const eaves = 3.115
const fold = 5.365
const ridge = 6.39
const apron = 1.739
const angle = -Math.atan2(apron, fold - eaves)

function rooflight(k: Kit, x: number, back: boolean) {
  const side = back ? -1 : 1
  const pitch = angle * side
  const run = 1.153
  const y = eaves + (fold - eaves) * (run / apron),
    z = back ? -d + run : -f - run
  k.box(x, y, z, 0.941, 1.384, 0.106, 'metal:#353e43', pitch)
  k.box(
    x,
    y - Math.sin(angle) * 0.059,
    z + side * Math.cos(angle) * 0.059,
    0.787,
    1.214,
    0.021,
    'glass:#a2b4be',
    pitch
  )
}

function foldedRoof(k: Kit, start: number, end: number, back: boolean) {
  const sign = back ? -1 : 1
  const z = back ? -d : -f
  const edge = z + sign * 0.137
  const high = z - sign * apron
  const low = eaves - (0.137 * (fold - eaves)) / apron
  slope(
    k,
    [
      [start, low, edge],
      [end, low, edge],
      [end, fold, high],
      [start, fold, high],
    ],
    tile
  )
  k.box((start + end) / 2, low - 0.041, edge, end - start, 0.104, 0.104, dark)
}

function privateStair(k: Kit, look: Look) {
  const landing = 2.771,
    top = 5.487,
    w = b - a
  const inside = a + 0.282,
    rail = inside + 1.177
  for (const x of [a, b - 0.282]) {
    wall(k, [x, f], [x + 0.282, f], top, look)
    wall(k, [x, 3.812], [x, f], top, look)
    wall(k, [x + 0.282, f], [x + 0.282, 3.812], top, look)
  }
  k.box((a + b) / 2, top - 0.054, -2.139, w - 0.55, 0.122, 3.464, 'render:#b9aea2')
  // The covered path runs past the stair to the lower front door.
  k.box((a + b) / 2, -0.057, -2.088, w - 0.541, 0.212, 3.471, 'castConcrete:#686864')
  for (let i = 0; i < 5; i++)
    k.box((rail + b - 0.282) / 2, 0.052, -0.983 - i * 0.61, b - 0.282 - rail, 0.007, 0.019, '#3f3e3b')
  k.cyl(rail, top - 0.127, -1.372, 0.094, 0.094, 0.043, '!#fff0c3', 9)
  const doors = [0, landing].map((h) => opening(rail - a + 0.495, h ? 0.824 : 0.864, h + 0.081, h + 2.226))
  wall(k, [a, 3.813], [b, 3.813], top, look, {
    lights: doors.map((o) => ({ ...o, panes: 'open' })),
    more: () => {
      for (const o of doors) {
        door(k, o, { kind: 'plain', paint: '#bebabd', frame: dark })
        k.box(o.x, o.low + 1, -0.057, 0.28, 0.048, 0.023, 'metal:#746960')
        k.cyl(o.x, o.low + 1.517, -0.052, 0.016, 0.016, 0.022, dark, 6, Math.PI / 2)
      }
    },
  })
  // The stair is visible from the drive. Neither landing leads to a public room.
  const run = 0.226,
    rise = landing / 14
  for (let i = 0; i < 14; i++) {
    const h = rise * (i + 1)
    k.box((inside + rail) / 2, h / 2, 0.151 - run * (i + 0.5), rail - inside, h, run + 0.001, concrete)
  }
  k.box((a + b) / 2, landing - 0.083, -3.408, w - 0.537, 0.17, 0.847, concrete)
  for (let i = 0; i < 8; i++) k.box(rail + 0.125 * i, landing + 0.462, -3.015, 0.019, 0.941, 0.022, dark)
  k.box(rail + 0.447, landing + 0.937, -3.015, 0.94, 0.042, 0.047, dark)
  k.rod(inside + 0.041, 0.975, 0.033, inside + 0.041, landing + 0.864, -3.267, 0.027, '#6f4036', 7)
  for (let i = 0; i < 5; i++) k.cyl(inside + 0.041, 0.548 + i * 0.641, -i * 0.765, 0.017, 0.017, 0.843, dark, 6)
  // The purple boards pick up the small gable above the street passage.
  const peak = 6.297
  k.tri([a, top - 0.028, -0.275], [b, top - 0.028, -0.275], [(a + b) / 2, peak, -0.275], '#a45682')
  for (let i = 1; i < 6; i++)
    k.box((a + b) / 2, top + 0.108 * i, -0.269, w * (1 - i * 0.136), 0.012, 0.014, '#613047')
  roof(k, {
    u: [a, b],
    v: [0.337, 5.101],
    along: 'v',
    eaves: top,
    ridge: peak,
    ends: ['gable', 'plain'],
    over: 0.084,
    verge: 0.14,
    cover: tile,
    board: dark,
  })
}

export function courtRange(k: Kit, street: Look) {
  const look = { ...street, brick: coat('brick:#a76753:#bba891:.82') }
  rigid(k, k.ground(...yardAt(8, -0.358)), () =>
    k.at(yardOrigin[0], 0, yardOrigin[1], yardYaw, () => {
      const pane = (x: number, w: number): Light => ({ x, w, low: 1.022, top: 2.423, head: 'brick' })
      const recessed = opening(3.623, 0.941, 0.167, 2.412, 0.462)
      const glazing = [
        opening(1.027, 0.768, 0.953, 2.432),
        opening(2.108, 0.768, 0.953, 2.432),
        opening(5.668, 0.847, 0.953, 2.432),
        opening(2.574, 0.964, 0.953, 2.432),
      ]
      const open = (o: Opening): Light => ({ ...o, panes: 'open' })
      function windowAt(i: number) {
        const o = glazing[i]
        sash(k, o, { lights: 1, blind: i < 2 ? 0.631 : 0, glass: i < 2 ? 'glass:#999181' : 'glass:#80878b' })
        brickHead(k, o.x, o.top, o.w, look.red)
        k.box(o.x, o.low - 0.035, 0.026, o.w + 0.076, 0.071, 0.15, '#dedace')
      }
      wall(k, [l, f], [a, f], eaves, look, {
        lights: [open(glazing[0]), open(glazing[1]), open(recessed), open(glazing[2])],
        more: () => {
          for (const i of [0, 1, 2]) windowAt(i)
          door(k, recessed, { paint: '#d5cdca', kind: 'plain', frame: '#693d43' })
          k.box(recessed.x - 0.421, 1.067, -0.224, 0.091, 0.582, 0.387, '#693d43')
          k.box(recessed.x + 0.319, 1.219, -0.392, 0.169, 0.027, 0.056, 'metal:#83776c')
          brickHead(k, recessed.x, recessed.top, recessed.w, look.red)
        },
      })
      wall(k, [b, f], [r, f], eaves, look, { lights: [open(glazing[3])], more: () => windowAt(3) })
      for (const x of [l + 0.149, a - 0.051, b + 0.116, r - 0.096]) pipe(k, x, -0.074, eaves, 0.131 - f, dark)
      privateStair(k, look)
      const ends: [number, number][] = [
        [0, eaves],
        [apron, fold],
        [(d - f) / 2, ridge],
        [d - f - apron, fold],
        [d - f, eaves],
      ]
      wall(k, [l, d], [l, f], ends, look)
      wall(k, [r, f], [r, d], ends, look)
      wall(k, [r, d], [l, d], eaves, look, {
        lights: [pane(1.473, 1.15), pane(4.523, 1.264), pane(10.064, 1.533), pane(13.55, 0.833)],
      })
      roof(k, {
        u: [l, r],
        v: [f + apron, d - apron],
        along: 'u',
        eaves: fold,
        ridge,
        ends: ['plain', 'gable'],
        over: 0,
        verge: 0.051,
        cover: tile,
        board: dark,
      })
      foldedRoof(k, l, a, false)
      foldedRoof(k, b, r, false)
      foldedRoof(k, l, r, true)
      for (const x of [1.155, 2.301, 5.839, 11.819, 13.134]) rooflight(k, x, false)
      for (const x of [1.378, 4.024, 9.841, 12.821]) rooflight(k, x, true)
    })
  )
}
