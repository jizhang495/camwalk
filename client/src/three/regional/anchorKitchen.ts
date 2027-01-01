import { panel } from '../blocks/botolphMasonry'
import { clearPane } from '../blocks/norfolkJoinery'
import type { Kit } from '../kit'
import { kitchenLength as length, kitchenInset, buttInset } from './anchorPlots'
import type { Coat } from './homeFinish'
import { paintWall, type Hole } from './homeFronts'
import { ploughWall } from './ploughmanHouses'
import { metal, wall } from './railwayLights'
import { opening } from './renardLights'

// Photos 2 and 3 look through the room towards the double doors.
// Counter on the garage side, short breakfast bar and pale flooring.
// https://www.onthemarket.com/details/15996437/#/photos/2
// https://www.onthemarket.com/details/15996437/#/photos/3
function room(k: Kit, w: number) {
  const white = 'matte:#e6e0d6',
    oak = 'matte:#a19380'
  const mid = -1.638
  panel(k, w / 2, 1.29, -5.479, w, 2.558, 'matte:#aea798', 0.77, 0.965)
  k.box(w / 2, 2.532, -2.788, w - 0.334, 0.087, 5.531, white)
  for (const side of [0.171, w - 0.171]) {
    k.box(side, 1.294, -2.738, 0.235, 2.472, 5.519, white)
    k.box(side, 1.282, length / 2, 0.271, 2.434, length - 0.013, white)
  }
  for (let j = 0; j < 15; j++)
    k.box(0.35 + j * 0.261, 0.061, mid, 0.26, 0.078, 7.656, j % 3 ? 'matte:#b7b1a7' : 'matte:#b2aa9e')
  for (let j = 0; j < 7; j++) k.box(0.596, 0.526, -2.398 - j * 0.472, 0.625, 0.819, 0.465, oak)
  k.box(0.624, 0.957, -3.729, 0.69, 0.059, 3.251, white)
  for (let j = 0; j < 3; j++) {
    k.box(1.203 + 0.565 * j, 0.52, -2.479, 0.559, 0.831, 0.651, oak)
    k.box(1.397 + 0.565 * j, 0.774, -2.139, 0.022, 0.169, 0.029, 'metal:#81817d')
  }
  k.box(1.681, 0.958, -2.36, 1.916, 0.061, 0.883, white)
  for (const z of [-2.47, -4.961]) k.box(0.506, 1.998, z, 0.402, 0.723, 0.787, oak)
  k.box(0.531, 2.166, -3.457, 0.389, 0.81, 0.532, metal)
  k.box(0.624, 1.789, -3.457, 0.684, 0.099, 0.851, 'metal:#989991')
  k.box(0.355, 0.751, 1.26, 0.133, 0.871, 1.228, white)
}

function closed(k: Kit, o: Hole, centre = false) {
  const { x, w, low, top } = o
  const y = (low + top) / 2,
    h = top - low
  panel(k, x, y, -0.094, w, h, clearPane)
  for (const u of [x - w / 2 + 0.035, x + w / 2 - 0.035]) k.box(u, y, -0.061, 0.07, h, 0.143, metal)
  for (const v of [low + 0.038, top - 0.038]) k.box(x, v, -0.059, w - 0.137, 0.076, 0.143, metal)
  if (centre) {
    k.box(x, y, -0.061, 0.127, h - 0.149, 0.143, metal)
    k.box(x - 0.097, 1.093, 0.047, 0.174, 0.038, 0.069, 'metal:#acaa9e')
  }
}

function slate(k: Kit, w: number) {
  const fall = 0.204,
    angle = Math.atan(fall),
    scale = Math.hypot(fall, 1)
  const roof = 'slate:#65636a'
  const middle = w / 2
  function strip(x: number, z: number, width: number, run: number, tint: string, rise = 0, deep = 0.135) {
    k.box(x, 2.986 - z * fall + rise, z, width, deep, run * scale, tint, angle)
  }
  strip(middle, 0.204, w + 0.136, 0.416, roof)
  strip(middle, length - 0.348, w + 0.136, 0.86, roof)
  strip(middle, 0.986, 0.762, 1.148, roof)
  for (const side of [-1, 1]) {
    strip(middle + side * (w / 4 + 0.6055), 0.986, w / 2 - 1.075, 1.148, roof)
    const x = middle + 0.762 * side
    strip(x, 0.986, 0.762, 1.148, 'glass:#727c81', 0.008, 0.06)
    for (const across of [-1, 1]) {
      strip(x + across * 0.367, 0.986, 0.077, 1.201, metal, 0.084, 0.098)
      strip(x, 0.986 + across * 0.545, 0.743, 0.078, metal, 0.084, 0.098)
    }
  }
  k.box(middle, 2.421, length + 0.067, w + 0.192, 0.127, 0.15, metal)
}

export function kitchen(k: Kit, main: number, brick: Coat, high: number, peak: number) {
  const w = main - kitchenInset
  const openingBack = opening(w / 2, w - 0.649, 0.082, 2.471, 'recess')
  const upper = [0, 1].flatMap((j) =>
    [0.314, 0.672].map((t) => opening(t * main, 0.875, 3.672 + 2.674 * j, 5.006 + 2.674 * j))
  )
  ploughWall(k, main, high, brick, [openingBack, ...upper], 12, peak)
  for (const side of [-1, 1]) {
    const a = side === 1 ? 2.471 : 2.951,
      b = side === 1 ? 2.951 : 2.471
    k.at(side === 1 ? w : 0, 0, side === 1 ? length : 0, (side * Math.PI) / 2, () =>
      paintWall(k, {
        w: length,
        base: -0.314,
        tops: [
          [0, a],
          [length, b],
        ],
        holes: [],
        paint: () => brick,
      })
    )
  }
  room(k, w)
  slate(k, w)
  k.at(0, 0, length, 0, () => {
    const doors = opening(w / 2, 1.958, 0.104, 2.231, 'recess')
    const panes = [-1, 1].map((s) => opening(w / 2 + 1.284 * s, 0.53, 1.138, 2.231, 'recess'))
    wall(k, w, 2.446, brick, [doors, ...panes], 2)
    closed(k, doors, true)
    for (const o of panes) closed(k, o)
    k.box(w - 0.368, 1.877, 0.056, 0.182, 0.233, 0.164, metal)
    panel(k, w - 0.368, 1.886, 0.145, 0.112, 0.132, 'light:#e3daca')
    k.cyl(w - 0.148, 1.797, 0.061, 0.047, 0.047, 1.245, metal, 7)
    k.rod(w - 0.148, 1.289, 0.065, w - buttInset, 1.205, 0.281, 0.043, metal, 7)
    k.cyl(w - buttInset, 0.127, 0.388, 0.304, 0.317, 0.264, metal, 10)
    k.cyl(w - buttInset, 0.776, 0.388, 0.344, 0.294, 1.039, 'matte:#38504c', 12)
    k.cyl(w - buttInset, 1.305, 0.388, 0.356, 0.356, 0.055, metal, 12)
  })
}
