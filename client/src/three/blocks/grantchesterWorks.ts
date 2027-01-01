import type { Feature } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { pitched } from '../regional/placeParts'
import { panel, type Opening } from './botolphMasonry'
import { run } from './grantchesterCottages'
import { face } from './grantchesterSchool'

// The two gables facing High Street have different pitches and floor
// heights. Keep the joinery level across each sloping forecourt.
export const white = 'render:#f1f1eb'
export const frame = 'enamel:#282b2d'
export const roof = 'ribbedMetal:#4f4e47'
export const tar = 'paintedStock:#262528'
// The rear section of the long building is lower. The join falls
// between two casements in the view down the lane.
export const joint = 13.824
export const drop = 0.361

export function works(
  k: Kit,
  b: Feature,
  eaves: number,
  ridge: number,
  boarded: boolean,
  paint: (w: number, d: number) => void
) {
  const [back, front, end] = b.points
  const d = Math.hypot(back[0] - front[0], back[1] - front[1])
  run(k, front, end, (w) => {
    const grade = k.scope === 'district' ? k.ground(w / 2, 0.22) - foundationLevel(b) : 0
    k.at(0, grade, 0, 0, () => {
      paint(w, d)
      function pitch(start: number, end: number, fall: number) {
        k.at(w / 2, -fall, -(start + end) / 2, Math.PI / 2, () =>
          pitched(k, {
            w: (end - start) / 2,
            d: w / 2,
            eaves,
            ridge,
            finish: roof,
            wall: boarded ? '#242723' : white,
            trim: frame,
            over: 0.137,
            verge: 0.181,
          })
        )
      }
      pitch(0, boarded ? joint : d, 0)
      if (boarded) {
        pitch(joint, d, drop)
        k.box(w / 2, eaves - drop / 2, -joint, w, drop, 0.074, '#333631')
        const count = Math.round((ridge - eaves) / 0.159)
        const h = (ridge - eaves) / count
        for (let i = 0; i < count; i++) {
          const size = w * (1 - (i + 0.52) / count)
          k.box(
            w / 2,
            eaves + (i + 0.5) * h,
            0.026,
            size,
            h - 0.008,
            0.059,
            i % 4 ? '#343735' : '#383b39',
            -0.072
          )
        }
      }
      // Low splash course, verge gutter and rainwater heads on each return.
      for (const left of [true, false]) {
        k.at(left ? 0 : w, 0, left ? -d : 0, left ? -Math.PI / 2 : Math.PI / 2, () => {
          plinth(k, 0, d)
          for (const x of [0.187, d - 0.188]) {
            const h = eaves - (boarded && (left ? d - x : x) > joint ? drop : 0)
            k.cyl(x, h / 2 - 0.14, 0.073, 0.043, 0.043, h + 0.135, '#dedfdc', 7)
            k.rod(x, h - 0.371, 0.073, x, h - 0.104, 0.214, 0.046, '#dadbd5', 7)
            for (const y of [0.48, h - 0.5]) k.box(x, y, 0.076, 0.124, 0.033, 0.125, '#aeb1ab')
          }
        })
      }
      k.at(w, 0, -d, Math.PI, () => {
        face(k, w, boarded ? eaves - drop : eaves, [], white)
        plinth(k, 0, w)
      })
    })
  })
}

export function plinth(k: Kit, left: number, right: number) {
  k.box((left + right) / 2, -0.129, 0.005, right - left, 0.716, 0.026, tar)
}

// Dark casements. On the broad central light only the right-hand
// leaf has an opening top section.
export function casement(k: Kit, o: Opening, split = false) {
  const { x, w, sill, head, depth } = o
  const z = -depth,
    h = head - sill,
    y = (head + sill) / 2
  const offset = split ? 0.375 * w : 0
  panel(k, x, y, z, w, h, 'glass:#849197', 0.77, 1)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.037), y, z + 0.036, 0.075, h, 0.084, frame)
    k.box(x, y + s * (h / 2 - 0.046), z + 0.037, w, 0.092, 0.085, frame)
  }
  if (split) k.box(x - w / 2 + offset, y, z + 0.04, 0.09, h, 0.099, frame)
  k.box(x + offset / 2, head - h * 0.318, z + 0.046, w - offset, 0.097, 0.086, frame)
  k.box(x, sill - 0.022, 0.043 - depth / 2, w + 0.094, 0.055, depth + 0.104, frame)
}

export function alarm(k: Kit, x: number, y: number) {
  k.box(x, y, 0.071, 0.241, 0.235, 0.148, '#494949')
  k.cyl(x, y, 0.135, 0.167, 0.153, 0.094, 'enamel:#ecb940', 6, Math.PI / 2)
  k.box(x, y, 0.185, 0.113, 0.049, 0.013, '#364369')
}
