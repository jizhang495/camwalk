import type { BuildingDetail } from './types'
import { yawOf, length } from '../streetPlan'
import { city, type Feature, type Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foundationLevel, roofProfiles } from '../foundations'
import { coat, panel as brickPanel } from '../regional/homeFinish'
import { slates } from '../regional/millPanels'
import { at, elevation, masonry, opening, panel, sheet, type Opening, type Point } from './botolphMasonry'
import { roofHeight, type Pitch } from './roofPitches'
import { brewhouseLanding } from './brewhouseLanding'

// John Sutton, 30 March 2026, https://www.geograph.org.uk/photo/8282533
// The two dark casements in the pale brick end sit directly below the
// gutter. The lane and court sides keep the former approximate bay spacing.
const pale = coat('gault:#dfdbcc:#ac9e8b:0.74'),
  brick = 'mixedStock:#fff4dc:#b3a083:0.79',
  slate = 'slate:#a38a75',
  iron = 'enamel:#282722',
  oak = '#31271f'

// The end has visible pale courses even in shade. A target colour keeps
// the stock bond and a separate mortar tone under the dark eaves.
function upperWall(k: Kit, w: number, base: number, high: number, holes: Opening[]) {
  const left = -w / 2,
    right = w / 2
  const sill = high - 1.139,
    head = high - 0.137
  if (sill > base) {
    const damp = Math.min(sill, base + 0.73)
    brickPanel(k, left, right, base, damp, 0, pale, 0, 0.54, 1)
    if (damp < sill) brickPanel(k, left, right, damp, sill, 0, pale)
  }
  let start = left
  for (const o of holes) {
    const l = o.x - o.w / 2,
      r = o.x + o.w / 2,
      z = -o.depth
    brickPanel(k, start, l, sill, head, 0, pale, 0, 1, 0.79)
    sheet(k, [l, head, 0], [l, sill, 0], [l, sill, z], [l, head, z], '#a19680', 1, 0.5)
    sheet(k, [r, sill, 0], [r, head, 0], [r, head, z], [r, sill, z], '#a19680', 1, 0.5)
    sheet(k, [l, sill, 0], [r, sill, 0], [r, sill, z], [l, sill, z], '#978973', 1, 0.65)
    sheet(k, [r, head, 0], [l, head, 0], [l, head, z], [r, head, z], '#796950', 0.8, 0.4)
    start = r
  }
  brickPanel(k, start, right, sill, head, 0, pale, 0, 1, 0.79)
  brickPanel(k, left, right, head, high, 0, pale, 0, 0.79, 0.56)
}

function face(k: Kit, site: Feature, a: Vec2, b: Vec2, high: number, bottom?: number, west = false) {
  elevation(k, site, a, b, (w, foot) => {
    const base = bottom ?? foot
    const bays = Math.round(w / 3.69)
    const holes = []
    if (high - base > 1.53)
      for (let i = 0; i < bays; i++) {
        const x = west ? w * (i ? 0.223 : -0.258) : w * ((i + 0.5) / bays - 0.5)
        const o = opening(x, west ? 1.082 : 1.045, high - 1.139, high - 0.137, 0.131)
        holes.push(o)
        const y = (o.sill + o.head) / 2,
          h = o.head - o.sill
        panel(k, x, y, -o.depth, o.w, h, i % 2 ? 'glass:#95825f' : 'glass:#53606a', 0.91, 0.6)
        for (const side of [-1, 1]) {
          k.box(x + side * (o.w / 2 - 0.044), y, -0.084, 0.088, h, 0.098, oak)
          k.box(x, y + side * (h / 2 - 0.035), -0.081, o.w - 0.17, 0.07, 0.099, oak)
        }
        k.box(x, y, -0.079, 0.056, h, 0.108, oak)
        k.box(x, o.sill - 0.019, 0.008, o.w + 0.13, 0.076, 0.221, iron)
      }
    if (high === 5.4) upperWall(k, w, base, high, holes)
    else masonry(k, w, base, high, brick, holes, '#8c7c64')
    if (bottom === undefined) k.box(0, (base + 0.218) / 2, 0.013, w, 0.218 - base, 0.042, 'stock:#9e9274')
    k.box(0, high - 0.066, 0.055, w + 0.092, 0.14, 0.154, oak)
    if (high === 5.4) {
      k.rod(-w / 2 - 0.107, 5.341, 0.132, w / 2 + 0.107, 5.341, 0.132, 0.052, iron)
      if (west) {
        const x = -w * 0.112
        k.cyl(x, (base + 5.204) / 2, 0.068, 0.044, 0.044, 5.204 - base, iron, 10)
        k.rod(x, 5.201, 0.068, x, 5.351, 0.151, 0.046, iron)
        for (const y of [0.283, 2.266, 4.46]) k.cyl(x, y, 0.068, 0.055, 0.055, 0.042, iron, 10)
      }
    }
  })
}

// The EA transect at the river end rises from 5.4 m to a ridge at
// 7.4 m. The survey drops to two lower flat roofs behind the slip wall.
// Keep the corner of the mapped L but do not run that ridge down its leg.
function brewery(k: Kit, site: Feature) {
  const p = site.points
  const step: Vec2 = [-223.16, -238.066]
  const eaves = 5.4,
    store = 3.76,
    yard = 2.84
  face(k, site, p[4], p[3], eaves, undefined, true)
  face(k, site, p[3], p[2], eaves)
  face(k, site, p[2], step, eaves, store)
  face(k, site, step, p[7], eaves, yard)
  for (const i of [7, 6, 5]) face(k, site, p[i], p[i - 1], eaves)
  face(k, site, p[2], p[1], store)
  face(k, site, p[1], p[0], store)
  face(k, site, p[0], step, store, yard)
  face(k, site, p[0], p[11], yard)
  for (const i of [11, 10, 9, 8]) face(k, site, p[i], p[i - 1], yard)

  const pitches: Pitch[] = []
  const slope = (a: Point, b: Point, c: Point, d?: Point) => {
    slates(k, a, b, c, slate, d)
    pitches.push([a, b, c])
    if (d) pitches.push([a, c, d])
  }
  const nw: Point = [-228.24, eaves, -244.86],
    sw: Point = [-228.34, eaves, -238.016],
    se: Point = [-205, eaves, -237.64],
    ne: Point = [-204.91, eaves, -244.193]
  const west: Point = [-224.921, 7.4, -241.354],
    east: Point = [-208.305, 7.4, -240.992]
  slope(nw, sw, west)
  slope(sw, se, east, west)
  slope(se, ne, east)
  slope(ne, nw, west, east)
  for (const [a, b] of [
    [nw, west],
    [sw, west],
    [se, east],
    [ne, east],
    [west, east],
  ])
    k.rod(...a, ...b, 0.046, 'metal:#5d5348', 8)
  const flat = (h: number, outline: Vec2[]) => {
    for (let i = 2; i < outline.length; i++) {
      const tri: Pitch = [at(outline[0], h), at(outline[i - 1], h), at(outline[i], h)]
      k.tri(...tri, 'metal:#71685c')
      pitches.push(tri)
    }
  }
  flat(store, [p[2], p[1], p[0], step])
  flat(yard, [step, p[11], p[10], p[9], p[8], p[7]])
  if (k.scope === 'district') roofProfiles.set(site, roofHeight(foundationLevel(site), pitches))
}

// The old brewery sits behind the tall, partly infilled wall of the slip.
// https://www.greatercambridgeplanning.org/media/k14fr2v5/garret-hostel-lane.pdf#page=1
const stock = 'stock:#baa887',
  cap = 'stone:#97876c'
export default {
  id: 'w166155989',
  name: 'Trinity College · Old Brewhouse',
  view: [-221.072, -219.215, -219.58, -224.75, 3.26],
  wall: pale.tint,
  roof: slate,
  mass(k, site) {
    brewery(k, site)
    brewhouseLanding(k)
    const border = city.walls.find((f) => f.id === 'w779386754')
    if (!border) return true
    const points = border.points
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1],
        b = points[i]
      const d = length(a, b)
      k.at(a[0], 0, a[1], yawOf(a, b), () => {
        k.box(d / 2, 1.561, 0, d + 0.146, 3.123, 0.368, stock)
        k.box(d / 2, 0.202, 0, d + 0.14, 0.438, 0.426, 'stock:#9b9178')
        k.box(d / 2, 3.141, 0, d + 0.216, 0.101, 0.448, cap)
        if (i === 6 || i === 4) {
          const x = i === 6 ? 3.682 : 3.886
          k.box(x, 1.732, -0.206, 1.161, 1.587, 0.086, 'stock:#92836e')
          k.box(x, 1.719, -0.245, 1.015, 1.427, 0.086, 'stock:#a28f6c')
          k.box(x, 0.924, -0.234, 1.373, 0.155, 0.292, cap)
          k.box(x, 2.619, -0.228, 1.375, 0.213, 0.176, 'stock:#b49f7e')
        }
        if (i === 4)
          for (const x of [1.747, 9.683, 16.321]) {
            k.box(x, 1.598, -0.24, 0.541, 3.23, 0.292, stock)
            k.box(x, 3.198, -0.245, 0.629, 0.128, 0.415, cap)
          }
      })
    }
    return true
  },
} satisfies BuildingDetail
