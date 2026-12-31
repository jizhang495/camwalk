import type { Kit } from '../kit'
import { bistro, counter, lining } from './displayJoinery'
import { espresso } from './botolphCoffee'
import { framedPrint } from './shopDisplays'
import { brassPendant } from './stAndrewBar'
import { splayedRoom } from './sussexRooms'

const dark = '#302925'
const steel = 'metal:#bbb9b3'
const cream = '#fff2d6'
const oak = '#bc8453'
const red = '#c83b25'
const sides = [-1, 1]

// Serves on the communal tables at Yippee and in black bowls at Kimchili.
function bowl(k: Kit, korean: boolean) {
  k.cyl(0, 0.056, 0, 0.129, 0.066, 0.112, korean ? dark : red, 10)
  k.cyl(0, 0.111, 0, 0.118, 0.118, 0.006, korean ? cream : '#dfae49', 10)
  for (let i = 0; i < 4; i++) {
    const a = i * 1.571
    k.box(
      0.068 * Math.sin(a),
      0.121,
      0.068 * Math.cos(a),
      0.068,
      0.021,
      0.043,
      [red, '#5c7737', '#df8448', '#704131'][i],
      0,
      a
    )
  }
  if (korean) k.cyl(0, 0.132, 0, 0.036, 0.04, 0.018, '#ffb937', 8)
  for (const s of sides) k.box(0.169 + s * 0.009, 0.007, 0, 0.009, 0.014, 0.228, korean ? steel : oak, 0, 0.066)
}

// Hatch with warming lights, pan stacks and a counter on the public side.
function kitchen(k: Kit, w: number, paint: string) {
  k.box(0, 1.157, -1.284, w, 2.314, 0.096, '#584d45')
  k.box(0, 2.226, -0.928, w, 0.371, 0.734, steel)
  k.box(0, 2.027, -0.684, w - 0.216, 0.028, 0.069, 'light:#ffe3ab')
  k.box(0, 0.532, -0.983, w, 1.064, 0.514, steel)
  for (const s of sides) {
    k.box(s * (w / 2 - 0.09), 1.553, -0.983, 0.18, 0.981, 0.516, paint)
    for (let i = 0; i < 3; i++) {
      const x = s * (w * 0.273 + (i - 1) * 0.312)
      k.cyl(x, 1.21, -0.938, 0.139, 0.079, 0.292, cream, 8)
      for (const y of [1.251, 1.325]) k.cyl(x, y, -0.938, 0.144, 0.119, 0.029, '#d1c7ab', 8)
    }
  }
  counter(k, w, paint, oak)
}

function noodleTable(k: Kit) {
  k.box(0, 0.741, 0, 3.512, 0.064, 0.832, oak)
  for (const s of sides) {
    k.box(s * 1.341, 0.355, 0, 0.091, 0.71, 0.683, dark)
    for (let i = -1; i <= 1; i++) {
      const x = i * 1.092
      k.cyl(x, 0.447, s * 0.673, 0.211, 0.214, 0.075, red, 10)
      for (const foot of sides)
        k.box(x + foot * 0.136, 0.207, s * 0.673, 0.041, 0.426, 0.252, dark, 0, 0, foot * 0.112)
      if (s > 0 || i === 0) k.at(x, 0.773, s * 0.21, 0, () => bowl(k, false))
    }
    k.at(s * 1.061, 0, 0, 0, () => brassPendant(k, 2.6, dark))
    k.cyl(s * 0.536, 0.877, 0, 0.047, 0.053, 0.208, '#632e23', 7)
    k.cyl(s * 0.536, 0.996, 0, 0.021, 0.037, 0.03, red, 7)
  }
}

export function yippee(k: Kit, w: number) {
  lining(k, w, 2.6, 6.748, '#e3cfb5', '#886345')
  k.at(0.42, 0, -5.331, 0, () => kitchen(k, 5.65, dark))
  for (const z of [-1.382, -3.827]) k.at(-2.185, 0, z, 0, () => noodleTable(k))
  k.at(3.346, 0, -2.341, -Math.PI / 2, () => noodleTable(k))
  for (const s of sides) {
    k.box(s * (w / 2 - 0.065), 0.448, -3.253, 0.049, 0.896, 6.452, dark)
    k.box(s * (w / 2 - 0.09), 0.902, -3.253, 0.077, 0.037, 6.452, red)
  }
}

// Vertical timber screens divide the rear from the tables near the glass.
function screen(k: Kit, width: number, h: number, wood: string) {
  k.box(0, 0.451, 0, width, 0.902, 0.114, wood)
  for (const y of [0.928, h - 0.052]) k.box(0, y, 0, width, 0.082, 0.146, wood)
  const n = Math.round(width / 0.153)
  for (let i = 0; i < n; i++)
    k.box(width * ((i + 0.5) / n - 0.5), (h + 0.9) / 2, 0, 0.051, h - 0.9, 0.088, wood)
}

export function leiYueMun(k: Kit, w: number) {
  const wood = '#6f3528'
  lining(k, w, 2.575, 6.593, '#eddbbe', '#83543f')
  k.at(0, 0, -5.15, 0, () => kitchen(k, 4.12, wood))
  for (const s of sides) {
    k.at(s * 3.602, 0, -3.141, 0, () => screen(k, 2.486, 2.575, wood))
    for (const [i, x] of [1.716, 3.845, 3.267].entries()) {
      const z = i === 2 ? -4.589 : -1.298
      k.at(s * x, 0, z, s * 0.249, () => {
        bistro(k, '#9e6541', wood)
        // Stacked bamboo steamers with dark bands and white dumplings.
        const n = i === 1 ? 2 : 1
        for (let j = 0; j < n; j++) {
          k.cyl(-0.068, 0.816 + j * 0.132, -0.048, 0.15, 0.15, 0.132, '#e5b575', 12)
          for (const y of [0.77, 0.867]) k.cyl(-0.068, y + j * 0.132, -0.048, 0.153, 0.153, 0.013, oak, 12)
        }
        for (const dx of sides) k.ball(-0.068 + dx * 0.057, 0.75 + n * 0.132, -0.048, 0.05, 0.041, 0.051, cream)
        k.cyl(0, 2.364, 0, 0.013, 0.013, 0.425, dark, 5)
        k.ball(0, 2.015, 0, 0.196, 0.224, 0.196, '#b93e2d')
        for (const y of [1.813, 2.217]) k.cyl(0, y, 0, 0.118, 0.118, 0.033, 'metal:#c79951', 10)
        k.cyl(0, 1.783, 0, 0.081, 0.081, 0.029, 'light:#ffc980', 9)
      })
    }
  }
}

// The central unit crosses a bend in the parade. Both party walls turn
// in slightly, keeping the bar and gallery either side separate.
export function kimchili(k: Kit, w: number) {
  const h = 2.666
  splayedRoom(
    k,
    [
      [-w / 2, 0],
      [w / 2, 0],
      [3.09, -6.83],
      [-3.09, -6.83],
    ],
    1,
    h,
    '#ecdcca',
    '#ad8061'
  )
  k.at(0, 0, -5.398, 0, () => kitchen(k, 4.01, '#2f353a'))
  for (const s of sides) {
    k.at(s * 2.695, 0, -2.241, 0, () => screen(k, 1.019, h, oak))
    for (const z of [-1.108, -3.432])
      k.at(s * 1.966, 0, z, s * 0.173, () => {
        bistro(k, oak, '#67453e')
        k.at(-0.069, 0.75, -0.083, 0.094, () => bowl(k, true))
        brassPendant(k, h, '#31363b')
      })
  }
}

// The two party walls at No. 2 run obliquely. Follow the survey all the way
// back to the kitchen pass, clear of d’Arry’s next door. The travel prints
// and food are inspired by the May 2026 review, furniture positions inferred.
// https://cambridgefoodies.me.uk/2026/05/20/13-weeks-nigerian-food-on-king-street/
export function thirteenWeeks(k: Kit, w: number) {
  const green = '#395d4c'
  const gold = '#dfa050'
  const h = 2.575
  const left = -w / 2 + 0.04
  splayedRoom(
    k,
    [
      [left, 0],
      [-left, 0],
      [3.985, -7.641],
      [-1.025, -7.641],
    ],
    1,
    h,
    '#f0dec1',
    'weatheredOak:#946545'
  )

  // Café tables and a little window bar to the right of the door.
  for (const [i, z] of [-0.832, -2.682, -4.48].entries()) {
    const x = left - 0.218 * z + 1.004
    k.at(x, 0, z, -0.171, () => {
      bistro(k, oak, green)
      brassPendant(k, h, i === 1 ? green : gold)
    })
    k.at(left - 0.218 * z + 0.052, 0, z, 1.359, () => framedPrint(k, 0, 1.434, 0, 0.978, 0.784, i))
  }
  k.box(2.047, 0.946, -0.243, 1.312, 0.069, 0.46, oak)
  for (const x of [1.719, 2.355]) {
    k.box(x, 0.467, -0.149, 0.088, 0.928, 0.097, dark)
    k.cyl(x, 0.327, -0.723, 0.044, 0.044, 0.654, steel, 8)
    k.cyl(x, 0.683, -0.723, 0.197, 0.204, 0.068, green, 10)
    k.cyl(x, 0.035, -0.723, 0.217, 0.229, 0.07, dark, 10)
  }
  k.cyl(1.72, 1.035, -0.241, 0.113, 0.069, 0.112, cream, 10)
  k.cyl(1.72, 1.089, -0.241, 0.099, 0.099, 0.012, '#bf5229', 10)

  // A coffee and banana bread counter, with a short queue under the menu.
  k.at(2.554, 0, -3.994, 0, () => {
    counter(k, 1.71, green, oak)
    brassPendant(k, h, gold)
    k.box(-0.309, 0.955, 0.042, 0.74, 0.03, 0.341, cream)
    for (let i = 0; i < 7; i++) {
      k.box(-0.589 + i * 0.091, 1.038, 0.043, 0.061, 0.131, 0.22, '#b96b31', 0, 0, -0.228)
      k.box(-0.575 + i * 0.091, 1.104, 0.043, 0.065, 0.024, 0.22, '#754125', 0, 0, -0.228)
    }
  })
  k.at(2.615, 0, -5.461, 0, () => {
    k.box(0, 0.479, 0, 1.755, 0.958, 0.681, oak)
    k.at(0, 0.958, 0, 0, () => espresso(k, green))
  })
  k.box(1.377, 1.468, -7.552, 3.065, 1.556, 0.079, green)
  for (const [i, words] of ['13 WEEKS', 'JOLLOF   •   JERK CHICKEN', 'BANANA BREAD   •   COFFEE'].entries())
    k.sign(1.377, 1.883 - 0.403 * i, -7.505, 2.546, i ? 0.214 : 0.321, words, green, i ? cream : gold, 0, {
      border: false,
    })
}
