import { rigid, type Kit } from '../../kit'
import { brickHead, coat, on, roof, stack, wall, white, type Light, type Look } from '../defrevilleParts'
import { door, opening, pipe, sash } from '../gwydirParts'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import {
  courtYard,
  depth,
  head,
  left,
  origin,
  right,
  width,
  yaw,
  cuts,
  terraceOrigin,
  terraceYaw,
  terraceDepth,
} from './plans/chestertonClubCourt'

// High Street, the flats immediately west of Chesterton WMC.
// https://www.rightmove.co.uk/properties/172028351
const brown = '#442f2b'
const plum = '#765265'
const tile = coat('plain:#746558')
const look: Look = {
  brick: coat('brick:#945646:#b39c87:.69'),
  red: coat('brick:#79362e:#967566:.68'),
  stone: white,
}
const middle = (left + right) / 2
const eaves = 5.974
const ridge = 7.861

// A small timber-faced gable over the canted bay, directly over
// the courtyard passage. It does not bear on the ground.
function oriel(k: Kit) {
  const facets: [number, number][] = [
    [-0.786, 0],
    [-0.447, -0.528],
    [0.447, -0.528],
    [0.786, 0],
  ]
  for (let i = 0; i < 3; i++) {
    on(k, facets[i], facets[i + 1], (w) => {
      sash(k, opening(w / 2, w, 3.506, 5.484, 0.042), {
        lights: 1,
        frame: white,
        blind: i === 1 ? 0.697 : 0.22,
      })
      k.box(w / 2, 3.412, 0.017, w + 0.06, 0.143, 0.162, white)
      k.box(w / 2, 5.509, 0.006, w + 0.027, 0.083, 0.145, white)
    })
  }
  k.box(0, 3.392, 0.248, 1.094, 0.126, 0.51, '#c4bdae')
  for (let i = 0; i < 3; i++) k.box(0, 5.559 + i * 0.078, 0.287, 1.693, 0.076, 0.589, plum)
  k.tri([-0.85, 5.751, 0.58], [0.85, 5.751, 0.58], [0, 6.193, 0.58], plum)
  roof(k, {
    u: [-0.845, 0.845],
    v: [-0.58, 0.179],
    along: 'v',
    eaves: 5.745,
    ridge: 6.212,
    ends: ['gable', 'plain'],
    over: 0.075,
    verge: 0.069,
    cover: tile,
    board: brown,
    gutter: false,
  })
}

function elevation(k: Kit, rear: boolean) {
  const pass = rear ? width - middle : middle
  const slots = [0.931, 2.203, 12.915, 14.113]
  const apertures: Light[] = [
    ...slots.flatMap((x) => [
      { x, w: 0.922, low: 1.031, top: 2.536 },
      { x, w: 0.923, low: 3.932, top: 5.534 },
    ]),
    ...[5.491, 9.846].map((x) => ({ x, w: 0.659, low: 3.932, top: 5.534 })),
  ]
  if (rear) apertures.push({ x: pass, w: 1.063, low: 3.824, top: 5.473 })
  const holes = apertures.map((o): Light => ({ ...o, panes: 'open' }))
  holes.push({ x: pass, w: right - left, low: -0.16, top: head, panes: 'open', deep: 0.02 })
  wall(k, rear ? [width, depth] : [0, 0], rear ? [0, depth] : [width, 0], eaves, look, {
    lights: holes,
    more: () => {
      brickHead(k, pass, head, right - left, look.red)
      for (const { x, w, low, top } of apertures) {
        const shade = x < 2 ? 0.721 : x > 14 ? 0.32 : low < 3 ? 0.126 : undefined
        sash(k, opening(x, w, low, top, 0.1), { lights: 1, frame: white, blind: shade })
        if (low < 3) brickHead(k, x, top, w - 0.096, look.red)
        k.box(x, low - 0.034, 0.014, w + 0.039, 0.068, 0.182, white)
      }
      for (const s of [-1, 1]) pipe(k, pass + s * 2.846, -0.07, 5.86, 0.07, brown)
      if (rear) return
      k.at(middle, 0, 0, 0, () => oriel(k))
      // Small three-line name tablet to the right of the archway.
      k.box(11.127, 2.537, 0.019, 0.367, 0.308, 0.042, 'stone:#dbc8b2')
      for (const [i, line] of ['PRINCE', 'ANDREW', 'COURT'].entries())
        k.sign(11.127, 2.622 - 0.083 * i, 0.045, 0.328, 0.076, line, 'transparent', '#65564f', 0, {
          border: false,
          weight: 700,
        })
    },
  })
}

function flats(k: Kit) {
  rigid(k, k.ground(...origin), () =>
    k.at(origin[0], 0, origin[1], yaw, () => {
      elevation(k, false)
      elevation(k, true)
      const ends: [number, number][] = [
        [0, eaves],
        [depth / 2, ridge],
        [depth, eaves],
      ]
      wall(k, [0, depth], [0, 0], ends, look)
      wall(k, [width, 0], [width, depth], ends, look)
      // Brick reveals continue all the way through to the rear court.
      wall(k, [left, 0], [left, depth], head, look)
      wall(k, [right, depth], [right, 0], head, look)
      k.box(middle, head + 0.067, -depth / 2, right - left, 0.134, depth, 'render:#bcb4a6')
      for (const z of [-0.242, -depth + 0.24]) {
        k.box(middle, head - 0.036, z, right - left, 0.078, 0.131, brown)
        k.box(middle, head - 0.084, z, 1.13, 0.029, 0.11, '#d5cbb9')
      }
      roof(k, {
        u: [0, width],
        v: [0, depth],
        along: 'u',
        eaves,
        ridge,
        ends: ['gable', 'gable'],
        over: 0.193,
        verge: 0.08,
        cover: tile,
        board: brown,
        gutter: brown,
      })
      for (const x of [1.32, 12.233]) {
        k.cyl(x, 7.799, -4.411, 0.065, 0.064, 0.426, 'metal:#938b80', 7)
        k.cyl(x, 8.017, -4.411, 0.106, 0.106, 0.036, 'metal:#bbb3a6', 7)
      }
    })
  )
}

// Six small homes and a corner shop at Thrifts Walk. The west-facing
// sales photograph shows no. 156 much darker than the newer view looking
// towards the club. The frontage follows the 2026 listing.
const paints = ['#e9e2ce', '#f2f0ea', '#e1d9bd', '#9acbd1', '#7c91b4', '#dfdcd0']
const leaves = ['#c3cbc4', '#3a8180', '#245443', '#325951', '#2b3651', '#ebe6dc']
const high = 5.42
const crown = 7.408
function cottage(k: Kit, i: number, w: number, colour: Look) {
  const entry = i === 1 ? w - 0.579 : i === 5 ? w / 2 : 0.674
  const windowX = i === 1 ? 1.185 : i === 5 ? w / 2 : w - 1.275
  const doorways = i === 0 ? [0.617, 1.579] : [entry]
  const ground = opening(windowX, i === 0 ? 0.869 : 1.058, 0.793, 2.257, 0.13)
  const heads = doorways.map((x) => opening(x, 0.874, 0.119, i === 3 ? 2.452 : 2.167, 0.142))
  const lower = i === 5 ? heads : [...heads, ground]
  wall(k, [0, 0], [w, 0], high, colour, {
    lights: [
      ...lower.map((o): Light => ({ ...o, panes: 'open', rise: i === 3 ? 0 : 0.044 })),
      { x: windowX, w: i === 0 ? 0.85 : 0.921, low: 3.429, top: 5.012, head: 'none' },
    ],
    more: () => {
      for (const [j, o] of heads.entries())
        door(k, o, {
          paint: leaves[i],
          frame: i === 4 ? leaves[4] : white,
          kind: j ? 'boards' : 'panels',
          over: i === 3 ? 0.283 : 0,
        })
      if (i !== 5) {
        sash(k, ground, { lights: 1, blind: i === 3 ? 0.55 : i === 4 ? 0.414 : 0.196 })
        k.box(windowX, 0.753, 0.03, ground.w + 0.096, 0.082, 0.193, white)
      }
      if (i === 3 || i === 4) k.box(w / 2, 0.083, 0.009, w, 0.133, 0.018, '#44424a')
    },
  })
}
function terrace(k: Kit) {
  const d = terraceDepth,
    length = cuts[6]
  const finish = paints.map((tint) => {
    const brick = coat('painted:' + tint)
    return { brick, red: brick, stone: white }
  })
  rigid(k, k.ground(...terraceOrigin), () =>
    k.at(terraceOrigin[0], 0, terraceOrigin[1], terraceYaw, () => {
      for (const [i, colour] of finish.entries()) {
        const w = cuts[i + 1] - cuts[i]
        k.at(cuts[i], 0, 0, 0, () => {
          cottage(k, i, w, colour)
          wall(k, [w, d], [0, d], high, colour, {
            lights: [
              { x: w / 2, w: 0.97, low: 3.47, top: 4.93, head: 'none' },
              { x: w * 0.355, w: 0.977, low: 0.912, top: 2.267, head: 'none' },
            ],
          })
        })
      }
      const tops: [number, number][] = [
        [0, high],
        [d / 2, crown],
        [d, high],
      ]
      wall(k, [0, d], [0, 0], tops, finish[0])
      wall(k, [length, 0], [length, d], tops, finish[5])
      for (const i of [2, 5, 6]) pipe(k, cuts[i] - 0.038, -0.06, 5.372, 0.087, '#292628')
      roof(k, {
        u: [0, length],
        v: [0, d],
        along: 'u',
        eaves: high,
        ridge: crown,
        ends: ['plain', 'plain'],
        over: 0.091,
        verge: 0.082,
        cover: coat('slate:#67686a'),
        board: '#443b37',
      })
      for (const x of [3.92, 10.907]) {
        stack(k, {
          u: [x - 0.32, x + 0.32],
          v: [3.134, 4.024],
          foot: 6.573,
          top: 8.018,
          brick: coat('gault:#ad987f'),
          pots: 2,
          high: 0.265,
          flare: 0,
        })
      }
    })
  )
}

export default {
  homes: { w135762174: flats, w135762183: terrace },
  *paint(k) {
    yield* paintYard(k, courtYard)
  },
} satisfies Place
