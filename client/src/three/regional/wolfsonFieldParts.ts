import type { Kit } from '../kit'
import { buff, face, light } from './wolfsonCourtEastParts'
import { frame, frustum, glass, lead, lights, pipe, timber } from './wolfsonParts'
import { hole, pierced, quad, type Hole } from './wychfieldParts'

export const eaves = 9.2
const leadLine = 8.535
const ashlar = 'portland:#d3bc93'
const surface = 'flags:#bdb399'
const bronze = 'metal:#4c4540'

/** Broad mullions separate three tall casements. The middle light
 * reaches the sill, the two outside ones have opening bottom panes. */
function triple(k: Kit, span: number, floor: number) {
  const y = 0.367 + floor * 2.785
  const cell = (span - 0.209) / 3
  for (const i of [-1, 0, 1]) {
    const x = cell * i,
      side = cell / 2 - 0.044
    quad(k, x - side, x + side, y, y + 2.173, 0.364, frame)
    const shade = (floor + i) % 2 === 0 ? 'glass:#50483e' : glass
    quad(k, x - side + 0.045, x + side - 0.045, y + 0.058, y + 2.114, 0.377, shade)
    if (i) quad(k, x - side, x + side, y + 0.663, y + 0.716, 0.386, frame)
  }
}

// Lead roofs, stone heads and small returns in the close view.
// https://www.cambridge-colleges.co.uk/wp-content/uploads/2020/12/IMG_3851-1024x683.jpg
function stoneBay(k: Kit, x: number, width: number, opening: boolean) {
  const span = width - 0.383,
    r = span / 2
  k.at(x, 0, 0, 0, () => {
    const low = opening ? 2.596 : -0.269
    k.box(0, (leadLine + low) / 2, 0.138, span, leadLine - low, 0.441, ashlar)
    for (let floor = opening ? 1 : 0; floor < 3; floor++) triple(k, span, floor)
    for (const direction of [-1, 1]) {
      const u = direction * (r - 0.066)
      k.box(u, (leadLine + low) / 2, 0.371, 0.105, leadLine - low, 0.054, ashlar)
      if (opening) k.box(u, 1.195, 0.135, 0.139, 2.819, 0.484, ashlar)
      else quad(k, u - 0.051, u + 0.051, 0.044, leadLine, 0.409, 'portland:#ccb287')
    }
    k.box(0, 8.811, 0.174, span + 0.066, 0.602, 0.556, lead)
    if (!opening) frustum(k, [-r, r, -1.732, 0.388], [9.102, 10.046], 0.648, lead)
  })
}

/** The card-controlled T and V entrances share a landing and a corridor.
 * The room access guide gives 84 cm doors and 98 cm card readers.
 * https://www.wolfson.cam.ac.uk/wolfson-accessibility-guide-information-students */
function lobby(k: Kit, span: number) {
  k.box(0, 1.277, -2.139, span, 2.61, 0.088, '#6c665b')
  k.box(0, 0.025, -1.147, span, 0.069, 2.024, '#615a4c')
  k.box(0, 2.495, -1.147, span, 0.141, 2.024, '#b6b09e')
  for (const side of [-1, 1]) k.box(side * (span / 2 - 0.038), 1.237, -1.182, 0.082, 2.514, 2.084, '#a5967c')
  const edge = span / 2
  quad(k, -edge, edge, 0.047, 2.425, -0.164, 'plateGlass:#96a09d')
  for (const x of [-edge + 0.036, -0.46, 0.46, edge - 0.036])
    k.box(x, 1.202, -0.129, 0.08, 2.438, 0.115, timber)
  for (const y of [0.171, 2.156, 2.392]) k.box(0, y, -0.129, span, y > 0.4 ? 0.087 : 0.329, 0.114, timber)
  // The timber leaf has a single high vision panel. A second fixed light
  // and a sidelight fill the opening below the stair.
  k.box(0, 1.161, -0.112, 0.844, 2.017, 0.078, timber)
  quad(k, -0.208, 0.208, 0.924, 1.964, -0.069, 'glass:#514538')
  k.box(-0.397, 1.074, -0.044, 0.029, 0.379, 0.067, bronze)
  k.box(0, 0.046, 0.312, span + 0.145, 0.08, 1.025, surface, 0.072)
  k.box(0, 2.542, 0.076, span + 0.175, 0.174, 0.494, timber)
  // Both signs stand to the right of the door, above the card reader.
  const x = edge + 0.21
  k.box(x, 0.98, 0.043, 0.121, 0.196, 0.094, '#282829')
  for (const [y, label] of [
    [1.663, 'T'],
    [1.395, 'V'],
  ] as const) {
    k.cyl(x, y, 0.034, 0.12, 0.12, 0.064, '#69292b', 10, Math.PI / 2)
    k.sign(x, y, 0.072, 0.156, 0.147, label, '#69292b', '#eee5d8', 0, { font: 'Arial', height: 0.93 })
  }
}

function gate(k: Kit, w: number) {
  for (let i = 0; i <= 14; i++) {
    const x = ((i - 7) * (w - 0.047)) / 14
    k.box(x, 1.221, -0.195, i % 7 ? 0.017 : 0.04, 2.398, 0.042, bronze)
  }
  for (const y of [0.145, 1.162, 2.374]) k.box(0, y, -0.177, w, 0.05, 0.055, bronze)
  k.box(0.076, 1.058, -0.123, 0.115, 0.259, 0.065, '#393938')
}

// In the photographs the field-facing windows split off a narrow hinged
// light. Alternate the handing and keep most of the curtains shut.
// https://www.wolfson.cam.ac.uk/sites/default/files/2026-11/accommodation_guide_2026-2027_new_version_0.pdf#page=16
function bedroom(k: Kit, holes: Hole[], x: number, seed: number, study: boolean) {
  const width = 1.536
  const low = hole(x, width, 0.857, 1.561)
  holes.push(low)
  light(k, low, -0.139, seed, study)
  for (const floor of [1, 2]) {
    const y = low.y + 2.777 * floor
    holes.push(hole(x, width, y, 1.576))
    k.at(0, 0, -0.192, 0, () => lights(k, x, y, width, 1.576, seed + 3 * floor, seed % 2 ? 0.302 : 0.698))
  }
}

type FieldWall = {
  count: number
  bays: number[]
  entry?: number
  gateAt?: number
  studies: number[]
  pipes: number[]
}
export function fieldWall(
  k: Kit,
  w: number,
  seed: number,
  { count, bays, entry, gateAt, studies, pipes }: FieldWall
) {
  const size = w / count
  const gateBay = gateAt === undefined ? undefined : Math.floor(gateAt / size)
  const room = (i: number) => i !== entry && i !== gateBay && !bays.includes(i)
  const openings: Hole[] = []
  for (let i = 0; i < count; i++) {
    const at = (i + 0.5) * size
    const barred = gateAt !== undefined && i === gateBay
    const x = barred ? gateAt : at
    if (i && room(i) && room(i - 1)) {
      const a = i * size
      k.box(a, 4.157, 0.087, 0.532, 8.83, 0.216, buff)
      k.box(a, 8.849, 0.147, 0.573, 0.698, 0.292, lead)
      if (pipes.includes(i)) pipe(k, a, 9.01, 0.271)
    }
    if (barred || i === entry) {
      const span = barred ? 2.036 : 1.766
      openings.push(hole(x, span, 0.002, 2.562, 0.16))
      k.at(x, 0, 0, 0, () => (barred ? gate(k, span) : lobby(k, span)))
      stoneBay(k, x, size, true)
    } else if (bays.includes(i)) stoneBay(k, x, size, false)
    else bedroom(k, openings, x, seed + i * 11, studies.includes(i))
  }
  pierced(k, [0, w], [-0.325, eaves], openings, buff, 0.139, face.gain)
  k.box(w / 2, (leadLine + eaves) / 2, 0.058, w + 0.013, eaves - leadLine, 0.15, lead)
}

/** R West and S share a passage through the kink in the footprint.
 * Its narrow end faces the road, the broad end faces the grassy path. */
export function bend(k: Kit, w: number) {
  const span = 1.612
  pierced(k, [-w / 2, w / 2], [-0.296, eaves], [hole(0, span, 0.002, 2.562, 0.176)], buff, 0.139, face.gain)
  gate(k, span)
  k.box(0, 8.823, 0.055, w + 0.022, 0.699, 0.169, lead)
  for (const y of [3.612, 6.388]) lights(k, 0, y, 1.34, 1.577, 2, 0.31)
}

/** The sight line through each gate continues to the back drive. Both
 * are secured at the building line. The side doors lead to private rooms. */
export function passage(k: Kit, w: number, depth: number, left: 'R' | 'S') {
  const wall = 'matte:#8a785f'
  k.box(0, 0.016, -depth / 2, w, 0.072, depth, surface)
  k.box(0, 2.543, -depth / 2, w, 0.08, depth, '#846e51')
  for (const side of [-1, 1]) {
    const x = side * (w / 2 + 0.05)
    k.box(x, 1.24, -depth / 2, 0.12, 2.567, depth, wall)
    k.at(x, 0, -2.203, (-side * Math.PI) / 2, () => {
      k.box(0, 1.136, 0.068, 1.28, 2.217, 0.084, frame)
      k.box(0, 1.136, 0.121, 1.149, 2.089, 0.069, timber)
      quad(k, -0.331, 0.331, 1.162, 1.974, 0.158, 'glass:#302d2a')
      k.box(0.437, 1.064, 0.179, 0.033, 0.324, 0.058, bronze)
      k.sign(-0.813, 1.657, 0.073, 0.249, 0.268, side === 1 ? 'R' : left, '#632525', '#efe4d8', 0, {
        font: 'Arial',
        height: 0.78,
      })
    })
  }
  for (const z of [2.664, depth - 2.664]) k.box(0, 2.469, -z, 0.264, 0.059, 0.268, '#f9e1ae')
}
