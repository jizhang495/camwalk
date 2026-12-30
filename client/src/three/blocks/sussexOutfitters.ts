import type { Kit } from '../kit'
import { dressForm } from './displayForms'
import { counter, lining } from './displayJoinery'
import { framedPrint, mannequin } from './shopDisplays'
import { splayedRoom } from './sussexRooms'
import { boardsY, coatStand, knitTable, pendant } from './trinityOutfitters'

const oak = '#ae835c',
  brass = 'metal:#bf9f6f',
  iron = '#363239',
  white = '#efe8d9'
const top = 2.81

// Sussex Street's first party wall is slightly skew to the columns.
// Keep the moulding samples, workbench and flat files clear of its return.
export function framingCentre(k: Kit, w: number) {
  const half = w / 2
  splayedRoom(
    k,
    [
      [-half, 0],
      [half, 0],
      [half, -5.636],
      [0.364 - half, -5.636],
    ],
    1,
    top,
    '#d7d0bd',
    '#a18a77'
  )
  // Vary the hanging heights and leave the table clear for cutting mounts.
  for (const [i, x] of [-3.42, -1.74, 0.137, 1.638].entries()) {
    framedPrint(k, x, i % 2 ? 1.51 : 1.796, -5.593, i % 2 ? 1.374 : 0.963, i % 2 ? 0.97 : 1.342, i)
    k.box(x, 2.756, -3.316, 0.052, 0.108, 3.257, iron)
    for (const z of [-2.127, -4.719]) {
      k.cyl(x, 2.634, z, 0.066, 0.102, 0.162, iron, 8, -0.46)
      k.cyl(x, 2.552, z + 0.042, 0.091, 0.091, 0.008, 'light:#ffe3b0', 8, -0.46)
    }
  }
  k.box(3.531, 1.422, -5.564, 1.393, 2.687, 0.053, '#654939')
  for (let i = 0; i < 7; i++) {
    const h = 1.459 + (i % 4) * 0.264
    k.box(3.013 + 0.172 * i, h / 2, -5.409, 0.104, h, 0.119, [oak, brass, white][i % 3], 0, 0, -0.062)
  }
  k.at(-3.841, 0, -1.501, 0.309, () => {
    for (const s of [-1, 1]) k.rod(s * 0.401, 0, 0, s * 0.051, 1.91, -0.215, 0.026, oak)
    k.rod(0, 0, -0.552, 0, 1.754, -0.21, 0.028, oak)
    k.box(0, 0.631, -0.045, 1.162, 0.039, 0.161, oak)
    framedPrint(k, 0, 1.299, -0.052, 0.957, 1.282, 2)
  })
  k.at(2.714, 0, -3.632, -0.14, () => counter(k, 2.731, '#5f6a63', oak))
  k.box(-1.636, 0.411, -2.911, 2.734, 0.822, 1.298, oak)
  k.box(-1.636, 0.866, -2.911, 2.831, 0.089, 1.371, '#56655b')
  k.box(-1.903, 0.919, -2.898, 1.218, 0.017, 0.821, white, 0, 0.078)
  k.box(-1.903, 0.929, -2.898, 0.976, 0.011, 0.577, '#7a9a96', 0, 0.078)
  k.box(-0.731, 0.927, -3.039, 0.046, 0.037, 1.062, brass)
  for (let i = 0; i < 5; i++) {
    const y = 0.092 + 0.154 * i
    k.box(-1.636, y, -2.244, 2.671, 0.142, 0.049, '#805839')
    for (const s of [-1, 1]) k.box(-1.636 + 0.71 * s, y, -2.186, 0.232, 0.019, 0.081, brass)
  }
  k.at(-4.569, 0, -3.299, 1.506, () => {
    k.box(0, 1.303, 0, 3.128, 2.279, 0.091, '#3c4040')
    for (let i = -4; i <= 4; i++) {
      const tint = [oak, brass, '#dda990', white, '#795541'][Math.abs(i)]
      for (const s of [-1, 1])
        k.box(i * 0.31 + s * 0.081, 1.469, 0.072, 0.241, 0.059, 0.048, tint, 0, 0, -s * 0.785)
      k.box(i * 0.31, 1.026, 0.071, 0.046, 0.727, 0.043, tint)
    }
  })
}

export function dogfish(k: Kit, w: number) {
  lining(k, w, top, 6.12, '#8a8880', '#736e69')
  const palette = ['#a98e5d', '#53636e', '#c07339', '#354143', '#6a7256']
  k.at(0, -boardsY, 0, 0, () => {
    coatStand(k, -2.639, -5.666, 0, palette)
    coatStand(k, 2.639, -5.666, 0, palette.slice().reverse())
    coatStand(k, -3.166, -2.755, Math.PI / 2, palette)
    knitTable(k, 1.983, -2.792, 0.128, palette)
  })
  k.at(0, 0, -4.458, 0, () => counter(k, 2.387, iron, oak))
  k.box(-1.995, 0.071, -0.568, 2.354, 0.142, 0.669, oak)
  k.at(-1.995, 0, -0.784, 0, () => {
    dressForm(k, -0.631, 0.142, palette[2], 'jacket')
    dressForm(k, 0.46, 0.142, palette[3], 'breton')
  })
  // Stagger the trainers on timber treads so the high collars and the
  // pale rubber soles remain visible from below the gallery.
  for (const s of [-1, 1]) k.box(2.163 + s * 0.82, 0.653, -0.613, 0.048, 1.306, 0.237, iron)
  for (let i = 0; i < 3; i++) {
    const y = 0.437 + i * 0.436
    k.box(2.163, y, -0.518, 1.958, 0.062, 0.461, oak)
    for (let j = -1; j <= 1; j++) {
      const x = 2.163 + 0.544 * j
      k.box(x, y + 0.051, -0.41, 0.308, 0.04, 0.119, white)
      k.box(x, y + 0.109, -0.41, 0.291, 0.079, 0.112, palette[i + j + 1])
      k.box(x - 0.068, y + 0.165, -0.41, 0.161, 0.07, 0.109, palette[i + j + 1], 0, 0, -0.354)
      k.box(x, y + 0.122, -0.35, 0.101, 0.021, 0.008, white, 0, 0, 0.424)
    }
  }
}

function lingerieForm(k: Kit, x: number, z: number, colour: string) {
  k.cyl(x, 0.031, z, 0.203, 0.23, 0.062, brass, 10)
  k.cyl(x, 0.49, z, 0.022, 0.022, 0.864, brass, 8)
  k.cyl(x, 0.994, z, 0.142, 0.191, 0.282, white, 10)
  k.cyl(x, 1.318, z, 0.213, 0.139, 0.366, white, 10)
  k.cyl(x, 1.527, z, 0.064, 0.218, 0.072, white, 10)
  k.cyl(x, 1.61, z, 0.066, 0.066, 0.109, brass, 10)
  k.cyl(x, 0.965, z, 0.177, 0.192, 0.134, colour, 10)
  k.cyl(x, 1.254, z, 0.177, 0.166, 0.041, colour, 10)
  for (const s of [-1, 1]) {
    k.ball(x + s * 0.089, 1.318, z + 0.119, 0.106, 0.088, 0.096, colour)
    k.rod(x + s * 0.121, 1.355, z + 0.165, x + s * 0.128, 1.541, z + 0.13, 0.014, colour, 5)
  }
}

export function bravissimo(k: Kit, w: number) {
  const berry = '#893650',
    rose = '#b56875',
    lilac = '#b7a5bf'
  lining(k, w, top, 5.741, '#edd8d4', '#caae8d')
  k.at(-0.204, 0, -4.214, 0, () => counter(k, 2.483, berry, white))
  // Fitting cubicle beyond the till. Alternate the folds along the rail.
  k.box(0.602, 1.11, -5.66, 1.574, 2.22, 0.075, berry)
  k.box(0.602, 2.204, -5.486, 1.69, 0.032, 0.044, brass)
  for (let i = 0; i < 14; i++) {
    k.box(-0.103 + i * 0.108, 1.15, -5.495, 0.15, 2.106, 0.025, rose, 0, i % 2 ? 0.74 : -0.74)
  }
  const palette = [rose, lilac, berry, white, '#774361']
  for (const s of [-1, 1]) {
    k.at(0, -boardsY, 0, 0, () => {
      coatStand(k, 2.987 * s, -5.288, 0, palette)
      knitTable(k, 2.827 * s, -2.719, -0.183 * s, palette)
    })
    k.box(s * 3.328, 1.345, -5.618, 2.495, 2.69, 0.096, rose)
    pendant(k, s * 0.739, -4.311, top, berry)
  }
  for (const [i, x] of [-4.031, -2.371, 2.426, 4.058].entries()) {
    k.at(x, 0, i % 2 ? -0.883 : -0.623, 0, () => {
      const y = i % 2 ? 0 : 0.208
      if (y) k.cyl(0, y / 2, 0, 0.389, 0.389, y, '#d59a9c', 12)
      k.at(0, y, 0, 0, () => lingerieForm(k, 0, 0, i % 2 ? berry : '#704677'))
    })
  }
}

export function trotterDeane(k: Kit, w: number) {
  const palette = ['#404856', '#53564f', '#71685e', '#927455', '#263344']
  lining(k, w, top, 6.265, '#8d725c', '#bc986b')
  for (const [i, x] of [-4.067, 2.435].entries()) {
    k.box(x, 0.134, -0.579, 1.03, 0.268, 0.784, '#644532')
    k.at(0, 0, -0.826, 0, () => mannequin(k, x, palette[2 * i], false, 0.268))
  }
  k.at(0, -boardsY, 0, 0, () => {
    for (const x of [-3.693, -1.863, 1.863, 3.693]) coatStand(k, x, -5.813, 0, palette)
    knitTable(k, -2.224, -2.534, -0.214, palette)
  })
  k.box(0, 0.006, -3.389, 1.799, 0.012, 4.226, '#784b43')
  k.at(2.695, 0, -3.54, -0.183, () => counter(k, 2.62, '#553c2a', oak))
  // Narrow neckwear display behind the runner.
  k.box(0, 1.276, -6.138, 1.497, 2.552, 0.104, '#553c2a')
  k.box(0, 2.121, -6, 1.418, 0.053, 0.185, brass)
  for (let i = -4; i <= 4; i++) {
    const x = i * 0.144
    k.box(x, 1.548, -5.968, 0.098, 1.104, 0.031, palette[Math.abs(i)])
    k.tri([x - 0.049, 0.997, -5.95], [x, 0.909, -5.95], [x + 0.049, 0.997, -5.95], palette[Math.abs(i)])
    k.box(x, 1.674, -5.948, 0.107, 0.023, 0.015, '#d6b17a', 0, 0, 0.427)
  }
  pendant(k, 2.548, -3.337, top, '#364832')
}

function dungarees(k: Kit, x: number, colour: string, shirt: string) {
  k.at(x, 0, -0.686, 0, () => {
    k.box(0, 0.121, 0, 0.921, 0.242, 0.603, '#e89a9f')
    k.cyl(0, 0.714, 0, 0.021, 0.021, 0.966, brass, 8)
    k.cyl(0, 1.698, 0, 0.068, 0.069, 0.144, white, 9)
    k.box(0, 1.411, 0, 0.413, 0.471, 0.19, shirt)
    k.box(0, 1.26, 0.104, 0.296, 0.373, 0.033, colour)
    k.box(0, 1.343, 0.126, 0.174, 0.127, 0.016, '#efd2a5')
    for (const s of [-1, 1]) {
      k.box(0.108 * s, 0.784, 0, 0.203, 0.761, 0.236, colour, 0, 0, 0.04 * s)
      k.box(0.121 * s, 0.421, 0, 0.207, 0.093, 0.247, '#d9ab85', 0, 0, 0.04 * s)
      k.box(s * 0.116, 1.548, 0.104, 0.047, 0.227, 0.034, colour, 0, 0, -s * 0.121)
      k.box(s * 0.278, 1.49, 0, 0.153, 0.27, 0.171, shirt, 0, 0, s * 0.384)
      k.cyl(s * 0.106, 1.432, 0.129, 0.021, 0.021, 0.012, brass, 8, Math.PI / 2)
    }
  })
}

// The dusk view from Hobson Street shows the pink frames, vents,
// projecting light box and floral display at the Roundhouse end.
// https://www.geograph.org.uk/photo/8212145
export function lucyYakFront(k: Kit, w: number) {
  for (let i = 0; i < 8; i++) {
    const x = ((i - 3.5) * w) / 8
    if (i !== 6) {
      k.box(x, 0.248, 0.195, w / 8 - 0.079, 0.466, 0.059, '#d9849e')
      k.box(x, 0.259, 0.232, w / 8 - 0.321, 0.209, 0.026, iron)
      k.box(x, 0.268, 0.248, w / 8 - 0.347, 0.019, 0.014, '#755457')
    }
    k.box(x, 2.649, 0.103, w / 8 - 0.217, 0.038, 0.047, 'light:#ffdccb')
  }
  k.at(3.83, 3.136, 0.693, Math.PI / 2, () => {
    k.box(0.194, 0.344, 0, 0.676, 0.037, 0.047, iron)
    k.box(0, 0, 0, 0.553, 0.669, 0.106, '#f8ddc6')
    for (const s of [-1, 1])
      for (const [i, word] of ['Lucy', '& Yak'].entries())
        k.sign(0, 0.114 - i * 0.228, s * 0.059, 0.477, 0.217, word, 'transparent', iron, s > 0 ? 0 : Math.PI, {
          font: 'Arial, sans-serif',
          weight: 900,
          border: false,
          height: 0.97,
        })
  })
}

export function lucyYak(k: Kit, w: number) {
  const palette = ['#b84a56', '#cd9636', '#318677', '#524879', '#bd7160']
  lining(k, w, top, 5.924, '#f6d4bc', '#b09473')
  // The bridge pier obscures the two centre panes. Keep the garment
  // stands at either end and the right hand doorway clear.
  dungarees(k, -5.285, palette[2], '#fed277')
  dungarees(k, -3.813, palette[1], white)
  dungarees(k, 2.587, palette[0], '#f9c4e3')
  dungarees(k, 5.116, palette[3], white)
  k.box(5.294, 1.246, -1.071, 1.428, 2.492, 0.045, '!#e55f94')
  for (const [i, x] of [4.828, 5.418, 5.702, 4.921].entries()) {
    const y = 0.567 + i * 0.459
    for (let j = 0; j < 5; j++) {
      const angle = (j * 2 * Math.PI) / 5
      k.cyl(
        x + 0.138 * Math.cos(angle),
        y + 0.138 * Math.sin(angle),
        -1.032,
        0.111,
        0.111,
        0.021,
        palette[(i + 1) % 5],
        7,
        Math.PI / 2
      )
    }
    k.cyl(x, y, -1.016, 0.089, 0.089, 0.017, '#ffdf87', 9, Math.PI / 2)
  }
  k.at(0, -boardsY, 0, 0, () => {
    for (const x of [-4.884, -3.02, 2.809, 4.671]) coatStand(k, x, -5.446, 0, palette)
    knitTable(k, 1.577, -2.695, 0.152, palette)
    knitTable(k, -3.357, -2.892, -0.318, palette.slice().reverse())
  })
  k.at(0, 0, -4.125, 0, () => counter(k, 2.513, '#cb685b', '#f3ca96'))
  for (const s of [-1, 1]) {
    const x = s * 4.017
    k.box(x, 1.345, -5.765, 3.879, 2.69, 0.123, s < 0 ? '#78b5ac' : '#d7969d')
    pendant(k, x, -2.392, top, palette[s + 1])
  }
  k.sign(0, 1.736, -5.877, 2.911, 0.51, 'Lucy & Yak', 'transparent', '#8e404e', 0, { border: false })
}
