import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { arch, bracket, door, letters, pane, pipe, shop, white } from '../GreenNorth'
import { greenShopUpper, returnPipe } from '../greenStreetReturn'
import { panel, sheet, stroke, type Point } from './botolphMasonry'

// Left to right from the facing pavement, Green Street 5, 4 and 3.
// https://www.oliverbrownlondon.com/pages/stores/cambridge (address, not a colour survey)
// https://lairdlondon.co.uk/cdn/shop/files/1771599587_0_2048x.png?v=7609830589082788454
// https://www.modishonline.co.uk/img/modish-cambridge.webp
// The shop at no. 5 is a new lease. Its sage paint and suit display are
// inferred from the tailor's other branches, unlike the two historic fronts.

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
    shop(k, 4.62, paint, '#70614f')
    pane(k, -0.655, 2.899, paint, 0.411, 1)
    door(k, 1.518, 0.963, paint, 0.257)
    arch(k, -0.655, 2.954, 2.377, 0.552, paint)
    arch(k, 1.518, 0.995, 2.463, 0.49, paint)
    k.box(0.921, 1.208, 0.208, 0.224, 2.416, 0.279, paint)
  } else {
    panel(k, 0, 1.578, 0.053, 4.709, 3.179, '#372e28')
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
      k.box(1.518, y - 0.097, z, 0.919, 0.144, 0.171, 'brick:#a1745f')
      k.box(1.518, y - 0.017, z, 0.934, 0.041, 0.2, 'stone:#b0a38c')
    }
    panel(k, 1.518, 1.389, 0.087, 0.904, 2.144, '#827262', 0.43, 0.77)
    panel(k, 1.518, 1.602, 0.106, 0.785, 1.41, 'plateGlass:#939e9e')
    k.box(1.518, 0.601, 0.111, 0.889, 0.556, 0.073, white)
    k.box(1.518, 0.698, 0.163, 0.34, 0.088, 0.026, 'metal:#40362a')
    for (const s of [-1, 1]) k.box(1.518 + s * 0.407, 1.411, 0.119, 0.077, 2.206, 0.068, white)
    k.box(1.518, 2.412, 0.141, 0.897, 0.114, 0.095, white)
  }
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
  facade(k, { w, h, yaw }) {
    if (w < 13 || Math.cos(yaw) < 0.81) return false
    greenShopUpper(k, w, h)
    pipe(k, -2.454, h)
    returnPipe(k, w / 2 - 0.044, h, -0.118)
    const sage = '#596a5c'
    k.at(-4.785, 0, 0, 0, () => {
      archedShop(k, 5, sage)
      k.sign(0, 3.184, 0.284, 3.769, 0.424, 'OLIVER BROWN', 'transparent', '#f1e3cb', 0, letters)
      for (const s of [-1, 1]) {
        const x = -0.655 + s * 0.651
        const gold = 'metal:#b39263'
        k.cyl(x, 0.66, 0.179, 0.013, 0.012, 0.471, gold)
        k.box(x, 0.486, 0.17, 0.351, 0.06, 0.129, gold)
        const cloth = s === 1 ? '#293039' : '#544733'
        k.box(x, 1.189, 0.168, 0.326, 0.709, 0.084, cloth)
        k.ball(x, 1.447, 0.167, 0.228, 0.204, 0.066, cloth)
        for (const d of [-1, 1]) {
          k.box(x + d * 0.217, 1.241, 0.171, 0.088, 0.674, 0.095, cloth, 0, 0, d * 0.089)
          k.ball(x + d * 0.184, 1.554, 0.17, 0.065, 0.07, 0.048, cloth)
          k.box(x + d * 0.108, 1.078, 0.219, 0.123, 0.034, 0.011, '#242629')
          k.tri(
            [x + d * 0.134, 1.578, 0.232],
            [x, 1.239, 0.235],
            [x + d * 0.176, 1.414, 0.232],
            s === 1 ? '#424753' : '#77624c'
          )
          if (d !== s) continue
          k.box(x + d * 0.535, 1.42, 0.119, 0.18, 1.967, 0.034, '#a09983')
          for (let i = 0; i < 6; i++) {
            const y = 0.674 + i * 0.283
            k.box(x + d * 0.534, y, 0.179, 0.267, 0.033, 0.127, '#75462e')
            k.box(
              x + d * 0.534,
              y + 0.088,
              0.166,
              0.202,
              0.119,
              0.083,
              ['#ece4ce', '#545d6a', '#c0baa2'][(d + i + 1) % 3]
            )
          }
        }
        k.cyl(x, 1.648, 0.172, 0.046, 0.063, 0.141, gold, 10)
        k.ball(x, 1.739, 0.17, 0.043, 0.035, 0.041, gold)
        k.tri([x - 0.104, 1.598, 0.234], [x, 1.292, 0.237], [x + 0.104, 1.598, 0.234], white)
        k.box(x, 1.47, 0.242, 0.036, 0.224, 0.009, '#623435')
        for (const y of [1.249, 1.182]) k.ball(x, y, 0.22, 0.011, 0.011, 0.006, gold)
      }
    })
    k.at(-0.026, 0, 0, 0, () => {
      const ochre = '#d6b378'
      shop(k, 4.762, ochre, '#624834')
      door(k, 0, 1.032, ochre, 0.323)
      k.box(0, 0.082, 0.361, 1.059, 0.166, 0.331, 'stone:#938675')
      k.sign(0, 3.18, 0.278, 4.253, 0.439, 'LAIRD HATTERS', 'transparent', '#452626', 0, letters)
      k.sign(-2.185, 3.188, 0.277, 0.313, 0.391, '4', 'transparent', '#452626', 0, letters)
      bracket(k, -1.724, 'Hats', ochre, '#311d17', 'Caps')
      for (const side of [-1, 1]) {
        const x = side * 1.357
        pane(k, x, 1.468, ochre, 0.671, 1)
        arch(k, x, 1.477, 2.73, 0.151, ochre)
        k.box(x, 0.715, 0.287, 1.489, 0.042, 0.105, white)
        for (let i = 0; i < 3; i++) {
          const y = 0.808 + i * 0.513
          k.box(x, y, 0.152, 1.347, 0.032, 0.174, '#745133')
          for (const j of [-1, 1]) {
            const u = x + j * 0.332,
              velvet = ['#5b4335', '#b39962', '#36333c'][(i + (j + 1) / 2) % 3]
            k.cyl(u, y + 0.062, 0.167, 0.208, 0.208, 0.035, velvet, 12)
            k.cyl(u, y + 0.14, 0.167, 0.122, 0.134, 0.144, velvet, 12)
            k.cyl(u, y + 0.097, 0.167, 0.134, 0.136, 0.041, '#2a2522', 12)
          }
        }
      }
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
      for (const x of [-1.751, 0.23]) {
        k.box(x, 1.199, 0.119, 0.582, 1.032, 0.039, '#c7a47b')
        for (let i = 0; i < 3; i++) {
          const y = 0.89 + 0.285 * i
          k.box(x, y, 0.178, 0.635, 0.034, 0.145, white)
          k.ball(x, y + 0.074, 0.18, 0.176, 0.049, 0.073, ['#733629', '#aa8e64', '#312e32'][i])
          k.ball(x + 0.113, y + 0.118, 0.18, 0.064, 0.083, 0.072, '#453735')
        }
      }
      for (let i = 0; i < 7; i++) {
        const x = -1.843 + 0.36 * i,
          colour = ['#94372b', '#ac8a52', '#333437'][i % 3]
        k.box(x, 0.681, 0.174, 0.323, 0.096, 0.141, '#d6c5ad')
        k.ball(x, 0.775, 0.177, 0.158, 0.047, 0.076, colour)
        k.ball(x + 0.09, 0.82, 0.181, 0.063, 0.09, 0.074, colour)
      }
    })
    return true
  },
} satisfies BuildingDetail
