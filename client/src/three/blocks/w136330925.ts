import type { Kit } from '../kit'
import { streetThreshold } from '../coreFrontage'
import { espresso } from './botolphCoffee'
import { bistro, counter, lining, shelves } from './displayJoinery'
import type { Vertex } from './laundressMasonry'
import { sashWindow } from './sashWindow'
import { shapedGable } from './silverRoofs'
import { shop, streetWall, terraceShell, yard } from './silverShops'
import type { BuildingDetail } from './types'

const id = 'w136330925',
  red = 'brick:#cf9174',
  dark = 'brick:#ad7258'
const lead = 'metal:#8e959f',
  navy = '#23374c',
  cream = '#e3ded1'

function turret(k: Kit) {
  // Octagonal oriel on a swept corbel, with a second tier of sashes
  // above the terrace cornice. Local Y=0 is the common eaves line.
  // Batch all eight slopes of the lead roof together. This avoids a
  // separate cylinder geometry for every change in taper.
  const sine = Math.sin(Math.PI / 8),
    cosine = Math.cos(Math.PI / 8)
  function stage(y: number, h: number, r: number, top: number, colour: string) {
    if (r === top) {
      k.cyl(0, y + h / 2, 0, r, r, h, colour, 8, 0, Math.PI / 8)
      return
    }
    const a: Vertex = [-sine * r, y, cosine * r],
      b: Vertex = [sine * r, y, cosine * r]
    const c: Vertex = [sine * top, y + h, cosine * top],
      d: Vertex = [-sine * top, y + h, cosine * top]
    for (let i = 0; i < 8; i++)
      k.at(0, 0, 0, (i * Math.PI) / 4, () => {
        k.tri(a, b, c, colour)
        k.tri(a, c, d, colour)
      })
  }
  stage(-3.978, 0.019, 0.738, 0.738, navy)
  stage(-3.968, 0.259, 0.738, 0.891, navy)
  stage(-3.709, 0.281, 0.891, 1.307, navy)
  stage(-3.428, 0.226, 1.307, 1.435, 'metal:#3d3935')
  stage(-3.202, 0.117, 1.435, 1.435, '#835540')
  for (let i = -1; i <= 3; i++) {
    k.at(0, 0, 0, (i * Math.PI) / 4, () => {
      k.box(0, -0.221, 1.139, 1.044, 5.829, 0.242, red)
      if (i < 0 || i > 2) return
      for (const y of [-1.857, 1.382]) {
        k.box(0, y, 1.267, 0.88, 2.069, 0.054, '#543a30')
        sashWindow(k, 0, y, 1.296, 0.794, 1.987, 2)
        k.box(0, y - 1.089, 1.297, 0.948, 0.126, 0.176, '#8b5c4a')
      }
    })
  }
  stage(-0.438, 0.206, 1.362, 1.445, dark)
  stage(-0.232, 0.223, 1.445, 1.547, '#8c5540')
  stage(-0.009, 0.094, 1.547, 1.547, 'metal:#40322a')
  stage(2.546, 0.772, 1.367, 1.367, cream)
  stage(2.541, 0.117, 1.463, 1.463, '#eae3d2')
  stage(3.272, 0.11, 1.367, 1.479, '#f3ede1')
  stage(3.382, 0.114, 1.596, 1.596, 'metal:#3c4045')
  stage(3.496, 0.31, 1.596, 1.356, lead)
  stage(3.806, 0.623, 1.356, 1.176, lead)
  stage(4.429, 0.477, 1.176, 0.862, lead)
  stage(4.906, 0.342, 0.862, 0.392, lead)
  stage(5.248, 0.199, 0.392, 0.117, lead)
  k.ball(0, 5.517, 0, 0.156, 0.163, 0.156, 'metal:#4a5158')
  k.cyl(0, 6.001, 0, 0.017, 0.053, 0.894, 'metal:#474f56', 8)
}

// Café Aristo. Keep the old navy panelling below the turret. A glazed
// deli case faces the street, with the bar tucked along the right wall.
function aristo(k: Kit, w: number) {
  lining(k, w - 0.39, 3.613, 5.827, '#e7dcc5', 'flags:#bba486')
  for (const [i, x] of [-0.2, 1.903].entries())
    k.at(x, 0, -1.138, i ? -0.287 : 0.2, () => bistro(k, '#996a46', navy))
  k.at(1.23, 0, -3.118, 0, () => {
    counter(k, 3.71, navy, '#c3a076')
    k.box(-0.723, 1.24, 0.303, 1.978, 0.6, 0.014, 'plateGlass:#c7d1cb')
    k.box(-0.723, 1.547, 0, 1.978, 0.014, 0.621, 'plateGlass:#c7d1cb')
    for (const x of [-1.696, 0.25]) k.box(x, 1.24, 0, 0.032, 0.6, 0.621, 'metal:#a09c8f')
    for (let j = 0; j < 2; j++) {
      const y = 0.961 + j * 0.28
      k.box(-0.723, y, 0, 1.923, 0.042, 0.57, cream)
      for (let i = 0; i < 6; i++) {
        const x = -1.483 + i * 0.301
        if (j) {
          // A tray of filled rolls above the cut sandwiches.
          k.cyl(x, y + 0.047, 0.031, 0.112, 0.103, 0.052, '#bc8241', 8)
          k.box(x, y + 0.084, 0.031, 0.211, 0.023, 0.195, i % 2 ? '#6c8034' : '#a94c37', 0, 0.218)
          k.cyl(x, y + 0.136, 0.031, 0.083, 0.118, 0.081, '#deb362', 8)
        } else {
          for (const [l, tint] of ['#c58e4d', '#6c8034', i % 2 ? '#a94c37' : '#deb362', '#e4b575'].entries())
            k.box(x, y + 0.041 + l * 0.039, 0.031, 0.237, 0.039, 0.241, tint, 0, -0.032 * i)
        }
        if (i % 2) k.box(x - 0.151, y + 0.065, 0.23, 0.129, 0.082, 0.015, navy, -0.135)
      }
    }
  })
  k.box(1.293, 0.46, -5.344, 2.753, 0.92, 0.775, '#735039')
  // A short return of panelling runs behind the window tables.
  const side = w / 2 - 0.235
  k.box(side - 0.026, 0.49, -1.234, 0.048, 0.98, 2.428, navy)
  k.box(side - 0.052, 0.991, -1.234, 0.106, 0.058, 2.428, '#996a46')
  for (let i = 0; i < 5; i++) k.box(side - 0.061, 0.473, -0.238 - i * 0.49, 0.021, 0.765, 0.395, '#293d54')
  k.at(1.399, 0.92, -5.319, 0, () => espresso(k, '#445863'))
  k.at(-1.773, 0, -5.558, 0, () => shelves(k, 2.001, '#735039', ['#a45334', '#c39558', '#577567', cream]))
  k.box(1.306, 2.18, -5.735, 3.026, 1.028, 0.096, navy)
  for (const [i, name] of ['COFFEE', 'LUNCH', 'CAKES'].entries()) {
    const x = 0.32 + i * 0.978
    k.sign(x, 2.496, -5.679, 0.792, 0.149, name, 'transparent', cream, 0, { border: false })
    for (let j = 0; j < 5; j++)
      k.box(x, 2.308 - j * 0.115, -5.682, 0.588 + Math.sin(i + j) * 0.119, 0.022, 0.01, cream)
    k.cyl(x, 2.982, -2.954, 0.014, 0.014, 1.262, 'metal:#b99457', 6)
    k.cyl(x, 2.286, -2.954, 0.066, 0.213, 0.15, navy, 10)
    k.cyl(x, 2.205, -2.954, 0.186, 0.186, 0.014, 'light:#ffe3ab', 10)
  }
}

export default {
  ...terraceShell,
  id,
  name: '16 Silver Street',
  view: [-122.067, 210.175, -110.166, 213.915, 6.128],
  eaves: 7.685,
  shopOpenings: [{ from: [-105.62, 212.69], to: [-112.3, 214.36], head: 3.62, span: [0.297, 0.967] }],
  facade(k, face) {
    const { w, h, yaw } = face
    if (Math.cos(yaw) < -0.9) {
      streetWall(k, face, 16, red, [-2.074, -0.186])
      shop(k, face, id, 16, 'left')
      const floor = streetThreshold(k, id, face, -2.46) + 0.151
      k.at(0, floor, 0.06, 0, () => aristo(k, w))
      shapedGable(k, -0.861, h, 4.479, red)
      k.at(w / 2 - 0.49, h, -0.457, 0, () => turret(k))
    } else if (Math.sin(yaw) < -0.9 && w > 6) {
      // West chimney breast and cornice visible above the Anchor.
      k.box(0, h / 2 - 0.281, 0.007, w, h + 0.562, 0.074, red)
      k.box(0.051, h / 2 - 0.227, 0.069, 2.409, h + 0.454, 0.128, dark)
      k.box(0, 0.097, 0.067, w, 1.034, 0.091, 'brick:#a56a52')
      for (const y of [h - 3.278, h - 0.344, h - 0.167]) k.box(0, y, 0.089, w, 0.122, 0.186, dark)
      k.box(0, h - 0.023, 0.098, w, 0.156, 0.264, '#955e46')
      k.rod(w / 2 - 0.152, -0.312, 0.139, w / 2 - 0.152, h, 0.139, 0.062, 'metal:#413733')
      k.box(-w / 2 + 0.605, (h - 3.328) / 2, 0.092, 1.209, h - 3.172, 0.144, navy)
      k.box(-w / 2 + 0.608, 2.048, 0.167, 0.938, 2.778, 0.067, 'glass:#42464c')
      k.box(-w / 2 + 0.608, 3.37, 0.208, 1.187, 0.089, 0.071, navy)
    } else yard(k, face, id, 16)
    return true
  },
} satisfies BuildingDetail
