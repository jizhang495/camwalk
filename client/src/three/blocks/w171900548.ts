import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { backs, joinery, pale, reds, sooty, terrace, whitewash, type Front } from '../regional/cityRoadTerraces'
import { iron, plate, raised, sash, scanOf, stack, type Opening } from '../regional/johnStreetParts'
import { axes } from '../regional/quaysidePlan'
import { outline } from '../regional/quaysideParts'
import { tinted } from '../regional/tramYardParts'
import type { BuildingDetail } from './types'

// 4 to 10 Christchurch Street, west side opposite the hedges of Christ Church. From the south: the
// white 4, the later pair 5 and 6 of mottled brick with a carriage arch, the golden 7 with a
// passage, and three old cottages, the last of paler brick.
// Photographs of the daylight report for the Grafton Centre, July 2023 (seen, not used in the game),
// and https://www.geograph.org.uk/photo/1022277 (26 October 2008) along the street from the south.
// Doors, windows, the plaque, both ways through, chimneys and colours are seen there. Widths are
// read from the pictures to about 0.3 m. Eaves, ridges and the backs follow the survey of 2019. What
// the plaque shows cannot be read, and the yard behind the gates is an estimate.
const mottled = 'gault:#d6bb90',
  bright = 'gault:#e8cb8c',
  earth = 'gault:#a08c67',
  tiles = 'tiles:#77706a'

/** Way through to the yard: dark walls, a floor of setts and an iron gate. */
function through(k: Kit, o: Opening, gate: number, wall: string) {
  const { x, sill: foot, w, h } = o,
    end = -3
  const hole = outline({ ...o, sill: foot + 0.01 })
  let run = 0
  k.box(x, foot - 0.03, end / 2, w, 0.08, -end - 0.04, 'matte:#6f6a62')
  tinted(k, wall, (scan) =>
    hole.forEach(([a, b], i) => {
      const [c, d] = hole[(i + 1) % hole.length]
      if (!i) return
      const u = run
      run += Math.hypot(c - a, d - b)
      k.tri([a, b, -0.02], [c, d, -0.02], [c, d, end], scan, [[0, u], [0, run], [end, run]])
      k.tri([a, b, -0.02], [c, d, end], [a, b, end], scan, [[0, u], [end, run], [end, u]])
    })
  )
  plate(k, hole, [], '#3b3a35', end + 0.01)
  // Daylight on the yard wall at the far end.
  k.box(x, foot + h * 0.4, end + 0.05, w * 0.8, h * 0.72, 0.02, '#77705f')
  const top = foot + h - (o.arch ?? 0) - 0.12,
    n = Math.round(w / 0.13)
  for (let i = 0; i <= n; i++) k.box(x + (i / n - 0.5) * (w - 0.1), (foot + top) / 2 + 0.05, gate, 0.022, top - foot, 0.022, iron)
  for (const y of [foot + 0.16, foot + 1.05, top - 0.12]) k.box(x, y, gate, w - 0.06, 0.045, 0.035, iron)
  for (const s of [-1, 0, 1]) k.box(x + s * (w / 2 - 0.05), (foot + top) / 2 + 0.06, gate, 0.06, top - foot + 0.12, 0.06, iron)
}
const one = (x: number, foot: number, w: number, h: number): Opening => sash(x, foot, w, h, { paint: joinery, reveal: undefined, ledge: joinery, cols: 1, deep: 0.09, head: 'gault:#ad8560', high: 0.23 })
/** Lower window of 5 and 6 with a narrow light over a tall one. */
const topped = (x: number, foot: number, w: number, h: number): Opening => ({ ...one(x, foot, w, h), rails: [0.72] })

const south: Front[] = [{ w: 4.6, brick: whitewash, door: [0.95, '#46505c', 'flat'], low: [2.85], high: [2.85], cols: 1, foot: false, lower: [0.88, 0.85, 1.55], upper: [3.6, 0.85, 1.6] }]
const pair: Front[] = [
  {
    w: 11,
    brick: mottled,
    foot: false,
    more: (from, { ground }) => {
      const foot = ground(from + 1.75) + 0.02
      return [
        {
          ...sash(from + 1.75, foot, 3, 2.72 - foot, { reveal: undefined, ledge: false, arch: 0.36, deep: 0.02, head: 'gault:#ad8560', high: 0.24 }),
          fill: (k, o) => through(k, o, -0.45, mottled),
        },
        one(from + 1.45, 3.82, 0.92, 1.5),
        ...[4.75, 6].flatMap((x) => [topped(from + x, 1.2, 0.82, 1.4), one(from + x, 4, 0.82, 1.35)]),
        ...[8.4, 9.65].flatMap((x) => [topped(from + x, 0.95, 1, 1.62), one(from + x, 3.72, 0.98, 1.62)]),
      ]
    },
  },
]
const north: Front[] = [
  {
    w: 5.8,
    brick: bright,
    high: [1.25, 4.2],
    low: [4.3],
    cols: 1,
    foot: false,
    lower: [0.88, 0.98, 1.62],
    upper: [3.72, 0.95, 1.58],
    more: (from, { ground }) => {
      const foot = ground(from + 1.62) + 0.02
      return [
        {
          ...sash(from + 1.62, foot, 2.05, 2.5 - foot, { reveal: undefined, ledge: false, arch: 0.3, deep: 0.02 }),
          fill(k, o) {
            through(k, o, -0.4, bright)
            // White head with a level top, dropping to a point at each side.
            const l = o.x - o.w / 2,
              r = o.x + o.w / 2,
              curve = outline(o).slice(2)
            raised(k, [[r + 0.16, 2.2 - 0.16], [r + 0.16, 2.74], [l - 0.16, 2.74], [l - 0.16, 2.2 - 0.16], [l, 2.2 - 0.16], ...[...curve].reverse(), [r, 2.2 - 0.16]] as Vec2[], 0.03, joinery)
          },
        },
      ]
    },
  },
  { w: 4.5, brick: earth, door: [0.8, '#2f5fb0', 'flat'], low: [2.7], high: [2.6], cols: 1, foot: false },
  { w: 4.5, brick: earth, door: [0.8, '#c21f2b', 'flat'], low: [2.75], high: [2.65], cols: 1, foot: false },
  { w: 4.52, brick: pale, door: [0.8, '#9aa090', 'flat'], low: [2.7], high: [2.6], cols: 2, rows: 1, foot: false },
]

const model: BuildingDetail = {
  id: 'w171900548',
  name: '4 to 10 Christchurch Street',
  aliases: ['Christchurch Street west side'],
  view: [1067.4, -360.4, 1060.4, -359.4, 2.8],
  wall: scanOf(earth),
  roof: scanOf(tiles),
  eaves: 5.95,
  mass(k, site) {
    const p = site.points
    if (p.length !== 24) return false
    const f = axes(p[5], p[6])
    const rows = { lower: [0.95, 0.95, 1.5], upper: [3.75, 0.85, 1.5] } as { lower: [number, number, number]; upper: [number, number, number] }
    terrace(k, site, f, 0, { eaves: 5.85, ridge: 6.85, rear: 5.35, at: 3.1, deep: 7.5, cover: tiles }, south, {
      ...rows,
      ends: ['gable', 'gable'],
      // A course of red tiles along the foot.
      over: ({ w, ground }) => k.box(w / 2, ground(w / 2) + 0.16, 0.02, w, 0.05, 0.05, '#9c6a55'),
    })
    terrace(k, site, f, 4.6, { eaves: 5.95, ridge: 6.95, rear: 5.1, at: 3.1, deep: 5.6, cover: tiles }, pair, {
      ends: ['none', 'none'],
      rear: [9, 14],
      back: mottled,
      over: ({ ground }) => {
        // Carved plaque in a square of stone, vents, and the joint beside the arch.
        k.box(3.27, 4.95, 0.02, 0.6, 0.46, 0.06, 'plaster:#cfc9b8')
        k.box(3.27, 4.95, 0.055, 0.28, 0.28, 0.03, 'plaster:#b9b09a')
        k.box(3.27, 5.02, 0.075, 0.13, 0.15, 0.03, 'plaster:#9c8f76')
        k.box(3.62, ground(3.6) + 1.5, 0.012, 0.025, 2.9, 0.012, '#6f5e4a')
        for (const x of [7.2, 10.5]) k.box(x, 3.05, 0.012, 0.22, 0.08, 0.02, '#8b5b41')
      },
    })
    terrace(k, site, f, 15.6, { eaves: 5.95, ridge: 6.98, rear: 5.35, at: 3.1, deep: 6.95 }, north, {
      ...rows,
      pots: { 2: reds(5), 3: reds(5) },
      back: earth,
      rear: [28.4, 34],
    })
    stack(k, f, [4.75, 3.1], [6.3, 7.95], [0.6, 0.62], sooty, reds(2), 2)
    stack(k, f, [15.3, 3.1], [6.4, 7.45], [0.62, 0.62], mottled, [], 1)
    stack(k, f, [21.5, 3.1], [6.4, 7.7], [0.62, 0.7], sooty, reds(1), 1)
    backs(k, site, f, 7.45, sooty, [
      [1.45, 4.6, 13.75, 3.4, 3],
    ])
    backs(k, site, f, 5.55, mottled, [
      [4.6, 7.4, 13.75, 3.6, 3],
      [7.4, 11.35, 15.65, 3.6, 3],
      [11.4, 15.6, 9.3, 3.3, 2.6],
    ])
    backs(k, site, f, 6.9, sooty, [
      [15.62, 17.5, 6.98, 2.6, 2.5],
      [17.5, 19.6, 10.8, 3.2, 2.3],
      [19.6, 24, 10.8, 5.25, 4.9],
      [25.3, 28.85, 10.8, 5.2, 4.6],
      [30.2, 33.7, 10.7, 5.1, 4.5],
    ])
    return true
  },
}
export default model
