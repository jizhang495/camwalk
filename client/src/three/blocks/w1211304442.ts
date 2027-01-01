import type { Kit } from '../kit'
import { lights, opening, wall, type Opening, type Site } from '../regional/gwydirParts'
import { coat, sheet } from '../regional/homeFinish'
import { shopDoors } from '../regional/newmarketStores'
import { aluminium, facultyBlock } from './aruCampus'
import { lectureWing } from './aruAshcroft'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// Dark glazing below the standing seams. The ground-floor return stays
// behind the windows and columns and does not create a second entrance.
function turn(k: Kit, s: Site, i: number) {
  const a = s.ring[i],
    b = s.ring[i + 1],
    w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const top = 15.82,
    copper = 'metal:#b95b44'
  const ops: Opening[] = []
  if (i === 10) ops.push(opening(w * 0.63, 0.67, 10.93, 13.26))
  if (i === 11 || i === 12 || i === 13) {
    const x = i === 11 ? w * 0.82 : w * 0.39
    for (const y of [7.25, 10.88]) ops.push(opening(x, 0.675, y, y + 2.33, 0.128, '#693734'))
  }
  if (i === 13) ops.push(opening(w * 0.53, 1.62, 4.47, 5.38))
  ops.sort((u, v) => u.low - v.low)
  wall(
    k,
    s,
    a,
    b,
    {
      tops: top,
      bands: [
        [3.025, coat('board:#282c30')],
        [16, coat('zinc:#bb5a42')],
      ],
      ops,
    },
    () => {
      const n = Math.round(w / 0.469)
      for (let j = 0; j < n; j++) {
        const x = ((j + 0.5) * w) / n
        let base = 3.025
        for (const slot of ops) {
          if (Math.abs(slot.x - x) > slot.w / 2 + 0.01) continue
          k.box(x, (slot.low + base) / 2, 0.019, 0.022, slot.low - base, 0.054, copper)
          base = slot.top
        }
        k.box(x, (top + base) / 2, 0.019, 0.022, top - base, 0.054, copper)
      }
      for (const o of ops)
        lights(k, o, {
          frame: '#58332c',
          parts: 1,
          transom: o.w > 1 ? undefined : o.low + 0.47,
          glass: 'glass:#678694',
        })
      k.box(w / 2, top, -0.098, w + 0.061, 0.092, 0.258, copper)
      k.box(w / 2, 15.432, -0.079, w + 0.049, 0.794, 0.168, copper)
      k.box(w / 2, 3.029, 0.061, w + 0.046, 0.112, 0.33, '#653832')
      k.box(w / 2, 2.91, 0.026, w + 0.047, 0.171, 0.167, '#393439')
      lights(k, opening(w / 2, w, 0.039, 2.796, -0.022), { frame: aluminium, parts: 2, glass: 'glass:#314145' })
      if (i === 10 || i === 14) k.cyl(w * 0.423, 1.324, 0.122, 0.193, 0.193, 3.101, 'render:#c5bfb7', 12)
    }
  )
}

function table(k: Kit, x: number, z: number) {
  k.box(x, 0.768, z, 1.38, 0.056, 0.739, '#b48b5c')
  for (const d of [-1, 1]) {
    k.box(x + d * 0.535, 0.383, z, 0.05, 0.73, 0.61, aluminium)
    for (const s of [-1, 1]) {
      const cx = x + d * 0.346
      k.box(cx, 0.25, z + s * 0.569, 0.393, 0.44, 0.305, '#30312e')
      k.box(cx, 0.46, z + s * 0.569, 0.41, 0.057, 0.42, '#a64133')
      k.box(cx, 0.692, z + s * 0.769, 0.403, 0.391, 0.043, '#9b4334')
    }
  }
}

function dining(k: Kit, w: number) {
  // Floors are continuous behind the shop glass. The second row of
  // lights and the pale columns can be seen obliquely through it.
  for (const y of [0, 3.577, 7.059]) k.box(w / 2, y - 0.062, -3.298, w, 0.172, 6.547, '#918f81')
  k.box(w / 2, 3.51, -6.554, w, 7.125, 0.177, '#514b40')
  for (const x of [0.04, w - 0.04]) k.box(x, 3.51, -3.304, 0.097, 7.13, 6.578, '#827965')
  for (const x of [1.569, 9.34, 16.411]) {
    k.cyl(x, 3.509, -0.639, 0.209, 0.209, 7.09, 'render:#d9d5bd', 12)
    for (const z of [-1.78, -4.398]) {
      k.box(x, 3.414, z, 1.016, 0.047, 0.197, 'light:#fff2cf')
      k.cyl(x, 6.684, z, 0.548, 0.52, 0.096, 'light:#efeeda', 12)
      k.cyl(x, 6.836, z, 0.022, 0.022, 0.278, aluminium, 5)
    }
  }
  for (const x of [2.424, 7.952, 10.682, 13.436, 15.957]) table(k, x, -1.61)
  for (const x of [1.443, 8.971, 11.857, 14.988]) k.at(x, 0, -4.314, Math.PI / 2, () => table(k, 0, 0))
  for (const x of [1.86, 5.58, 9.3, 13.02, 16.44]) {
    k.box(x, 4.376, -2.221, 2.413, 0.105, 0.916, '#977759')
    k.box(x, 3.959, -2.221, 1.645, 0.781, 0.42, '#393c42')
    if (x > 8) {
      k.box(x, 1.727, -6.351, 2.618, 1.36, 0.112, aluminium)
      k.box(x, 1.727, -6.277, 2.508, 1.221, 0.043, '#233433')
      for (let i = -1; i < 2; i++)
        sheet(k, x - 0.89, x + 0.573, 1.711 + i * 0.25, 1.754 + i * 0.25, -6.246, '#cfbea6')
    }
  }
  // The 2026 campus map puts The Hatch in this room. Its service
  // counter and dark diagonal surround follow the university photograph.
  k.at(4.77, 0, -6.406, 0, () => {
    const black = '#29282c'
    sheet(k, -4.32, 4.32, 0, 3.42, 0, '#d2cfbf')
    k.tri([-4.32, 0, 0.04], [4.32, 0, 0.04], [1.23, 3.42, 0.04], black)
    k.tri([-4.32, 0, 0.04], [1.23, 3.42, 0.04], [-1.23, 3.42, 0.04], black)
    sheet(k, -1.082, 1.082, 0.874, 2.139, 0.065, '#e6e1cf')
    k.box(0, 0.506, 0.368, 2.18, 0.98, 0.65, '#ba925a')
    k.box(0, 1.029, 0.397, 2.267, 0.076, 0.703, black)
    k.box(-0.731, 1.287, 0.312, 0.453, 0.472, 0.399, aluminium)
    k.box(-0.731, 1.37, 0.515, 0.415, 0.219, 0.018, black)
    k.sign(0, 2.54, 0.073, 2.061, 0.581, 'THE HATCH', 'transparent', '#ffc74c', 0, { border: false })
    k.box(2.55, 1.022, 0.249, 2.861, 0.074, 0.453, black)
    for (const x of [1.54, 2.41, 3.33]) {
      k.box(x, 0.73, 0.687, 0.405, 0.065, 0.404, '#9e8c71')
      for (const s of [-1, 1]) k.box(x + s * 0.179, 0.368, 0.687, 0.03, 0.714, 0.085, aluminium)
    }
  })
}

function cafe(k: Kit, s: Site) {
  const w = s.width
  dining(k, w)
  sheet(k, 0, w, s.foot(s.ring[15], s.ring[16]), 0.052, 0, '#585651')
  const l = 3.102,
    r = 7.357
  shopDoors(k, opening((l + r) / 2, r - l, 0.052, 3.12, 0.058), aluminium, 2.529)
  for (const [a, b, n] of [
    [0, l, 2],
    [r, w, 6],
  ])
    lights(k, opening((a + b) / 2, b - a, 0.052, 3.12, 0.064), { frame: aluminium, parts: n, glass: clearPane })
  lights(k, opening(w / 2, w, 4.053, 6.477, 0.067), { frame: aluminium, parts: 12, glass: clearPane })
  for (const [lo, hi] of [
    [3.11, 4.07],
    [6.45, 7.483],
  ]) {
    sheet(k, 0, w, lo, hi, 0, 'metal:#5f6467')
    for (let i = 0; i <= 12; i++) sheet(k, (w * i) / 12 - 0.017, (w * i) / 12 + 0.017, lo, hi, 0.013, '#45464a')
    k.box(w / 2, hi - 0.387, 0.02, w, 0.035, 0.037, aluminium)
  }
  for (const x of [6.516, 9.113, 14.73]) {
    k.box(x, 3.447, 0.107, 0.228, 0.159, 0.204, aluminium)
    k.box(x, 3.449, 0.214, 0.19, 0.132, 0.055, 'light:#e3e5db')
  }
  lectureWing(k, w, 12, 7.483, true)
  for (const x of [1.617, 7.071, 12.6]) {
    k.box(x, 14.879, 0.235, 0.553, 0.108, 0.468, aluminium)
    k.box(x, 14.822, 0.235, 0.499, 0.031, 0.414, '#b2b5ab')
  }
}

export default {
  id: 'w1211304442',
  name: 'Lord Ashcroft Building, café wing',
  partOf: 'w135077616',
  view: [1130.265, 46.808, 1147.252, 41.149, 4.055],
  mass(k, site) {
    return facultyBlock(k, site, 15, [10, 11, 12, 13, 14, 15], (s) => {
      for (let i = 10; i <= 14; i++) turn(k, s, i)
      cafe(k, s)
    })
  },
} satisfies BuildingDetail
