import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { glazed, threshold, walls } from '../regional/placeParts'

// Between the Grange Road courts and the west book stacks. Positions of
// openings are estimates. Keep the reveals inside the small mapped solids.
type Opening = {
  x: number
  w: number
  h: number
} & ({ kind: 'light' | 'vent'; sill: number } | { kind: 'boards' | 'pair' | 'steel'; paint: string })

const pipe = 'metal:#3b4140'

function louvres(k: Kit, x: number, y: number, w: number, h: number, colour: string) {
  k.box(x, y, 0.029, w, h, 0.045, colour)
  k.box(x, y, 0.055, w - 0.08, h - 0.07, 0.02, '#1d2629')
  const rows = Math.round((h - 0.07) / 0.09)
  for (let i = 0; i < rows; i++)
    k.box(x, y + ((i + 0.5) / rows - 0.5) * (h - 0.07), 0.079, w - 0.075, 0.052, 0.046, colour, -0.5)
}

function joinery(k: Kit, opening: Opening) {
  const { w, h, kind } = opening
  k.box(0, h / 2, -0.015, w + 0.03, h + 0.03, 0.03, '#242625')
  if ('sill' in opening) {
    if (kind === 'vent') return louvres(k, 0, h / 2, w, h, 'metal:#555d57')
    glazed(k, 0, 0, w, h, { lights: w > 1.4 ? 3 : 2, transom: h > 0.8 ? 0.61 : 0, frame: '#d7d3be', sill: '' })
    // Seat the frame 12 mm into the sill, clear of the brickwork below.
    k.box(0, -0.034, 0.103, w + 0.13, 0.092, 0.218, 'stone:#c7bba1')
    return
  }
  const { paint } = opening
  const n = kind === 'boards' ? 1 : 2
  const leaf = (w - 0.14) / n
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.03), h / 2, 0.042, 0.06, h, 0.086, paint)
  k.box(0, h - 0.038, 0.045, w - 0.12, 0.076, 0.09, paint)
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * leaf
    k.box(x, h / 2 - 0.033, 0.016, leaf - 0.015, h - 0.106, 0.042, paint)
    if (kind === 'steel') {
      for (const y of [0.43, h - 0.55]) louvres(k, x, y, leaf - 0.25, 0.55, paint)
    } else {
      const boards = Math.ceil(leaf / 0.145)
      for (let j = 1; j < boards; j++)
        k.box(x + (j / boards - 0.5) * leaf, h / 2 - 0.033, 0.039, 0.011, h - 0.12, 0.01, '#2d3531')
      for (const y of [0.26, h - 0.36])
        k.box(x + (i ? 1 : -1) * leaf * 0.32, y, 0.055, leaf * 0.36, 0.056, 0.018, 'enamel:#282b28')
    }
    k.box(x + (i ? -1 : 1) * (leaf / 2 - 0.086), 1, 0.074, 0.036, 0.18, 0.072, 'metal:#aeaaa0')
  }
}

// Opening centres run left to right as seen from outside each original edge.
export function yardWalls(
  k: Kit,
  site: Feature,
  eaves: number,
  wall: string,
  faces: Record<number, Opening[]>,
  drains: number[]
) {
  walls(k, site, eaves, (face, base, edge) => {
    const { w } = face
    function pier(left: number, right: number, top: number) {
      const x = (left + right) / 2
      k.box(x, (top + base) / 2, -0.11, right - left, top - base, 0.22, wall)
      k.box(x, (0.22 + base) / 2, -0.018, right - left, 0.22 - base, 0.086, 'stock:#887568')
    }
    let start = -w / 2 - 0.016
    for (const opening of faces[edge] ?? []) {
      const { x, w: span, h } = opening
      const left = x - span / 2
      pier(start, left, eaves)
      start = x + span / 2
      const y = 'sill' in opening ? opening.sill : threshold(k, site, face, x) + 0.062
      if ('sill' in opening) pier(left, start, y)
      else k.box(x, (base + y) / 2, -0.02, span, y - base, 0.367, 'stone:#aba498')
      const head = y + h
      k.box(x, (eaves + head) / 2, -0.11, span, eaves - head, 0.22, wall)
      k.box(x, head + 0.066, 0.012, span + 0.29, 0.132, 0.052, 'stone:#c3b69c')
      k.at(x, y, -0.134, 0, () => joinery(k, opening))
    }
    pier(start, w / 2 + 0.016, eaves)
    if (drains.includes(edge)) {
      const x = 0.24 - w / 2
      k.box(0, eaves - 0.057, 0.068, w + 0.14, 0.145, 0.155, '#59564b')
      k.box(0, eaves - 0.055, 0.175, w + 0.17, 0.085, 0.094, pipe)
      k.cyl(x, (base + eaves) / 2 - 0.08, 0.105, 0.046, 0.046, eaves - base, pipe, 6)
      k.rod(x, eaves - 0.22, 0.105, x, eaves - 0.074, 0.178, 0.051, pipe, 6)
      for (const y of [0.36, eaves - 0.42]) k.box(x, y, 0.08, 0.14, 0.045, 0.169, pipe)
    }
  })
}
