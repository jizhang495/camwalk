import type { Kit } from '../kit'
import { counter, lining, shelves } from '../blocks/displayJoinery'
import { menu, shade } from '../blocks/millCoventRooms'
import { bar, settle } from '../blocks/petersfieldBars'
import { panel } from '../wallPanel'

const oak = '#946142'
const trim = '#352825'
const brass = 'metal:#c7a465'
const railGreen = '#204e3c'
const cream = '#efe3c5'
const steel = 'metal:#b6baba'
const leaf = '#367339'
const sunny = '#eba928'
const both = [-1, 1]

// Railway carriage seats facing one another across a timber table.
// https://www.greateranglia.co.uk/about-us/news-desk/news-articles/cambridge-stations-old-ticket-hall-reopens-pub
function booth(k: Kit, x: number) {
  for (const side of both) {
    k.at(x + side * 1.116, 0, -1.54, (-side * Math.PI) / 2, () => {
      settle(k, 1.46, '#8d4534')
      k.box(0, 1.172, 0.074, 1.48, 0.108, 0.161, oak)
      k.box(0, 1.233, 0.074, 1.48, 0.021, 0.128, brass)
    })
  }
  k.box(x, 0.39, -1.54, 0.09, 0.78, 0.79, trim)
  k.box(x, 0.794, -1.54, 0.78, 0.068, 1.353, oak)
  for (const s of both) {
    k.cyl(x + s * 0.164, 0.923, -1.41 + s * 0.23, 0.053, 0.039, 0.19, '#c8893b', 8)
    k.cyl(x + s * 0.164, 1.026, -1.41 + s * 0.23, 0.053, 0.053, 0.016, cream, 8)
  }
}

// Mackenzie Wheeler's 2018 fit-out, with a tall cornice, illuminated
// back bar and railway green joinery. Booths and partition are estimates.
// https://www.mackenziewheeler.co.uk/project/the-old-ticket-office/
// https://pubs.cambridge-camra.org.uk/viewnode.php?id=66678
export function pubRoom(k: Kit, pitch: number) {
  const w = 7 * pitch - 0.72
  const h = 4.16
  const depth = 7.82
  k.at(0, 0.104, 0, 0, () => {
    k.box(0, -0.033, -depth / 2, w, 0.066, depth, '#805d45')
    k.box(0, h + 0.016, -depth / 2, w, 0.032, depth, cream)
    k.box(0, h / 2, -depth, w, h, 0.1, railGreen)
    for (const x of [-w / 2, pitch * 0.5, w / 2]) k.box(x, h / 2, -depth / 2, 0.114, h, depth, railGreen)
    for (const y of [1.1, 3.74, 4.05])
      k.box(0, y, -depth + 0.081, w, y < 2 ? 0.047 : 0.115, 0.102, y < 2 ? oak : cream)
    for (const i of [-2, -1, 2, 3]) {
      const x = i * pitch
      booth(k, x)
      k.at(x, 0, -1.54, 0, () => shade(k, h, 1.79, brass))
      k.at(x, 0, -4.54, 0, () => shade(k, h, 1.39, trim))
    }
    // The service counter turns back towards the north end.
    const centre = -1.5 * pitch
    const run = 2.1 * pitch
    k.at(centre, 0, -7.62, 0, () => {
      bar(k, run, '#343629', 5, 'CASK ALES')
      k.box(-run / 2 + 0.31, 0.45, 0.98, 0.6, 0.9, 0.87, railGreen)
      k.box(-run / 2 + 0.31, 0.915, 0.98, 0.64, 0.05, 0.87, oak)
      k.box(0, 2.413, 0.2, run + 0.15, 0.252, 0.412, oak)
      k.box(0, 2.556, 0.2, run + 0.27, 0.047, 0.446, brass)
      k.cyl(0, 3.111, 0.2, 0.49, 0.49, 0.104, trim, 20, Math.PI / 2)
      k.cyl(0, 3.111, 0.258, 0.441, 0.441, 0.022, cream, 20, Math.PI / 2)
      panel(k, 0, 3.263, 0.274, 0.03, 0.327, trim)
      panel(k, -0.115, 3.111, 0.274, 0.25, 0.043, trim)
    })
    // A smaller lounge behind the pair of sashes south of the blue door.
    k.at(pitch * 2.5, 0, -7.654, 0, () => settle(k, pitch * 1.53, '#8d4534'))
    for (const x of [2 * pitch, 3 * pitch]) {
      k.box(x, 0.365, -6.69, 0.138, 0.73, 0.138, trim)
      k.box(x, 0.757, -6.69, 1.247, 0.054, 0.761, oak)
      k.box(x, 1.903, -7.697, 1.818, 0.923, 0.084, oak)
      k.sign(x, 1.903, -7.648, 1.725, 0.818, 'CAMBRIDGE', '#253c50', cream, 0, {
        height: 0.35,
        weight: 700,
      })
    }
  })
}

// The counter and payment point follow the estimated short service line
// behind the two pairs of doors. The main aisle faces both entrances.
// https://restaurants.subway.com/united-kingdom/en/cambridge/unit-2-cambridge-station
export function subwayCounter(k: Kit, w: number) {
  k.at(0, 0.105, 0, 0, () => {
    lining(k, w - 0.49, 3.51, 6.64, 'plaster:#eee1cd', '#b2a491')
    k.box(0, 0.559, -6.287, 7.125, 1.118, 0.54, steel)
    k.box(0, 1.667, -6.556, 7.125, 1.095, 0.078, '#ded3bd')
    k.at(0, 2.41, -6.494, 0, () => menu(k, ['SUBS', 'WRAPS', 'SALADS', 'SIDES', 'DRINKS'], '#183d2c', leaf))
    // Bread oven with shallow open racks above the steel prep counter.
    k.box(-2.16, 1.606, -6.226, 1.51, 0.948, 0.453, '#363d3c')
    for (let row = 0; row < 3; row++) {
      const y = 1.193 + 0.291 * row
      k.box(-2.16, y, -6.043, 1.354, 0.035, 0.156, steel)
      for (let i = -2; i <= 2; i++)
        k.box(-2.16 + 0.24 * i, y + 0.077, -6.107, 0.17, 0.119, 0.323, i % 2 ? '#d09a52' : '#b57c37')
    }
    k.at(1.573, 0, -4.84, 0, () => counter(k, 3.72, leaf, steel))
    k.box(-1.88, 0.444, -4.84, 3.181, 0.888, 0.73, '#c49b62')
    k.box(-1.88, 0.897, -4.84, 3.182, 0.058, 0.765, steel)
    k.box(-1.88, 1.164, -4.47, 3.181, 0.494, 0.013, 'plateGlass:#b3c9c8')
    for (const side of both) k.box(-1.88 + side * 1.561, 1.164, -4.475, 0.039, 0.51, 0.058, steel)
    k.box(-1.88, 1.415, -4.588, 3.193, 0.047, 0.309, steel)
    k.box(-1.88, 1.38, -4.59, 3.116, 0.026, 0.055, 'light:#fff4d6')
    const ingredients = ['#78a048', '#bf4327', '#996148', '#f6c955', '#598157', '#ebd8ab', '#ae4255']
    ingredients.forEach((colour, i) => {
      const x = -1.88 + (i - 3) * 0.43
      k.box(x, 0.964, -4.821, 0.405, 0.076, 0.535, steel)
      k.box(x, 1.023, -4.821, 0.357, 0.053, 0.507, colour)
    })
    k.at(w / 2 - 0.504, 0, -2.31, -Math.PI / 2, () =>
      shelves(k, 2.48, '#464642', ['#488eb8', '#a94337', sunny, '#58844f'])
    )
    k.box(-w / 2 + 0.577, 0.992, -1.965, 0.56, 0.067, 2.764, oak)
    for (const z of [-1.09, -2.86]) {
      k.box(-w / 2 + 0.467, 0.481, z, 0.121, 0.962, 0.231, trim)
      k.box(-w / 2 + 1.219, 0.342, z, 0.094, 0.684, 0.094, steel)
      k.box(-w / 2 + 1.219, 0.701, z, 0.424, 0.072, 0.424, sunny)
    }
  })
}

// The north pavilion's side door and window look across the same tables
// as the two front windows. Keep the return clear of a second wall.
export function subwaySeating(k: Kit, w: number, north: boolean) {
  const d = 8.061
  const h = 3.656
  k.box(0, 0.073, -d / 2, w, 0.064, d, '#b2a491')
  k.box(0, h, -d / 2, w, 0.083, d, cream)
  k.box(0, h / 2, -d, w, h, 0.072, '#e7dbbf')
  for (const side of both) {
    const x = (side * w) / 4
    if (!north || side > 0) k.box(side * (w / 2 - 0.16), h / 2, -d / 2, 0.086, h, d, cream)
    k.box(x, 0.547, -7.67, 2.69, 0.917, 0.543, leaf)
    k.box(x, 0.951, -7.462, 2.69, 0.963, 0.131, '#8dbd4d')
    for (const z of [-1.66, -4.96]) {
      k.at(x, 0, z, 0, () => {
        k.box(0, 0.469, 0, 0.083, 0.73, 0.564, steel)
        k.box(0, 0.865, 0, 0.783, 0.063, 1.269, '#d6ac6f')
        for (const s of both) {
          k.box(s * 0.738, 0.32, 0, 0.415, 0.436, 1.22, leaf)
          k.box(s * 0.934, 0.883, 0, 0.11, 0.709, 1.22, sunny)
        }
        shade(k, h, 1.136, leaf)
      })
    }
  }
  k.box(0, 2.41, -7.971, w - 0.55, 0.75, 0.081, leaf)
  panel(k, 0, 2.018, -7.924, w - 0.55, 0.041, sunny)
}
