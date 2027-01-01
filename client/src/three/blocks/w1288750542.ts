import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { fillet, footOf, forecourt, gault, glass, lead, paving, shopRow, verge } from '../regional/bridgeRow'
import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { framedSash, stack } from '../regional/magdaleneStreet'
import { sashWindow } from './sashWindow'
import { axes } from '../regional/quaysidePlan'
import { cantedBay, downpipe } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import { coffeeFront } from '../regional/bouldBrothers'
import { salon, salonBlade, salonName, windowCampaign } from '../regional/roundChurchSalon'
import type { BuildingDetail } from './types'

// 10 Bridge Street and 16 Round Church Street, the white corner house of the
// seventeenth century, restored in 1976 as the roundel in its gable says.
// https://historicengland.org.uk/listing/the-list/list-entry/1121992
// https://commons.wikimedia.org/wiki/File:10_Bridge_Street,_Cambridge.jpg (14 August 2022)
// https://www.geograph.org.uk/photo/6497198 (2017)
const white = 'matte:#f2f0ec',
  pale = 'matte:#c9c8c4',
  slate = 'slate:#85796a',
  tile = 'agedClay:#655649',
  frame = 'enamel:#4f5357',
  green = 'enamel:#36433f'
const at = (s: number, h: number, d: number): Point => [s, h, -d]
// Roofs, in metres along Round Church Street and in behind it.
const apex = 3.5,
  high = 8.6,
  fall = 1.3,
  eaves = 4.9,
  ridge = 8.2
const gable = (s: number) => high - fall * Math.abs(s - apex)

// Dark-painted glazing bars on the two pairs facing Round Church Street.
function paintedSash(k: Kit, x: number, y: number, w: number, h: number, paint: string) {
  sashWindow(k, x, y, 0.001, w, h, 3, paint)
  for (const side of [-1, 1]) {
    k.box(x + side * (w / 2 + 0.043), y, 0.038, 0.094, h + 0.175, 0.082, paint)
    k.box(x, y + side * (h / 2 + 0.043), 0.038, w, 0.094, 0.082, paint)
  }
  k.box(x, y - h / 2 - 0.096, 0.06, w + 0.26, 0.055, 0.17, paint)
}

const model: BuildingDetail = {
  id: 'w1288750542',
  name: '10 Bridge Street and 16 Round Church Street',
  aliases: ['TONI&GUY Cambridge', 'Bould Brothers Coffee, Round Church Street', '16 Round Church Street'],
  view: [73.6, -496.6, 73.2, -507.2, 3.8],
  wall: white,
  roof: slate,
  eaves,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 6) return false
    const [a, b] = [p[0], p[1]],
      F = axes(a, b),
      q = p.map(F.local),
      w = F.w,
      base = footOf(k, site, a, b),
      foot = (s: number) => paving(k, site, a, b, s),
      grey = 12
    forecourt(k, a, b, 0, w, 0.7)
    forecourt(k, p[5], a, 0, 10.6, 2.9)
    along(k, a, b, () => {
      // Gable to Round Church Street, with the parapet of the Bridge Street front at its left.
      plate(
        k,
        [
          [0, 2.35],
          [6.35, 2.35],
          [6.35, eaves],
          [apex, high],
          [apex - 2.6 / fall, 6],
          [0, 6],
        ],
        [],
        white
      )
      plate(k, rect(6.35, 2.35, grey, eaves), [], white)
      coffeeFront(k, w, base, foot(12.86), eaves, pale)
      // Ground floor: a glass door between brick piers, then the arched lights.
      shopRow(
        k,
        [
          { l: 0, r: 0.3, kind: 'brick' },
          { l: 0.3, r: 1.5, kind: 'door', plain: true },
          { l: 1.5, r: 1.82, kind: 'brick' },
          { l: 1.82, r: 2.3, kind: 'post' },
          { l: 2.3, r: 5.45, kind: 'glass', lights: 2 },
          { l: 5.45, r: 5.8, kind: 'post' },
          { l: 5.8, r: 6.35, kind: 'brick' },
        ],
        { base, foot, head: 2.35, top: 2.75, clear: true }
      )
      shopRow(
        k,
        [
          { l: 6.35, r: 9.6, kind: 'glass', lights: 3 },
          { l: 9.6, r: 9.95, kind: 'post' },
          { l: 9.95, r: 11.7, kind: 'glass', lights: 2 },
          { l: 11.7, r: grey, kind: 'post' },
        ],
        { base, foot, head: 2.22, top: 2.55, set: -0.06, clear: true }
      )
      windowCampaign(k, foot)
      salon(k, Math.min(foot(0.9) + 0.027, foot(11.52) + 0.356), q)
      // Canted oriel on brackets.
      cantedBay(k, 3.15, 3.55, 2.1, 1.25, 0.42, 2, frame, { foot: 3.3, head: 4.98, frame, rows: 2, cols: 1 })
      k.box(3.15, 3.27, 0.22, 2.35, 0.1, 0.56, frame)
      k.box(3.15, 5.02, 0.24, 2.4, 0.07, 0.6, lead)
      for (const s of [-0.62, 0.62]) {
        k.box(3.15 + s, 3.05, 0.13, 0.09, 0.36, 0.24, frame)
        k.box(3.15 + s, 3.14, 0.27, 0.09, 0.18, 0.24, frame)
      }
      // Street name and the date in a roundel.
      k.box(3.4, 5.72, 0.02, 2.1, 0.24, 0.04, '#b9bab6')
      k.sign(3.4, 5.72, 0.045, 2.06, 0.22, 'ROUND CHURCH STREET', '#c3c4bf', '#23262a', 0, {
        border: false,
        weight: 700,
        height: 0.62,
        pixelsPerMetre: 300,
      })
      for (let i = 0; i < 16; i++) {
        const t = (i * Math.PI) / 8
        k.box(apex + 0.27 * Math.cos(t), 7.05 + 0.27 * Math.sin(t), 0.01, 0.045, 0.115, 0.05, white, 0, 0, t)
      }
      k.sign(apex, 7.05, 0.012, 0.44, 0.22, '1976', 'transparent', '#34373a', 0, {
        border: false,
        weight: 700,
        height: 0.8,
        pixelsPerMetre: 700,
      })
      // Panels sunk in the plaster.
      for (const [l, low, r, up] of [
        [0.25, 5.2, 1.5, 5.75],
        [0.25, 3.25, 1.75, 5.05],
        [0.25, 2.88, 1.6, 3.12],
        [1.9, 2.88, 4.4, 3.12],
        [4.7, 2.88, 6.1, 3.12],
        [4.5, 3.25, 6.1, 5.05],
        [4.7, 5.2, 5.75, 5.6],
        [6.6, 2.75, 8.4, 2.95],
        [6.6, 3.1, 7.4, 4.6],
        [7.55, 3.1, 8.45, 4.6],
        [11.4, 3.1, 11.85, 4.6],
      ])
        fillet(k, l, low, r, up, white)
      for (const x of [9.25, 10.75]) {
        paintedSash(k, x, 3.72, 0.95, 1.45, frame)
        for (let i = 0; i < 23; i++)
          if (i !== 11)
            plate(k, rect(x - 0.39, 3.073 + i * 0.056, x + 0.39, 3.094 + i * 0.056), [], '#928c86', 0.031)
      }
      // The grey house beyond, with its café front.
      for (const x of [13.35, 14.85]) {
        paintedSash(k, x, 3.92, 0.82, 1.15, green)
        k.box(x, 3.2, 0.2, 0.95, 0.2, 0.24, '#2b3230')
        for (let i = 0; i < 7; i++)
          k.ball(x - 0.42 + i * 0.14, 3.36 + 0.02 * (i % 2), 0.2, 0.12, 0.13, 0.13, '#43613a')
      }
      for (const x of [13.35, 14.85])
        for (const side of [-1, 1]) k.box(x + 0.31 * side, 3.054, 0.098, 0.034, 0.249, 0.095, 'metal:#afa387')
      downpipe(k, 6.5, foot(6.5), eaves - 0.2, iron(), 0.1)
      downpipe(k, w - 0.12, foot(w), eaves - 0.2, iron(), 0.1)
      k.box((6.4 + w) / 2, eaves - 0.12, 0.22, w - 6.4, 0.09, 0.12, iron())

      // Roof along Bridge Street, ending in the gable.
      const far = q[5][1]
      pitch(k, [at(apex, high, -0.12), at(apex, high, far), at(1.5, 6, far), at(1.5, 6, -0.12)], slate)
      pitch(k, [at(0.01, 5.95, 0.02), at(1.52, 6.02, 0.02), at(1.52, 6.02, far), at(-0.28, 5.95, far)], lead)
      const rise = (ridge - eaves) / 3,
        meet = apex + (high - ridge) / fall,
        back = 5.5,
        low = ridge - (back - 3) * 1.12,
        inner = apex + (high - low) / fall
      pitch(
        k,
        [
          at(apex, high, -0.12),
          at(6.42, gable(6.42), -0.12),
          at(6.35, eaves, 0),
          at(meet, ridge, 3),
          at(inner, low, back + 0.2),
          at(4.09, gable(4.09), back + 0.2),
          at(4.03, gable(4.03), far),
          at(apex, high, far),
        ],
        slate
      )
      // Old tile runs down the Round Church Street slope.
      pitch(
        k,
        [
          at(6.35, eaves, 0),
          at(6.55, eaves - 0.3 * rise, -0.3),
          at(w + 0.1, eaves - 0.3 * rise, -0.3),
          at(w + 0.1, ridge, 3),
          at(meet, ridge, 3),
        ],
        tile
      )
      pitch(
        k,
        [at(meet, ridge, 3), at(w + 0.1, ridge, 3), at(w + 0.1, low, back), at(inner, low, back + 0.2)],
        slate
      )
      k.box((meet + w) / 2, ridge + 0.03, -3, w - meet, 0.12, 0.24, 'slate:#75695c')
      k.box(apex, high + 0.03, -far / 2, 0.24, 0.12, far, 'slate:#75695c')
      verge(k, [apex, high - 0.05, 0.08], [6.4, gable(6.4) - 0.05, 0.08], '#6d6458', 0.13, 0.08)
      verge(k, [apex, high - 0.05, 0.08], [1.5, 5.98, 0.08], '#6d6458', 0.13, 0.08)
      k.box(0.72, 6.03, -0.1, 1.56, 0.07, 0.34, lead)
      // Gabled dormers with lead cheeks.
      for (const [s, side] of [
        [8.5, white],
        [10.6, white],
        [13.6, 'matte:#b9a98a'],
      ] as const) {
        const d = 0.75,
          foot = eaves + d * rise,
          up = foot + 1.12,
          tip = up + 0.72,
          reach = (h: number) => (h - eaves) / rise,
          half = 0.48
        k.at(s, 0, -d, 0, () => {
          plate(
            k,
            [
              [-half, foot - 0.1],
              [half, foot - 0.1],
              [half, up],
              [0, tip],
              [-half, up],
            ],
            [],
            side
          )
          k.box(0, foot + 0.6, 0.03, 0.86, 1.05, 0.07, frame)
          for (const t of [-0.2, 0.2]) {
            k.box(t, foot + 0.6, 0.07, 0.34, 0.92, 0.02, glass)
            k.box(t, foot + 0.6, 0.085, 0.34, 0.025, 0.02, frame)
          }
          k.box(0, foot + 0.02, 0.07, 1.0, 0.07, 0.18, lead)
        })
        for (const t of [-1, 1]) {
          const x = s + t * half,
            c: Point[] = [at(x, foot - 0.05, d), at(x, up, d), at(x, up, reach(up))]
          const [u, v, n] = t < 0 ? c : [c[0], c[2], c[1]]
          k.tri(u, v, n, lead)
          pitch(
            k,
            [
              at(s, tip, d - 0.14),
              at(s + t * (half + 0.13), up - 0.17, d - 0.14),
              at(s + t * (half + 0.13), up - 0.17, reach(up - 0.17)),
              at(s, tip, reach(tip)),
            ],
            tile
          )
        }
      }
      stack(k, 9.7, -3.05, 0.75, 0.75, 7.7, 9.75, 'stock:#b06a4a', 1)
    })
    // White front to Bridge Street: a cornice under a plain parapet, three dark sashes.
    along(k, p[5], a, (run) => {
      const low = footOf(k, site, p[5], a),
        ground = (s: number) => paving(k, site, p[5], a, s)
      plate(k, rect(0, 2.35, run, 6), [], white)
      shopRow(
        k,
        [
          { l: 0, r: 0.55, kind: 'brick' },
          { l: 0.55, r: 2.6, kind: 'glass', lights: 2 },
          { l: 2.6, r: 2.9, kind: 'post' },
          { l: 2.9, r: 5.0, kind: 'glass', lights: 2 },
          { l: 5.0, r: 5.3, kind: 'post' },
          { l: 5.3, r: 7.4, kind: 'glass', lights: 2 },
          { l: 7.4, r: 7.7, kind: 'post' },
          { l: 7.7, r: 9.0, kind: 'glass', lights: 1 },
          { l: 9.0, r: 9.35, kind: 'post' },
          { l: 9.35, r: run, kind: 'brick' },
        ],
        { base: low, foot: ground, head: 2.35, top: 2.75, clear: true }
      )
      salonName(k, 4.817, 2.552, 0.118, 1.398, 0.251)
      salonBlade(k, 6.772, 3.936)
      k.sign(run - 0.921, 5.121, 0.038, 1.759, 0.184, 'BRIDGE STREET', '#d4d1c7', '#282927', 0, {
        height: 0.71,
        weight: 600,
        pixelsPerMetre: 350,
      })
      for (const x of [2.7, 5.5, 8.25]) framedSash(k, x, 4.12, 1.05, 1.7, frame)
      for (const [l, r] of [
        [0.3, 1.9],
        [3.5, 4.7],
        [6.3, 7.45],
      ])
        fillet(k, l, 3.2, r, 4.95, white)
      k.box(run / 2, 5.28, 0.05, run, 0.09, 0.14, white)
      k.box(run / 2, 5.37, 0.11, run + 0.04, 0.1, 0.26, white)
      k.box(run / 2, 5.44, 0.14, run + 0.08, 0.05, 0.34, lead)
      k.box(run / 2, 6.03, -0.08, run + 0.04, 0.07, 0.32, lead)
      plate(k, rect(0.2, 5.9, run - 0.2, 6), [], white)
      k.at(run / 2, 0, -0.22, Math.PI, () => plate(k, rect(-run / 2, 5.9, run / 2, 6.02), [], lead))
    })
    // Party walls and the back.
    along(k, p[4], p[5], (run) => {
      const low = footOf(k, site, p[4], p[5])
      plate(
        k,
        [
          [0, low],
          [run, low],
          [run, 6],
          [run - 1.8, 6],
          [run - 3.75, high - 0.03],
          [0, gable(4.03) - 0.02],
        ],
        [],
        white
      )
    })
    along(k, p[3], p[4], (run) =>
      plate(k, rect(0, footOf(k, site, p[3], p[4]), run, gable(4.08) - 0.02), [], gault)
    )
    along(k, p[2], p[3], (run) =>
      plate(
        k,
        [
          [0, footOf(k, site, p[2], p[3])],
          [run, footOf(k, site, p[2], p[3])],
          [run, gable(4.09) - 0.02],
          [run - 2.0, 5.38],
          [0, 5.38],
        ],
        [],
        gault
      )
    )
    along(k, p[1], p[2], (run) => {
      const low = footOf(k, site, p[1], p[2])
      plate(
        k,
        [
          [0, low],
          [run, low],
          [run, 5.38],
          [3, ridge - 0.02],
          [0, eaves],
        ],
        [],
        pale
      )
    })
    return true
  },
}
function iron() {
  return 'enamel:#24282a'
}
export default model
