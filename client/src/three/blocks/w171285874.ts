import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe } from '../regional/quaysideParts'
import { offset, type Point } from '../regional/magdaleneRiver'
import {
  block,
  box,
  brown,
  crest,
  darkGlass,
  doors,
  eachWall,
  gault,
  gutter,
  iron,
  red,
  scanOf,
  sides,
  slopes,
  tile,
  walling,
  type Light,
} from '../regional/tramYardParts'
import { shed, shedRing, shedWide } from '../regional/tramYardPlan'
import type { BuildingDetail } from './types'

// The Tram Shed, 184 East Road. The gault front has a parapet on red corbels and
// one wide window under a red arch. N Chadwick's view of 12 March 2016 shows the
// grey panels across the ground floor, the blue letters, the arches and the small
// oriel beside the yard: https://www.geograph.org.uk/photo/4982748
// Before the rebuilding of 1986 the panels were the doors of a furniture store:
// https://capturingcambridge.org/the-kite/east-road/183-east-road/
// The width, eaves and ridge follow the Environment Agency height survey of 2019.
// The rear and the far half of the yard side are estimates.
const eaves = 6.85,
  ridge = 9.35,
  cap = 7.62,
  panel = 'metal:#45484d',
  joint = 'metal:#2f3236',
  timber = 'matte:#4a2f27',
  redTile = tile

function street(k: Kit, w: number, base: number, ground: (x: number) => number) {
  const g = ground(w / 2),
    window: Light = {
      x: 3.28,
      sill: g + 4.2,
      w: 1.8,
      h: 1.98,
      arch: 0.24,
      leaves: 4,
      paint: timber,
      head: red,
      high: 0.27,
      rim: 0.09,
      ledge: timber,
    }
  walling(k, box(0, base, w, cap), gault, [window])
  // Panels over the old doorway, with a white band above.
  const [l, r, low, high] = [0.36, 5.95, g + 0.14, g + 3.86]
  k.box((l + r) / 2, (low + high) / 2, 0.02, r - l, high - low, 0.06, joint)
  const columns = 7,
    each = (r - l) / columns,
    rows = [low, g + 1.22, g + 2.62, high]
  const lights = [1.52, 4.36]
  for (let i = 0; i < columns; i++)
    for (let j = 1; j < rows.length; j++)
      k.box(
        l + (i + 0.5) * each,
        (rows[j] + rows[j - 1]) / 2,
        0.055,
        each - 0.014,
        rows[j] - rows[j - 1] - 0.014,
        0.03,
        panel
      )
  for (const x of lights) {
    k.box(x, g + 1.93, 0.07, 0.56, 1.42, 0.05, timber)
    for (const i of [-1, 0, 1]) k.box(x, g + 1.93 + i * 0.44, 0.1, 0.42, 0.36, 0.02, darkGlass)
  }
  k.box((l + r) / 2, high + 0.15, 0.06, r - l + 0.1, 0.27, 0.12, '#e4e3dd')
  k.box(4.95, g + 3.3, 0.08, 0.85, 0.28, 0.03, '#e4e3dd')
  // Letters fixed to the brick, as in 2016.
  k.sign(5.3, g + 5.32, 0.03, 2.1, 0.27, 'THE TRAM SHED', 'transparent', '#3f5d8c', 0, {
    border: false,
    weight: 700,
    height: 0.8,
    tracking: 0.05,
    raised: true,
    pixelsPerMetre: 420,
  })
  for (const x of [1.35, 5.35]) {
    k.box(x, g + 4.62, 0.08, 0.05, 0.05, 0.16, iron)
    k.box(x, g + 4.6, 0.2, 0.18, 0.13, 0.12, iron, 0.4)
  }
}

/** Red corbel courses and the weathered parapet over them, along the front and a short way round. */
function corbels(k: Kit, w: number, from = 0, to = w) {
  const x = (from + to) / 2,
    wide = to - from
  for (const [y, h, out] of [
    [6.62, 0.09, 0.03],
    [6.88, 0.1, 0.05],
    [6.98, 0.1, 0.1],
    [7.08, 0.1, 0.15],
  ])
    block(k, x, y, out / 2, wide + 2 * out, h, out, red)
  k.box(x, 7.172, 0.09, wide + 0.36, 0.06, 0.2, 'metal:#8d9499')
  block(k, x, 7.42, 0.035, wide + 0.06, 0.46, 0.09, 'gault:#94896f')
  block(k, x, cap + 0.05, -0.08, wide + 0.12, 0.12, 0.36, 'gault:#7d7564')
}

function yardSide(k: Kit, w: number, base: number, ground: (x: number) => number) {
  // Three round-headed openings, then plain windows towards the rear.
  const g = ground(4)
  const arch = (x: number, door: boolean): Light => {
    const foot = ground(x) + 0.05
    return {
      x,
      sill: door ? foot : foot + 0.45,
      w: 1.42,
      h: door ? 2.95 : 2.5,
      arch: 0.68,
      head: red,
      high: 0.24,
      cols: 1,
      leaves: 2,
      rails: [0.72],
      paint: timber,
      ledge: door ? false : 'brick:#8a8b90',
      ...(door && {
        fill: (kit: Kit, o: Light) => doors(kit, o, { leaves: 2, paint: timber, glass: 0.3, cols: 1, rows: 1 }),
      }),
    }
  }
  const upper = (x: number): Light => ({
    x,
    sill: g + 4.1,
    w: 0.72,
    h: 1.5,
    arch: 0.1,
    rows: 2,
    paint: timber,
    head: red,
    ledge: 'brick:#8a8b90',
  })
  walling(k, box(0, base, w, eaves), gault, [
    arch(1.75, false),
    arch(3.75, true),
    arch(5.75, false),
    upper(1.75),
    upper(3.9),
    upper(9.6),
    upper(11.6),
    {
      x: 9.6,
      sill: g + 0.95,
      w: 1.1,
      h: 1.45,
      arch: 0.12,
      leaves: 2,
      paint: timber,
      head: red,
      ledge: 'brick:#8a8b90',
    },
    {
      x: 11.6,
      sill: g + 0.95,
      w: 1.1,
      h: 1.45,
      arch: 0.12,
      leaves: 2,
      paint: timber,
      head: red,
      ledge: 'brick:#8a8b90',
    },
  ])
  // Timber oriel between the upper windows.
  const [x, low, high, out, wide] = [6.35, g + 3.55, g + 5.75, 0.55, 1.7]
  k.box(x, (low + high) / 2, out / 2, wide - 0.06, high - low - 0.1, out - 0.06, darkGlass)
  for (const y of [low + 0.12, high - 0.1]) k.box(x, y, out / 2, wide, 0.26, out, timber)
  k.box(x, low + 0.75, out / 2, wide, 0.07, out, timber)
  for (const u of [-0.5, -0.17, 0.17, 0.5])
    k.box(x + u * (wide - 0.07), (low + high) / 2, out - 0.04, 0.07, high - low, 0.08, timber)
  for (const s of sides)
    k.box(x + s * (wide / 2 - 0.035), (low + high) / 2, 0.04, 0.07, high - low, 0.08, timber)
  k.box(x, high + 0.06, out / 2 + 0.03, wide + 0.14, 0.07, out + 0.1, 'metal:#5b5f62')
  downpipe(k, 8.1, ground(8.1), eaves - 0.15, iron, 0.09)
}

const model: BuildingDetail = {
  id: 'w171285874',
  name: 'The Tram Shed',
  view: [1082.2, -54.6, 1073.6, -58.9, 4.2],
  wall: scanOf(gault),
  roof: scanOf(redTile),
  eaves,
  mass(k, site) {
    if (site.points.length !== 4) return false
    const deep = shed.local(shedRing[2])[1],
      mid = shedWide / 2
    eachWall(k, site, shedRing, (w, i, base, ground) => {
      if (i === 0) {
        street(k, w, base, ground)
        corbels(k, w)
        // Back of the parapet, seen from above.
        k.at(0, 0, -0.24, 0, () => walling(k, box(0, eaves - 0.4, w, cap), gault))
      } else if (i === 1) {
        yardSide(k, w, base, ground)
        // The parapet turns the corner for one brick pier.
        corbels(k, w, 0, 0.5)
        block(k, 0.25, (eaves + cap) / 2, -0.1, 0.5, cap - eaves, 0.2, gault)
        k.at(w / 2 + 0.2, 0, 0, 0, () =>
          k.at(-(w - 0.4) / 2, 0, 0, 0, () => gutter(k, w - 0.4, eaves - 0.06, 0.2, iron, 0))
        )
      } else if (i === 2) {
        const g = ground(w / 2)
        const pane = (x: number, sill: number, wide = 1.15): Light => ({
          x,
          sill,
          w: wide,
          h: 1.5,
          arch: 0.12,
          leaves: 2,
          paint: timber,
          head: red,
          ledge: 'brick:#8a8b90',
        })
        const door = { x: 1.3, sill: g + 0.04, w: 1, h: 2.2, arch: 0.12, head: red }
        const gable: Vec2[] = [
          [0, base],
          [w, base],
          [w, eaves],
          [w - mid, ridge - 0.04],
          [0, eaves],
        ]
        walling(k, gable, gault, [
          { ...door, fill: (kit, o) => doors(kit, o, { paint: brown }) },
          pane(4.2, g + 0.95),
          pane(1.9, g + 4),
          pane(4.5, g + 4),
        ])
      } else walling(k, box(0, base, w, eaves), gault)
    })
    const edge = offset(shedRing, (i) => (i === 1 || i === 2 ? 0.24 : i === 3 ? 0.05 : -0.2)).map(shed.local),
      fall = (ridge - eaves) / mid,
      low = eaves - 0.24 * fall
    const o = edge.map(([s, d], i): Point => [s, d, i === 1 || i === 2 ? low : eaves])
    const hip: Point = [mid, 2.7, ridge],
      end: Point = [mid, deep + 0.24, ridge]
    slopes(
      k,
      shed,
      [
        [o[1], o[2], end, hip],
        [o[3], o[0], hip, end],
        [o[0], o[1], hip],
      ],
      redTile
    )
    crest(k, shed, hip, end, 'matte:#7d5342', 0.1)
    for (const c of [o[0], o[1]]) crest(k, shed, c, hip, 'matte:#7d5342', 0.09)
    return true
  },
}
export default model
