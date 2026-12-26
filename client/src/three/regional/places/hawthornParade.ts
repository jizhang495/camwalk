import { ShapeUtils, Vector2 } from 'three'
import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { glazed, houseDoor, pave, threshold, walls, type P3 } from '../placeParts'

// Hawthorn Way west corner. The North Area Committee, 2 July 2009,
// §1.4 describes 251 by comparison with the two-storey brick shop
// opposite. The EA metre composite gives flat roofs at 5.9 and 6 m.
// https://democracy.cambridge.gov.uk/Data/North%20Area%20Committee/20090702/Agenda/Item%206.3%20-%20253-255%20Chesterton%20Road.pdf
// The Post Office consultation for 249–251 (2025) records a wide door
// with level access to the store.
// https://www.postofficeviews.co.uk/national-consultation-team/chesterton-cb4-1ng-073113/supporting_documents/Chesterton%20CB4%201MG%20%20Information%20Letter.pdf
// Keep the splay and recessed yard mapped by OSM. Door locations,
// aprons, brick tones, displays and rear windows estimated. No branding.
const sill = 'stone:#dad3bf'
const cream = '#e1ded2'
const iron = 'metal:#353b3f'
const red = 'enamel:#993c36'
const petrol = 'enamel:#2f5659'

function deck(k: Kit, b: Feature, h: number) {
  const ring = b.points.map(([x, z]) => new Vector2(x, z))
  for (const face of ShapeUtils.triangulateShape(ring, [])) {
    const [a, b, c] = face.map((i): P3 => [ring[i].x, h, ring[i].y])
    k.tri(a, c, b, '#636466')
  }
}

// The stall riser is below the display. Alternate filled notices and
// slivers of reflected sky between the narrow aluminium mullions.
function display(k: Kit, x: number, w: number, paint: string, n: number) {
  k.box(x, 1.28, 0.023, w, 2.63, 0.06, iron)
  k.box(x, 0.22, 0.07, w, 0.47, 0.08, paint)
  k.box(x, 0.47, 0.087, w, 0.053, 0.1, cream)
  k.box(x, 1.56, 0.062, w - 0.1, 2.07, 0.034, 'glass:#364c52')
  for (let i = 0; i <= n; i++) {
    const u = x + w * (i / n - 0.5)
    k.box(u, 1.53, 0.107, 0.074, 2.15, 0.075, cream)
    if (i === n) continue
    const mid = u + w / n / 2
    if (i % 2 === 0) {
      const card = i === 0 ? '#d8be86' : '#e4dfce'
      k.box(mid, 1.33, 0.088, 0.52, 0.74, 0.014, card)
      k.box(mid, 1.59, 0.099, 0.48, 0.13, 0.012, paint)
      k.box(mid, 1.19, 0.099, 0.31, 0.17, 0.012, '#907964')
    } else {
      k.box(mid, 0.82, 0.088, w / n - 0.16, 0.15, 0.016, '#907761')
      k.box(mid, 1.06, 0.088, w / n - 0.16, 0.19, 0.016, '#647061')
    }
  }
  k.box(x, 2.18, 0.11, w, 0.066, 0.082, cream)
}
function wideDoor(k: Kit, x: number, y: number) {
  k.box(x, (y + 2.61) / 2, 0.035, 2.27, 2.61 - y, 0.095, iron)
  for (const i of [-1, 1]) {
    const u = x + i * 0.53
    k.box(u, y + 1.12, 0.1, 1.03, 2.24, 0.058, cream)
    k.box(u, y + 1.18, 0.14, 0.91, 1.96, 0.04, 'glass:#364747')
    k.box(u, y + 0.99, 0.17, 0.98, 0.068, 0.036, iron)
    k.box(x + i * 0.15, y + 1.17, 0.211, 0.032, 0.48, 0.066, cream)
  }
  k.box(x, 2.49, 0.118, 2.06, 0.17, 0.051, 'glass:#465456')
  k.box(x, y + 0.014, 0.142, 2.21, 0.045, 0.3, sill)
}
function fascia(k: Kit, w: number, tint: string) {
  k.box(0, 2.95, 0.1, w + 0.05, 0.65, 0.22, tint)
  k.box(0, 3.31, 0.107, w + 0.07, 0.09, 0.29, iron)
  k.box(0, 2.67, 0.24, w + 0.03, 0.052, 0.14, cream)
  k.box(0, 3.16, 0.221, w, 0.033, 0.026, cream)
}

function parade(k: Kit, b: Feature, corner: boolean) {
  const h = corner ? 5.9 : 6
  const brick = corner ? 'brick:#a16e56' : 'brick:#a57b5a'
  deck(k, b, h - 0.17)
  walls(k, b, h, (face, base, i) => {
    const { w } = face
    const street = corner ? i < 3 : i === 1
    k.box(0, (h + base) / 2, -0.11, w + 0.035, h - base, 0.22, brick)
    k.box(0, h + 0.024, 0, w + 0.08, 0.095, 0.29, sill)
    k.box(0, h - 0.32, 0.018, w, 0.112, 0.08, iron)
    k.box(0, 3.43, 0.023, w, 0.16, 0.12, sill)
    if (street) {
      const colour = corner ? red : petrol
      fascia(k, w, colour)
      if (corner && i === 1) {
        wideDoor(k, 0, threshold(k, b, face, 0))
      } else if (corner && i === 0) {
        // Paired former units. Leave a pier in the middle of each half.
        const bay = w / 4
        for (const n of [-1.5, -0.5, 0.5, 1.5]) display(k, bay * n, bay - 0.37, colour, 3)
      } else if (corner) {
        display(k, -w * 0.235, w * 0.46, colour, 3)
        display(k, w * 0.235, w * 0.41, colour, 3)
      } else {
        wideDoor(k, 0, threshold(k, b, face, 0))
        for (const side of [-1, 1]) display(k, (side * (w + 2.55)) / 4, (w - 3.17) / 2, colour, 2)
      }
    } else if (w > 5) {
      if (i === 3 || (!corner && i === 2)) {
        const door = -w * 0.32
        houseDoor(k, door, threshold(k, b, face, door), '#505c5a', cream, false)
        for (let j = 0; j < 3; j++)
          glazed(k, (j + 0.15) * w * 0.157, 1.47, 1.2, 0.76, { lights: 2, frame: cream })
        k.box(w * 0.41, 2.78, 0.14, 0.87, 0.57, 0.36, 'metal:#aaa9a1')
        for (let j = 0; j < 5; j++) k.box(w * 0.41, 2.59 + j * 0.09, 0.33, 0.67, 0.024, 0.033, iron)
      } else {
        for (const side of [-1, 1]) glazed(k, side * w * 0.215, 1.58, 1.3, 0.71, { lights: 2, frame: cream })
      }
      k.box(w / 2 - 0.26, h * 0.465, 0.075, 0.09, h * 0.94, 0.1, iron)
    }
    if (w > 3) {
      const count = Math.max(1, Math.round(w / (street ? 3.48 : 4.4)))
      const bay = w / count
      for (let j = 0; j < count; j++) {
        const x = (j + 0.5) * bay - w / 2,
          wide = street && j % 3 !== 1
        glazed(k, x, 3.94, wide ? 1.92 : 1.34, 1.32, {
          lights: wide ? 3 : 2,
          transom: 0.72,
          sill,
          frame: cream,
        })
      }
    }
  })
}

export default {
  homes: {
    w26986883(k, b) {
      parade(k, b, true)
    },
    w573296756(k, b) {
      parade(k, b, false)
    },
  },
  paint(k) {
    // A continuous flagged apron wraps the splay. Stop before the corner
    // kerb and leave the side entrance and yard clear.
    pave(
      k,
      [
        [1013.3, -1323.7],
        [1030.7, -1328.7],
        [1032.2, -1332.3],
        [1029.5, -1341.7],
        [1032.9, -1342.6],
        [1035.7, -1331.8],
        [1033, -1324.9],
        [1014.8, -1318.7],
      ],
      0.017,
      'flags:#b8b3a9'
    )
    pave(
      k,
      [
        [1026.4, -1344.5],
        [1023.7, -1353.5],
        [1028.2, -1354.85],
        [1030.9, -1345.85],
      ],
      0.017,
      'flags:#b2afa9'
    )
  },
} satisfies Place
