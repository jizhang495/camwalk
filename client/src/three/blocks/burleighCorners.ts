import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { side } from '../regional/fitzroyParts'
import { level } from '../regional/fitzroySouthParts'
import { bistro, counter, shelves } from './displayJoinery'

// Both sides of Adam and Eve Street have cut corners. Start each floor
// with the two ends of the splay and line only the two party walls.
export function cornerRoom(k: Kit, outline: Vec2[], h: number, walls: string, floor: string) {
  level(k, outline, 0, floor, 1)
  level(k, outline, h, '#e8e0cc')
  for (const i of [2, 3])
    side(k, outline[i], outline[i + 1], (w) => {
      k.box(w / 2, h / 2, -0.05, w, h, 0.1, walls)
      k.box(w / 2, 0.063, -0.11, w, 0.126, 0.02, '#6a5850')
    })
}

const walnut = '#765537'
const pale = '#ebd9bb'
const metal = 'metal:#9d9a91'

function upholstery(k: Kit, w: number, fabric: string) {
  const cushions = w > 1.4 ? 2 : 1
  for (const s of [-1, 1]) {
    for (const z of [-0.313, 0.313]) k.box(s * (w / 2 - 0.124), 0.092, z, 0.089, 0.184, 0.092, walnut)
    k.box(s * (w / 2 - 0.082), 0.434, 0, 0.164, 0.563, 0.915, fabric)
  }
  k.box(0, 0.237, 0, w - 0.324, 0.18, 0.89, fabric)
  const seat = (w - 0.33) / cushions
  for (let i = 0; i < cushions; i++) {
    const x = (i - (cushions - 1) / 2) * seat
    k.box(x, 0.416, 0.081, seat - 0.012, 0.186, 0.756, fabric)
    k.box(x, 0.639, -0.32, seat - 0.01, 0.651, 0.229, fabric, -0.164)
  }
  k.box(w / 2 - 0.407, 0.74, -0.029, 0.403, 0.399, 0.178, pale, -0.209, 0.084, 0.21)
}

function chest(k: Kit) {
  k.box(0, 0.056, 0, 0.703, 0.112, 0.418, walnut)
  k.box(0, 0.444, 0, 0.773, 0.664, 0.432, walnut)
  k.box(0, 0.805, 0, 0.844, 0.058, 0.513, '#ba905c')
  for (const y of [0.227, 0.444, 0.661]) {
    k.box(0, y, 0.226, 0.715, 0.193, 0.038, '#a6774e')
    k.box(0, y, 0.257, 0.125, 0.03, 0.034, metal)
  }
  k.cyl(0, 0.886, 0, 0.081, 0.143, 0.104, '#3f6264', 10)
  k.cyl(0, 1.115, 0, 0.022, 0.022, 0.354, metal, 8)
  k.cyl(0, 1.364, 0, 0.14, 0.257, 0.334, '#dfbc83', 12)
  k.cyl(0, 1.194, 0, 0.235, 0.235, 0.017, 'light:#fff0cb', 12)
}

// Mixed framed prints on the picture ledges and beside the armchair,
// as in the October 2021 view. Small, original landscape motifs.
function pictures(k: Kit, count: number, pitch: number, w: number) {
  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) / 2) * pitch
    const height = w * (i % 2 ? 0.91 : 1.24)
    const y = height / 2
    k.box(x, y, 0, w, height, 0.044, i % 2 ? walnut : '#454342')
    k.box(x, y, 0.026, w * 0.885, height * 0.902, 0.014, pale)
    k.box(x, y, 0.034, w * 0.73, height * 0.734, 0.006, i % 2 ? '#919fa0' : '#bfa887')
    k.box(x, height * 0.229, 0.04, w * 0.73, height * 0.192, 0.008, '#48665e')
    k.tri(
      [x - w * 0.321, height * 0.313, 0.048],
      [x + w * 0.264, height * 0.313, 0.048],
      [x + w * (i % 2 ? 0.224 : -0.172), height * 0.588, 0.048],
      '#825445'
    )
  }
}

// British Red Cross Furniture and Electrical, 46–47. Placement and
// colour of donated goods are estimates. The window on Adam and Eve
// Street has a much higher sill than the one on Burleigh Street.
// https://www.redcross.org.uk/shop/find-a-charity-shop/cambridge-furniture-and-electrical
export function furniture(k: Kit, outline: Vec2[], h: number) {
  cornerRoom(k, outline, h, '#ede6d6', '#c7bfaf')
  for (const x of [0.659, 3.279, 5.902])
    for (const d of [2.911, 6.665]) k.box(x, h - 0.029, -d, 0.216, 0.058, 2.647, 'light:#fff2d9')
  // Grouped sofa and lamp in the Burleigh window, dining set beyond.
  k.at(4.42, 0, -1.003, 0.061, () => upholstery(k, 1.954, '#5b747a'))
  k.at(6.283, 0, -0.854, -0.153, () => {
    chest(k)
    k.box(-0.187, 0.681, 0.264, 0.197, 0.238, 0.013, '#ede6d3')
    k.box(-0.187, 0.724, 0.273, 0.123, 0.038, 0.01, '#993532')
  })
  k.at(5.742, 0, -2.726, -0.8, () => upholstery(k, 1.074, '#d1b990'))
  side(k, outline[2], outline[3], () => {
    for (const y of [0.846, 1.734]) {
      k.box(3.936, y, -0.242, 5.014, 0.058, 0.288, walnut)
      k.at(3.936, y + 0.029, -0.192, Math.PI, () => pictures(k, 7, 0.686, 0.548))
    }
  })
  k.at(4.047, 0.507, -0.862, -0.086, () => pictures(k, 2, 0.414, 0.368))
  k.at(3.418, 0, -3.321, 0.269, () => bistro(k, walnut, '#b39970'))
  k.at(3.518, 0, -6.747, 0, () => counter(k, 2.238, '#9d754a', pale))
  k.at(1.272, 0, -8.433, 0, () => shelves(k, 2.941, walnut, ['#ada696', '#cedae0', '#3c4846', '#c67643']))
  for (const x of [5.591, 6.254]) {
    k.box(x, 1.121, -7.899, 0.658, 2.242, 0.643, walnut)
    k.box(x, 1.159, -7.553, 0.608, 2.087, 0.052, '#b48b58')
    k.box(x + (x < 6 ? 0.219 : -0.219), 1.224, -7.502, 0.027, 0.211, 0.048, metal)
  }
}

// In the frame of the side windows, +Z towards Adam and Eve Street.
export function electrical(k: Kit) {
  k.at(0, 0, -1.023, 0, () => {
    k.box(0, 0.483, 0, 2.045, 0.966, 0.45, walnut)
    k.box(0, 0.999, 0, 2.126, 0.066, 0.521, '#ba905c')
    k.box(0, 1.122, 0, 0.055, 0.18, 0.07, metal)
    k.box(0, 1.513, 0, 1.153, 0.666, 0.071, '#262b2d')
    k.box(0, 1.513, 0.04, 1.093, 0.595, 0.009, 'glass:#50636b')
    for (const x of [-0.841, 0.841]) {
      k.box(x, 1.321, 0, 0.254, 0.578, 0.251, '#3b3431')
      for (const y of [1.213, 1.451]) k.cyl(x, y, 0.133, 0.09, 0.09, 0.027, '#17191a', 10, Math.PI / 2)
    }
  })
  k.at(0, 0.85, -0.259, 0, () => pictures(k, 7, 0.417, 0.326))
  // Stacked white goods behind the last narrow pane.
  k.at(-2.983, 0, -0.882, 0, () => {
    for (const y of [0.431, 1.293]) {
      k.box(0, y, 0, 0.673, 0.862, 0.607, '#ebe9de')
      k.cyl(0, y - 0.039, 0.32, 0.232, 0.232, 0.043, metal, 14, Math.PI / 2)
      k.cyl(0, y - 0.039, 0.343, 0.18, 0.18, 0.017, 'glass:#46555b', 14, Math.PI / 2)
      k.box(0.109, y + 0.328, 0.309, 0.369, 0.093, 0.017, '#55585c')
    }
  })
  k.at(-1.677, 0, -1.177, 0.139, () => chest(k))
  k.at(1.718, 0, -1.291, -0.256, () => upholstery(k, 1.021, '#b28e58'))
}
