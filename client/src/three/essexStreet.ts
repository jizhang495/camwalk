import type { Kit } from './kit'
import { collegeGlazing } from './blocks/collegeGlazing'
import { panel } from './blocks/botolphMasonry'
import { plate, reveal, type Pt } from './regional/bodleyMasonry'

// w148215550 from the bridge to the stair turret. The wider gap after the
// first bay is visible on the right of /queens/essex.jpg. The opposite end
// of the run is on the left in /queens/tower.jpg and Geograph 2155149.
const stock = 'stock:#b1a7a5:#95836e:0.96'
const stone = 'honedStone:#d2be9f'
const worn = 'honedStone:#ae987c'
const lining = 'honedStone:#d6c3a6'
const iron = 'metal:#26282b'
const paint = '#f4f2ec'
// Keep the foot against the north flags of Silver Street Bridge. Even the
// glass at the back of a reveal must clear the mapped building at z = 0.
const face = 0.189

function rect(x: number, w: number, sill: number, head: number): Pt[] {
  return [
    [x - w / 2, sill],
    [x + w / 2, sill],
    [x + w / 2, head],
    [x - w / 2, head],
  ]
}

function sash(k: Kit, x: number, width: number, sill: number, head: number, storey: number, bay: number) {
  const ground = storey === 0
  const w = width - 0.3
  const low = sill + 0.113,
    high = head - 0.134
  const y = (high + low) / 2,
    h = high - low
  // The shadow lines under each sill and over the glass pick out the
  // recess even when the near jamb hides part of the sash from the bridge.
  const outer = rect(x, width, sill, head)
  const fillet = rect(x, width - 0.078, sill + 0.032, head - 0.038)
  const inner = rect(x, w, low, high)
  const glass = ground ? 0.085 : 0.118
  reveal(k, outer, fillet, face, -0.022, stone, 1)
  reveal(k, fillet, inner, face + 0.022, 0.014, stone, 0.85)
  reveal(k, inner, inner, face + 0.008, face + 0.008 - glass, lining, 0.59)
  k.box(x, head - 0.05, 0.207, width - 0.074, 0.053, 0.066, stone)
  panel(k, x, head - 0.101, 0.212, width - 0.121, 0.033, worn, 0.63, 0.32)
  k.box(x, high - 0.029, (glass + face) / 2, w, 0.058, face - glass, '#4e4336')
  k.box(x, sill + 0.047, 0.164, width + 0.096, 0.111, 0.253, ground ? worn : stone)
  if (ground && bay === 0) {
    // The dressed opening just above the end of the parapet is bricked up.
    panel(k, x, y, glass, w, h, stock, 0.78, 0.87)
    return
  }

  const attic = storey === 2
  const rail = attic ? 2 / 3 : 0.5
  const seed = 5 * bay + 3 * storey
  collegeGlazing(k, x, y, glass + 0.012, w, h, {
    style: 'sash',
    seed,
    rail,
    curtain: ground ? 'none' : seed % 3 === 0 ? 'parted' : 'open',
  })
  const frame = ground ? '#dedbd0' : paint
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.037), y, glass + 0.025, 0.074, h, 0.05, frame)
    k.box(x, y + s * (h / 2 - 0.037), glass + 0.023, w - 0.148, 0.074, 0.046, frame)
    k.box(x + (s * (w - 0.148)) / 6, y, glass + 0.021, 0.025, h - 0.148, 0.018, frame)
  }
  const rows = attic ? 3 : 4
  for (let j = 1; j < rows; j++) {
    const meeting = j === 2
    k.box(
      x,
      low + (j * h) / rows,
      glass + 0.027,
      w - 0.148,
      meeting ? 0.061 : 0.024,
      meeting ? 0.044 : 0.022,
      frame
    )
  }
  // The vertical ironwork stands within the stone jambs, clear of the
  // sash rails. See Dave Hitchborne, 16 October 2010, left of the drain.
  if (ground) {
    // At grazing incidence thick square sections obscure the whole room.
    for (let i = 1; i <= 6; i++) k.box(x + (i / 7 - 0.5) * w, y, 0.178, 0.023, h, 0.012, iron)
    for (let j = 1; j <= 4; j++) k.box(x, low + (h * j) / 5, 0.165, w, 0.019, 0.014, iron)
  }
}

function lamp(k: Kit, x: number) {
  const bronze = 'metal:#65473b'
  k.cyl(x, 8.13, 0.394, 0.147, 0.147, 1.79, '#e6e4d9', 10)
  for (const s of [-1, 1]) {
    const y = 8.13 + s * 0.92
    k.box(x, y, 0.283, 0.075, 0.082, 0.23, bronze)
    k.cyl(x, y, 0.394, 0.17, 0.17, 0.102, bronze, 10)
  }
}

export function essexStreet(k: Kit, width: number, foot: number, band: number) {
  const left = -0.061
  const rows = [
    [0.523, 2.78, 1.64],
    [4.24, 7.09, 1.8],
    [8.52, 10.57, 1.8],
  ]
  const centres = [2.98, 8.47, 11.93, 15.39, 18.85, width - 2.29]
  const mid = (left + width) / 2
  const holes: Pt[][] = []
  for (const [storey, [sill, head, opening]] of rows.entries()) {
    const stain = storey === 0 ? 0.09 : 0.21
    for (const [bay, x] of centres.entries()) {
      holes.push(rect(x, opening, sill - stain, head))
      panel(k, x, sill - stain / 2, face, opening, stain, stock, 1, 0.48)
      sash(k, x, opening, sill, head, storey, bay)
    }
  }
  plate(k, rect(mid, width - left, 0.4, 10.64), holes, face, stock)
  panel(k, mid, (foot + 0.4) / 2, face, width - left, 0.4 - foot, stock, 0.34, 1)
  panel(k, mid, 10.875, face, width - left, 0.47, stock, 1, 0.38)
  // Close the little return where the street skin meets the river plane.
  k.at(left, 0, 0, -Math.PI / 2, () => panel(k, face / 2, (11.11 + foot) / 2, 0, face, 11.11 - foot, stock))
  // Carry the river string course up to the turret. Aged blocks with
  // hairline joints break up the long strip in the view from the bridge.
  const stones = ['honedStone:#b8a589', worn, 'honedStone:#b3a18a']
  const span = (width + 0.174) / 18
  for (let i = 0; i < 18; i++)
    k.box((i + 0.5) * span - 0.087, band, 0.139, span - 0.005, 0.204, 0.214, stones[i % stones.length])
  k.box(2.69, 4.022, 0.206, 1.65, 0.188, 0.04, iron)
  k.sign(2.69, 4.022, 0.229, 1.643, 0.182, 'SILVER STREET', '#282522', '#f3ede1', 0, {
    font: 'Georgia, serif',
    border: false,
    height: 1,
  })
  for (const x of [0.18, width - 0.65]) lamp(k, x)
  // The turret carries its own downpipe. This one drains the wider bay.
  k.cyl(5.6, (11.1 + foot) / 2, 0.259, 0.054, 0.054, 11.1 - foot, 'metal:#62615b', 8)
  for (const y of [0.53, 3.14, 5.71, 8.27, 10.9]) k.box(5.6, y, 0.23, 0.195, 0.052, 0.122, iron)
}
