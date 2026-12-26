import type { Kit } from '../kit'
import {
  along,
  both,
  chimney,
  downpipe,
  front,
  gutter,
  leanTo,
  paned,
  pitched,
  plain,
  plinth,
  roofAt,
  sheet,
  tiled,
  type Front,
  type P2,
  type Section,
} from '../regional/castleEndTimber'
import { rake } from '../regional/northamptonRange'
import { houseDoor } from '../regional/placeParts'
import { bays, bulge } from '../regional/storeyPlan'
import { boardBlack, bowWindow, gauged, hippedDormer, lead } from '../regional/storeyParts'
import type { BuildingDetail } from './types'

// 21 to 24 Northampton Street, the former Storey's Almshouses of 1729 for the
// widows of clergymen, with a dwelling added to the south-east wing soon after.
// https://britishlistedbuildings.co.uk/101331892-21-24-northampton-street-cambridge-castle-ward
// Royal Commission on Historical Monuments, City of Cambridge, monument 93
// https://www.geograph.org.uk/photo/5224696 and /5224686 (18 June 2016)
// https://www.geograph.org.uk/photo/6022766 (12 January 2019), both street sides
// https://www.geograph.org.uk/photo/2210785 (26 December 2010), south-east gable
// https://www.geograph.org.uk/photo/7796821 (27 April 2024), the shopfront after repainting
//
// Heights come from the 1 m survey, places along the walls from the photographs
// to about 0.2 m. The restaurant sign was last seen on 12 January 2019. In 2024 the
// fascia is grey-green and blank, so it is drawn without a name. The yard behind
// the angle and its low flat roof were seen only in the survey.
//
// The frame runs along Northampton Street from the corner. The long wing stands
// along the side road at x = 0, and both wings are 5.55 m deep.
const deep = 5.55,
  mid = deep / 2,
  eaves = 5,
  ridge = 8.2,
  end = 14.42,
  /** The street front stops at the corner of number 25. */
  joint25 = 14.3,
  gable = -18.42,
  porch = -20.27
const brick = 'brick:#c8cdc6',
  gauge = 'brick:#aca79e',
  rear = 'brick:#c3c5ae',
  stock = 'stock:#d9cdb2',
  tile = 'slate:#cbb696',
  paint = '#d3d4c6'
const slope = (ridge - eaves) / mid,
  out = 0.17
const roof: Section = [
  [out, eaves - out * slope],
  [-mid, ridge],
  [-deep - out, eaves - out * slope],
]

/** Sliding casement in a moulded frame under a small cornice. */
function light(k: Kit, x: number, y: number, w = 1.2, h = 1.24) {
  paned(k, x, y, w, h, { lights: 2, cols: 2, rows: 3, frame: paint, bar: paint, f: 0.085, drape: 'sides' })
  k.box(x, y + h + 0.025, 0.05, w + 0.1, 0.05, 0.16, paint)
}
const dormer = (k: Kit, x: number) =>
  hippedDormer(k, roof, {
    x,
    w: 0.86,
    sill: 5.68,
    head: 6.46,
    peak: 6.98,
    cheek: lead,
    tint: tile,
    paint: (z) =>
      paned(k, x, 5.7, 0.84, 0.76, { lights: 2, cols: 2, rows: 2, frame: paint, bar: paint, f: 0.05, z: z + 0.03 }),
  })
/** Plat-band of the given number of courses. */
const band = (k: Kit, x0: number, x1: number, y: number, courses: number) =>
  k.box((x0 + x1) / 2, y + courses * 0.0375, 0.015, x1 - x0, courses * 0.075, 0.07, brick)

function shopfront(k: Kit, f: Front) {
  const foot = f.base,
    head = 2.78,
    sill = 1.32
  for (const [x0, x1] of bays) bowWindow(k, { x0, x1, sill, head, foot, bulge, panes: 6 }, brick, paint)
  for (const x of [3.99, 10.78]) {
    const y = f.grade(x) + 0.03,
      h = head - y,
      w = 0.86
    for (const s of both) k.box(x + s * (w / 2 + 0.06), y + h / 2, 0.06, 0.12, h, 0.14, paint)
    k.box(x, y + h / 2, 0.05, w, h, 0.05, paint)
    // Six panes over a plain foot with a letter plate.
    k.box(x, y + h * 0.61, 0.078, w * 0.7, h * 0.66, 0.008, 'glass:#4d5a60')
    for (const s of both) k.box(x + s * w * 0.117, y + h * 0.61, 0.084, 0.024, h * 0.66, 0.016, paint)
    for (const s of both) k.box(x, y + h * (0.61 + s * 0.11), 0.084, w * 0.7, 0.024, 0.016, paint)
    k.box(x, y + h * 0.17, 0.08, 0.26, 0.06, 0.014, '#33352f')
    k.ball(x + w * 0.42, y + 0.98, 0.1, 0.026, 0.026, 0.026, 'metal:#a98b58')
    k.box(x, y - 0.02, 0.1, w + 0.2, 0.07, 0.3, 'stone:#a49d90')
  }
  // Menu board on the brick pier between the two shops
  k.box(7.34, 2.05, 0.05, 0.52, 1.36, 0.1, brick)
  k.box(7.34, 2.05, 0.106, 0.42, 1.24, 0.02, 'matte:#2b2d30')
  // One canted fascia over both shops, with a lead weathering
  const x = 7.13,
    w = 13.26
  k.box(x, 3.0, 0.2, w, 0.46, 0.4, paint)
  k.box(x, 2.79, 0.215, w - 0.04, 0.05, 0.4, paint)
  k.box(x, 3.26, 0.24, w + 0.06, 0.08, 0.48, paint)
  k.box(x, 3.36, 0.2, w + 0.1, 0.035, 0.52, lead, 0.24)
  for (let i = 1; i < 6; i++) k.box(0.5 + (w * i) / 6, 3.385, 0.2, 0.05, 0.03, 0.52, lead, 0.24)
}

function street(k: Kit, f: Front) {
  plain(k, 0, joint25, f.base, eaves, 0, brick)
  for (const x of [4.05, 10.65]) light(k, x, 3.5, 1.24, 1.22)
  // Closet lights
  for (const x of [6.88, 7.92]) {
    paned(k, x, 4.02, 0.32, 0.5, { cols: 1, rows: 1, frame: paint, f: 0.05 })
  }
  shopfront(k, f)
  k.box(joint25 / 2, eaves - 0.1, 0.06, joint25, 0.2, 0.12, boardBlack)
  gutter(k, -0.05, joint25, eaves - 0.2, 0.22)
  dormer(k, 4)
  dormer(k, 10.55)
}

function side(k: Kit, f: Front) {
  const reach = -porch,
    start = reach + gable,
    joint = reach - deep
  // Wall of the long wing and the gable of the street wing in one plane
  sheet(
    k,
    [
      [start, f.base],
      [reach, f.base],
      [reach, eaves],
      [reach - mid, ridge - 0.03],
      [joint, eaves],
      [start, eaves],
    ],
    0,
    brick
  )
  const grade = (s: number) => f.grade(-0.25, porch + s)
  plinth(k, { ...f, grade }, start, reach, 0, 0.3, [
    [5.7, 6.7],
    [13.35, 14.35],
  ], '#e4e1d8')
  band(k, start, 9, 2.92, 3)
  band(k, 9, reach, 2.96, 2)
  band(k, joint + 0.12, reach, 4.88, 3)
  for (const s of [4.85, 10, 13.85, 17.6]) light(k, s, 3.5)
  for (const s of [4.85, 9.45, 17.6]) {
    light(k, s, 1.42, 1.2, 1.16)
    gauged(k, s, 2.63, 1.26, gauge, 0.22)
  }
  // Boarded doors with six small panes above, each with one step
  for (const s of [6.2, 13.85]) {
    const y = grade(s) + 0.04,
      top = 2.52,
      h = top - y,
      w = 0.84
    for (const t of both) k.box(s + t * (w / 2 + 0.045), y + h / 2, 0.02, 0.09, h + 0.09, 0.12, paint)
    k.box(s, top + 0.045, 0.02, w, 0.09, 0.12, paint)
    k.box(s, y + h / 2, 0.0, w, h, 0.06, paint)
    k.box(s, y + h * 0.7, 0.034, w * 0.7, h * 0.44, 0.008, 'glass:#4d5a60')
    for (const t of both) k.box(s + t * w * 0.117, y + h * 0.7, 0.04, 0.022, h * 0.44, 0.016, paint)
    k.box(s, y + h * 0.7, 0.04, w * 0.7, 0.022, 0.016, paint)
    k.ball(s - w * 0.4, y + 0.98, 0.05, 0.025, 0.025, 0.025, 'metal:#a98b58')
    k.box(s, y - 0.03, 0.14, w + 0.2, 0.08, 0.32, 'stone:#a49d90')
  }
  // Round plaque near the corner. Its words cannot be read in the photographs.
  k.cyl(reach - 1.25, 4.12, 0.02, 0.29, 0.29, 0.035, 'matte:#3a424a', 24, Math.PI / 2)
  downpipe(k, reach - 0.28, eaves - 0.22, f.base, 0)
  k.box((start + joint) / 2, eaves - 0.1, 0.06, joint - start, 0.2, 0.12, boardBlack)
  gutter(k, start - 0.05, joint + 0.02, eaves - 0.2, 0.22)
  // Verge of the gable, bedded in mortar with bricks laid square to the slope
  for (const s of both) {
    const a: P2 = [reach - mid + s * mid, eaves],
      b: P2 = [reach - mid, ridge]
    rake(k, [a[0], a[1] - 0.12], [b[0], b[1] - 0.12], 0.012, 0.16, 0.03, 'brick:#b6b3ac')
  }
  dormer(k, 4.6)
  dormer(k, 9.75)
}

/** South-east end: tumbled gable with its stack, and the brick porch below. */
function southEast(k: Kit, f: Front) {
  along(k, [deep, gable], [0, gable], (w) => {
    sheet(
      k,
      [
        [0, f.base],
        [w, f.base],
        [w, eaves],
        [w / 2, ridge - 0.03],
        [0, eaves],
      ],
      0,
      rear
    )
    band(k, 0, w, 4.84, 3)
    // Tumbled courses: wedges of brick that lean with the verge
    for (const s of both)
      for (let i = 0; i < 6; i++) {
        const t = (i + 0.5) / 6,
          x = w / 2 + s * (w / 2) * (1 - t) - s * 0.3,
          y = eaves + (ridge - eaves) * t - 0.26
        k.box(x, y, 0.004, 0.36, 0.42, 0.014, 'brick:#b5b8a2', 0, 0, -s * Math.atan(slope))
      }
    paned(k, 0.62, 3.78, 0.52, 0.72, { cols: 2, rows: 2 })
    paned(k, 4.1, 3.72, 0.58, 0.84, { cols: 2, rows: 2 })
    k.rod(0.22, 4.7, 0.1, 0.22, 3.4, 0.1, 0.05, '#e6e4dd', 8)
  })
  leanTo(
    k,
    [
      [0.07, gable],
      [5.55, gable],
      [5.53, -20.24],
      [0.07, porch],
    ],
    3.4,
    2.5,
    f.base,
    stock,
    tile
  )
  along(k, [5.53, -20.24], [0.07, porch], (w) => {
    paned(k, w * 0.56, 1.05, 0.98, 1.2, { lights: 2, cols: 1, rows: 1, frame: '#eceae3', bar: '#eceae3' })
    gutter(k, 0, w, 2.4, 0.13)
    downpipe(k, w - 0.35, 2.4, f.base, 0)
  })
}

/** The angle behind, under a low flat roof, with the inner walls above it. */
function angle(k: Kit, f: Front) {
  const top = 2.9
  along(k, [end, -18.36], [deep, gable], (w) => {
    plain(k, 0, w, f.base, top + 0.16, 0, stock)
    for (const x of [1.6, 6.9]) paned(k, x, 1, 1.1, 1.1, { lights: 2, cols: 1, rows: 2 })
    houseDoor(k, 4.2, 0.02, '#4b5450', '#e4e0d4')
    k.box(w / 2, top + 0.18, -0.12, w, 0.06, 0.3, 'stone:#a39c8c')
  })
  // Wall beside the yard of number 25
  along(k, [end, -deep], [end, -18.36], (w) => plain(k, 0, w, f.base, top + 0.16, 0, stock))
  const felt = 'matte:#74736e'
  k.tri([deep, top, gable], [deep, top, -deep], [end, top, -deep], felt)
  k.tri([deep, top, gable], [end, top, -deep], [end, top, -18.36], felt)
  for (const [x, z] of [
    [8.4, -9.5],
    [11.6, -14],
  ]) {
    k.box(x, top + 0.09, z, 1.3, 0.18, 0.95, 'metal:#a5a9aa')
    k.box(x, top + 0.19, z, 1.16, 0.03, 0.81, 'plateGlass:#9fb1b6')
  }
  along(k, [deep, -deep], [deep, gable], (w) => {
    plain(k, 0, w, top - 0.1, eaves, 0, rear)
    for (const x of [2.6, 7.4, 11]) paned(k, x, 3.5, 0.9, 1.05, { lights: 2, cols: 1, rows: 3 })
    gutter(k, 0, w, eaves - 0.2, 0.22)
  })
  along(k, [end, -deep], [deep, -deep], (w) => {
    plain(k, 0, w, top - 0.1, eaves, 0, rear)
    for (const x of [2.4, 6.2]) paned(k, x, 3.5, 0.9, 1.05, { lights: 2, cols: 1, rows: 3 })
    gutter(k, 0, w, eaves - 0.2, 0.22)
  })
}

function roofs(k: Kit) {
  // The street wing runs through. The long wing dies into its rear slope.
  pitched(k, roof, { x0: 0, x1: end - 0.02, tint: tile, ridge: 'slate:#b39d82' })
  const low = eaves - out * slope,
    far = gable - 0.06
  tiled(
    k,
    [
      [-out, low, far],
      [mid, ridge, far],
      [mid, ridge, -mid],
      [-out, low, -deep - out],
    ],
    tile,
    { open: [0, 3] }
  )
  tiled(
    k,
    [
      [deep + out, low, -deep - out],
      [mid, ridge, -mid],
      [mid, ridge, far],
      [deep + out, low, far],
    ],
    tile,
    { open: [2, 3] }
  )
  k.rod(mid, ridge + 0.01, -mid, mid, ridge + 0.01, far, 0.095, 'slate:#b39d82', 8)
  // Big stack between the two street dwellings, then the two of the long wing
  const red = 'brick:#bdb194'
  chimney(k, { x: 7.35, z: -mid, w: 1.15, d: 0.95, foot: 6.6, top: 10.35, pots: [3, 1], tint: red, tall: 0.5 })
  k.box(7.35, roofAt(roof, -mid + 0.48) + 0.05, -mid + 0.5, 1.3, 0.16, 0.03, lead)
  chimney(k, { x: mid, z: -12.05, w: 0.66, d: 0.92, foot: 6.8, top: 9.5, pots: [0, 0], tint: stock })
  chimney(k, { x: mid, z: -18.02, w: 0.92, d: 0.7, foot: 6.9, top: 10, pots: [2, 1], tint: stock, tall: 0.5 })
  k.box(mid, 8.62, -18.02, 1.04, 0.5, 0.78, stock)
}

const model: BuildingDetail = {
  id: 'w175103914',
  name: "Former Storey's Almshouses",
  aliases: ['21 Northampton Street', '22 Northampton Street', '23 Northampton Street', '24 Northampton Street'],
  view: [-268.5, -731, -276.8, -716.8, 3.6],
  mass(k, site) {
    front(k, site, 4, 0, (f) => {
      const g = { ...f, base: Math.min(f.base, -0.5) }
      street(k, g)
      along(k, [0, porch], [0, 0], () => side(k, g))
      southEast(k, g)
      angle(k, g)
      roofs(k)
    })
    return true
  },
}

export default model
