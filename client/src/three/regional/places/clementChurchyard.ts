import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { length, yawOf } from '../../streetPlan'
import { cabinet, cross, gate, kiosk, nave, pillar, rails, tombs } from '../clementPlan'
import type { Place } from '../placePainters'
import { alongParts, pave, shrub } from '../placeParts'
import { spearRailing } from '../stPetersFront'

// Churchyard of St Clement's Church on Bridge Street: spear railings on a low
// stone kerb, a flagged strip before the west front and the south door, table
// tombs in rough grass, and the kiosk, pillar box and cabinet on the pavement. The
// ground between the mapped ways of the square and the yard is closed here too.
// https://commons.wikimedia.org/wiki/File:St_Clement%27s_Church,_Cambridge_2024-03-14_(1).jpg
// https://www.geograph.org.uk/photo/7797464 (28 April 2024)
// https://www.geograph.org.uk/photo/6964085 (5 October 2020)
// The number and places of the tombs, the shrubs and the height of the kerb are
// estimates. Inscriptions are not legible in the photographs and are left out.
const kerb = 'stone:#bab5aa',
  flags = 'flags:#bdb29d',
  old = 'stone:#8f897a',
  iron = '#1f2224',
  red = 'enamel:#b3211c'

function tableTomb(k: Kit, w: number, d: number, h: number) {
  k.box(0, 0.02, 0, w + 0.16, 0.2, d + 0.16, old)
  k.box(0, h / 2, 0, w - 0.14, h - 0.1, d - 0.14, 'stone:#9b9484')
  for (const s of [-1, 1])
    for (const t of [-1, 1]) k.box(s * (w / 2 - 0.1), h / 2, t * (d / 2 - 0.1), 0.14, h - 0.1, 0.14, old)
  k.box(0, h - 0.05, 0, w, 0.1, d, 'stone:#86806f')
  k.box(0, h - 0.12, 0, w - 0.08, 0.05, d - 0.08, old)
}

function headstone(k: Kit, w: number, d: number, h: number, i: number) {
  const lean = 0.05 * (i % 2 ? 1 : -1)
  k.box(0, (h - w / 2) / 2 - 0.1, 0, w, h - w / 2 + 0.2, d, old, lean)
  k.cyl(0, h - w / 2, lean * h * 0.4, w / 2, w / 2, d, old, 20, Math.PI / 2 + lean)
}

/** The red telephone kiosk of the 1936 pattern, door towards the street. */
function telephone(k: Kit) {
  const [w, h] = [0.92, 2.12]
  k.box(0, 0.08, 0, w + 0.02, 0.2, w + 0.02, 'enamel:#8f1d1a')
  for (const s of [-1, 1]) for (const t of [-1, 1]) k.box(s * 0.41, h / 2 + 0.08, t * 0.41, 0.1, h, 0.1, red)
  for (let side = 0; side < 4; side++)
    k.at(0, 0, 0, (side * Math.PI) / 2, () => {
      const z = 0.42
      if (side === 2) {
        k.box(0, h / 2 + 0.1, z, 0.74, h - 0.1, 0.03, red)
        return
      }
      k.box(0, 1.2, z - 0.02, 0.74, 1.78, 0.012, 'plateGlass:#b7c4c6')
      k.box(0, 0.26, z, 0.74, 0.2, 0.04, red)
      k.box(0, 2.1, z, 0.74, 0.08, 0.04, red)
      for (const u of [-0.22, 0.22]) k.box(u, 1.2, z, 0.022, 1.74, 0.034, red)
      for (let i = 1; i < 8; i++) k.box(0, 0.35 + i * 0.218, z, 0.74, 0.022, 0.034, red)
      for (const u of [-0.35, 0.35]) k.box(u, 1.2, z, 0.05, 1.78, 0.045, red)
    })
  k.box(0, 1.3, -0.33, 0.5, 0.8, 0.12, '#2b2d2f')
  k.box(0, h + 0.2, 0, w + 0.03, 0.26, w + 0.03, red)
  for (let side = 0; side < 4; side++)
    k.at(0, 0, 0, (side * Math.PI) / 2, () => {
      k.box(0, h + 0.2, 0.478, 0.66, 0.15, 0.012, '#ece6d4')
      k.sign(0, h + 0.2, 0.486, 0.62, 0.12, 'TELEPHONE', '#ece6d4', '#1c1c1c', 0, {
        border: false,
        height: 0.8,
        font: 'Georgia, serif',
        pixelsPerMetre: 500,
      })
    })
  // Shallow dome in three steps.
  k.box(0, h + 0.36, 0, w + 0.08, 0.06, w + 0.08, red)
  k.cyl(0, h + 0.44, 0, 0.5, 0.63, 0.1, red, 4, 0, Math.PI / 4)
  k.cyl(0, h + 0.52, 0, 0.26, 0.5, 0.07, red, 4, 0, Math.PI / 4)
}

function pillarBox(k: Kit) {
  k.cyl(0, 0.11, 0, 0.23, 0.24, 0.26, 'enamel:#1d1c1c', 20)
  k.cyl(0, 0.79, 0, 0.2, 0.2, 1.12, red, 20)
  k.cyl(0, 1.38, 0, 0.24, 0.225, 0.08, red, 20)
  k.cyl(0, 1.46, 0, 0.13, 0.235, 0.1, red, 20)
  k.box(0, 1.17, 0.18, 0.27, 0.075, 0.07, red)
  k.box(0, 1.155, 0.205, 0.21, 0.035, 0.028, '#1c1c1c')
  k.box(0, 0.93, 0.194, 0.13, 0.18, 0.03, '#ece8dc')
  k.box(0, 0.6, 0.187, 0.26, 0.74, 0.03, red)
}

function* paint(k: Kit) {
  // Flags before the west front and round the south door, inside the railings.
  pave(k, [nave(0, -0.8), nave(17.4, -0.8), nave(17.4, 0.1), nave(0, 0.1)], -0.014, flags)
  pave(k, [nave(17.3, -0.8), gate[0], gate[1], rails[6][0], [35.1, -558.1], nave(17.3, 6.3)], -0.016, flags)
  // Pavement outside the railings on Bridge Street and Thompson's Lane, and the
  // middle of the square at the turn of Portugal Place, below the mapped ways.
  pave(
    k,
    [
      nave(17.4, -0.8),
      nave(17.4, -3.6),
      nave(0, -5.4),
      [8.6, -580.4],
      [9.6, -584],
      [14, -595.6],
      [16, -595.4],
      [13.3, -582.1],
      nave(0, -0.8),
    ],
    -0.03,
    'flags:#b9b2a4'
  )
  pave(
    k,
    [
      [62.7, -574.2],
      [71.9, -580],
      [68.6, -583.6],
      [64.9, -586.4],
      [61.9, -586.8],
      [60, -580],
    ],
    -0.03,
    'flags:#b7ae9e'
  )
  // Asphalt of Blackmoor Head Yard from wall to wall, below its mapped way.
  pave(
    k,
    [
      [59.5, -556.2],
      [63.6, -558],
      [71.5, -560.8],
      [77.8, -565.4],
      [78.8, -564],
      [82.8, -566.7],
      [85.1, -564.7],
      [72.7, -556.4],
      [63, -550.1],
      [61, -551],
    ],
    -0.03,
    'asphalt:#8b8c8c'
  )
  yield
  for (const line of rails) {
    // The kerb stands under every railing. Long lines pause between their pieces.
    yield* alongParts(k, line, 2.4, (size) => k.box(0, 0.06, 0, size + 0.02, 0.34, 0.26, kerb))
    yield* spearRailing(k, line, 0.23, 1.38, { gap: 0.14, bay: 2.6 })
  }
  terrain(k, () => {
    // Shut gate with a scroll on top, between two stout posts.
    const [a, b] = gate,
      w = length(a, b)
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
      for (const s of [-1, 1]) {
        k.box(s * (w / 2), 0.75, 0, 0.09, 1.6, 0.09, iron)
        k.ball((s * w) / 2, 1.6, 0, 0.07, 0.07, 0.07, iron)
      }
      for (const y of [0.14, 0.7, 1.22]) k.box(0, y, 0, w - 0.1, 0.045, 0.03, iron)
      const n = 8
      for (let i = 0; i <= n; i++) {
        const u = (i / n - 0.5) * (w - 0.14)
        k.box(u, 0.72, 0, 0.018, 1.2, 0.018, iron)
        k.cyl(u, 1.38, 0, 0, 0.026, 0.12, iron, 4)
      }
      for (const s of [-1, 1])
        for (let i = 0; i < 8; i++) {
          const [p, q] = [i, i + 1].map((j): Vec2 => {
            const t = j * 0.62,
              r = 0.16 - j * 0.014
            return [s * (0.2 + r * Math.cos(t)), 1.36 + r * Math.sin(t)]
          })
          k.rod(p[0], p[1], 0.02, q[0], q[1], 0.02, 0.011, iron, 4)
        }
    })
    k.at(kiosk.at[0], 0, kiosk.at[1], kiosk.yaw, () => telephone(k))
    k.at(pillar[0], 0, pillar[1], kiosk.yaw, () => pillarBox(k))
    k.at(cabinet[0], 0, cabinet[1], kiosk.yaw, () => {
      k.box(0, 0.58, 0, 0.5, 1.2, 0.36, 'enamel:#35503f')
      k.box(0, 1.2, 0, 0.55, 0.05, 0.42, 'enamel:#2d4536')
      k.box(0, 0.62, 0.185, 0.42, 0.95, 0.012, 'enamel:#3d5a48')
    })
  })
  // Street name on the railings, read in the view of 28 April 2024.
  terrain(k, () => {
    const [a, b] = [rails[0][2], rails[0][1]],
      t = 0.62
    k.at(a[0] + (b[0] - a[0]) * t, 0, a[1] + (b[1] - a[1]) * t, yawOf(a, b), () => {
      k.box(0, 1.12, 0.05, 1.5, 0.2, 0.02, '#e9e8e2')
      k.sign(0, 1.12, 0.063, 1.46, 0.17, 'THOMPSON’S LANE', '#e9e8e2', '#26282a', 0, {
        border: false,
        height: 0.8,
        font: 'Georgia, serif',
        pixelsPerMetre: 600,
      })
    })
  })
  yield
  for (const [i, [x, z, yaw, w, d, h]] of tombs.entries())
    terrain(k, () => k.at(x, 0, z, yaw, () => (d > 0.3 ? tableTomb(k, w, d, h) : headstone(k, w, d, h, i))))
  terrain(k, () =>
    k.at(cross[0], 0, cross[1], 0.9, () => {
      k.box(0, 0.06, 0, 0.72, 0.28, 0.72, old)
      k.box(0, 0.28, 0, 0.46, 0.2, 0.46, old)
      k.box(0, 1.1, 0, 0.17, 1.6, 0.14, 'stone:#a09a8b')
      k.box(0, 1.5, 0, 0.66, 0.17, 0.138, 'stone:#a09a8b')
    })
  )
  yield
  // Ivy and self-sown shrubs along the walls and the railings.
  const wild: [number, number, number][] = [
    [14.7, -583.6, 0.9],
    [15.6, -590.4, 1.1],
    [21.5, -593, 1.3],
    [27.5, -594.6, 1.2],
    [40.6, -592, 1.4],
    [49.4, -590.8, 1.5],
    [57.6, -588.9, 1.4],
    [58.9, -584.4, 1.2],
    [55.4, -577.6, 1],
    [47.4, -567.9, 0.8],
    [41.2, -563.4, 0.7],
    [23.2, -580, 0.8],
  ]
  for (const [i, [x, z, size]] of wild.entries()) {
    shrub(k, x, z, size, ['#4c6b38', '#3f5a36', '#5f7d43'][i % 3])
    if (i % 3 === 2) yield
  }
}

export default { paint } satisfies Place
