import type { Feature, Vec2 } from '../../../geo'
import { foundationLevel } from '../../foundations'
import { rigid, terrain, type Kit } from '../../kit'
import {
  archRing,
  door,
  lintel,
  opening,
  onFront,
  pipe,
  pitch,
  ridge,
  room,
  sash,
  sill,
  stack,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../gwydirParts'
import { coat, dim, sheet, type Point } from '../homeFinish'
import { cantedBay } from '../newnhamBays'
import type { Place } from '../placePainters'
import { along, gardenWall } from '../placeParts'
import { thicket } from '../ruralParts'
import { depth, houses, type House } from './plans/grantchesterBays'

// The gable behind Clark & Son and the Edwardian row above the garden walls.
// 2018 for the arches, pots and the single narrow sashes above the doors.
// 2025 appraisal, pp. 9–10, for the surviving finishes and garden planting.
// https://www.geograph.org.uk/photo/5681762
// https://www.cambridge.gov.uk/media/e2zlk1ns/south-newnham-neighbourhood-plan-street-appraisal-area-a.pdf#page=9
const iron = '#2d2a29',
  gault = coat('gault:#d6bc86:#bdac8c:.72'),
  slate = coat('slate:#41454f')
const masonry = ['#9a5544', '#a65c44', '#97513e', '#a45340', '#a35641']
const sandstone = ['#ddc49d', '#dcc395', '#cdb18a', '#d9be96', '#d8be96']
const joinery = ['#4f3934', '#744138', '#333632', '#2c3935', '#90ad9d']

// A carved flower on each keystone. Exact petal shapes are estimates
// from the different reliefs visible either side of the party line.
function arch(k: Kit, o: Opening, stone: string, i: number) {
  archRing(k, o, stone, 0.177, 0.175, 0.068)
  archRing(k, o, dim(stone, 0.921), 0.056, 0.105, 0.085)
  k.box(o.x, o.top + 0.108, 0.079, 0.185, 0.266, 0.077, stone)
  const n = 4 + i
  const at = (t: number, r: number, z: number): Point => [
    o.x + Math.cos(t) * r,
    o.top + 0.112 + Math.sin(t) * r,
    z,
  ]
  for (let j = 0; j < n; j++) {
    const t = j * ((2 * Math.PI) / n)
    const p = at(t, 0.084, 0.122),
      c = at(t, 0, 0.141)
    k.tri(c, at(t - 0.29, 0.043, 0.122), p, dim(stone, 0.71))
    k.tri(c, p, at(t + 0.29, 0.043, 0.122), stone)
  }
}

function street(k: Kit, s: Site, h: House, y: number, eaves: number, run: number) {
  const { i, width: w, line, door: x } = h
  const brick = coat('brick:' + masonry[i] + ':#bfa383:.54')
  const stone = sandstone[i]
  const gate = { ...opening(x, 1.043, y + 0.088, y + 2.833, 0.364, stone), round: true }
  const upper = opening(x, 0.772, y + 3.765, y + 5.38)
  wall(k, s, [0, 0], [w, 0], { tops: eaves, bands: [[9, brick]], ops: [gate, upper] }, () => {
    arch(k, gate, stone, i)
    door(k, gate, {
      paint: joinery[i],
      frame: i === 3 ? iron : '#f4ebdd',
      over: 0.635,
      kind: i === 0 || i === 4 ? 'panels' : 'glazed',
      glass: room(i + 8),
    })
    sash(k, upper, { lights: 1, glass: room(i + 4), blind: i === 2 ? 0.483 : undefined })
    sill(k, upper, '#c2b6a7', 0.061, 0.081, 0.028)
    lintel(k, upper, stone, 0.218, 0.062, 0.01)
    // The darker header course and square corbels show through under the gutter.
    sheet(k, 0, w, eaves - 0.291, eaves - 0.228, 0.015, '#773d30')
    const n = Math.round(w / 0.203)
    for (let j = 0; j < n; j++) {
      const u = ((j + 0.5) * w) / n
      if (u < line[0][0] || u > line[3][0]) k.box(u, eaves - 0.189, 0.027, 0.088, 0.115, 0.084, masonry[i])
    }
    if (i === 0 || i === 2 || i === 4) pipe(k, w - 0.074, y, eaves - 0.134, 0.073, iron, 0.041)
  })
  cantedBay(k, s, line, {
    head: eaves - 0.23,
    rise: 1.052,
    run,
    stone,
    seed: 5 * i,
    brick: 'brick:' + masonry[i],
    crest: '#98624c',
    windows: [
      [y + 0.734, y + 2.668],
      [y + 3.765, y + 5.53],
    ],
  })
}

function roofs(k: Kit, s: Site, h: House, y: number) {
  const { width: w, i } = h
  const eaves = y + 6.391,
    peak = y + (i === 0 ? 8.821 : 8.427)
  const half = depth / 2
  street(k, s, h, y, eaves, (0.822 * half) / (peak - eaves))
  const cover = {
    eaves,
    run: half,
    rise: peak - eaves,
    out: 0.128,
    paint: slate,
    trim: iron,
    gutter: '#2d2b2b',
  }
  pitch(k, s, [0, 0], [w, 0], cover)
  pitch(k, s, [w, -depth], [0, -depth], cover)
  ridge(k, [0, peak, -half], [w, peak, -half], '#614a3f', 0.066)
  const gable: Vec2[] = [
    [0, eaves],
    [half, peak],
    [depth, eaves],
  ]
  const bands: Bands = [[12, gault]]
  if (i === 0) wall(k, s, [0, -depth], [0, 0], { tops: gable, bands })
  if (i === 0 || i === 4)
    wall(k, s, [w, 0], [w, -depth], { tops: gable, bands, base: i === 0 ? eaves - 0.38 : undefined })
  if (i === 4) {
    // The lighter gable has a narrow red return and a projecting chimney
    // breast which continues in buff brick below the dark neck of the stack.
    k.at(w, 0, 0, Math.PI / 2, () => {
      k.box(0.097, eaves / 2, 0.012, 0.194, eaves + 0.087, 0.032, 'brick:' + masonry[i])
      k.box(half + 0.204, (peak + 0.23) / 2, 0.128, 0.594, peak + 0.23, 0.281, 'gault:#c2ab7f')
      k.box(half + 0.204, peak + 0.615, 0.124, 0.594, 0.803, 0.292, 'brick:' + masonry[i])
      k.box(half + 0.204, peak + 1.027, 0.133, 0.659, 0.115, 0.337, 'brick:#8c4635')
    })
  }
  if (i === 0 || i === 2 || i === 4)
    stack(k, {
      x: i === 0 ? 0.357 : i === 2 ? w : w - 0.302,
      z: -half,
      wide: 0.623,
      long: 1.439,
      low: peak - 0.706,
      top: peak + (i === 4 ? 1.419 : 1.266),
      pots: i === 4 ? 4 : 5,
      brick: coat('brick:' + masonry[i]),
      clay: '#914c37',
    })
}

// The 2016 planning report confirms the two-storey rear wings. The
// survey resolves the lower pitches and the garden end of each wing.
// https://democracy.cambridge.gov.uk/documents/s33957/160025FUL%20-%20Report.pdf
function returns(k: Kit, s: Site, h: House, y: number) {
  const { width: w, l, r, rear, i } = h
  const bands: Bands = [[10, gault]]
  wall(k, s, [w, -depth], [0, -depth], { tops: y + 6.391, bands })
  const eaves = y + 5.413,
    high = y + (i === 0 ? 7.417 : 6.774)
  const middle = (l + r) / 2
  const tops: Vec2[] = [
    [0, eaves],
    [(r - l) / 2, high],
    [r - l, eaves],
  ]
  const pane = opening((r - l) / 2, 0.974, y + 3.323, y + 4.881)
  wall(k, s, [r, -rear], [l, -rear], { tops, bands, ops: [pane] }, () => sash(k, pane, { lights: 1 }))
  const cover = { eaves, run: (r - l) / 2, rise: high - eaves, out: 0.081, paint: slate, trim: iron }
  const a: Vec2 = [l, -rear],
    b: Vec2 = [l, -depth],
    c: Vec2 = [r, -depth],
    d: Vec2 = [r, -rear]
  for (const [p, q] of [
    [a, b],
    [c, d],
  ]) {
    wall(k, s, p, q, { tops: eaves, bands })
    pitch(k, s, p, q, cover)
  }
  // Close the short junction where the return ridge rises above the
  // main eaves. The underside behind the valley cannot be seen.
  const base = y + 6.29
  const spread = (cover.run * (high - base)) / cover.rise
  k.tri(
    [middle - spread, base, -depth],
    [middle + spread, base, -depth],
    [middle, high, -depth],
    'gault:#c0ab83'
  )
  ridge(k, [middle, high, -depth], [middle, high, -rear])
}

const draw = (house: House) => (k: Kit, site: Feature) => {
  const rect = { ...site, points: house.main }
  rigid(k, foundationLevel(rect), () =>
    onFront(k, rect, 0, (s) => {
      const base = s.grade(s.width / 2, 0.083)
      roofs(k, s, house, base)
      returns(k, s, house, base)
      const x = house.door
      terrain(k, () =>
        k.convexGround(
          [
            [x - 0.565, 0],
            [x - 0.565, 1.312],
            [x + 0.565, 1.312],
            [x + 0.565, 0],
          ],
          0.014,
          'pavement:#af9a85'
        )
      )
    })
  )
}

export default {
  homes: Object.fromEntries(houses.map((h) => [h.id, draw(h)])),
  *paint(k) {
    for (const { rail, i } of houses) {
      gardenWall(k, rail, 0.261, 'brick:#93523e', 'stone:#b6987d', 0.164)
      along(k, rail, 0.127, (w, j) => {
        k.box(0, 0.604, 0, 0.019, 0.572, 0.019, iron)
        k.box(0, 0.778, 0, w, 0.034, 0.034, iron)
        k.box(0, 0.431, 0, w, 0.026, 0.026, iron)
        if (j % 3 === 0) k.box(0, 0.888, 0, 0.045, 0.065, 0.021, iron, 0, 0, Math.PI / 4)
      })
      if (i === 2 || i === 4) {
        const inner = rail.slice(0, 2).map(([x, z]): Vec2 => [x + 0.172, z])
        thicket(k, inner, 0.312, i === 2 ? 1.624 : 1.172, {
          core: ['#637f43', '#71864a'],
          tints: ['#a4b866', '#96b55a', '#738c4b'],
          sprays: 57,
          size: 0.184,
        })
      }
      yield
    }
  },
} satisfies Place
