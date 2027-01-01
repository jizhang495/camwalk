import type { Kit } from '../kit'
import { bench } from '../regional/girtonGarden'
import {
  edge,
  glass,
  panel,
  quad,
  rail,
  ribbon,
  steel,
  stone,
  zinc,
  type PavilionEntrance,
} from '../regional/mathsCentreParts'
import { entryDoor, entryLeaf, entryReader, entryBays } from './mathsPavilionDoors'

// Pavilions E (w12861665) and F (w12861717). Keep the brick courses,
// eaves and lanterns shared with the other four. The facing halls have
// opposite handed entrances underneath the terraces. Dimensions not
// given by the survey are estimates. All card-controlled doors stay shut.
// https://www.accessable.co.uk/university-of-cambridge/clarkson-road/access-guides/faulkes-institute-for-geometry-pavilion-e
// https://www.accessable.co.uk/university-of-cambridge/clarkson-road/access-guides/mathematics-pavilion-f
type Wing = 'E' | 'F'
const iron = 'enamel:#323338',
  satin = 'metal:#928c84',
  bright = 'metal:#d9d9cb',
  screen = 'plateGlass:#799491',
  wood = 'matte:#a98766',
  rose = '#c78492',
  plaster = '#e2dfd2',
  mat = 'matte:#8c6948'

// The balcony door is visible through the terrace rails. The upper
// storey of the back wall remains in the same plane as its neighbours.
function terraceDoor(k: Kit) {
  k.at(0, 9.35, -0.084, 0, () => {
    quad(k, -1.18, 1.18, 0, 2.18, -0.083, 'glass:#605b5e')
    for (const x of [-1.149, -0.576, 0.352, 0.68, 1.149]) k.box(x, 1.085, -0.047, 0.062, 2.171, 0.083, satin)
    for (const y of [0.028, 2.149]) k.box(0, y, -0.017, 2.36, 0.056, 0.119, satin)
    entryLeaf(k, -0.55, 0.349, true, satin)
    k.box(0.509, 0.959, -0.034, 0.299, 0.281, 0.056, satin)
    entryReader(k, 0.509, 0.95)
    k.box(0, 2.415, 0.051, 2.36, 0.48, 0.116, zinc)
  })
}

function terraceWall(k: Kit, half: number, low: number) {
  entryBays(k, half, low)
  quad(k, -1.18, 1.18, low - 0.3, 9.36, -0.044, plaster)
  terraceDoor(k)
  for (const s of [-1, 1]) {
    ribbon(k, s < 0 ? -half : 1.18, s < 0 ? -1.18 : half, 9.8, 11.3, [s * 4.657, s * 1.784])
    quad(k, s < 0 ? -half : 1.18, s < 0 ? -1.18 : half, 11.3, 12, -0.06, panel)
  }
}

// Side return of the common room. A single leaf sits beside a reader
// panel. The inner screen at F faces a small table and turquoise chairs.
function returnDoor(k: Kit, wing: Wing, depth: number, h: number) {
  const e = wing === 'E',
    side = e ? -1 : 1,
    left = e ? -0.69 : -0.269,
    right = e ? 0.269 : 0.69
  const readerX = -side * 0.479
  quad(k, -0.69, 0.69, 0.027, 2.516, 0, screen)
  for (const x of [-0.69, 0.69]) k.box(x, 1.275, 0, 0.081, 2.551, 0.129, iron)
  for (const y of [0.034, 2.165, 2.516]) k.box(0, y, 0, 1.371, 0.066, 0.113, iron)
  entryLeaf(k, left, right, e, iron)
  k.box(readerX, 1.083, 0, 0.392, 0.334, 0.058, iron)
  entryReader(k, readerX, 1.1)
  k.box(readerX, 1.462, 0.009, 0.161, 0.206, 0.016, plaster)
  k.box(readerX, 1.487, 0.023, 0.061, 0.062, 0.014, '#934339')
  k.box(readerX, 1.406, 0.023, 0.119, 0.014, 0.014, iron)
  k.box(0, (2.511 + h) / 2, -0.012, 1.485, h - 2.511, 0.122, iron)
  // Dark return with a small intercom. The part nearest the wall is glass.
  k.box(1.174 * side, h / 2, 0.021, 0.94, h, 0.118, iron)
  for (const y of [0.831, 2.167]) k.box(1.174 * side, y, 0.081, 0.899, 0.015, 0.017, '#151619')
  k.box(1.493 * side, 1.154, 0.1, 0.149, 0.314, 0.041, 'metal:#bda985')
  for (let i = 0; i < 3; i++) k.box(1.493 * side, 1.101 + 0.04 * i, 0.126, 0.064, 0.012, 0.011, steel)
  const end = side * depth
  for (const x of [side * 1.654, end - side * 0.074]) k.box(x, h / 2, -0.037, 0.076, h, 0.071, iron)
  for (const y of [0.044, 2.174]) k.box((end + side * 1.654) / 2, y, 0.012, depth - 1.654, 0.076, 0.108, iron)
  k.box((end + side * 1.654) / 2, 0.782, -0.373, depth - 1.685, 0.084, 0.598, wood)
  for (const x of [side * 1.782, end - side * 0.186]) k.box(x, 0.37, -0.427, 0.058, 0.741, 0.44, satin)
  quad(k, Math.min(side * 1.62, end), Math.max(side * 1.62, end), 0, h, -0.04, screen)
  // A second frame stands well behind the glass without a second
  // transparent layer. The coloured lining carries the pavilion letter.
  const colour = e ? rose : plaster
  k.box(0.788 * side, 1.417, -0.85, 0.09, 2.854, 1.71, colour)
  k.box(0.709 * side, 1.504, -0.839, 0.017, 0.946, 0.861, colour)
  k.sign(0.693 * side, 1.537, -0.913, 0.545, 0.741, wing, 'transparent', '#384042', (-side * Math.PI) / 2, {
    border: false,
  })
  k.at(0, 0, -1.725, 0, () => {
    for (const m of [-1, 1]) k.box(m * 0.696, 1.279, 0, 0.048, 2.551, 0.06, iron)
    k.box(0, 2.154, 0, 1.438, 0.051, 0.049, iron)
    k.box(-side * 0.5, 1.081, 0, 0.048, 2.16, 0.056, iron)
    const grip = -side * 0.5
    k.rod(grip, 0.791, 0.109, grip, 1.247, 0.109, 0.012, bright, 6)
    for (const y of [0.791, 1.247]) k.rod(grip, y, 0.109, grip, y, 0.024, 0.012, bright, 6)
  })
  k.box(0, 0.011, -0.793, 1.278, 0.02, 1.308, mat)
}

function table(k: Kit, terrace: boolean) {
  const timber = terrace ? wood : '#c9b68f',
    chair = terrace ? wood : '#46837b',
    leg = terrace ? wood : steel
  k.box(0, 0.748, 0, 1.514, 0.065, 0.803, timber)
  for (const x of [-0.574, 0.574]) for (const z of [-0.32, 0.32]) k.box(x, 0.362, z, 0.055, 0.724, 0.055, leg)
  for (const m of [-1, 1])
    for (const x of [-0.372, 0.372]) {
      k.box(x, 0.454, m * 0.607, 0.456, 0.061, 0.417, chair)
      k.box(x, 0.729, m * 0.807, 0.451, 0.357, 0.053, chair)
      for (const s of [-1, 1]) k.box(x + s * 0.162, 0.227, m * 0.639, 0.042, 0.44, 0.354, leg)
    }
}

function hall(k: Kit, [l, r, z]: [number, number, number], from: number, wing: Wing) {
  const e = wing === 'E',
    m = e ? -1 : 1,
    side = e ? l + 0.9 : r - 0.9,
    opposite = e ? r - 0.9 : l + 0.9,
    signed = side - m * 1.784,
    joint = side - m * 3.568,
    at = z - 1.142,
    door = at - 0.69,
    top = 9.35,
    mid = (l + r) / 2,
    width = r - l,
    floor = k.ground(side, door) + 0.069,
    h = top - 0.427 - floor,
    desk = (joint + opposite) / 2
  // The concrete terrace stands level even where the walking surface
  // follows the smoothed slope of the adjacent sunken garden.
  k.box(mid, top - 0.18, (from + z) / 2, width, 0.36, z - from, edge)
  k.box(mid, top - 0.39, (from + z) / 2 - 0.1, width - 0.4, 0.064, z - from - 0.2, '#c7beaa')
  k.cyl(mid, top - 0.198, z - 0.031, 0.146, 0.146, width - 0.022, steel, 10, 0, 0, Math.PI / 2)
  rail(
    k,
    [
      [l + 0.12, from + 0.2],
      [l + 0.12, z - 0.12],
      [r - 0.12, z - 0.12],
      [r - 0.12, from + 0.2],
    ],
    () => top
  )
  k.at(desk, top, z - 1.731, 0, () => table(k, true))
  k.at(e ? -2.34 : 2.34, top, from + 0.611, 0, () => bench(k, wood))
  k.box(mid, floor - 0.317, (from + at) / 2, width - 1.764, 0.634, at - from, stone)
  k.box(mid, floor + 1.474, from + 0.144, width - 1.79, 3.026, 0.079, plaster)
  k.box(mid, floor + 2.96, from + 1.934, width - 1.79, 0.094, 3.652, plaster)
  k.at(desk, floor, from + 2.01, 0, () => table(k, false))
  k.box(desk, floor + 1.492, from + 0.198, 2.136, 1.017, 0.034, '#82705b')
  for (let i = -3; i <= 3; i++)
    k.box(
      desk + i * 0.287,
      floor + 1.471 + 0.076 * Math.sin(i),
      from + 0.224,
      0.224,
      i % 2 ? 0.604 : 0.396,
      0.019,
      i === 2 ? '#347473' : '#dbd4bb'
    )
  k.at(side, floor, door, (m * Math.PI) / 2, () => returnDoor(k, wing, door - from, h))
  k.at(signed, floor, at, 0, () => {
    k.box(0, h / 2, -0.048, 3.568, h, 0.111, iron)
    k.cyl(m * 1.764, h / 2, 0.002, 0.087, 0.087, h, iron, 9)
    quad(k, -1.287, 1.287, 1.413, 1.855, 0.019, glass)
    k.sign(0, 1.257, 0.018, 1.513, 0.158, 'P A V I L I O N  ' + wing, 'transparent', '#eee9da', 0, {
      weight: 500,
      border: false,
    })
    if (e)
      k.sign(0, 1.071, 0.019, 1.537, 0.099, 'Faulkes Institute for Geometry', 'transparent', '#d3cec4', 0, {
        weight: 500,
        border: false,
      })
  })
  if (e) k.at(signed, k.ground(signed, at + 0.272), at + 0.272, 0, () => bench(k, 'weatheredOak:#a18d76'))
  // Only the full-height corner lights are transparent. Above the inner
  // ceiling the ribbon reads as dark glass from across the court.
  function lights(a: number, b: number) {
    quad(k, a, b, 0, 2.907, 0, screen)
    quad(k, a, b, 2.907, h, 0, glass)
    const n = Math.ceil((b - a) / 1.523)
    for (let i = 0; i <= n; i++) k.box(a + ((b - a) * i) / n, h / 2, 0.021, 0.062, h, 0.108, steel)
    for (const y of [0.049, 2.311, 2.911]) k.box((a + b) / 2, y, 0.024, b - a, 0.066, 0.113, steel)
  }
  k.at(0, floor, at, 0, () => lights(Math.min(joint, opposite), Math.max(joint, opposite)))
  k.at(opposite, floor, (from + at) / 2, (-m * Math.PI) / 2, () => lights((from - at) / 2, (at - from) / 2))
}

export function courtHall(wing: Wing): PavilionEntrance {
  return {
    wall: (k, half, low, terrace) => (terrace ? terraceWall(k, half, low) : entryDoor(k, half, low, wing)),
    hall: (k, outline, from) => hall(k, outline, from, wing),
  }
}
