import type { Feature } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { archedSash, block, coat, course, roof, sides, splay, wall, type Light } from './defrevilleParts'
import { frameAt } from './solidSpans'
import { glazed, houseDoor, pitched, sheet } from './placeParts'
import { arch } from './tenisonMasonry'

// The five houses at the end of South Green Road echo the terrace opposite.
// Bay centres and steps follow the mapped faces. Geograph 2978149 and 6062232
// show the doorway arches, dormers and strings. EA TL4055, 2022, for heights.
const angle = Math.atan2(4.9, 11.3)
const college = frameAt([-817.9, 1117.9], angle)
const brick = coat('gault:#cead86')
const band = coat('brick:#8e4c34')
const stone = 'portland:#cfbd9d'
const slate = 'slate:#464a54'
const lead = 'metal:#4f5152'
const joinery = 'enamel:#4e3930'
const eaves = 5.81

function bay(k: Kit, u: number) {
  const line = splay(u, 1.452, 0.732, 0.718)
  sides(k, line, (w, i) => {
    k.box(w / 2, 1.198, -0.144, w, 2.993, 0.278, 'stock:#c0a27c')
    k.box(w / 2, 0.717, 0.021, w + 0.03, 0.089, 0.171, stone)
    glazed(k, w / 2, 0.776, w - 0.188, 1.764, {
      frame: joinery,
      lights: i === 1 ? 2 : 1,
      transom: 0.53,
      sill: '',
    })
    k.box(w / 2, 2.671, 0.035, w + 0.125, 0.106, 0.181, lead)
  })
  const top: [number, number, number] = [u, 3.329, -0.248]
  const edge = line.map(([x, v]): [number, number, number] => [x, 2.706, v + 0.093])
  for (let i = 1; i < edge.length; i++) sheet(k, [edge[i - 1], edge[i], top], slate)
}

function dormer(k: Kit, x: number) {
  k.at(x, 0, -1.54, 0, () => {
    k.box(0, 6.925, -0.977, 1.412, 2.137, 1.961, lead)
    glazed(k, 0, 6.941, 1.217, 1.025, { frame: joinery, lights: 2, sill: lead })
    k.at(0, 0, -1.047, Math.PI / 2, () =>
      pitched(k, {
        w: 1.115,
        d: 0.709,
        eaves: 7.992,
        ridge: 8.572,
        wall: joinery,
        finish: slate,
        trim: joinery,
        over: 0.095,
        verge: 0.092,
      })
    )
  })
}

function houses(
  k: Kit,
  datum: number,
  a: number,
  b: number,
  face: number,
  depth: number,
  doors: number[],
  bays: number[]
) {
  const grade = k.scope === 'district' ? k.ground(a + doors[0], face) - datum : 0
  k.at(a, grade, face, 0, () => {
    const w = b - a
    const peak = 9.476
    const look = { brick, red: band, stone, frame: joinery }
    const lights: Light[] = [
      ...[...doors, ...bays].map(
        (x): Light => ({ x, w: 1.182, low: 3.633, top: 5.127, head: 'none', panes: [2, 1] })
      ),
      ...doors.map(
        (x): Light => ({ x, w: 1.056, low: 0.159, top: 2.832, deep: 0.155, panes: 'open', rise: 0.528 })
      ),
    ]
    wall(k, [0, 0], [w, 0], eaves, look, {
      lights,
      base: -0.51,
      more() {
        for (const y of [1.985, 3.61, 5.23])
          course(k, w, y, 0.13, band, y < 3 ? doors.map((x) => [x - 0.54, x + 0.54]) : [])
        course(k, w, 5.494, 0.184, band)
      },
    })
    for (const x of bays) {
      bay(k, x)
      dormer(k, x)
    }
    for (const x of doors) {
      const fan = { x, w: 1.056, sill: 2.296, head: 2.832, rise: 0.528 }
      arch(k, fan, 0.204, band.tint)
      archedSash(k, fan, -0.142, joinery, 1, false)
      k.box(x, 2.261, -0.122, 1.055, 0.145, 0.072, joinery)
      k.at(x, 0, -0.138, 0, () => houseDoor(k, 0, 0.073, 'enamel:#4b3227', joinery, false))
      k.box(x, -0.145, 0.012, 1.126, 0.351, 0.463, stone)
    }
    const ends: [[number, number], [number, number], [number, number]] = [
      [0, eaves],
      [depth / 2, peak],
      [depth, eaves],
    ]
    wall(k, [w, 0], [w, depth], ends, look, { base: -0.53 })
    wall(k, [0, depth], [0, 0], ends, look, { base: -0.53 })
    wall(k, [w, depth], [0, depth], eaves, look, {
      base: -0.53,
      lights: [...doors, ...bays].flatMap((x) =>
        [0.97, 3.64].map((low) => ({ x: w - x, w: 1.046, low, top: low + 1.472 }))
      ),
    })
    roof(k, {
      along: 'u',
      u: [0, w],
      v: [0, depth],
      ends: ['gable', 'gable'],
      eaves,
      ridge: peak,
      over: 0.16,
      verge: 0.087,
      cover: coat('slate:#474c57'),
      board: '#584634',
    })
    if (doors.length === 2)
      block(k, [w / 2 - 0.608, w / 2 + 0.608], [depth / 2 - 0.505, depth / 2 + 0.505], [8.655, 10.013], brick)
    k.cyl(w - 0.223, 2.878, 0.116, 0.051, 0.051, 5.667, lead, 7)
  })
}

export function lodge(k: Kit, site: Feature) {
  const datum = k.scope === 'district' ? foundationLevel(site) : 0
  const [x, z] = college(0, 0)
  k.at(x, 0, z, angle, () => {
    houses(k, datum, 0, 12.31, 0, 10.356, [4.956, 7.402], [2.19, 10.43])
    houses(k, datum, 12.31, 18.404, 2.496, 10.89, [1.462], [4.18])
    houses(k, datum, 18.404, 30.715, 4.99, 11.312, [4.948, 7.343], [2.166, 10.352])
  })
}

// The college locates the squash and badminton courts here. The fronts are
// screened by No. 9. The survey records a tall flat roof and a lower roof
// falling towards the Lodge. Finishes and details are estimates.
export function courts(k: Kit) {
  const [x, z] = college(0, 0)
  k.at(x, 0, z, angle, () => {
    block(k, [33.04, 50.41], [-8.88, 1.485], [-0.62, 8.05], brick, coat('plain:#706962'))
    k.box(41.725, 8.108, 3.696, 17.554, 0.13, 10.607, lead)
    // Retain the high lights and brick piers on the court wall visible
    // from the lane. Keep the masonry below the lights uninterrupted.
    k.at(33.034, 0, -1.485, -Math.PI / 2, () => {
      const pitch = 10.365 / 3
      for (let i = 0; i < 3; i++)
        glazed(k, pitch * (i + 0.5), 5.39, 2.667, 1.576, {
          frame: lead,
          glass: 'glass:#657379',
          sill: lead,
        })
      for (const u of [0.14, pitch, pitch * 2, 10.225])
        block(k, [u - 0.117, u + 0.117], [-0.104, 0.018], [-0.62, 8.028], brick)
      k.box(5.183, 7.933, 0.071, 10.435, 0.122, 0.149, lead)
      k.cyl(9.844, 3.761, 0.099, 0.059, 0.059, 8.251, lead, 7)
    })
    const width = 15.96
    k.at(33.73, 0, 25.202, 0, () => {
      block(k, [0, width], [0, 16.33], [-0.52, 4.514], brick)
      // Only the high side needs sheet cladding above the brick wall.
      const rise = 2.265
      k.box(width, 5.62, -8.161, 0.157, rise, 16.391, 'metal:#757976')
      k.box(-0.047, 4.42, -8.16, 0.148, 0.176, 16.506, lead)
      for (const u of [0.258, 4.133, 8.168, 12.193, 16.072])
        block(k, [-0.138, -0.031], [u - 0.113, u + 0.113], [-0.52, 4.342], brick)
      for (const v of [0.51, 15.81]) k.cyl(-0.136, 2.032, -v, 0.051, 0.051, 4.808, lead, 7)
      k.box(
        width / 2,
        5.62,
        -8.163,
        Math.hypot(width + 0.27, rise),
        0.162,
        16.518,
        lead,
        0,
        0,
        Math.atan2(rise, width)
      )
      k.tri([0, 4.51, 0], [width, 4.51, 0], [width, 4.51 + rise, 0], 'metal:#757976')
      for (let i = 1; i < 8; i++) {
        const x = (i * width) / 8
        k.box(x, 4.46 + (rise * i) / 16, 0.017, 0.051, 0.056 + (rise * i) / 8, 0.031, 'metal:#686962')
      }
    })
  })
}
