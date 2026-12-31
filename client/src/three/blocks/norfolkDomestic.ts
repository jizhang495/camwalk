import type { Kit } from '../kit'
import { dim } from '../regional/homeFinish'
import { pipe, sash, sill, type Opening } from '../regional/gwydirParts'
import { black } from '../regional/norfolkWestParts'
import { clearPane } from './norfolkJoinery'

const stone = '#c2baaa'

// Private front windows have real reveals, a short lining, drawn fabric
// at the sides and a closed backing. Nothing opens into a private house.
export function domestic(k: Kit, o: Opening, frame: string, blind = 0, lights = 1) {
  const { x, w, low, top, deep } = o
  const height = top - low,
    y = (low + top) / 2,
    z = -deep - 0.188
  k.box(x, y, z, w, height, 0.021, '#39434b')
  for (const side of [-1, 1]) {
    k.box(x + (side * (w - 0.019)) / 2, y, z + 0.096, 0.019, height, 0.196, stone)
    k.box(x, y + (side * (height - 0.021)) / 2, z + 0.096, w - 0.038, 0.021, 0.196, stone)
    for (let i = 0; i < 3; i++) {
      k.box(
        x + side * (w / 2 - 0.035 - i * 0.047),
        y,
        z + 0.052 + (i % 2) * 0.032,
        0.052,
        height - 0.043,
        0.033,
        i % 2 ? '#a99c89' : '#d5c8b0'
      )
    }
  }
  if (blind) {
    const h = height * blind
    k.box(x, top - h / 2, z + 0.136, w - 0.046, h, 0.016, '#bdb6a9')
    for (let i = 0; i < h / 0.1; i++)
      k.box(x, top - 0.049 - 0.1 * i, z + 0.151, w - 0.044, 0.017, 0.014, '#e6e0d4')
  }
  sash(k, o, { frame, lights, glass: clearPane })
  sill(k, o, dim(frame, 0.91), 0.074, 0.086, 0.119)
}

// A drawn sheer in a domestic sash. In a former display window a deeper
// timber lining carries the curtain behind the whole plate.
export function sheers(k: Kit, o: Opening, lining?: string) {
  const { x, w, low, top, deep } = o
  const h = top - low,
    y = low + h / 2,
    depth = lining ? 0.368 : 0.159
  const z = -deep - depth
  k.box(x, y, z, w - 0.032, h - 0.021, 0.026, lining ? '#948a82' : '#c3c0b7')
  const n = Math.round(w / 0.089)
  for (let i = 0; i < n; i++) {
    k.box(
      x + ((i - (n - 1) / 2) * (w - 0.053)) / n,
      y,
      z + 0.016 + (i % 3) * 0.009,
      0.041,
      h - 0.052,
      0.028,
      !lining ? '#d3ccc2' : i % 3 ? '#b3a499' : '#a2958b',
      0,
      0.13
    )
  }
  if (lining)
    for (const side of [-1, 1]) {
      k.box(x + (side * (w - 0.025)) / 2, y, z + depth / 2, 0.026, h, depth, lining)
      k.box(x, side > 0 ? top - 0.015 : low + 0.015, z + depth / 2, w - 0.046, 0.03, depth, lining)
    }
}

export function downpipe(k: Kit, x: number, eaves: number) {
  pipe(k, x, 0.006, eaves - 0.114, 0.059, black, 0.039)
  k.rod(x, eaves - 0.165, 0.054, x, eaves - 0.112, 0.202, 0.04, black, 7)
  for (const y of [0.223, 2.467, 4.657]) k.box(x, y, 0.054, 0.136, 0.047, 0.096, '#323537')
}
