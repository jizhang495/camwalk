import type { Kit } from '../kit'
import { cornerRoom, pendant } from '../regional/hillsDisplay'
import { onSite } from '../regional/hillsVillas'
import { coat, panel as brickFace } from '../regional/homeFinish'
import { lattice } from '../regional/regentShopParts'
import { opening, panel } from './botolphMasonry'
import { counter } from './displayJoinery'
import type { BuildingDetail } from './types'

// The higher gabled range has the controlled entrance. The stepped,
// smaller range to its right houses the reception behind three panes.
// https://public.sturents.com/photos/9446241.jpg
const frame = '#28282b'
const pane = 'plateGlass:#94a9aa'
const brick = coat('brick:#b69c82')
const oak = 'board:#94623d'
const cream = '#f0e6cc'

function screen(k: Kit, x: number, w: number, head: number, lights: number, depth: number) {
  lattice(k, opening(x, w, 0.04, head, depth), lights, 1, frame, pane)
  for (let i = 0; i < lights * 9; i++) {
    const u = x + ((i + 0.5) / (lights * 9) - 0.5) * w
    panel(k, u, 1.423, -depth + 0.015, 0.058, 0.058, cream)
  }
}

function reception(k: Kit) {
  for (const x of [1.249, 3.747, 6.245]) k.box(x, 4.018, -0.08, 1.211, 0.081, 0.074, frame)
  cornerRoom(
    k,
    [
      [0.161, 0],
      [7.333, 0],
      [7.333, -4.187],
      [0.161, -4.187],
    ],
    1,
    2.73,
    oak,
    '#a89580'
  )
  screen(k, 3.747, 7.172, 2.659, 3, 0.121)
  panel(k, 3.543, 1.514, -4.17, 2.407, 2.428, cream)
  panel(k, 3.543, 1.758, -4.15, 1.045, 0.807, '#27231f')
  for (let i = 0; i < 9; i++)
    panel(
      k,
      3.081 + i * 0.115,
      1.729,
      -4.14,
      0.11,
      0.413 + Math.sin(i * 0.753) * 0.244,
      i % 2 ? '#6b8581' : '#868477'
    )
  k.at(3.88, 0, -2.855, 0, () => counter(k, 3.841, oak, cream))
  for (const x of [2.211, 4.339]) {
    k.box(x, 1.195, -2.974, 0.041, 0.437, 0.049, frame)
    k.box(x, 1.347, -2.974, 0.469, 0.303, 0.036, frame)
    pendant(k, x, -1.93, 2.729, cream)
  }
  for (let i = 0; i < 11; i++) k.box(0.347 + i * 0.142, 1.365, -1.636, 0.047, 2.734, 0.091, '#835635')
}

function entrance(k: Kit, phase: number) {
  const w = 18.656 / 7
  for (let i = 0; i < 7; i++) k.box((i + 0.5) * w, 4.018, -0.075, 1.211, 0.081, 0.074, frame)
  // Ground floor rooms are screened for privacy. The vertical spandrels
  // interrupt the brickwork on every other bay beside the doorway.
  let left = 0.17
  const masonry = (l: number, r: number, top = 2.606) => {
    k.box((l + r) / 2, top / 2, -0.139, r - l, top, 0.272, '#9e846c')
    brickFace(k, l, r, 0.04, top, 0, brick, phase)
  }
  for (let i = 0; i < 5; i++) {
    const x = (i + 0.5) * w
    masonry(left, x - 0.621)
    masonry(x - 0.621, x + 0.621, 0.721)
    lattice(k, opening(x, 1.243, 0.719, 2.61, 0.122), 1, 1, frame, i % 2 ? 'glass:#92928a' : 'glass:#505456')
    if (i % 2 === 0) {
      k.box(x, 2.907, 0.006, 1.243, 0.657, 0.023, '#353435')
      panel(k, x, 2.283, -0.108, 1.113, 0.451, '#30363a')
    }
    left = x + 0.621
  }
  masonry(left, 13.521)
  masonry(17.563, 18.486)
  cornerRoom(
    k,
    [
      [13.521, 0],
      [17.563, 0],
      [17.563, -4.53],
      [13.521, -4.53],
    ],
    1,
    2.724,
    oak,
    '#817364'
  )
  screen(k, 15.542, 4.042, 2.607, 3, 0.516)
  screen(k, 15.542, 4.042, 2.607, 3, 3.812)
  for (const x of [13.525, 17.55]) k.box(x, 1.317, -0.278, 0.068, 2.593, 0.551, frame)
  k.box(15.541, 0.034, -0.348, 4.07, 0.068, 0.918, '#777068')
  k.box(15.541, 2.59, -0.329, 4.07, 0.075, 0.771, frame)
  k.box(16.078, 1.257, -0.384, 0.044, 0.857, 0.043, '#cec3a5')
  k.box(16.471, 1.188, -0.459, 0.191, 0.291, 0.074, frame)
  panel(k, 16.471, 1.215, -0.413, 0.133, 0.043, '#b8e0d2')
  panel(k, 15.54, 1.383, -4.502, 4.014, 2.487, '#433e35')
  for (const x of [2.758, 8.026, 18.127]) {
    k.box(x, 2.382, 0.084, 0.203, 0.089, 0.168, frame)
    panel(k, x, 2.362, 0.174, 0.186, 0.024, cream)
  }
}

function plant(k: Kit) {
  for (const x of [5.88, 10.64, 15.38]) {
    k.box(x, 11.812, -6.624, 0.767, 0.369, 0.986, 'zinc:#9d9587')
    panel(k, x, 11.871, -6.127, 0.695, 0.16, '#413f39')
  }
  for (const yaw of [0, Math.PI]) {
    k.at(18.181, 0, -8.42, yaw, () => brickFace(k, -0.895, 0.895, 8.67, 12.135, 1.968, brick))
    k.at(18.181, 0, -8.42, yaw + Math.PI / 2, () => brickFace(k, -1.968, 1.968, 8.67, 12.135, 0.895, brick))
  }
  k.box(18.181, 12.166, -8.42, 1.911, 0.138, 4.061, frame)
  const sign = 'StudentCastle'
  k.box(17.764, 4.043, 0.514, 0.133, 1.676, 1.054, frame)
  for (const side of [-1, 1])
    k.sign(
      17.764 + side * 0.071,
      4.072,
      0.563,
      1.425,
      0.214,
      sign,
      'transparent',
      '#fffdf5',
      (side * Math.PI) / 2,
      { vertical: true, border: false }
    )
}

const castle: BuildingDetail = {
  id: 'w367298800',
  name: 'Student Castle Cambridge',
  aliases: ['Student Castle', '1 Milton Road'],
  view: [463.2, -1152.4, 459.8, -1161.9, 2.353],
  extra(k, b) {
    const a = b.points[8],
      end = b.points[0]
    const dx = end[0] - a[0],
      dz = end[1] - a[1]
    onSite(k, a, end, () => {
      // Continue the stretcher courses of the main wall into the recessed storefront.
      entrance(k, (a[0] * dx + a[1] * dz) / Math.hypot(dx, dz))
      plant(k)
    })
    onSite(k, b.points[1], b.points[2], () => reception(k))
  },
}
export default castle
