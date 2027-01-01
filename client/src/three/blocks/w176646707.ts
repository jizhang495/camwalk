import type { Kit } from '../kit'
import { hipped, on } from '../regional/groveParts'
import { deck, flat, rect, wall } from '../regional/hillsVillas'
import { clothesRail } from './burleighClothes'
import { counter, lining, shelves } from './displayJoinery'
import { backDoor, iron, leaf, storefront, white, window } from './miltonShopfronts'
import type { BuildingDetail } from './types'

// At the turn onto Arbury Road, Admiral Estates has the narrow black
// door. The glazed IT shop turns away from it below a brick belt course.
// https://www.greatercambridge.org.uk/news/milton-road-update-march-2024
// https://www.geograph.org.uk/photo/4825742
const brick = 'stock:#ecd49f:#937454:0.614',
  red = 'brick:#883c2a',
  tile = 'slate:#534f51'
const black = '#252324',
  green = '#184433',
  blue = '#37649a',
  paint = 'paintedStock:#e8e6dd'
const eaves = 6.119,
  ridge = 8.477,
  head = 3.103

function sash(x: number, w = 1.132) {
  return {
    ring: rect(x, 3.991, w, 1.571),
    frame: white,
    glass: 'glass:#4b555e',
    rows: [0.541],
    sill: 'stone:#d2c4a4',
    blind: 0.184,
  }
}

function cleaner(k: Kit, w: number, base: number) {
  flat(k, 0, w, base, -0.019, 0, paint)
  storefront(k, w, head, w * 0.699, { name: 'Farthings', paint: blue, ink: white }, () => {
    for (const x of [-1.082, 0.914])
      k.at(x, 0, -2.951, 0, () => clothesRail(k, 1.841, ['#eff0e7', '#666678', '#8c704e'], true))
    k.at(-0.399, 0, -1.315, 0, () => counter(k, 2.473, '#7d94ae', '#f1ecd8'))
  })
  wall(k, [0, w, head, eaves], paint, [sash(w * 0.42, 1.253)])
  k.cyl(w - 0.176, eaves / 2, 0.09, 0.047, 0.046, eaves, iron, 7)
  hipped(k, [0, -8.383, w, 0], [eaves, 7.935], tile, {
    ends: [0, 0],
    along: true,
    over: 0.091,
    trim: black,
    gutter: iron,
  })
  for (const s of [0, w]) {
    const z = s === 0 ? 0 : -8.383
    k.tri([s, eaves, z], [s, eaves, -8.383 - z], [s, 7.935, -4.191], paint)
  }
}

function bookmakers(k: Kit, w: number) {
  const shop = { name: 'PADDY POWER', paint: green, ink: white, frame: green }
  storefront(k, w, head, 3.781, shop, () => {
    for (const x of [-1.524, 0, 1.524]) {
      k.box(x, 1.802, -3.537, 1.432, 0.923, 0.083, black)
      k.box(x, 1.802, -3.481, 1.346, 0.822, 0.035, '#3b505d')
      for (let i = 0; i < 5; i++)
        k.box(x - 0.146, 1.551 + i * 0.108, -3.453, 0.678 + (i % 3) * 0.109, 0.022, 0.018, '#aab5ad')
    }
    k.at(0.177, 0, -1.791, 0, () => counter(k, 2.749, green, white))
  })
  for (const [l, r] of [
    [0.117, 3.134],
    [4.432, w - 0.114],
  ]) {
    k.box((r + l) / 2, 0.834, 0.036, r - l, 0.948, 0.025, green)
    k.box((r + l) / 2, 1.398, 0.036, r - l, 0.184, 0.025, '#729284')
  }
  k.box(w / 2, head - 0.013, 0.322, w + 0.048, 0.199, 0.866, black)
  const mid = w * 0.526
  k.box(mid, 3.221, 0.302, 4.515, 0.139, 0.831, iron)
  for (let j = 0; j < 20; j++) k.box(mid + (j - 9.5) * 0.233, 3.697, 0.716, 0.027, 0.898, 0.026, iron)
  for (const y of [3.339, 4.148]) k.box(mid, y, 0.713, 4.563, 0.038, 0.036, iron)
  k.tri([mid - 1.928, eaves, 0.027], [mid + 1.928, eaves, 0.027], [mid, 7.256, 0.027], paint)
  k.tri([mid - 1.928, eaves, 0.027], [mid, 7.256, 0.027], [mid, 7.256, -3.19], tile)
  k.tri([mid, 7.256, 0.027], [mid + 1.928, eaves, 0.027], [mid, 7.256, -3.19], tile)
  for (const s of [-1, 1])
    k.rod(mid, eaves + 1.153, 0.076, mid + s * 1.976, eaves - 0.025, 0.076, 0.076, white, 4)
}

function housing(k: Kit, w: number, base: number) {
  const end = w * 0.477
  flat(k, 0, end, base, -0.017, 0, green)
  bookmakers(k, end)
  const upper = {
    ring: rect(end * 0.526, 3.322, 2.253, 2.276),
    cols: [0.498],
    rows: [0.827],
    frame: white,
    glass: 'glass:#44555c',
  }
  wall(k, [0, end, head, eaves], paint, [upper])
  const piers = end + 2.082
  wall(k, [end, w, base, eaves], brick, [
    sash(piers),
    sash(w - 1.396),
    {
      ring: rect(piers, 1.038, 1.516, 1.443),
      cols: [0.476],
      frame: white,
      glass: 'glass:#444b54',
      blind: 0.74,
    },
  ])
  backDoor(k, w - 1.335, black)
  k.box(w - 0.119, eaves / 2, 0.049, 0.132, eaves, 0.158, '#514943')
  hipped(k, [0, -10.806, w, 0], [eaves, 8.308], tile, {
    over: 0.138,
    trim: '#393534',
    gutter: iron,
    ends: [1.406, 3.151],
  })
}

function offices(k: Kit, w: number, door: boolean, base: number) {
  const lights = door ? [sash(w / 2, 0.916)] : [sash(w * 0.227, 0.934), sash(w * 0.724, 0.932)]
  wall(k, [0, w, head, eaves], brick, lights)
  for (const y of [3.286, 5.819]) k.box(w / 2, y, 0.032, w, 0.123, 0.084, red)
  k.box(w / 2, eaves - 0.091, 0.042, w, 0.139, 0.118, black)
  const n = Math.floor(w / 0.257)
  for (let j = 0; j < n; j++) k.box(((j + 0.5) * w) / n, 5.726, 0.039, 0.119, 0.089, 0.087, red)
  if (door) {
    flat(k, 0, w, base, head, 0.001, brick)
    backDoor(k, w * 0.582, black)
    for (const x of [0.292, w - 0.154]) k.box(x, 0.753, 0.039, x < 0.5 ? 0.583 : 0.301, 0.123, 0.085, red)
    k.box(w / 2, 2.781, 0.071, 1.834, 0.453, 0.138, black)
    k.sign(w / 2, 2.794, 0.148, 1.63, 0.221, 'ADMIRAL ESTATES', 'transparent', white, 0, { border: false })
  } else {
    flat(k, 0, w, base, -0.015, 0, brick)
    k.at(0.24, 0, 0, 0, () =>
      storefront(
        k,
        w - 0.48,
        head,
        2.728,
        { name: 'Camb IT Support', paint: black, ink: white, frame: black },
        () => {
          k.at(-0.36, 0, -1.926, 0, () => counter(k, 3.16, black, '#a59a89'))
          k.at(0.301, 0, -3.43, 0, () =>
            shelves(k, 3.843, '#594c40', ['#646f83', '#303644', '#29323a', '#927451'])
          )
          for (const x of [-1.391, -0.432]) {
            k.box(x, 1.052, -1.864, 0.072, 0.221, 0.093, iron)
            k.box(x, 1.333, -1.864, 0.824, 0.467, 0.073, iron)
            k.box(x, 1.333, -1.821, 0.747, 0.394, 0.026, '#455e74')
          }
        }
      )
    )
    for (const x of [0.135, w - 0.132]) {
      k.box(x, 1.525, 0.074, 0.281, 3.228, 0.149, brick)
      k.box(x, 0.753, 0.145, 0.282, 0.123, 0.071, red)
    }
    hipped(k, [0, -12.307, w, 0], [eaves, ridge], tile, { over: 0.14, trim: black, ends: [2.791, 2.681] })
  }
}

// The former butcher's side window is in this footprint, separate
// from the Barn Owl salon. Retain the fittings without a tenant name.
// https://www.geograph.org.uk/photo/5415668
function sideShop(k: Kit, w: number, base: number) {
  const door = w - 0.897,
    glass = head - 0.602,
    steel = 'metal:#9a9d9a'
  flat(k, 0, w, base, -0.015, 0, paint)
  window(k, 0.187, door - 0.516, glass)
  leaf(k, door, glass)
  for (const [x, wide] of [
    [0.093, 0.188],
    [w - 0.19, 0.381],
  ])
    k.box(x, glass / 2, 0.042, wide, glass, 0.128, white)
  k.box(w / 2, head - 0.301, 0.041, w, 0.602, 0.191, '#526572')
  k.box(w / 2, head - 0.014, 0.087, w, 0.059, 0.208, white)
  k.at(w / 2, 0, -0.025, 0, () => {
    lining(k, w, glass + 0.126, 3.427, '#d1cabe', '#a39c8c')
    k.at(-0.716, 0, -1.674, 0, () => counter(k, 3.731, steel, '#eceae1'))
    k.box(-0.716, 1.101, -1.431, 3.736, 0.418, 0.031, 'plateGlass:#a9bfca')
    k.box(-0.716, 1.308, -1.696, 3.736, 0.034, 0.59, 'plateGlass:#a9bfca')
    for (const x of [-1.93, -0.572, 0.786]) {
      k.box(x, 1.023, -2.998, 1.313, 2.046, 0.764, steel)
      k.box(x, 1.109, -2.603, 1.226, 1.528, 0.037, '#788992')
      k.box(x - 0.549, 1.074, -2.561, 0.026, 0.616, 0.061, steel)
    }
  })
  wall(k, [0, w, head, eaves], paint, [sash(w * 0.485, 1.57)])
  hipped(k, [0, -8.4, w, 0], [eaves, 7.964], tile, {
    along: true,
    ends: [0, 0],
    over: 0.129,
    trim: black,
    gutter: iron,
  })
  for (const s of [0, w]) {
    const z = s === 0 ? 0 : -8.4
    k.tri([s, eaves, z], [s, eaves, -8.4 - z], [s, 7.964, -4.2], paint)
  }
}

const model: BuildingDetail = {
  id: 'w176646707',
  name: '143–147 Milton Road',
  aliases: ['Farthings', 'Paddy Power', 'Admiral Estates', 'Camb IT Support'],
  view: [1136.858, -1857.611, 1124.747, -1867.87, 3.187],
  wall: brick,
  roof: tile,
  eaves,
  roofRise: ridge - eaves,
  mass(k, { points }) {
    if (points.length !== 14) return false
    const base = k.scope === 'building' ? -0.121 : -0.49
    points.forEach((a, i) =>
      on(k, a, points[(i + 1) % points.length], (w) => {
        if (i === 0) cleaner(k, w, base)
        else if (i === 2) housing(k, w, base)
        else if (i === 3 || i === 4) offices(k, w, i === 3, base)
        else if (i === 9) sideShop(k, w, base)
        else {
          const windows = []
          if (w > 5.732) {
            const n = Math.floor(w / 3.067)
            for (let j = 0; j < n; j++) windows.push(sash((w * (j + 0.552)) / n))
          }
          wall(k, [0, w, base, eaves], i === 1 ? paint : brick, windows)
          if (i === 5 || i === 10 || i === 13) backDoor(k, w * 0.616)
          if (i === 5) for (const y of [3.291, 5.811]) k.box(w / 2, y, 0.035, w, 0.117, 0.069, red)
          k.box(w / 2, eaves - 0.087, 0.032, w, 0.144, 0.139, iron)
        }
      })
    )
    deck(k, points, eaves - 0.011, tile)
    return true
  },
}
export default model
