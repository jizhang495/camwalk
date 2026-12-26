import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, panel, stack, wall, type Light, type Look } from '../regional/defrevilleParts'
import { downpipe, leaves } from '../regional/tenisonMasonry'
import { glazing, onFront, planting, skewRoof, threshold } from '../regional/trafalgarParts'
import { cottageBack, cottageNorth, cottageScreen, cottageSouth } from '../regional/trafalgarPlan'
import type { BuildingDetail } from './types'

// 2a Trafalgar Road, a small house beside the gate of Nelson Court. A
// photograph of 15 July 2015 (https://www.geograph.org.uk/photo/4577962) shows
// the front with its two deep recesses and the blank gable to the south. The
// side toward the courtyard follows an architects' photograph without a date.
// Heights come from the Environment Agency survey of 2022.
const grey: Look = {
  brick: coat('gault:#a89d86'),
  red: coat('gault:#b3a78f'),
  stone: '#c7c0b0',
  frame: '#edece6',
}
const slate = coat('slate:#66696c')
const eaves = 5.95,
  ridge = 8.35,
  crown = 3.65,
  back = cottageBack
/** The ends follow the outline: the north one leans, the south one is square. */
const north = cottageNorth,
  south = cottageSouth
const span = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])

function front(k: Kit, step: number) {
  const recess = (l: number, r: number, low: number): Light => ({
    x: (l + r) / 2,
    w: r - l,
    low,
    top: 2.5,
    panes: 'open',
    head: 'none',
    deep: 0.62,
  })
  const sash = (x: number, w: number): Light => ({ x, w, low: 3.55, top: 5.0, panes: [1, 1], head: 'brick' })
  wall(k, [0, 0], [7.3, 0], eaves, grey, {
    base: -0.3,
    lights: [recess(0.7, 2.6, 0.02), recess(4.6, 5.9, 0.02), sash(1.75, 0.95), sash(5.35, 1.15)],
    more: () => {
      // Blue door with a white side light at the back of the first recess.
      const z = -0.62
      k.box(1.65, 1.26, z - 0.02, 1.9, 2.5, 0.04, '#ecebe5')
      k.at(2.08, 0, 0, 0, () =>
        leaves(k, 0, 0.05, 0.86, 2.02, z + 0.05, 1, '#2f4a6b', [
          [0.16, 0.8, false],
          [0.92, 1.4, false],
          [1.5, 1.88, true],
        ])
      )
      glazing(k, 2.08 - 0.45, 2.08 + 0.45, 2.1, 2.48, z + 0.03, { frame: '#ecebe5', bar: 0.05 })
      glazing(k, 0.76, 1.55, 0.06, 2.48, z + 0.03, { frame: '#ecebe5', bar: 0.07, rails: [0.9, 2.1] })
      k.box(1.65, Math.min(0, step) / 2, -0.28, 1.88, 0.08 + Math.abs(step), 0.66, '#a9a69d')
      // The other recess holds a sash over a planted box.
      panel(k, 4.6, 5.9, 0, 0.95, z, grey.brick)
      panel(k, 4.6, 5.9, 0, 2.5, z - 0.01, grey.brick)
      glazing(k, 4.75, 5.75, 0.95, 2.4, z + 0.04, { frame: '#edece6', bar: 0.07, rails: [1.67] })
      k.box(5.25, 0.27, -0.32, 1.2, 0.5, 0.42, '#3d3a37')
      k.box(5.25, 2.48, -0.3, 1.32, 0.05, 0.6, grey.brick.tint)
      for (const x of [1.75, 5.35]) k.box(x, 3.495, 0.055, x > 3 ? 1.37 : 1.17, 0.09, 0.15, '#b9b09c')
      k.box(0.3, 5.05, 0.06, 0.2, 0.28, 0.1, '#e5e5e0')
      downpipe(k, 0.12, eaves - 0.2, 0.05)
    },
  })
  if (k.scope !== 'building') planting(k, [4.8, 0.32], [5.7, 0.32], 0.75, 2)
}
function rest(k: Kit) {
  const side = (a: Vec2, b: Vec2, lights: Light[] = [], more?: (w: number) => void) => {
    const w = span(a, b),
      flip = a[1] > b[1]
    const at = (v: number) => (Math.abs(v - a[1]) / Math.abs(b[1] - a[1])) * w
    const line: Vec2[] = [
      [at(flip ? back : 0), eaves],
      [at(crown), ridge],
      [at(flip ? 0 : back), eaves],
    ]
    wall(k, a, b, line, grey, { base: -0.3, lights, more })
  }
  side([south(0), 0], [south(back), back])
  side([north(back), back], [north(0), 0], [])
  const small = (x: number, low: number, w = 0.95): Light => ({
    x,
    w,
    low,
    top: low + 1.35,
    panes: [2, 1],
    head: 'brick',
  })
  const [a, b] = [south(back), north(back)]
  wall(k, [a, back], [b, back], eaves, grey, {
    base: -0.3,
    lights: [
      small(1.6, 0.95),
      small(1.6, 3.6),
      small(5.2, 3.6),
      { ...small(4.6, 0.04, 1.6), top: 2.2, panes: 'open' },
    ],
    more: (w) => {
      glazing(k, 3.8, 5.4, 0.04, 2.2, -0.09, { posts: [4.6], frame: '#edece6', bar: 0.08 })
      downpipe(k, w - 0.3, eaves - 0.2, 0.05)
      // Dish under the eaves, as seen from the court.
      k.cyl(3.1, 5.2, 0.32, 0.29, 0.24, 0.05, '#5c6064', 10, Math.PI / 2 - 0.35)
      k.rod(3.1, 5.2, 0.02, 3.1, 5.2, 0.3, 0.02, '#5c6064', 4)
    },
  })
  skewRoof(k, {
    left: (v) => north(v) - 0.05,
    right: (v) => south(v) + 0.05,
    v: [0, crown, back],
    eaves: [eaves, eaves],
    ridge,
    cover: slate,
    over: [0.24, 0.22],
    board: '#2f3032',
  })
  stack(k, {
    u: [north(crown) + 0.1, north(crown) + 0.95],
    v: [crown - 0.3, crown + 0.3],
    foot: ridge - 0.8,
    top: 9.35,
    brick: grey.brick,
    flare: 0.06,
    pots: 2,
    high: 0.35,
  })
  if (k.scope === 'building') return
  // Boarded screen from the south corner of the house to the edge of the court.
  k.at(cottageScreen.u, 0, -cottageScreen.v, 0, () => {
    // Level boards on both sides of the posts.
    for (let i = 0; i < 15; i++)
      k.box(
        cottageScreen.long / 2,
        0.12 + i * 0.118,
        0,
        cottageScreen.long,
        0.1,
        0.05,
        i % 3 ? '#74452f' : '#683d29'
      )
    for (const u of [0.06, 0.8, 1.55]) k.box(u, 0.9, 0, 0.08, 1.8, 0.08, '#5d3826')
  })
}

const model: BuildingDetail = {
  id: 'w166374926',
  name: '2a Trafalgar Road',
  view: [645.4, -1145.2, 649, -1152.4, 3.8],
  wall: grey.brick.tint,
  roof: slate.tint,
  eaves,
  mass(k, site) {
    onFront(k, 'cottage', () => {
      front(k, threshold(k, site, 'cottage', 1.6, -0.6))
      rest(k)
    })
    return true
  },
}
export default model
