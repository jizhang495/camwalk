import type { Kit } from '../kit'
import { oval, panel } from './millPanels'
import { cup } from './shopProps'
import { wineRack } from './millBarnabasFittings'
import { counter, lining } from '../blocks/displayJoinery'

// Fittings shared by the small dining rooms and nail salons at the
// Regent Street end of Lensfield Road. Measurements in metres.
const white = '#fff5e7',
  steel = 'metal:#c0bfba',
  ink = '#262329',
  brass = 'metal:#ccaa6d'

// Backlit bottle shelves, with the four pump badges just above the brass rail.
export function bar(k: Kit, width: number, front: string) {
  const wood = '#4b3024'
  counter(k, width, front, wood)
  k.box(0, 1.119, -1.332, width, 2.238, 0.076, wood)
  k.at(0, 0.076, -1.19, 0, () => wineRack(k, width, wood))
  for (const y of [1.196, 1.616, 2.056]) panel(k, 0, y, -1.074, width - 0.08, 0.025, 'light:#ffc57a')
  const x = -0.18 * width
  k.box(x, 1.302, 0.092, 1.106, 0.08, 0.091, brass)
  for (const s of [-1, 1]) k.box(x + s * 0.479, 1.108, 0.092, 0.068, 0.338, 0.068, brass)
  for (const [i, colour] of ['#d3ab52', '#ede0bf', '#8e3528', '#f5c273'].entries()) {
    const u = x + (i - 1.5) * 0.239
    k.box(u, 1.356, 0.091, 0.038, 0.327, 0.038, wood)
    oval(k, u, 1.438, 0.137, 0.154, 0.154, colour, 8)
    k.box(u, 1.234, 0.162, 0.027, 0.128, 0.031, brass, -0.321)
  }
}

// A set of menu cards above a collection counter. Avoid a made-up price list.
export function menu(k: Kit, width: number, frame: string, count: number) {
  const pitch = width / count
  k.box(0, 1.72, 0.03, width, 0.88, 0.06, frame)
  k.box(0, 2.145, 0.1, width - 0.07, 0.025, 0.066, 'light:#ffdfa3')
  for (let n = 0; n < count; n++) {
    const x = pitch * (n + 0.5 - count / 2)
    k.box(x, 1.716, 0.07, pitch - 0.048, 0.79, 0.02, '#f1dfbd')
    panel(k, x, 2.032, 0.091, pitch * 0.68, 0.062, frame)
    for (let i = 0; i < 3; i++) {
      const y = 1.875 - i * 0.19
      const dish = ['#dc8c45', '#b64029', '#759650', '#a55c33'][(i + n) % 4]
      oval(k, x - pitch * 0.31, y, 0.101, 0.126, 0.126, dish, 7)
      panel(k, x, y, 0.096, pitch * (i % 2 ? 0.31 : 0.38), 0.022, ink)
      panel(k, x + pitch * 0.33, y, 0.096, pitch * 0.118, 0.025, frame)
    }
  }
}

export function noodles(k: Kit) {
  cup(k, 0, 0.055, 0, 0.124, 0.067, 0.11, white)
  cup(k, 0, 0.111, 0, 0.11, 0.11, 0.006, '#d49741')
  for (const s of [-1, 1]) {
    k.box(s * 0.049, 0.119, s * 0.024, 0.075, 0.015, 0.044, s < 0 ? '#649441' : '#b04932', 0, s * 0.33)
    k.rod(-0.103, 0.116, 0.045 + s * 0.012, 0.173, 0.128, s * 0.012, 0.006, '#6a3927', 5)
  }
}

const enamel = ['#8c2132', '#cc3549', '#e17c78', '#efae91', '#e0b8b8', '#ba7394', '#7b455b', '#51485f']

function lacquer(k: Kit, x: number, y: number, z: number, tint: string) {
  panel(k, x, y + 0.032, z + 0.025, 0.058, 0.064, tint)
  panel(k, x, y + 0.096, z + 0.022, 0.036, 0.064, ink)
}

export function polishRack(k: Kit, w: number, wood: string) {
  k.box(0, 1.514, 0.024, w, 1.052, 0.048, wood)
  k.box(0, 1.514, 0.052, w - 0.084, 0.98, 0.024, white)
  for (let i = 0; i < 4; i++) {
    const y = 1.065 + i * 0.246
    k.box(0, y - 0.012, 0.115, w - 0.06, 0.024, 0.135, brass)
    for (let j = 0; j < 12; j++)
      lacquer(k, (j - 5.5) * ((w - 0.15) / 12), y, 0.129, enamel[(Math.floor(j / 2) + i) % enamel.length])
  }
  k.box(0, 2.005, 0.107, w - 0.139, 0.03, 0.082, 'light:#fff6e1')
}

// Two swivel chairs, articulated lamp, wrist rest and a violet curing hood.
export function manicure(k: Kit, seat: string) {
  k.box(0, 0.733, 0, 0.956, 0.054, 0.568, white)
  for (const s of [-1, 1]) {
    k.box(s * 0.411, 0.353, 0, 0.082, 0.706, 0.5, '#cdb59e')
    const z = s * 0.535
    cup(k, 0, 0.019, z, 0.194, 0.214, 0.038, steel)
    cup(k, 0, 0.227, z, 0.031, 0.031, 0.378, steel)
    cup(k, 0, 0.457, z, 0.212, 0.209, 0.082, seat)
    k.box(0, 0.686, z + s * 0.177, 0.381, 0.431, 0.074, seat, s * 0.13)
  }
  k.box(-0.25, 0.816, 0, 0.255, 0.112, 0.182, white)
  k.box(-0.25, 0.795, 0.092, 0.199, 0.07, 0.008, 'light:#a590ff')
  k.box(0.093, 0.8, 0.12, 0.285, 0.08, 0.143, seat)
  k.rod(0.357, 0.76, -0.18, 0.32, 1.209, -0.15, 0.017, brass)
  k.rod(0.32, 1.209, -0.15, 0.083, 1.159, 0, 0.015, steel)
  k.box(0.075, 1.145, 0, 0.193, 0.046, 0.093, white)
  k.box(0.075, 1.118, 0, 0.16, 0.01, 0.079, 'light:#fffbed')
  for (let j = 0; j < 3; j++) lacquer(k, -0.055 + 0.082 * j, 0.76, -0.149, enamel[j * 2])
}

export function pedicure(k: Kit, colour: string) {
  k.box(0, 0.112, 0, 0.786, 0.224, 1.368, white)
  k.box(0, 0.36, -0.286, 0.814, 0.272, 0.77, colour)
  k.box(0, 0.827, -0.576, 0.768, 0.81, 0.174, colour, -0.087)
  for (const s of [-1, 1]) k.box(s * 0.363, 0.559, -0.251, 0.108, 0.191, 0.601, colour)
  cup(k, 0, 0.295, 0.369, 0.24, 0.217, 0.142, white, 8)
  cup(k, 0, 0.367, 0.369, 0.206, 0.206, 0.005, '#85acae', 8)
  k.box(0, 0.336, 0.625, 0.047, 0.224, 0.05, steel)
  k.box(0, 0.444, 0.562, 0.049, 0.033, 0.16, steel)
}

// A shallow room, pedicure chairs at the tighter end and three manicure
// stations towards the deeper end. Colours and service positions inferred.
// https://towncentre.app/cambridge/the-kimono-nail-studio
export function kimono(k: Kit, width: number, head: number) {
  const green = '#254538'
  const w = width - 0.306
  k.sign(width / 2, head + 0.226, 0.09, 4.635, 0.29, 'THE KIMONO NAIL STUDIO', 'transparent', white, 0, {
    tracking: 0.114,
    border: false,
  })
  // The right party wall draws inwards. The pier conceals its return.
  k.at(width / 2 - 0.101, 0, -0.12, 0, () => {
    const rose = '#cb9795'
    lining(k, w, 2.522, 2.64, '#e9d8c9', '#b99b7b')
    k.at(0, 0, -1.979, 0, () => counter(k, 1.614, green, white))
    k.at(-w / 2 + 0.04, 0, -1.379, Math.PI / 2, () => polishRack(k, 1.829, green))
    for (const x of [-3.432, -2.059]) {
      k.at(x, 0, -1.585, 0, () => pedicure(k, green))
      oval(k, x, 1.784, -2.594, 0.962, 1.092, 'metal:#b68d59', 20)
      oval(k, x, 1.784, -2.588, 0.872, 0.984, 'metal:#abbab3', 20)
    }
    k.at(2.702, 0, -2.6, 0, () => polishRack(k, 2.084, green))
    for (const x of [1.541, 2.697, 3.849]) k.at(x, 0, -1.469, 0, () => manicure(k, rose))
    for (const x of [-2.748, 0, 2.7]) {
      k.cyl(x, 2.318, -0.805, 0.011, 0.011, 0.408, 'metal:#b89665', 6)
      k.ball(x, 2.091, -0.805, 0.128, 0.128, 0.128, 'light:#ffe9cd')
    }
  })
}
