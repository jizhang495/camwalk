import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { arch, brass, jamb, letters, pane, pipe, white } from '../GreenNorth'
import { greenShopUpper, returnPipe } from '../greenStreetReturn'
import { hatter, shoeShop, tailor } from './greenStreetRooms'
import { panel, sheet, stroke, type Point } from './botolphMasonry'

// Left to right from the facing pavement, Green Street 5, 4 and 3.
// https://www.oliverbrownlondon.com/pages/stores/cambridge
// https://lairdlondon.co.uk/cdn/shop/files/1771599587_0_2048x.png?v=7609830589082788454
// https://www.modishonline.co.uk/img/modish-cambridge.webp

function glazedDoor(k: Kit, x: number, w: number, z: number, paint: string) {
  const glass = 'plateGlass:#9aaeb0'
  for (const side of [-1, 1]) {
    k.box(x + side * (w / 2 - 0.048), 1.389, z, 0.098, 2.152, 0.086, paint)
    k.cyl(x + w / 2 - 0.112, 1.23, z + side * 0.092, 0.017, 0.017, 0.301, brass, 8)
  }
  for (const y of [1.099, 1.361]) k.box(x + w / 2 - 0.112, y, z, 0.027, 0.027, 0.192, brass)
  k.box(x, 0.579, z, w, 0.522, 0.081, paint)
  k.box(x, 0.628, z + 0.053, 0.341, 0.078, 0.026, brass)
  k.box(x, 1.594, z, w - 0.176, 1.53, 0.011, glass)
  k.box(x, 2.409, z, w, 0.121, 0.108, paint)
}

// The elliptical windows and narrower round-headed doors survive at 3 and 5.
// https://historicengland.org.uk/listing/the-list/list-entry/1099221
// Mr Ignavy, 25 October 2021, https://www.geograph.org.uk/photo/7023920.
// The outer roll sits above a narrow hollow and the deep inner soffit.
function shoeArch(k: Kit, x: number, half: number, rise: number, depth: number) {
  const profile = [
    [0, depth],
    [0, 0.326],
    [0.037, 0.347],
    [0.05, 0.304],
    [0.089, 0.316],
    [0.107, 0.371],
    [0.141, 0.379],
    [0.159, 0.276],
  ]
  const path = (i: number, [offset, z]: number[]): Point => {
    const a = (Math.PI * i) / 18
    return [x + (half + offset) * Math.cos(a), 2.465 + (rise + offset) * Math.sin(a), z]
  }
  for (let i = 0; i < 18; i++) {
    for (let j = 1; j < profile.length; j++) {
      const a = profile[j - 1],
        b = profile[j]
      sheet(k, path(i, a), path(i, b), path(i + 1, b), path(i + 1, a), j === 3 ? '#aca69d' : white)
    }
    const a = path(i, profile[7]),
      b = path(i + 1, profile[7])
    sheet(k, a, [a[0], 3.226, a[2]], [b[0], 3.226, b[2]], b, 'paintedStock:#eeeae2')
  }
}

function archedShop(k: Kit, number: 3 | 5, paint: string) {
  if (number === 5) {
    const brick = 'paintedStock:#667969'
    k.box(0, 3.253, 0.114, 4.782, 0.691, 0.291, brick)
    k.box(-0.012, 3.235, 0.318, 4.252, 0.555, 0.156, '#eadbc6')
    for (const y of [2.978, 3.492]) k.box(-0.012, y, 0.408, 4.284, 0.044, 0.051, '#dac8ad')
    for (const [x, w] of [
      [-2.242, 0.301],
      [0.912, 0.244],
      [2.173, 0.421],
    ])
      k.box(x, 1.473, 0.121, w, 2.946, 0.313, brick)
    pane(k, -0.655, 2.899, paint, 0.584, 1)
    k.box(-0.655, 2.378, 0.283, 2.912, 0.062, 0.082, paint)
    for (const s of [-1, 1]) k.box(-0.655 + s * 0.431, 2.624, 0.274, 0.048, 0.489, 0.062, paint)
    for (const s of [-1, 1]) k.box(1.518 + s * 0.499, 1.411, 0.068, 0.072, 2.823, 0.298, white)
    k.box(1.518, 0.077, 0.257, 0.957, 0.165, 0.351, 'stone:#9e9081')
    k.box(1.518, 0.16, 0.048, 0.958, 0.32, 0.226, 'stone:#928777')
    glazedDoor(k, 1.518, 0.962, 0.024, paint)
    arch(k, -0.655, 2.954, 2.377, 0.552, paint)
    arch(k, 1.518, 0.995, 2.463, 0.49, paint)
  } else {
    const lime = 'paintedStock:#eeeae2'
    panel(k, 0, 3.475, 0.276, 4.71, 0.498, lime)
    for (const [x, w] of [
      [-2.321, 0.068],
      [0.832, 0.136],
      [2.246, 0.22],
    ])
      panel(k, x, 2.842, 0.276, w, 0.768, lime)
    k.box(0, 3.722, 0.225, 4.71, 0.022, 0.108, lime)
    pane(k, -0.761, 2.701, paint, 0.628, 1)
    shoeArch(k, -0.761, 1.367, 0.416, 0.251)
    shoeArch(k, 1.518, 0.459, 0.463, 0.102)
    for (const [x, w] of [
      [-2.227, 0.254],
      [0.823, 0.473],
      [2.163, 0.379],
    ])
      k.box(x, 1.248, 0.182, w, 2.531, 0.274, paint)
    k.box(0.822, 2.415, 0.194, 0.587, 0.134, 0.337, white)
    k.box(-0.761, 0.576, 0.315, 2.772, 0.047, 0.116, white)
    // Recessed air brick beneath the display and two shallow brick risers.
    panel(k, -0.901, 0.158, 0.302, 1.344, 0.288, '#afa89b', 0.83, 0.47)
    panel(k, -0.901, 0.182, 0.31, 0.395, 0.169, '#45423e')
    for (let i = -5; i <= 5; i++) panel(k, -0.901 + i * 0.034, 0.182, 0.318, 0.012, 0.171, '#aba391')
    for (let i = -2; i <= 2; i++) panel(k, -0.901, 0.182 + i * 0.033, 0.32, 0.395, 0.012, '#aba391')
    for (const [y, z] of [
      [0.158, 0.295],
      [0.319, 0.13],
    ]) {
      k.box(1.518, y - 0.097, z - 0.027, 0.919, 0.154, 0.225, 'brick:#a1745f')
      k.box(1.518, y - 0.017, z, 0.934, 0.041, 0.272, 'stone:#b0a38c')
    }

    glazedDoor(k, 1.518, 0.916, 0.106, white)
  }
  k.box(1.518, 2.686, number === 3 ? 0.106 : 0.024, 0.94, 0.458, 0.011, 'plateGlass:#9aaeb0')
  for (const x of [-2.161, 2.057]) k.box(x, 2.419, 0.241, 0.288, 0.115, 0.298, paint)
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 12,
      b = ((i + 1) * Math.PI) / 12
    for (const r of [0.142, 0.396])
      stroke(
        k,
        1.518 + r * Math.cos(a),
        2.466 + r * Math.sin(a),
        1.518 + r * Math.cos(b),
        2.466 + r * Math.sin(b),
        0.175,
        0.027,
        paint
      )
    if (i % 2 === 0)
      stroke(
        k,
        1.518 + 0.142 * Math.cos(a),
        2.466 + 0.142 * Math.sin(a),
        1.518 + 0.405 * Math.cos(a),
        2.466 + 0.405 * Math.sin(a),
        0.182,
        0.031,
        paint
      )
  }
}

function shoeSign(k: Kit) {
  const iron = 'enamel:#292927'
  k.at(-0.041, 4.636, 0.155, -Math.PI / 2, () => {
    k.box(0.397, 0, 0, 0.794, 0.023, 0.027, iron)
    k.box(0.035, -0.113, 0, 0.033, 0.263, 0.051, iron)
    for (const x of [0.093, 0.366, 0.631])
      for (let i = 0; i < 11; i++) {
        const a = (i * Math.PI) / 6,
          b = ((i + 1) * Math.PI) / 6
        stroke(
          k,
          x + 0.056 * Math.sin(a),
          -0.06 + 0.056 * Math.cos(a),
          x + 0.056 * Math.sin(b),
          -0.06 + 0.056 * Math.cos(b),
          0,
          0.011,
          iron
        )
      }
    for (const x of [0.107, 0.676]) k.box(x, -0.086, 0, 0.015, 0.166, 0.015, iron)
    k.box(0.392, -0.484, 0, 0.658, 0.661, 0.029, white)
    for (const s of [-1, 1]) {
      const yaw = s === 1 ? 0 : Math.PI
      k.sign(0.392, -0.446, s * 0.023, 0.608, 0.258, 'Modish', 'transparent', '#292733', yaw, {
        ...letters,
        weight: 400,
      })
      k.sign(0.392, -0.628, s * 0.023, 0.568, 0.089, 'LOVE SHOES', 'transparent', '#292733', yaw, letters)
    }
  })
}

export default {
  id: 'w1288644219',
  name: 'Modish',
  aliases: ['3 Green Street', 'Modish Shoes'],
  view: [150.82, -317.53, 148.31, -321.8, 2.46],
  shopOpenings: [{ from: [137.94, -315.73], to: [150.32, -322.98], head: 2.91 }],
  facade(k, { w, h, yaw }) {
    if (w < 13 || Math.cos(yaw) < 0.81) return false
    greenShopUpper(k, w, h)
    pipe(k, -2.454, h)
    returnPipe(k, w / 2 - 0.044, h, -0.118)

    k.box(0, -0.067, -0.127, w, 0.464, 0.25, 'stone:#897d6d')
    // Close the narrow strips at the party walls between the shop casings.
    k.box(-2.399, 1.46, 0.028, 0.085, 2.92, 0.114, '#706358')
    k.box(2.356, 1.46, 0.028, 0.084, 2.92, 0.114, white)
    k.box(w / 2 - 0.071, 1.46, 0.091, 0.148, 2.92, 0.202, white)
    const sage = '#445f54'
    k.at(-4.785, 0, 0, 0, () => {
      archedShop(k, 5, sage)
      k.sign(-0.012, 3.235, 0.413, 3.317, 0.391, 'OLIVER BROWN', 'transparent', '#88735b', 0, letters)
      tailor(k)
    })
    k.at(-0.026, 0, 0, 0, () => {
      const ochre = '#ddbf8a'
      k.box(0, 3.196, 0.124, 4.762, 0.5, 0.264, ochre)
      k.box(0, 2.944, 0.154, 4.762, 0.084, 0.336, ochre)
      k.box(0, 3.475, 0.163, 4.762, 0.118, 0.345, ochre)
      k.box(0, 3.554, 0.18, 4.762, 0.049, 0.401, 'metal:#524c40')
      // Two steps into the recess, with shallow glazed returns either side.
      k.box(0, 0.082, 0.233, 1.078, 0.166, 0.363, 'stone:#938675')
      k.box(0, 0.16, -0.101, 1.082, 0.32, 0.431, 'stone:#a2927c')
      glazedDoor(k, 0, 1.064, -0.277, ochre)
      k.box(0, 2.713, -0.276, 1.067, 0.493, 0.11, ochre)
      k.box(0, 2.914, 0, 1.13, 0.092, 0.588, ochre)
      k.sign(0.039, 3.18, 0.278, 3.787, 0.439, 'LAIRD HATTERS', 'transparent', '#452626', 0, letters)
      k.sign(-2.185, 3.188, 0.277, 0.313, 0.391, '4', 'transparent', '#452626', 0, letters)
      for (const side of [-1, 1]) {
        jamb(k, side * 2.258, ochre)
        k.box(side * 2.127, 1.456, 0.112, 0.141, 2.912, 0.253, ochre)
        k.box(side * 0.579, 1.452, 0.234, 0.124, 2.904, 0.164, ochre)
        k.box(side * 0.579, 0.345, -0.05, 0.137, 0.69, 0.581, ochre)
        k.box(side * 0.579, 1.67, -0.051, 0.012, 1.982, 0.541, 'plateGlass:#9aaeb0')
        k.box(side * 0.579, 2.786, -0.051, 0.139, 0.261, 0.541, ochre)
        k.box(side * 0.579, 1.452, -0.276, 0.129, 2.904, 0.12, ochre)
        const x = side * 1.357
        pane(k, x, 1.468, ochre, 0.671, 1)
        arch(k, x, 1.477, 2.73, 0.151, ochre)
        k.box(x, 0.715, 0.287, 1.489, 0.042, 0.105, white)
      }
      hatter(k)
    })
    k.at(4.73, 0, 0, 0, () => {
      archedShop(k, 3, white)
      k.sign(-0.764, 1.791, 0.286, 0.898, 0.365, 'Modish', 'transparent', white, 0, { ...letters, weight: 400 })
      k.sign(-0.803, 1.615, 0.286, 0.532, 0.084, 'LOVE SHOES', 'transparent', white, 0, letters)
      shoeSign(k)
      for (let i = -6; i <= 6; i++) {
        const x = -0.761 + i * 0.191,
          y = 2.435 + 0.003 * i * i
        k.tri(
          [x - 0.099, y, 0.222],
          [x, y - 0.171, 0.222],
          [x + 0.099, y, 0.222],
          ['#c73c32', '#488380', '#cda047', '#ea7477'][(i + 6) % 4]
        )
      }
      shoeShop(k)
    })
    return true
  },
} satisfies BuildingDetail
