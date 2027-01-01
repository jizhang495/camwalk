import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { lights, onEdge, opening, wall, type Opening, type Site } from '../regional/gwydirParts'
import { blockPlans } from '../regional/homeBlockPlan'
import { coat, face, panel, sheet } from '../regional/homeFinish'
import { aluminium, facultyBlock } from './aruCampus'
import { laboratory } from './aruScience'
import type { BuildingDetail } from './types'

// Lower offices along Broad Street. The whole wall zigzags in plan,
// carrying the narrow lower lights round each corner.
// https://www.saundersboston.co.uk/our-work/view%2Cscience-centre-at-anglia-ruskin-university_50.htm
const bond = coat('brick:#9e5f4a')
const band = coat('render:#e0d8c8')
const charcoal = 'metal:#292828'

function offices(k: Kit, s: Site, i: number) {
  const a = s.ring[i],
    b = s.ring[i + 1]
  const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    side = i === 15
  const length = side ? 4.947 : w
  // A row of narrow lights begins below pavement level. The thin pale
  // bands mark the short 2.85 m floor-to-floor height of the offices.
  const ops: Opening[] = []
  const count = Math.round(length / 0.825)
  for (let j = 0; j < count; j++) {
    const pitch = length / count
    ops.push(opening((j + 0.5) * pitch, pitch * 0.55, -0.02, 1.076, 0.146))
  }
  for (const y of [2.43, 5.28]) {
    if (side) ops.push(opening(length / 2, length - 0.213, y, y + 1.417, 0.135))
    else {
      const wide = i % 2 === 0
      const l = w * (wide ? 0.19 : 0.137),
        r = w * (wide ? 0.162 : 0.126)
      ops.push(opening(l + 0.141, 2 * l, y, y + 1.417, 0.157))
      ops.push(opening(w - r - 0.126, 2 * r, y, y + 1.417, 0.157))
    }
  }
  const end: Vec2 = side ? [a[0] + ((b[0] - a[0]) * length) / w, a[1] + ((b[1] - a[1]) * length) / w] : b
  wall(
    k,
    s,
    a,
    end,
    {
      tops: 7,
      bands: [
        [-0.04, band],
        [1.096, bond],
        [1.29, band],
        [2.263, bond],
        [2.43, band],
        [3.847, bond],
        [4.027, band],
        [5.112, bond],
        [5.28, band],
        [7.08, bond],
      ],
      ops,
    },
    () => {
      for (const o of ops) {
        if (o.low < 1) {
          sheet(k, o.x - o.w / 2, o.x + o.w / 2, o.low, o.top, -o.deep, 'glass:#333738')
          continue
        }
        lights(k, o, {
          frame: charcoal,
          parts: Math.round(o.w / 1.087),
          transom: o.low < 3 ? o.top - 0.36 : undefined,
          glass: 'glass:#4a534f',
        })
      }
      if (side) {
        k.box(length / 2, 6.924, 0.184, length + 0.804, 0.142, 0.713, aluminium)
        k.box(length / 2, 6.809, 0.125, length + 0.492, 0.081, 0.434, '#cbc3b5')
        return
      }
      k.box(w / 2, 6.94, 0.128, w + 0.267, 0.158, 0.613, aluminium)
      k.box(w / 2, 6.834, 0.214, w + 0.246, 0.073, 0.274, '#d2cbbb')
      if (i % 2 === 0) {
        k.cyl(w - 0.048, 3.365, 0.088, 0.067, 0.067, 6.966, charcoal, 7)
        for (let j = 0; j < 3; j++) k.box(w - 0.049, 0.613 + j * 2.861, 0.082, 0.157, 0.057, 0.168, aluminium)
      }
    }
  )
}

// West end beyond the last bay. The stair slit and deep ribbon lights
// follow the three successive roof pitches.
function endWall(k: Kit, s: Site) {
  onEdge(k, s.ring[15], s.ring[16], (w) => {
    const x = 4.947,
      head = 9.43
    const edge = blockPlans.get(s.site.id)!.volumes[0].walls.find((t) => t.source.includes(15))!
    panel(k, x, w, s.foot(s.ring[15], s.ring[16]), 7, 0, bond)
    for (const { x0: l, x1: r, y0: p, y1: q } of edge.stretches) {
      if (Math.min(p, q) <= 7) continue
      face(
        k,
        [
          [l, 7, 0],
          [r, 7, 0],
          [r, q, 0],
          [l, p, 0],
        ],
        bond,
        [
          [l, 7],
          [r, 7],
          [r, q],
          [l, p],
        ]
      )
      k.box(
        (l + r) / 2,
        (p + q) / 2,
        0.032,
        Math.hypot(q - p, r - l) + 0.042,
        0.089,
        0.164,
        aluminium,
        0,
        0,
        Math.atan2(q - p, r - l)
      )
    }
    const strip = (l: number, r: number, y: number, h: number, n: number) => {
      sheet(k, l - 0.13, r + 0.13, y - 0.107, y + h + 0.11, 0.025, '#50362c')
      lights(k, opening((l + r) / 2, r - l, y, y + h, -0.037), {
        parts: n,
        frame: charcoal,
        glass: 'glass:#454a4e',
      })
    }
    k.box(x + 0.26, (head - 0.3) / 2, 0.166, 0.506, head + 0.3, 0.373, bond.tint)
    for (const y of [2.46, 5.31, 8.16]) strip(8.121, 9.657, y, 1.467, 1)
    for (const y of [3.38, 6.642, 9.912]) strip(12.898, w - 0.427, y, 1.679, 8)
    k.box(w / 2 + 6.22, 12.711, 0.24, w - 11.87, 0.167, 0.91, aluminium)
  })
}

// Horizontal clerestories visible between the zinc pitches. Coordinates
// follow edge 7, in the same section as the bars in w1113762763.
function roof(k: Kit, s: Site) {
  onEdge(k, s.ring[7], s.ring[8], () => {
    for (const [l, r, y, h, z] of [
      [31.71, 69.16, 6.941, 0.536, 0.537],
      [0.03, 69.22, 10.212, 0.553, -4.266],
      [-3.936, 69.24, 12.946, 0.51, -9.553],
    ]) {
      sheet(k, l, r, y, y + h, z, 'glass:#607381')
      const n = Math.round((r - l) / 1.227)
      for (let i = 0; i <= n; i++) {
        const x = l + (i * (r - l)) / n
        sheet(k, x - 0.036, x + 0.036, y, y + h, z + 0.015, charcoal)
      }
      k.box((r + l) / 2, y + h, z + 0.071, r - l, 0.139, 0.373, aluminium)
    }
  })
}

export default {
  id: 'w135077615',
  name: 'Science Centre',
  view: [1177.257, -8.437, 1185.64, 4.976, 3.11],
  mass(k, site) {
    return facultyBlock(k, site, 1, [0, 1, 9, 10, 11, 12, 13, 14, 15], (s) => {
      for (let i = 9; i < 16; i++) offices(k, s, i)
      endWall(k, s)
      roof(k, s)
      laboratory(k, s)
    })
  },
} satisfies BuildingDetail
