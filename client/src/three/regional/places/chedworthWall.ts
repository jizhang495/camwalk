import type { Feature } from '../../../geo'
import { foundationLevel } from '../../foundations'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import {
  door,
  lintel,
  onFront,
  opening,
  pipe,
  pitch,
  ridge,
  room,
  sash,
  sill,
  stack,
  wall,
  type Bands,
  type Site,
} from '../gwydirParts'
import { coat, sheet } from '../homeFinish'
import { cantedBay, type BayStyle } from '../newnhamBays'
import { gable, rooflight } from '../norfolkCorners'
import type { Place } from '../placePainters'
import { gardenWall } from '../placeParts'
import { thicket } from '../ruralParts'
import { at, depth, houses, left, out, pier, right, yaw, type House } from './plans/chedworthWall'

// Chedworth Street at the Grantchester Street junction. The appraisal
// shows the end bay, the blue and green doors and the planted garden wall.
// https://www.cambridge.gov.uk/media/e2zlk1ns/south-newnham-neighbourhood-plan-street-appraisal-area-a.pdf#page=11
const iron = '#312f2e',
  brick = coat('gault:#ddc49a:#c6ac8d:.78'),
  red = coat('brick:#94523c'),
  slate = coat('slate:#55575a')
const run = 4.131,
  rise = 2.955

function front(k: Kit, s: Site, h: House, y: number, eaves: number) {
  const { width: w, i } = h
  const x = i ? 4.717 : 4.83,
    gate = opening(i ? 3.416 : 3.339, 0.958, y + 0.128, y + 2.327, 0.196),
    low = opening(x, 0.926, y + 0.738, y + 2.327),
    high = opening(x, 0.921, y + 3.131, y + 4.985)
  const bands: Bands = [
    [eaves - 0.483, brick],
    [8, red],
  ]
  wall(k, s, [0, 0], [w, 0], { tops: eaves, bands, ops: [gate, low, high] }, () => {
    const paint = i ? '#255039' : '#2e4260'
    door(k, gate, { paint, frame: '#bdb8ab', kind: 'glazed', glass: room(i + 12) })
    for (const o of [low, high]) {
      sash(k, o, { lights: 1, glass: room(i + 17), blind: o === high && i ? 0.814 : undefined })
      sill(k, o, '#e6e1d8', 0.045)
    }
    for (const o of [low, gate]) lintel(k, o, '#dacbb5', 0.217, 0.063, 0.006, 0.023)
    // The band under the slate is interrupted by a row of recessed headers.
    const n = Math.round(w / 0.221)
    for (let j = 0; j < n; j++) {
      const u = ((j + 0.5) * w) / n
      sheet(k, u - 0.051, u + 0.051, eaves - 0.392, eaves - 0.319, 0.007, '#6a382c')
    }
    k.box(w / 2, eaves - 0.236, 0.029, w, 0.079, 0.079, '#99553e')
    pipe(k, w - 0.191, y, eaves - 0.088, 0.077, iron, 0.033)
    k.box(gate.x + 0.64, y + 1.82, 0.071, 0.104, 0.186, 0.138, '#f4e8ca')
    if (i) {
      k.box(w - 0.331, eaves - 0.552, 0.035, 0.188, 0.207, 0.083, '#e6e4e1')
      k.box(w - 0.331, eaves - 0.626, 0.083, 0.106, 0.029, 0.021, '#738497')
    }
  })
}

function elevation(k: Kit, s: Site, h: House, y: number) {
  const { width: w, side, i, line } = h
  const eaves = y + 5.724,
    peak = eaves + rise
  front(k, s, h, y, eaves)
  const style: BayStyle = {
    head: eaves - 0.194,
    rise: 1.044,
    run: (0.85 * run) / rise,
    stone: '#d9d3c5',
    seed: i + 14,
    windows: [
      [y + 0.792, y + 2.336],
      [y + 3.135, y + 5.091],
    ],
  }
  cantedBay(k, s, line, style)
  if (side.length) {
    wall(k, s, [w, 0], [w, -depth], { tops: gable(depth, eaves, peak, run), bands: [[10, brick]] })
  } else {
    wall(k, s, [0, -depth], [0, 0], { tops: gable(depth, eaves, peak, depth - run), bands: [[10, brick]] })
  }
  const cover = { eaves, run, rise, paint: slate, out: 0.169, gutter: iron, trim: iron }
  pitch(k, s, [0, 0], [w, 0], cover)
  pitch(k, s, [w, -depth], [0, -depth], { ...cover, run: depth - run })
  ridge(k, [0, peak, -run], [w, peak, -run], '#484446', 0.078)
  for (const [x, d] of i
    ? [[4.961, 2.649]]
    : [
        [0.571, 2.498],
        [4.938, 2.367],
      ])
    rooflight(k, x, eaves + (d * rise) / run, -d, 0.816, 1.056, rise / run)
  stack(k, {
    x: i ? 0.437 : 0.278,
    z: -run,
    wide: 0.588,
    long: 0.842,
    low: peak - 0.552,
    top: peak + 0.826,
    pots: 0,
    brick,
  })
  const rear = [
    opening(1.384, 1.474, y + 0.892, y + 2.382),
    opening(1.384, 1.474, y + 3.437, y + 4.849),
    opening(w - 1.468, 0.976, y + 3.437, y + 4.849),
  ]
  wall(k, s, [w, -depth], [0, -depth], { tops: eaves, bands: [[7, brick]], ops: rear }, () => {
    for (const o of rear) sash(k, o, { lights: 1 })
  })
  return style
}
const draw = (house: House) => (k: Kit, site: Feature) => {
  const rect = { ...site, points: house.main }
  rigid(k, foundationLevel(rect), () => {
    let style!: BayStyle
    onFront(k, rect, 0, (s) => {
      style = elevation(k, s, house, s.grade(s.width / 2, 0.034))
    })
    if (house.side.length)
      onFront(k, rect, 1, (s) =>
        cantedBay(k, s, house.side, { ...style, head: style.head - 0.18, run: undefined, seed: 26 })
      )
  })
}

// Grey gault over a low red brick foot. The taller return bears
// the enamel plate and its blue no-through-road panel.
function boundary(k: Kit) {
  const buff = coat('gault:#cab698:#c6b5a6:.84').tint
  const foot = coat('brick:#a7654d:#b6967d:.78').tint
  for (const run of [left, right, pier]) {
    const end = run === pier
    gardenWall(k, run, end ? 1.409 : 0.897, buff, 'stone:#ae6748', 0.231)
  }
  const [x, z] = at(0, out)
  terrain(k, () =>
    k.at(x, 0, z, yaw, () => {
      const tint = ['#926742', '#815037', '#9c6f4c', '#845139', '#925f3f']
      for (const u of [2.489, 7.945, 8.926]) k.box(u, 0.554, 0, 0.067, 1.175, 0.078, '#674330')
      for (let j = 0; j < 7; j++) k.box(8.039 + j * 0.132, 0.536, 0, 0.103, 1.068, 0.043, tint[j % 5])
      for (const y of [0.31, 0.878]) k.box(8.435, y, -0.043, 0.984, 0.084, 0.045, '#694332')
      // The exposed red course steps up partway to the gate. Bury
      // the lower edge to meet the shallow fall across the pavement.
      for (const [l, r, top] of [
        [2.489, 4.868, 0.091],
        [4.868, 7.945, 0.166],
        [8.926, 13.411, 0.166],
      ])
        k.box((l + r) / 2, top / 2 - 0.113, 0.112, r - l, top + 0.226, 0.021, foot)
      k.box(12.574, 0.965, 0.132, 1.276, 0.313, 0.026, '#6f6658')
      k.box(12.574, 0.965, 0.148, 1.236, 0.285, 0.014, '#edede8')
      for (const [i, word] of ['CHEDWORTH', 'STREET'].entries())
        k.sign(12.449, 1.033 - i * 0.134, 0.16, 0.943, 0.133, word, '#edede8', '#1b1b20', 0, {
          height: 0.929,
          pixelsPerMetre: 434,
        })
      k.box(13.041, 0.965, 0.159, 0.243, 0.243, 0.012, '#2a529d')
      k.box(13.041, 0.938, 0.169, 0.045, 0.121, 0.012, '#fcf5ef')
      k.box(13.041, 1.024, 0.169, 0.15, 0.052, 0.013, '#cc3e31')
    })
  )
}

export default {
  homes: Object.fromEntries(houses.map((h) => [h.id, draw(h)])),
  *paint(k) {
    boundary(k)
    yield
    const ivy = {
      core: ['#9ba85e', '#a5b472'],
      tints: ['#d6e59d', '#abb765', '#edf2bf'],
      rough: 0.082,
      sprays: 61,
      size: 0.215,
    }
    for (const [l, r] of [
      [3.576, 7.876],
      [9.141, 11.733],
    ]) {
      thicket(k, [at(l, 1.357), at(r, 1.357)], 0.427, 1.294, ivy)
      // The variegated shoots spill over the coping, above the brickwork.
      for (let u = l + 0.11; u < r; u += 0.337) {
        const [x, z] = at(u, 1.729)
        rigid(k, k.ground(x, z), () =>
          leafyShrub(k, [x, 0.941, z], 0.61, 0.314, foliage('#bdce87'), { seed: u, cards: 42, size: 0.158 })
        )
      }
      yield
    }
    thicket(k, [at(11.895, 1.297), at(12.84, 1.297), at(12.84, -0.734)], 0.487, 2.137, ivy)
    for (const [l, r, h] of [
      [0.58, 2.71, 1.727],
      [4.229, 5.993, 1.872],
      [8.142, 8.472, 2.862],
      [10.931, 11.591, 2.658],
      [12.132, 12.806, 2.265],
    ]) {
      thicket(k, [at(l, 1.08), at(r, 1.08)], 0.526, h, { rough: 0.12, sprays: 38, size: 0.241 })
    }
  },
} satisfies Place
