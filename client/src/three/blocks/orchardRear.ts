import type { Kit } from '../kit'
import { casement, face } from '../regional/chieftainJoinery'
import { panel } from './botolphMasonry'
import { clearPane } from './norfolkJoinery'
import { frame, roomWindow } from './orchardHotels'
import { coping, pipe, render, width, yellow } from './orchardApartments'

// The rear entry to the flats is behind glass, with the stair visible
// above the entrance hood. There is no public access from the service yard.
// https://www.rightmove.co.uk/house-prices/details/8abd5579-a4e3-40fd-9d00-5a194c27dc5c
function stair(k: Kit, w: number) {
  const salmon = 'render:#c77e74'
  const side = (w - 4.509) / 2
  for (const s of [-1, 1]) {
    k.box((s * (w - side)) / 2, 5.686, -2.265, side, 12.243, 4.54, salmon)
    k.box(s * 2.267, 4.729, -1.921, 0.081, 9.531, 3.816, render)
  }
  k.box(0, 10.487, -1.463, w, 2.642, 2.95, salmon)
  k.box(0, 11.827, -2.285, w + 0.102, 0.062, 4.692, coping)
  k.box(0, 2.528, -1.102, 4.569, 0.667, 2.218, salmon)
  k.box(0, 2.362, 0.435, 5.195, 0.222, 0.946, frame)
  k.box(0, 4.685, -3.853, 4.547, 9.664, 0.143, render)
  k.box(0, 0.014, -1.884, 4.567, 0.128, 3.784, '#9c988c')
  for (const y of [3.862, 6.764]) {
    k.box(0, y - 0.076, -0.886, 4.527, 0.153, 1.68, '#b6b4b0')
    panel(k, 0, y - 0.288, 0.011, 4.466, 0.633, 'glass:#3f4850')
    k.box(0, y + 0.824, -0.422, 4.49, 0.044, 0.041, frame)
    for (let j = 0; j < 24; j++) k.box(j * 0.186 - 2.136, y + 0.416, -0.423, 0.021, 0.829, 0.025, frame)
    // A diagonal flight behind the front landing, partly seen in the photo.
    k.box(0, y - 1.489, -2.641, 4.953, 0.194, 1.142, '#c0c0bc', 0, 0, 0.6)
    k.rod(-2.011, y - 2.042, -2.079, 2.05, y + 0.741, -2.079, 0.023, frame)
  }
  for (const [lo, hi] of [
    [0.073, 2.246],
    [2.842, 9.164],
  ]) {
    const y = (hi + lo) / 2
    panel(k, 0, y, 0.017, 4.561, hi - lo, clearPane)
    for (const x of [-2.226, -1.136, 1.136, 2.226]) k.box(x, y, 0.052, 0.074, hi - lo, 0.123, frame)
    for (const h of [lo, hi]) k.box(0, h, 0.041, 4.539, 0.096, 0.159, frame)
  }
  k.box(0, 1.183, 0.071, 0.065, 2.214, 0.114, frame)
  k.box(0, 0.962, 0.082, 4.512, 0.053, 0.089, frame)
  k.box(2.948, 1.143, 0.059, 0.644, 0.721, 0.099, frame)
  for (const x of [2.814, 3.065])
    for (const y of [1.05, 1.203, 1.356]) panel(k, x, y, 0.118, 0.105, 0.044, '#aea399')
  pipe(k, 3.515, 0, 10.25)
}

function serviceDoor(k: Kit, x: number) {
  panel(k, x, 1.163, 0.012, 1.263, 2.334, frame)
  panel(k, x, 1.151, 0.024, 1.122, 2.246, 'metal:#575453')
  for (let i = 0; i < 9; i++) panel(k, x, 1.434 + 0.077 * i, 0.029, 0.953, 0.023, '#302d29')
  k.box(x + 0.396, 0.957, 0.077, 0.137, 0.034, 0.052, 'metal:#d4caba')
  k.box(x, 2.472, 0.119, 0.371, 0.103, 0.183, '#858987')
}

function serviceBay(k: Kit, w: number) {
  k.box(w / 2, 1.851, -1.821, w, 4.565, 3.642, yellow)
  k.box(w / 2, 4.17, -1.834, w + 0.043, 0.083, 3.711, coping)
  const n = Math.ceil(w / 7.156)
  for (let j = 0; j < n; j++) {
    const x = ((j + 0.27) * w) / n
    serviceDoor(k, x)
    if (j % 2 === 0) {
      k.box(x + 1.846, 2.626, 0.128, 1.116, 0.741, 0.297, '#afaea6')
      k.cyl(x + 1.782, 2.626, 0.298, 0.279, 0.279, 0.047, 'metal:#51524e', 12, Math.PI / 2)
    }
    pipe(k, x - 0.974, 0, 3.714)
  }
}

export function serviceRear(k: Kit) {
  face(k, [width, 14.16], [0, 14.16], () => {
    k.at(9.86, 0, 0, 0, () => stair(k, 9.121))
    k.at(0, 0, -1.224, 0, () => {
      for (const x of [1.413, 3.951]) {
        casement(k, x, 5.018, 0.735, 0.841, 4)
        casement(k, x, 8.315, 0.742, 0.858, 3)
      }
      panel(k, 1.412, 7.077, 0.014, 0.697, 2.47, render)
      pipe(k, 2.635, 0, 10.425)
    })
    k.at(14.42, 0, 0, 0, () => serviceBay(k, 41.571))
    k.at(64.116, 0, 0, 0, () => serviceBay(k, 19.072))
    k.at(59.99, 0, 0, 0, () => stair(k, 8.252))
  })
  face(k, [84.189, 9.962], [15.597, 9.962], (w) => {
    for (let i = 0; i < 16; i++) {
      const x = ((i + 0.5) * w) / 16
      if (x > 40 && x < 50) continue
      if (i < 4 || i % 4 === 0) panel(k, x, 7.613, 0.008, w / 16, 6.803, render)
      for (const y of [4.547, 7.616]) roomWindow(k, x, y + 1.134, i % 2 ? 1.174 : 1.698, 2.255, i + 2)
      panel(k, x, 7.185, 0.012, i % 2 ? 1.174 : 1.698, 0.826, 'glass:#57646a')
    }
  })
}
