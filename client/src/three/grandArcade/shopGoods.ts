import type { Kit } from '../kit'
import { notebook, screen } from './apple'
import { print } from './lionShops'
import type { ShopFixture } from './retailLayout'
import type { Shop } from './retailTypes'
import { shopTill } from './shopTill'

type Point = [number, number, number]
const sides = [-1, 1]
const white = '#fffcf5'
const maple = '#ecae68'
const oak = '#c59262'
const ink = '#272731'
const silver = 'metal:#cbcac8'
const warm = '!#fff0cf'
const pixels = ['!#cf4468', '!#286adf', '!#834ee4', '!#32b58b', '!#ff8b53']

// Match the joinery to the fascia. The ranges and display positions are estimates.
type Finish = [base: string, trim: string, ...stock: string[]]
const finishes: Record<string, Finish> = {
  Apple: [maple, '#d79758'],
  Miele: ['#414041', '#c31c2c'],
  Vodafone: [white, '#cf1628'],
  Three: [oak, '#302d3f'],
  EE: ['#037578', '#ffef49'],
  O2: ['#073778', '#51b9eb'],
  Mobilise: [ink, '#ed8248'],
  'Raspberry Pi': [oak, '#c8134b'],
  'Søstrene Grene': ['#563b30', '#a47651', '#edbd99', '#dbad94', '#65877e', '#d6cbac', '#b16351'],
  'The White Company': [white, '#c8ab8d', '#dfd5cb', white, '#92877f', '#afbbb6', '#f3e3d5'],
  'Castle Fine Art': [ink, '#a77a4e'],
  'Flying Tiger Copenhagen': [white, ink, '#f0c532', '#46bdb0', '#e99195', '#416d9c', '#eb643e'],
  Smiggle: [white, '#a7348b', '#fa5399', '#9358bb', '#3ccddc', '#315792', '#eac64b'],
  Typo: [ink, oak, '#cc885a', '#485869', '#7d927d', '#ecc0b2', '#dfb881'],
  MINISO: [white, '#d13441', '#ffcabb', '#aad6cc', '#f9df95', '#cbc2db', '#eebfc9'],
}
const gifts: Finish = [oak, '#55685c', '#c6725d', '#8eb6ac', '#b59786', '#f4c784', '#e8b6b0']

function table(k: Kit, w: number, d: number, y: number, top: string, body: string, legs: boolean) {
  k.box(0, y - 0.044, 0, w - 0.008, 0.088, d - 0.008, top)
  if (legs) {
    for (const s of sides)
      for (const t of sides)
        k.box(s * (w / 2 - 0.061), (y - 0.088) / 2, t * (d / 2 - 0.061), 0.096, y - 0.088, 0.096, body)
  } else {
    k.box(0, 0.044, 0, w - 0.148, 0.088, d - 0.14, ink)
    k.box(0, y / 2, 0, w - 0.064, y - 0.176, d - 0.066, body)
  }
}

function phones(k: Kit, span: number, count: number, offset: number, tablets: boolean) {
  for (let i = 0; i < count; i++) {
    const x = ((i + 0.5) / count - 0.5) * span
    const tablet = tablets && i % 3 === 0
    k.at(x, 0, 0, 0, () => {
      k.box(0, 0.023, 0, 0.111, 0.046, 0.11, white)
      k.at(0, 0.116, -0.013, 0, () =>
        screen(k, tablet ? 0.228 : 0.082, 0.166, pixels[(i + offset) % 5], -0.314)
      )
      k.box(0, 0.022, 0.115, 0.089, 0.045, 0.012, '#e1e1df', -0.47)
    })
  }
}

// The Raspberry Pi desks have red-trimmed keyboards and little exposed
// computers below the screens. https://www.raspberrypi.com/raspberry-pi-store/
function computer(k: Kit, pi: boolean, i: number, wall = false) {
  const colour = pi ? '#b51642' : silver
  if (wall) {
    k.box(0, 0.272, -0.153, 0.099, 0.068, 0.038, white)
    k.at(0, 0.536, -0.152, 0, () => screen(k, 0.507, 0.295, pixels[i % 5], 0, i % 2 ? '!#341137' : white))
  } else {
    k.box(0, 0.1, -0.087, 0.082, 0.2, 0.044, colour)
    k.box(0, 0.004, -0.068, 0.124, 0.008, 0.137, colour)
    k.at(0, 0.258, -0.069, 0, () => screen(k, 0.469, 0.276, pixels[i % 5], -0.073, undefined, colour))
  }
  k.box(-0.041, 0.011, 0.093, 0.299, 0.022, 0.116, colour)
  for (let j = 0; j < 5; j++) {
    const z = 0.041 + j * 0.022
    k.tri([-0.184, 0.024, z], [0.099, 0.024, z + 0.018], [0.099, 0.024, z], white)
    k.tri([-0.184, 0.024, z], [-0.184, 0.024, z + 0.018], [0.099, 0.024, z + 0.018], white)
  }
  k.box(0.164, 0.016, 0.091, 0.064, 0.032, 0.093, white)
  if (pi) {
    k.box(0.156, 0.009, -0.057, 0.105, 0.018, 0.073, '#278360')
    k.box(0.168, 0.026, -0.051, 0.031, 0.016, 0.028, ink)
    k.box(0.116, 0.028, -0.055, 0.023, 0.021, 0.062, silver)
  }
}

// Rotate the two rows of devices to face their respective aisles.
function devices(k: Kit, f: ShopFixture, name: string, finish: Finish, index: number) {
  const apple = name === 'Apple',
    pi = name === 'Raspberry Pi'
  const { width: w, depth: d } = f
  table(k, w, d, 0.82, apple || pi ? finish[0] : white, apple ? finish[1] : finish[0], apple || pi)
  for (const s of sides)
    k.at(s * w * 0.241, 0.82, 0, (s * Math.PI) / 2, () => {
      if (apple || pi) {
        const n = Math.floor(d / 0.53)
        for (let i = 0; i < n; i++)
          k.at(((i + 0.5) / n - 0.5) * d, 0, 0, 0, () => {
            const j = index + i + s + 1
            if (pi || j % 3 === 0) computer(k, pi, j)
            else if (j % 3 === 1) notebook(k, pixels[j % 5])
            else phones(k, 0.53, 2, j, true)
          })
      } else phones(k, d, Math.floor(d / 0.32), index, true)
    })
}

// A block of boxed phone cases with individually picked-out sleeves.
function cases(k: Kit, w: number, trim: string) {
  const count = Math.max(2, Math.floor(w / 0.156))
  for (let j = 0; j < 5; j++) {
    const y = 0.757 + j * 0.334
    k.box(0, y, 0.004, w, 0.019, 0.288, silver)
    k.box(0, y + 0.133, 0.052, w - 0.038, 0.247, 0.127, white)
    for (let i = 0; i < count; i++) {
      const x = ((i + 0.5) / count - 0.5) * (w - 0.04)
      print(k, x, y + 0.119, 0.119, 0.089, 0.151, [trim, '#e39d8a', '#86b5c5', ink, '#edcf97'][(j + i) % 5])
      print(k, x, y + 0.224, 0.119, 0.041, 0.012, ink)
    }
  }
}

// Enlarged phone backs and luminous campaign panels above the continuous
// maple shelf. https://www.apple.com/uk/retail/grandarcade/
function campaign(k: Kit, w: number, i: number, brand?: [string, string]) {
  const tint = brand ? brand[0] : ['!#8fceff', '!#ffd79d', '!#edabb5', '!#9bceac'][i % 4]
  print(k, 0, 0, 0, w, 0.924, tint)
  k.tri(
    [-w / 2, -0.462, 0.003],
    [w / 2, -0.462, 0.003],
    [w * 0.237, 0.258, 0.003],
    brand ? brand[1] : pixels[i % 5],
    undefined,
    [0.46, 1.2, 0.8]
  )
  if (!brand && i % 3 === 0) {
    k.at(0, 0.027, 0.014, 0, () => screen(k, 0.862, 0.542, pixels[(i + 2) % 5]))
    k.box(0, -0.265, 0.019, 1.008, 0.042, 0.027, silver)
    return
  }
  if (!brand && i % 3 === 1) {
    print(k, 0, 0, 0.008, 0.318, 0.924, '#ed9656')
    k.box(0, 0, 0.024, 0.491, 0.565, 0.024, ink)
    for (let j = 0; j < 4; j++)
      disc(k, 0, 0, 0.04 + j * 0.003, 0.21 - j * 0.045, ['!#ff4951', '!#aff05d', '!#61e9ff', ink][j])
    return
  }
  const a = i % 2 ? -0.237 : 0.237
  k.box(0, 0, 0.022, 0.304, 0.653, 0.035, i % 2 ? '#ecad69' : '#48506c', 0, 0, a)
  for (const v of [0.159, 0.252]) {
    const x = -0.076 * Math.cos(a) - v * Math.sin(a)
    const y = -0.076 * Math.sin(a) + v * Math.cos(a)
    disc(k, x, y, 0.042, 0.039, ink)
    print(k, x + 0.011, y + 0.014, 0.045, 0.014, 0.01, white)
  }
}

// Circuit boards and leaves along the backlit Raspberry Pi header.
function circuit(k: Kit, i: number) {
  const a = i % 2 ? 0.25 : -0.25
  const p = (x: number, y: number, z: number): Point => [
    x * Math.cos(a) - y * Math.sin(a),
    x * Math.sin(a) + y * Math.cos(a),
    z,
  ]
  function chip(x: number, y: number, w: number, h: number, z: number, tint: string) {
    const a = p(x, y, z),
      b = p(x + w, y + h, z)
    k.tri(a, p(x + w, y, z), b, tint)
    k.tri(a, b, p(x, y + h, z), tint)
  }
  chip(-0.307, -0.089, 0.325, 0.212, 0, '#37b493')
  chip(-0.253, -0.077, 0.107, 0.107, 0.003, ink)
  chip(-0.267, 0.072, 0.235, 0.028, 0.003, '#f8c157')
  for (const y of [-0.046, 0.025]) chip(-0.055, y, 0.083, 0.055, 0.003, '#e7ddce')
  for (let j = 0; j < 4; j++) {
    const z = j * 0.002
    k.tri(
      [0.24, -0.221, z],
      [0.074 + j * 0.099, 0.185 - Math.abs(j - 1.5) * 0.109, z],
      [0.199, -0.151, z],
      j % 2 ? '#21b398' : '#97de97'
    )
  }
}

// The maple shelf interrupts the wall wash. Shade the actual silver lining
// from the skirting up to the cove and return both ends to the shop wall.
function appleLining(k: Kit, w: number, side: boolean) {
  const tint = '#e1e0dd'
  const half = w / 2
  const bands = side
    ? [
        [0, 0.57],
        [0.31, 1.13],
        [0.899, 0.45],
        [0.971, 1.48],
        [1.45, 1.27],
        [2.48, 1.58],
      ]
    : [
        [0, 0.58],
        [0.94, 0.89],
        [1.78, 1],
        [2.48, 1.21],
      ]
  const z = -0.138
  for (const s of sides) {
    const x = s * half
    const edge = side ? 1 : 1.25
    for (let i = 1; i < bands.length; i++) {
      const [y, lo] = bands[i - 1],
        [top, hi] = bands[i]
      const a: Point = [0, y, z],
        c: Point = [x, top, z]
      k.tri(a, [x, y, z], c, tint, undefined, [lo, lo * edge, hi * edge])
      k.tri(a, c, [0, top, z], tint, undefined, [lo, hi * edge, hi])
    }
    k.tri([x, 0, z], [x, 0, -0.206], [x, 2.48, -0.206], tint)
    k.tri([x, 0, z], [x, 2.48, -0.206], [x, 2.48, z], tint)
  }
}

function techWall(k: Kit, f: ShopFixture, name: string, [base, trim]: Finish, index: number) {
  const w = f.width - 0.012
  const apple = name === 'Apple',
    pi = name === 'Raspberry Pi'
  if (apple) appleLining(k, w, !!f.face)
  else k.box(0, 1.24, -0.172, w, 2.48, 0.068, pi ? oak : white)
  if (apple && !f.face) {
    for (const s of sides)
      k.at(s * 1.197, 1.749, -0.118, 0, () => {
        screen(k, 0.93, 0.522, '!#130d21', 0, '!#05051d')
        k.tri([-0.386, -0.113, 0.014], [-0.314, -0.174, 0.014], [0.039, 0.208, 0.014], '!#ffde66')
        k.tri([-0.386, -0.113, 0.014], [0.039, 0.208, 0.014], [-0.114, 0.208, 0.014], '!#ffb831')
        disc(k, 0.114, -0.163, 0.014, 0.076, '!#eb3051')
        disc(k, 0.257, 0.106, 0.014, 0.053, '!#4f68ec')
      })
    // Three thin orbital loops behind the service counter.
    for (const a of [-Math.PI / 3, 0, Math.PI / 3]) {
      const point = (i: number, r: number): Point => {
        const x = (0.251 + r) * Math.cos((i * Math.PI) / 8),
          y = (0.092 + r) * Math.sin((i * Math.PI) / 8)
        return [x * Math.cos(a) - y * Math.sin(a), 1.749 + x * Math.sin(a) + y * Math.cos(a), -0.131]
      }
      for (let i = 0; i < 16; i++) {
        k.tri(point(i, 0), point(i, 0.014), point(i + 1, 0.014), '!#ffffff')
        k.tri(point(i, 0), point(i + 1, 0.014), point(i + 1, 0), '!#ffffff')
      }
    }
    return
  }
  const rack = !f.face && !pi
  if (!apple) k.box(0, 0.348, 0.019, w, 0.696, 0.327, base)
  if (rack) {
    const n = Math.ceil(w / 1.46)
    for (let i = 0; i < n; i++) k.at(((i + 0.5) / n - 0.5) * w, 0, 0, 0, () => cases(k, w / n - 0.044, trim))
  } else {
    const back = apple ? 0.154 * w : 0
    const run = w - back
    const shift = (-(f.face ?? 0) * back) / 2
    if (apple) k.at(((f.face ?? 0) * run) / 2, 0, 0, 0, () => cases(k, back - 0.042, trim))
    k.box(shift, 0.935, 0.033, run, 0.074, 0.347, apple || pi ? base : white)
    if (pi) print(k, 0, 2.103, -0.134, run, 0.564, '!#fffaf3')
    const n = Math.floor(run / (pi ? 0.894 : 1.524))
    for (let i = 0; i < n; i++) {
      const x = shift + ((i + 0.5) / n - 0.5) * run
      if (pi) {
        k.at(x, 0.972, 0.031, 0, () => computer(k, true, index + i, true))
        k.at(x, 2.103, -0.128, 0, () => circuit(k, index + i))
      } else
        k.at(x, 1.918, -0.124, 0, () =>
          campaign(k, run / n - 0.041, index + i, apple ? undefined : [base, trim])
        )
    }
    if (!pi) k.at(shift, 0.972, 0.018, 0, () => phones(k, run, Math.floor(run / 0.546), index, apple))
  }
  if (!apple) {
    print(k, 0, 2.446, -0.134, w, 0.064, trim)
    print(k, 0, 0.628, 0.186, w, 0.037, trim)
  }
}

function disc(k: Kit, x: number, y: number, z: number, r: number, tint: string) {
  const rim = (i: number): Point => [
    x + r * Math.cos((i * Math.PI) / 6),
    y + r * Math.sin((i * Math.PI) / 6),
    z,
  ]
  for (let i = 0; i < 12; i++) k.tri([x, y, z], rim(i), rim(i + 1), tint, undefined, [0.41, 1, 1])
}

function oven(k: Kit, x: number, y: number, z: number) {
  k.box(x, y, z, 0.581, 0.564, 0.061, ink)
  print(k, x, y - 0.052, z + 0.034, 0.463, 0.304, '#473e3b')
  print(k, x, y + 0.211, z + 0.034, 0.566, 0.123, '#101215')
  print(k, x, y + 0.211, z + 0.037, 0.097, 0.025, '!#ff8246')
  k.box(x, y + 0.116, z + 0.055, 0.497, 0.036, 0.062, silver)
}

// Charcoal appliance banks and white laundry fronts at the Cambridge showroom.
// https://www.grandarcade.co.uk/stores/miele-cambridge/
function miele(k: Kit, f: ShopFixture, index: number) {
  const { width: w, depth: d } = f
  if (f.kind === 'wall') {
    const n = Math.floor(w / 0.66)
    const pitch = (w - 0.06) / n
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * pitch
      const washer = (i + index) % 4 < 2
      k.box(x, 1.192, -0.068, pitch - 0.018, 2.384, 0.283, washer ? '#bbb4ad' : '#534f50')
      if (washer) {
        k.box(x, 0.797, 0.086, 0.603, 0.868, 0.109, white)
        k.cyl(x, 0.738, 0.153, 0.234, 0.234, 0.044, silver, 12, Math.PI / 2)
        disc(k, x, 0.738, 0.179, 0.199, '#233749')
        k.tri([x - 0.133, 0.834, 0.181], [x + 0.084, 0.879, 0.181], [x - 0.052, 0.784, 0.181], '#8798ac')
        print(k, x + 0.071, 1.137, 0.145, 0.243, 0.087, ink)
        disc(k, x - 0.133, 1.137, 0.146, 0.052, silver)
        if (i % 2) oven(k, x, 1.565, 0.099)
      } else {
        oven(k, x, 0.929, 0.099)
        oven(k, x, 1.512, 0.099)
      }
      print(k, x, 2.057, 0.077, pitch - 0.026, 0.014, ink)
    }
    print(k, 0, 2.314, 0.077, w - 0.066, 0.026, warm)
  } else {
    table(k, w, d - 0.104, 0.882, '#605d5b', '#414041', false)
    for (const s of sides) k.at(0, 0.456, s * (d / 2 - 0.091), s < 0 ? Math.PI : 0, () => oven(k, 0, 0, 0))
    k.box(0, 0.89, 0, 0.626, 0.016, 0.743, ink)
    for (const s of sides) {
      const ring: [number, number][] = []
      for (let i = 0; i < 12; i++)
        ring.push([0.155 * Math.cos((i * Math.PI) / 6), s * 0.179 + 0.155 * Math.sin((i * Math.PI) / 6)])
      k.convexGround(ring, 0.901, '#535455')
    }
    k.cyl(0, 0.984, -0.179, 0.139, 0.139, 0.166, index % 2 ? silver : '#aa272c', 8)
    k.box(0, 1.024, -0.179, 0.401, 0.028, 0.053, ink)
    k.box(0, 1.079, -0.179, 0.065, 0.03, 0.055, ink)
  }
}

// Original prints of the Cam. Use the mount as the coordinate frame for
// both the tall river studies and the wide views under the bridge.
function river(k: Kit, x: number, a: number, b: number, j: number) {
  const side = j % 2 ? 1 : -1
  const p = (u: number, y: number, z: number): Point => [x + side * u * a, 1.236 + b * y, z]
  const band = (u: number, y: number, w: number, h: number, z: number, tint: string) =>
    print(k, ...p(u, y, z), a * w, b * h, tint)
  const water = j % 3 ? '#247775' : '#33557c'
  const sun = j % 3 ? '#ffe286' : '#f39259'
  const stone = j % 3 ? '#353245' : '#742e47'
  band(0, -0.61, 2, 0.78, -0.014, water)
  for (let t = 0; t < 5; t++)
    band(0.42 + Math.sin(t) * 0.1, -0.32 - 0.139 * t, 0.47 - 0.057 * t, 0.04, -0.01, sun)
  if (j % 2) {
    // A single arch and the continuous parapet.
    const edge = (u: number) => p(u, 0.019 - u * u * 0.48, -0.007)
    for (let i = -4; i < 4; i++) {
      const l = i / 4,
        r = l + 0.25
      k.tri(edge(l), edge(r), p(r, 0.2, -0.007), stone)
      k.tri(edge(l), p(r, 0.2, -0.007), p(l, 0.2, -0.007), stone)
    }
    band(0, 0.22, 2, 0.04, -0.005, sun)
  } else {
    // Chapel yard and pinnacles above the bank.
    band(-0.27, -0.07, 1.22, 0.55, -0.007, stone)
    for (let i = 0; i < 7; i++) {
      const u = i * 0.19 - 0.84
      const high = i === 0 || i === 6
      band(u, 0.25, high ? 0.081 : 0.035, high ? 0.66 : 0.28, -0.005, stone)
      if (i) band(u - 0.097, -0.061, 0.058, 0.25, -0.003, sun)
    }
    band(0, -0.31, 2, 0.115, -0.003, stone)
  }
  band(-0.16, -0.683, 1.055, 0.091, 0.001, ink)
  k.tri(p(-0.76, -0.49, 0.004), p(0.45, -0.578, 0.004), p(-0.62, -0.672, 0.004), '#f0b776')
}

// Original layered landscapes and folded metal sculptures. The framed
// works have their own mounts and labels, facing into the gallery.
// https://www.grandarcade.co.uk/stores/castle-fine-art-cambridge/
function gallery(k: Kit, f: ShopFixture, index: number) {
  const { width: w, depth: d } = f
  if (f.kind === 'wall') {
    const skies = ['#f7c269', '#dea4af', '#a0c4ca', '#e8976d', '#7e87a7']
    const n = Math.floor(w / 1.38)
    k.box(0, 1.079, -0.156, w - 0.018, 2.158, 0.106, index % 2 ? '#e1d5c7' : '#35313b')
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n - 0.5) * w,
        j = i + index
      const a = j % 2 ? 0.514 : 0.399,
        b = j % 2 ? 0.363 : 0.529
      k.box(x, 1.236, -0.073, 2 * a + 0.191, 2 * b + 0.191, 0.079, j % 3 ? ink : '#ae7847')
      print(k, x, 1.236, -0.029, 2 * a + 0.134, 2 * b + 0.134, white)
      print(k, x, 1.236, -0.024, 2 * a, 2 * b, skies[j % 5])
      disc(k, x + a * (j % 2 ? 0.42 : -0.42), 1.236 + b * 0.49, -0.018, 0.093, '#fff6cd')
      if ((j + 2 * index) % 5 < 2) {
        river(k, x, a, b, j)
      } else if (j % 3 === 0) {
        // A skyline in front of the sunset.
        for (let t = -3; t <= 3; t++) {
          const h = b * (1.1 + 0.36 * Math.sin(j - t * t))
          print(k, x + t * a * 0.264, 1.236 - b + h / 2, -0.008, a * 0.246, h, t % 2 ? ink : '#484056')
          print(k, x + t * a * 0.264, 1.192 - b + h, -0.003, a * 0.15, 0.018, '#ffd399')
        }
      } else {
        for (let layer = 0; layer < 3; layer++) {
          const p = (t: number, h: number): Point => [x + t * a, 1.236 + h * b, -0.013 + layer * 0.006]
          const crest = p(Math.sin(j + layer * 4) * 0.83, 0.4 - layer * 0.48)
          const tint = ['#768d9c', j % 2 ? '#ad5337' : '#163c53', '#2e3444'][layer]
          for (const s of sides) k.tri(p(s, -1), p(s, -0.133 - layer * 0.331), crest, tint)
          k.tri(p(-1, -1), p(1, -1), crest, tint, undefined, [0.46, 0.89, 1])
        }
      }
      print(k, x + a - 0.017, 1.055 - b, -0.099, 0.172, 0.083, white)
    }
  } else {
    table(k, w, d, 0.831, ink, index % 2 ? '#994536' : '#45454b', false)
    if (index % 2) {
      // A twist of brushed and painted metal plates.
      for (let j = 0; j < 11; j++)
        k.box(
          0,
          0.862 + j * 0.062,
          0,
          0.574 - 0.014 * j,
          0.062,
          0.284,
          j % 3 === 0 ? silver : index % 3 ? '#ad4733' : '#429d9c',
          0,
          0.31 * j + index
        )
      return
    }
    for (const s of sides) {
      const point = (i: number, r: number): Point => {
        const a = (i * Math.PI) / 12
        return [s * 0.111 + r * Math.cos(a), 1.172 + r * Math.sin(a), s * 0.193 * Math.sin(2 * a + index)]
      }
      for (let i = 0; i < 24; i++) {
        const tint = i % 2 ? silver : 'metal:#d19d58'
        k.tri(point(i, 0.342), point(i + 1, 0.342), point(i, 0.203), tint)
        k.tri(point(i, 0.203), point(i + 1, 0.342), point(i + 1, 0.203), tint)
      }
    }
  }
}

function gift(k: Kit, name: string, colour: string, i: number) {
  const h = 0.187 + (i % 3) * 0.042
  if (name === 'Søstrene Grene' || name === 'The White Company') {
    if (i % 3 === 1) {
      k.cyl(0, 0.116, 0, 0.087, 0.118, 0.232, colour, 6)
      for (let j = 0; j < 6; j++) {
        const a = j * 2.4
        k.tri(
          [0, 0.217, 0],
          [0.142 * Math.cos(a), 0.345 - 0.014 * (j % 3), 0.13 * Math.sin(a)],
          [0.021, 0.34, 0.012],
          j % 2 ? '#879661' : '#4f6a4b'
        )
      }
    } else if (name === 'The White Company') {
      for (let j = 0; j < 3; j++)
        k.box(0, 0.048 + j * 0.096, 0, 0.312 - j * 0.02, 0.096, 0.247, j === 1 ? white : colour)
      print(k, 0, 0.148, 0.127, 0.041, 0.291, '#b29671')
    } else {
      k.cyl(0, h / 2, 0, 0.153, 0.109, h, colour, 6)
      print(k, 0, h * 0.64, 0.141, 0.092, 0.058, white)
    }
  } else if (name === 'MINISO' && i % 3) {
    k.box(0, 0.133, 0, 0.248, 0.266, 0.203, colour)
    for (const s of sides) {
      const ear: Point = [s * 0.096, 0.345, 0.042]
      k.tri([s * 0.039, 0.263, 0.069], ear, [s * 0.106, 0.265, 0.071], colour)
      k.tri([s * 0.039, 0.263, -0.011], ear, [s * 0.106, 0.265, 0.071], colour)
      print(k, s * 0.054, 0.17, 0.105, 0.021, 0.026, ink)
    }
    print(k, 0, 0.124, 0.105, 0.027, 0.016, ink)
  } else if (name === 'Smiggle' && i % 2) {
    k.box(0, 0.148, 0, 0.239, 0.296, 0.16, colour)
    k.box(0, 0.088, 0.096, 0.221, 0.144, 0.049, '#b451a6')
    k.box(0, 0.306, 0, 0.105, 0.036, 0.037, ink)
    print(k, 0, 0.211, 0.084, 0.091, 0.038, white)
    print(k, 0, 0.131, 0.125, 0.19, 0.009, '#ffda89')
  } else if (name === 'Typo' || name === 'Smiggle') {
    k.box(0, h / 2 + 0.027, 0, 0.273, h + 0.054, 0.226, colour)
    for (let j = 0; j < 4; j++) {
      print(k, (j - 1.5) * 0.067, 0.063, 0.12, 0.045, 0.014, ink)
      if (j < 3) print(k, (j - 1) * 0.067, h / 2 + 0.027, 0.116, 0.007, h + 0.054, white)
    }
  } else {
    k.box(0, h / 2, 0, 0.316, h, 0.247, colour)
    print(k, 0, h - 0.022, 0.127, 0.316, 0.044, white)
    print(k, 0, h / 2, 0.131, 0.051, h, '#dfb977')
  }
}

// Mix folded linen and greenery, stationery, boxed gifts and toy animals
// on the same shelf structure. The open islands carry stock on both faces.
function homeware(k: Kit, shop: Shop, f: ShopFixture, [body, trim, ...stock]: Finish, index: number) {
  const wall = f.kind === 'wall'
  const { width: w, depth: d } = f
  const toys = shop.name === 'MINISO'
  const bays = Math.min(12, Math.max(1, Math.round(w / 1.452)))
  const xCount = wall ? bays * 2 : Math.floor(w / 0.41)
  if (wall) {
    k.box(0, 1.093, -0.159, w - 0.02, 2.186, 0.071, body)
    k.box(0, 0.283, 0, w - 0.014, 0.566, d - 0.03, body)
    for (let i = 0; i <= bays; i++)
      k.box((i / bays - 0.5) * (w - 0.068), 1.36, 0, 0.043, 1.588, d - 0.033, trim)
  } else {
    table(k, w, d, 0.737, trim, body, shop.name === 'The White Company')
    k.box(0, 0.912, 0, w - 0.184, 0.35, 0.301, body)
    for (const s of sides)
      k.at(s * w * 0.185, 1.087, 0, s < 0 ? Math.PI : 0, () =>
        gift(k, shop.name, stock[(index + 1 + s) % stock.length], index + 1 + s)
      )
  }
  // Taller pastel bays behind the plush toys.
  const rows = wall ? (toys ? 3 : 4) : 1
  for (let j = 0; j < rows; j++) {
    const y = wall ? 0.606 + j * (toys ? 0.52 : 0.391) : 0.737
    if (wall) {
      k.box(0, y - 0.02, 0, w - 0.026, 0.04, d - 0.028, trim)
      print(k, 0, y - 0.026, d / 2 - 0.011, w - 0.064, 0.012, warm)
      if (toys) print(k, 0, y + 0.199, -0.118, w - 0.065, 0.398, stock[(index + j + 1) % stock.length])
    }
    for (const s of wall ? [1] : sides)
      k.at(0, y, wall ? 0.029 : s * d * 0.289, s < 0 ? Math.PI : 0, () => {
        for (let i = 0; i < xCount; i++)
          k.at(((i + 0.5) / xCount - 0.5) * (w - 0.068), 0, 0, 0, () => {
            const v = i + j + index + 1 + s
            gift(k, shop.name, stock[v % stock.length], v)
          })
      })
  }
}

export function shopGoods(k: Kit, shop: Shop, f: ShopFixture, index: number) {
  const { name } = shop
  const finish = finishes[name] ?? gifts
  if (f.kind === 'counter') {
    const [base, trim] = finish,
      y = f.height - 0.29
    table(k, f.width, f.depth, y, name === 'Apple' ? base : white, base, false)
    print(k, 0, y - 0.167, f.depth / 2 - 0.029, f.width - 0.081, 0.068, trim)
    shopTill(k, f)
    return
  }
  if (name === 'Miele') miele(k, f, index)
  else if (name === 'Castle Fine Art') gallery(k, f, index)
  else if (shop.kind === 'home') homeware(k, shop, f, finish, index)
  else if (f.kind === 'wall') techWall(k, f, name, finish, index)
  else devices(k, f, name, finish, index)
}
