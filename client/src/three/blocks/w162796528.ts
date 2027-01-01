import type { Kit } from '../kit'
import { hipped, on } from '../regional/groveParts'
import { deck, flat, rect, sides, wall } from '../regional/hillsVillas'
import { bistro, counter, shelves } from './displayJoinery'
import { backDoor, iron, samples, storefront, white } from './miltonShopfronts'
import type { BuildingDetail } from './types'

// Two separately roofed shop pairs on a single outline, with a narrow
// forecourt between the red brick returns. The second pair has a longer
// single-storey side entrance beneath a pitched roof.
// https://www.geograph.org.uk/photo/6835258
// https://www.greatercambridge.org.uk/news/milton-road-update-march-2024
const brick = 'stock:#c48162:#784d3d:0.551',
  cream = 'paintedStock:#ecece1',
  tile = 'slate:#514f50'
const oak = '#242027',
  blue = '#23375a',
  red = '#992b2f'
const head = 3.367,
  eaves = 5.803,
  ridge = 8.388

function polish(k: Kit) {
  k.at(-0.716, 0, -3.36, 0, () =>
    shelves(k, 2.459, '#faf2eb', ['#ab5b75', '#944451', '#655e89', '#a17869', '#cfb470'])
  )
  k.at(1.394, 0, -2.918, 0, () => counter(k, 1.461, '#b48189', white))
  for (const x of [-1.679, 0.443]) {
    k.at(x, 0, -1.075, 0, () => bistro(k, '#ede9d7', '#986477'))
    for (let i = 0; i < 4; i++) {
      const u = x + (i - 1.5) * 0.075
      k.cyl(u, 0.791, -1.218, 0.028, 0.032, 0.089, i % 2 ? '#9d3445' : '#734963', 6)
      k.cyl(u, 0.862, -1.218, 0.019, 0.019, 0.071, iron, 6)
    }
  }
}

function carpets(k: Kit) {
  for (let i = 0; i < 4; i++) k.at(-1.962 + i * 1.206, 0, -2.785, 0, () => samples(k, i % 2 === 0))
  k.at(-1.726, 0, -1.149, 0.18, () => samples(k, false))
  k.at(1.024, 0, -1.604, -0.143, () => samples(k, true))
  k.at(2.036, 0, -1.603, -0.143, () => samples(k, false))
}

function kitchen(k: Kit, fish: boolean) {
  const metal = 'metal:#a5a7a3'
  const paint = fish ? blue : red
  k.at(0.083, 0, -1.986, 0, () => counter(k, 3.464, fish ? metal : paint, fish ? white : '#c6b099'))
  k.box(0.058, 1.047, -3.378, 3.736, 2.09, 0.157, fish ? '#ced4cf' : '#8c542b')
  for (let i = -1; i <= 1; i++) {
    const x = 0.059 + i * 1.113
    k.box(x, 2.184, -3.193, 1.075, 0.789, 0.132, paint)
    k.box(x, 2.23, -3.105, 0.933, 0.593, 0.066, '#e0cb99')
    for (let j = 0; j < 4; j++)
      k.box(x - 0.107, 2.067 + j * 0.117, -3.062, 0.57 + 0.066 * (j % 2), 0.032, 0.022, paint)
    if (fish) {
      k.box(x, 1.124, -2.127, 0.994, 0.333, 0.464, metal)
      k.box(x, 1.301, -2.127, 0.909, 0.042, 0.373, '#68553e')
      k.rod(x + 0.227, 1.312, -2.2, x + 0.227, 1.427, -2.489, 0.021, iron, 6)
    } else {
      k.box(x, 1.123, -3.205, 0.834, 0.459, 0.237, '#564532')
      for (let j = 0; j < 4; j++) k.box(x + (j - 1.5) * 0.162, 1.378, -3.088, 0.131, 0.194, 0.156, white)
    }
  }
  if (fish) k.box(0, 1.904, -2.847, 3.787, 0.261, 0.716, metal)
  else for (const x of [-1.77, 1.58]) k.box(x, 0.24, -0.71, 0.846, 0.481, 0.42, '#665138')
}

// A three-sided window below each gable, projecting from the white infill.
function oriel(k: Kit, x: number) {
  const e = 5.733,
    top = 7.217
  const front: [number, number][] = [
    [x - 1.218, 0.043],
    [x - 0.918, 0.459],
    [x + 0.918, 0.459],
    [x + 1.218, 0.043],
  ]
  for (let j = 0; j < 3; j++)
    on(k, front[j], front[j + 1], (w) => {
      flat(k, 0, w, 3.597, e, 0, oak)
      flat(k, 0, w, 4.038, 5.587, 0.027, j === 1 ? 'glass:#425563' : 'glass:#67737b')
      for (const y of [3.999, 5.22, 5.599]) k.box(w / 2, y, 0.053, w, 0.066, 0.074, white)
      for (let i = 0, n = j === 1 ? 3 : 1; i <= n; i++)
        k.box((i * w) / n, 4.784, 0.058, 0.064, 1.621, 0.092, white)
      for (let i = 0; i < Math.ceil(w / 0.32); i++)
        k.box(((i + 0.5) * w) / Math.ceil(w / 0.32), 3.796, 0.048, 0.141, 0.19, 0.033, cream)
      k.box(w / 2, 3.956, 0.081, w, 0.096, 0.137, white)
    })
  const half = 1.694
  k.tri([x - half, e, 0.486], [x + half, e, 0.486], [x, top, 0.486], cream)
  k.tri([x - half, e, 0.486], [x, top, 0.486], [x, top, -2.553], tile)
  k.tri([x, top, 0.486], [x + half, e, 0.486], [x, top, -2.553], tile)
  k.box(x, e, 0.491, 2 * half, 0.137, 0.144, oak)
  for (const s of [-1, 1]) k.rod(x + half * s, e - 0.082, 0.524, x, top + 0.046, 0.524, 0.119, oak, 4)
  for (let i = -3; i <= 3; i++) {
    const delta = i * 0.419
    const h = (top - e) * (1 - Math.abs(delta) / half)
    k.box(x + delta, e + h / 2, 0.497, 0.101, h, 0.075, oak)
  }
}

function upper(k: Kit, w: number, d: number) {
  sides(k, [0, w], [-d, 0], (width, side) =>
    k.at(-width / 2, 0, 0, 0, () => {
      if (side === 'front') {
        flat(k, 0, w, head, eaves, 0, cream)
        for (const y of [head + 0.067, 3.949, 4.907, 5.721]) k.box(w / 2, y, 0.033, w, 0.102, 0.084, oak)
        const n = Math.round(w / 0.442)
        for (let j = 0; j <= n; j++)
          k.box((j * w) / n, (head + eaves) / 2, 0.031, 0.089, eaves - head, 0.086, oak)
        for (const x of [w * 0.239, w * 0.722]) oriel(k, x)
      } else {
        const lights = side === 'back' ? [0.231, 0.69] : [0.539]
        wall(
          k,
          [0, width, head, eaves],
          brick,
          lights.map((u) => ({
            ring: rect(width * u, 3.991, 1.405, 1.285),
            frame: white,
            cols: [0.544],
            sill: 'stone:#cec5ab',
            glass: 'glass:#556068',
          }))
        )
      }
    })
  )
  hipped(k, [0, -d, w, 0], [eaves, ridge], tile, { over: 0.168, ends: [3.018, 3.163], trim: oak, gutter: iron })
  for (const x of [0.223, w - 0.241]) {
    k.box(x, 7.389, -d * 0.51, 0.647, 3.84, 0.974, brick)
    k.box(x, 9.269, -d * 0.51, 0.728, 0.194, 1.031, brick)
  }
}

function office(k: Kit, start: number, w: number, base: number) {
  const top = 3.143,
    d = 6.333
  flat(k, start, w, base, top, 0, brick)
  k.tri([start, top, 0], [w, top, 0], [start, eaves, 0], brick)
  k.tri([start, eaves, 0.129], [w + 0.126, top, 0.129], [w + 0.126, top, -d], tile)
  k.tri([start, eaves, 0.129], [w + 0.126, top, -d], [start, eaves, -d], tile)
  k.rod(start, eaves, 0.132, w + 0.129, top, 0.132, 0.079, white, 5)
  const x = (start + w) / 2
  for (const s of [-1, 1]) {
    k.box(x + s * 0.561, 1.263, 0.069, 1.082, 2.612, 0.102, white)
    k.box(x + s * 0.561, 2.619, 0.083, 1.082, 0.209, 0.112, 'glass:#47565b')
  }
  k.sign(x - 0.591, 2.177, 0.141, 0.946, 0.194, 'Prentis & Co', blue, white, 0, { border: false })
  k.at(w + 0.041, 0, 0, Math.PI / 2, () => {
    k.box(1.711, 2.296, 0.056, 3.141, 1.173, 0.117, white)
    k.sign(1.711, 2.488, 0.131, 2.921, 0.47, 'VIKING', white, blue, 0, { border: false })
    k.sign(1.711, 2.011, 0.141, 2.992, 0.391, 'FISH & CHIPS', blue, white, 0, { border: false })
  })
}

function shops(k: Kit, w: number, base: number, food: boolean) {
  const width = food ? 11.474 : w
  flat(k, 0, width, base, -0.012, 0, brick)
  const split = width * (food ? 0.459 : 0.495)
  if (food) {
    storefront(k, split, head, 2.42, { name: 'MILTON HOUSE TAKE AWAY', paint: '#2c2533', ink: white }, () =>
      kitchen(k, false)
    )
    k.at(split, 0, 0, 0, () =>
      storefront(k, width - split, head, 2.994, { name: 'VIKING', paint: '#d7dfe1', ink: blue }, () =>
        kitchen(k, true)
      )
    )
    k.box(split + 1.236, 1.407, 0.037, 0.753, 0.862, 0.021, white)
    k.box(split + 1.236, 1.737, 0.056, 0.749, 0.17, 0.019, red)
    for (let i = 0; i < 5; i++) k.box(split + 1.221, 1.586 - 0.107 * i, 0.052, 0.585, 0.029, 0.013, blue)
    for (const [l, r] of [
      [split + 0.14, split + 2.425],
      [split + 3.55, width - 0.179],
    ]) {
      k.box((l + r) / 2, 0.686, 0.052, r - l, 0.237, 0.034, blue)
      k.box((l + r) / 2, 0.858, 0.051, r - l, 0.071, 0.035, red)
    }
    office(k, width, w, base)
  } else {
    storefront(k, split, head, 1.96, { name: 'Alluring Nails & Tanning', paint: '#624769', ink: white }, () =>
      polish(k)
    )
    k.at(split, 0, 0, 0, () =>
      storefront(k, width - split, head, 3.287, { name: 'CHESTERTON CARPETS', paint: red, ink: white }, () =>
        carpets(k)
      )
    )
  }
  for (const x of [0.073, split, width - 0.069])
    k.box(x, 1.596, 0.094, 0.167, 3.563, 0.192, food ? white : brick)
  upper(k, width, food ? 7.297 : 8.172)
}

const model: BuildingDetail = {
  id: 'w162796528',
  name: 'The Viking',
  aliases: ['Milton House Takeaway', 'Chesterton Carpets', 'Alluring Nails & Tanning', 'Prentis & Co'],
  view: [1069.024, -1753.657, 1057.672, -1765.23, 3.536],
  wall: brick,
  roof: tile,
  eaves,
  roofRise: ridge - eaves,
  mass(k, { points }) {
    if (points.length !== 32) return false
    const base = k.scope === 'building' ? -0.126 : -0.468
    points.forEach((p, i) =>
      on(k, p, points[(i + 1) % points.length], (w) => {
        if (i === 6 || i === 16) shops(k, w, base, i === 16)
        else {
          const h = i === 17 || i === 18 ? 3.143 : head
          flat(k, 0, w, base, h, 0, brick)
          k.box(w / 2, h - 0.059, 0.03, w, 0.118, 0.143, '#64584d')
          if ([4, 7, 15, 23, 29, 30].includes(i)) {
            backDoor(k, w * 0.439)
            if (w > 9.701) {
              const x = w * 0.752
              k.box(x, 2.221, 0.071, 2.313, 0.867, 0.091, white)
              for (const s of [-1, 1]) k.box(x + s * 0.547, 2.221, 0.113, 1.029, 0.717, 0.041, 'glass:#48555a')
            }
          }
        }
      })
    )
    deck(k, points, 3.138, '#565859')
    return true
  },
}
export default model
