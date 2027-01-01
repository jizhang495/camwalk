import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { hipped, shelf } from '../regional/groveParts'
import {
  door,
  lights,
  onFront,
  opening,
  pipe,
  pitch,
  ridge,
  room,
  sill,
  slope,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, sheet, type Point } from '../regional/homeFinish'
import { gable } from '../regional/norfolkCorners'
import { pillars, post, soffit, width } from '../regional/places/plans/newnhamCoop'
import { counterBays, shop, shopOpenings } from './newnhamStore'
import type { BuildingDetail } from './types'

// The Co-op under Pembroke's flats. Looking south for the front and
// north from Newnham Croft Street for the grey projection on two posts.
// https://www.geograph.org.uk/photo/7191671
// https://capturingcambridge.org/wp-content/uploads/2023/09/The-Co-op-TE-final.pdf#page=1
const cream = '#f0ede2',
  steel = '#393635',
  board = '#6c7277',
  stock = 'gault:#cab08b:#b89f82:.63',
  tile = 'concreteTile:#96867a'
const masonry: Bands = [[11, coat(stock)]],
  timber: Bands = [[11, coat('board:' + board)]]
const eaves = 7.728,
  peak = 10.612,
  depth = 9.723

function casement(k: Kit, o: Opening, seed: number, parts = 1) {
  lights(k, o, { frame: cream, parts, glass: room(seed) })
  sill(k, o, '#b3a08c', 0.046, 0.081, 0.055)
}

function boarding(k: Kit, w: number, base: number, h: number, ops: Opening[], crest = h) {
  const count = Math.round(w / 0.143)
  for (let i = 1; i < count; i++) {
    const x = (w * i) / count,
      top = h + (crest - h) * (1 - Math.abs((2 * x) / w - 1))
    let y = base
    const seam = (to: number) => sheet(k, x - 0.007, x + 0.007, y, to, 0.004, '#555b61')
    for (const o of ops) {
      if (Math.abs(o.x - x) < o.w / 2 + 0.009) {
        seam(o.low)
        y = o.top
      }
    }
    seam(top)
  }
}

// The full-height front oriel and the three small projecting dormers
// have the same painted vertical boarding and narrow dark bargeboards.
// All four are set out from the wall with local +Z facing outwards.
function gableBox(k: Kit, s: Site, porch: boolean) {
  const half = porch ? 2.264 : 1.078,
    out = porch ? 1.712 : 0.724,
    rear = porch ? -3.808 : -2.774,
    base = porch ? soffit : 6.057,
    eave = porch ? 8.091 : 8.047,
    crest = porch ? 9.758 : 8.949
  const panes = (x: number, w: number) => [
    ...(porch ? [opening(x, w, 3.868, 5.521, 0.078)] : []),
    opening(x, w, 6.298, 7.825, 0.078),
  ]
  const front = panes(half, porch ? 1.257 : 1.867)
  const tops = gable(2 * half, eave, crest)
  wall(k, s, [-half, out], [half, out], { tops, bands: timber, ops: front, base }, (w) => {
    boarding(k, w, base, eave, front, crest)
    for (const o of front) casement(k, o, 7 + o.low, porch ? 1 : 2)
    if (!porch) {
      // Shallow bow above the paired top lights.
      for (let i = 0; i < 8; i++) {
        const u = (i - 4) * 0.224,
          v = u + 0.224
        k.rod(
          half + u,
          8.357 - u * u * 0.338,
          0.012,
          half + v,
          8.357 - v * v * 0.338,
          0.012,
          0.023,
          '#454950',
          4
        )
      }
    }
    verge(k, tops, 0.023, steel, 0.127, 0.109)
  })
  shelf(k, -half, half, base, 0, out, '#b0ac9e', -1)
  const cover = {
    eaves: eave,
    run: half,
    rise: crest - eave,
    out: 0.113,
    paint: coat('concrete:#77695d'),
    trim: steel,
    gutter: steel,
  }
  for (const side of [-1, 1]) {
    const x = side * half
    const a: Vec2 = [x, side > 0 ? out : rear],
      b: Vec2 = [x, side > 0 ? rear : out]
    const start = side > 0 ? 0 : -rear
    const ops = porch ? panes(start + out / 2, 0.851) : []
    wall(k, s, a, b, { tops: eave, base, bands: timber, ops }, () => {
      k.at(start, 0, 0, 0, () =>
        boarding(
          k,
          out,
          base,
          eave,
          ops.map((o) => ({ ...o, x: o.x - start }))
        )
      )
      for (const o of ops) casement(k, o, side + o.low)
    })
    pitch(k, s, a, b, cover)
  }
  ridge(k, [0, crest, rear], [0, crest, out], steel, 0.052)
  if (!porch) {
    k.box(0, base - 0.043, 0.274, 0.094, 0.086, 0.552, steel)
    k.rod(0, base - 0.429, 0.028, 0, base - 0.068, 0.506, 0.062, steel, 4)
  }
}

function front(k: Kit, s: Site) {
  const floor = s.grade(4.7, 1.631) + 0.176
  const { entrance, displays } = shopOpenings(floor)
  const poster = opening(1.275, 1.362, floor + 0.331, floor + 2.274, 0.115)
  const upper = [
    opening(1.389, 0.91, 4.152, 5.044),
    opening(1.389, 0.91, 6.375, 7.18),
    ...counterBays.map((x) => opening(x, 0.949, 3.722, 5.438, 0.096)),
  ]
  wall(
    k,
    s,
    [0, 0],
    [width, 0],
    { tops: eaves, bands: masonry, ops: [poster, entrance, ...displays, ...upper] },
    () => {
      shop(k, entrance, displays)
      lights(k, poster, { parts: 1, transom: floor + 1.315, glass: '#cecac2' })
      for (const [i, o] of upper.entries()) casement(k, o, 7 + i)
      for (const x of [0.297, 7.119, 11.244, 16.527])
        pipe(k, x, -0.067, x === 7.119 ? soffit : eaves, 0.073, steel, 0.042)
      sheet(k, 0, width, 2.713, 2.832, 0.006, '#ac9170')
      for (const [x, z] of pillars) k.box(x, (soffit + floor) / 2, z, post, soffit - floor, post, board)
      for (const x of [3.62, 5.881]) k.box(x, soffit - 0.032, 0.882, 0.306, 0.056, 0.206, '!#fff4d0')
      // Two broad red paver steps from the Croft Street side. The ramp
      // approaches the porch from the other end behind the low wall.
      k.box(4.599, floor - 0.248, 1.012, 4.054, 0.489, 2.015, 'pavers:#a36650')
      k.box(2.425, floor - 0.279, 1.012, 0.298, 0.337, 2.014, 'pavers:#ac7156')
      const run = 3.166
      k.box(6.626 + run / 2, floor - 0.221, 0.948, run, 0.161, 1.859, 'pavers:#aa7159', 0, 0, -0.09)
    }
  )
  for (const x of [9.397, 13.306]) k.at(x, 0, 0, 0, () => gableBox(k, s, false))
  k.at(5.017, 0, 0, 0, () => gableBox(k, s, true))
}

function sides(k: Kit, s: Site) {
  const { ring } = s
  const left: Vec2 = [0.123, -depth]
  const posters = [2.96, 5.532].map((x) => opening(x, 1.423, 0.412, 2.527))
  const windows = [3.007, 5.545].map((x) => opening(x, 0.938, 3.722, 5.438))
  wall(k, s, left, [0, 0], { tops: eaves, bands: masonry, ops: [...windows, ...posters] }, (w) => {
    for (const [i, o] of windows.entries()) casement(k, o, 3 + i)
    for (const [i, o] of posters.entries()) {
      lights(k, o, { parts: 1, transom: 1.506, glass: '#d7d4ce' })
      const tint = i ? '#b4b78c' : '#ccaa85'
      sheet(k, o.x - 0.634, o.x + 0.634, 1.547, 2.454, -0.091, tint)
      k.sign(o.x, 2.105, -0.074, 1.067, 0.179, i ? 'Fresh produce' : 'Food to go', tint, '#29332a')
    }
    pipe(k, w * 0.385, -0.116, 6.044, 0.061, '#737e7d', 0.039)
    sheet(k, 0, w, 2.713, 2.832, 0.006, '#ac9170')
  })
  k.at(0.057, 0, -4.688, -Math.PI / 2, () => gableBox(k, s, false))
  wall(k, s, [width, 0], ring[2], { tops: eaves, bands: masonry })
  const rear = [1.58, 4.239, 7.67, 10.68, 12.948].map((x) => opening(x, 0.99, 3.731, 5.432))
  wall(k, s, ring[2], ring[3], { tops: eaves, bands: masonry, ops: rear }, () => {
    for (const [i, o] of rear.entries()) casement(k, o, 16 + i)
    pipe(k, 7.002, -0.067, eaves)
  })
  wall(k, s, ring[3], left, { tops: eaves, bands: masonry })
  // The low, narrow store closes the Newnham Croft Street side of
  // the service yard. No public route through the apartments.
  const h = 2.778
  const gate = opening(4.837, 0.934, 0.082, 2.268)
  wall(k, s, ring[3], ring[4], { tops: h, bands: masonry })
  wall(k, s, ring[4], ring[5], { tops: h, bands: masonry })
  wall(k, s, ring[5], left, { tops: h, bands: masonry, ops: [gate] }, () => door(k, gate, { paint: '#dfdcd4' }))
  slope(
    k,
    s,
    [ring[3], ring[4], ring[5], left].map(([x, z]): Point => [x, h, z]),
    coat('felt:#686661'),
    h
  )
}

export default {
  id: 'w174752196',
  name: 'Co-op Food, Grantchester Street',
  aliases: ['Newnham Co-op', '3 Grantchester Street'],
  view: [-489.76, 887.39, -499.08, 878.39, 3.42],
  eaves,
  roofRise: peak - eaves,
  wall: 'stock:#f3dfbc',
  roof: tile,
  mass(k, building) {
    if (building.points.length !== 10) return false
    const site = { ...building, points: [building.points[0], ...building.points.slice(5)] }
    onFront(k, site, 0, (s) => {
      front(k, s)
      sides(k, s)
      hipped(k, [0, -depth, width + 0.148, 0], [eaves, peak], tile, {
        trim: '#ab977d',
        gutter: steel,
        over: 0.179,
        ends: [4.684, 1.708],
      })
    })
    return true
  },
} satisfies BuildingDetail
