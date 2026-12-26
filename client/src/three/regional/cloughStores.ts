import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { inFrame, side } from './newnhamLibrary'

// The two slatted stores in the court of Clough Hall: level grey timber
// slats with gaps, dark steel posts and a thin roof that reaches past them.
// https://www.geograph.org.uk/photo/6433908 (16 October 2018, closed store)
// https://www.geograph.org.uk/photo/6433909 (16 October 2018, bin store)
const slat = 'matte:#5f5b54',
  gap = '#23221f',
  steel = 'enamel:#6b6f70',
  sheet = 'enamel:#54595b'
const top = 2.55

function slats(k: Kit, w: number, base: number, doors: number) {
  k.box(0, (0.1 + top) / 2, -0.08, w - 0.02, top - 0.1, 0.02, gap)
  const n = Math.round((top - 0.12) / 0.15)
  for (let i = 0; i < n; i++) k.box(0, 0.19 + i * 0.15, -0.035, w - 0.06, 0.115, 0.03, slat)
  const bays = Math.max(1, Math.round(w / 1.9))
  for (let i = 0; i <= bays; i++)
    k.box((w - 0.09) * (i / bays - 0.5), (base + top) / 2, -0.05, 0.09, top - base, 0.1, steel)
  // Doors show as thin upright joints with a pull and two hinges each.
  for (let i = 0; i < doors; i++) {
    const x = w * ((i + 0.5) / doors - 0.5)
    k.box(x, 1.28, -0.012, 0.025, 2.2, 0.03, gap)
    k.box(x + 0.12, 1.15, 0.01, 0.04, 0.24, 0.05, '#b6b9b8')
    for (const y of [0.5, 2]) k.box(x + 0.42, y, 0, 0.34, 0.05, 0.03, steel)
  }
}
function lid(k: Kit, ring: Vec2[], y: number) {
  const xs = ring.map((p) => p[0]),
    zs = ring.map((p) => p[1])
  const x0 = Math.min(...xs) - 0.22,
    x1 = Math.max(...xs) + 0.22,
    z0 = Math.min(...zs) - 0.22,
    z1 = Math.max(...zs) + 0.22
  k.box((x0 + x1) / 2, y, (z0 + z1) / 2, x1 - x0, 0.12, z1 - z0, sheet)
  k.box((x0 + x1) / 2, y + 0.075, (z0 + z1) / 2, x1 - x0 - 0.14, 0.04, z1 - z0 - 0.14, 'felt:#66686a')
}
// Large wheeled bin with a sloping lid.
function bin(k: Kit, x: number, z: number, tint: string) {
  k.box(x, 0.68, z, 1.24, 0.86, 0.94, tint)
  k.box(x, 1.16, z, 1.34, 0.12, 1.04, tint)
  k.box(x, 1.27, z - 0.02, 1.3, 0.05, 1.02, '#3a3d40', 0.09)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.4, 0.68, z + 0.48, 0.05, 0.8, 0.03, tint)
    for (const t of [-1, 1])
      k.cyl(x + s * 0.5, 0.12, z + t * 0.36, 0.11, 0.11, 0.05, '#2a2a2a', 10, 0, 0, Math.PI / 2)
  }
  k.box(x, 0.8, z + 0.485, 0.62, 0.4, 0.015, '#e6e4dc')
}

/** The long sides run north to south. `open` leaves the east side as a bay for bins. */
export function store(k: Kit, site: Feature, open: boolean) {
  inFrame(k, site, 3, 0, (p, base) => {
    for (let i = 0; i < p.length; i++) {
      const a = p[i],
        b = p[(i + 1) % p.length]
      side(k, a, b, (w) => {
        if (open && !i) {
          for (let n = 0; n < 4; n++)
            k.box((w - 0.1) * (n / 3 - 0.5), (base + top) / 2, -0.05, 0.1, top - base, 0.1, steel)
          k.box(0, top - 0.09, -0.05, w, 0.16, 0.08, steel)
          return
        }
        slats(k, w, base, open ? 0 : i === 2 ? 3 : i ? 1 : 0)
        // The boards show their other face inside an open store.
        if (open) k.at(0, 0, -0.18, Math.PI, () => slats(k, w, base, 0))
      })
    }
    const [a, , c] = p,
      cx = (a[0] + c[0]) / 2,
      cz = (a[1] + c[1]) / 2
    if (open) {
      k.box(cx, 0.02, cz, Math.abs(a[0] - c[0]) - 0.1, 0.06, Math.abs(a[1] - c[1]) - 0.1, 'concrete:#8a867e')
      ;[0, 1, 2, 3].forEach((n) =>
        // The bins fill the bay to its posts.
        k.at(Math.max(a[0], c[0]) - 0.72, 0.03, cz + (n - 1.5) * 1.62, Math.PI / 2, () =>
          bin(k, 0, 0, n < 2 ? '#7d2f74' : n < 3 ? '#2f6fa0' : '#3f4a43')
        )
      )
    }
    lid(k, p, 2.78)
  })
}
