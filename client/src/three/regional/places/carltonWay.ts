import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { along, pave, shrub } from '../placeParts'
import { strip } from '../ruralParts'
import { front, frontYaw, north, northYaw, board, rails } from './plans/carltonWay'

// Separate asphalt paths w126946615 and w137017659 wander away from the
// kerb. Stop the edge at Gilbert, the two service drives and Metcalfe.
const ribbon: NonNullable<Place['ribbon']> = (k, _f, i, section) => {
  const { d, half } = section
  strip(k, section, -half, half, 'asphalt:#ada9a4', -0.008)
  for (const side of [-1, 1]) {
    const edge = (l: number, r: number) => {
      strip(k, section, side * half, side * (half + 0.15), 'stone:#b4afa7', 0.004, l / d, r / d)
      strip(k, section, side * (half - 0.09), side * half, 'asphalt:#837b73', -0.001, l / d, r / d)
    }
    const left = side === -1
    if (i === 0) edge(5.3, left ? d : d - 2.4)
    else if (i === 1) edge(left ? 0 : 2.55, d)
    else if (i === 2 && left) {
      edge(0, 27.2)
      edge(31.97, d)
    } else if (i === 2) edge(0, d - 4.1)
    else edge(left ? 0 : 4.1, d - 3.9)
  }
}

const iron = 'enamel:#343433'
function balcony(k: Kit, l: number, r: number, y: number) {
  const w = r - l
  k.box((l + r) / 2, y - 0.08, 0.68, w, 0.16, 1.5, 'stone:#e1dfd7')
  k.box((l + r) / 2, y - 0.08, 1.44, w, 0.17, 0.04, 'enamel:#f2efe8')
  const rail = (span: number) => {
    for (const h of [0.11, 0.97]) k.box(0, y + h, 0, span, 0.035, 0.036, iron)
    const n = Math.round(span / 0.17)
    for (let i = 0; i <= n; i++) k.box((i / n - 0.5) * span, y + 0.49, 0, 0.018, 0.98, 0.018, iron)
  }
  k.at((l + r) / 2, 0, 1.34, 0, () => rail(w - 0.17))
  for (const x of [l + 0.085, r - 0.085]) k.at(x, 0, 0.67, Math.PI / 2, () => rail(1.34))
}

// The smaller block has an independent, glazed lean-to and dark posts.
// Leave both public approach paths and the first door's concrete apron open.
function canopy(k: Kit) {
  const paint = 'enamel:#674b3e',
    rise = 1.24,
    run = 1.93
  const pitch = Math.atan2(rise, run),
    span = Math.hypot(run, rise)
  const [x, z] = north(5.6, 0)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, northYaw, () => {
      for (const u of [-1.15, 1.15]) k.box(u, 1.06, 1.91, 0.1, 2.43, 0.1, paint)
      k.box(0, 2.24, 1.91, 2.47, 0.12, 0.11, paint)
      for (const u of [-1.15, 0, 1.15]) k.box(u, 2.91, run / 2, 0.06, 0.09, span, 'metal:#9d9f9c', pitch)
      for (const u of [-0.575, 0.575]) k.box(u, 2.91, run / 2, 1.1, 0.035, span, 'glass:#9d9079', pitch)
    })
  )
}

export default {
  ribbon,
  *paint(k) {
    // The service drive runs along the foot of the continuous garage row.
    pave(
      k,
      [
        [141.3, -1945.6],
        [117.9, -1906.2],
        [114.65, -1908.16],
        [137.98, -1946.06],
      ],
      -0.023,
      'asphalt:#9b9890'
    )
    pave(k, [front(5.8, 0), front(9.28, 0), front(9.28, 1.68), front(5.8, 1.68)], 0.006, 'stone:#c1bbb0')
    pave(
      k,
      [front(18.1, -0.2), front(23.67, -0.2), front(23.67, 1.57), front(18.1, 1.57)],
      0.006,
      'stone:#bcb8b2'
    )
    pave(k, [north(4.23, 0), north(6.95, 0), north(6.95, 2.1), north(4.23, 2.1)], 0.006, 'stone:#beb6a8')
    yield
    const [x, z] = front(13.95, -5.2)
    rigid(k, k.ground(x, z), () =>
      k.at(115.1, 0, -1939.9, frontYaw, () => {
        k.box(7.2, 2.56, 0.61, 3.23, 0.14, 1.41, 'stone:#ebe8dd')
        k.box(7.2, 2.56, 1.32, 3.23, 0.2, 0.05, 'enamel:#f2efe8')
        // Two columns of flat numbers beside the first entrance.
        for (const [i, label] of ['1 2', '3 4', '5 6'].entries())
          k.sign(5.5, 1.38 + i * 0.17, 0.025, 0.34, 0.17, label, '#f3efe4', '#302e2c')
        balcony(k, 14.77, 23.3, 2.74)
        balcony(k, 14.77, 20.23, 5.43)
      })
    )
    canopy(k)
    yield
    for (const line of rails) {
      along(k, line, 2.1, (w, _, last) => {
        for (const h of [0.1, 0.624]) k.box(0, h, 0, w, 0.026, 0.022, iron)
        const n = Math.round(w / 0.15)
        for (let i = 0; i < n; i++) k.box((i / n - 0.5) * w, 0.32, 0, i ? 0.014 : 0.041, 0.8, 0.02, iron)
        if (last) k.box(w / 2, 0.32, 0, 0.04, 0.8, 0.04, iron)
      })
    }
    rigid(k, k.ground(...board), () =>
      k.at(board[0], 0, board[1], frontYaw, () => {
        for (const u of [-0.7, 0.7]) k.box(u, 0.37, 0, 0.06, 0.98, 0.07, iron)
        k.box(0, 0.74, 0, 1.37, 0.25, 0.056, iron)
        k.sign(0, 0.74, 0.032, 1.33, 0.21, 'CARLTON COURT', '#e5dfd2', '#282a27')
      })
    )
    yield
    // Narrow beds stop short of the dogleg paths to the entrance doors.
    for (const [u, v, size] of [
      [0.78, 0.73, 1.08],
      [1.47, 0.91, 0.97],
      [2.09, 0.69, 1.05],
      [2.83, 0.81, 0.83],
      [3.36, 0.75, 1.09],
      [4.06, 0.81, 1.2],
      [4.75, 0.79, 0.85],
      [1.33, 1.48, 0.58],
      [2.26, 1.36, 0.71],
      [3.52, 1.38, 0.72],
      [10.29, 0.7, 0.81],
      [10.92, 0.56, 0.74],
      [11.59, 0.71, 0.92],
      [12.44, 0.73, 0.93],
      [13.32, 0.66, 0.68],
      [14.1, 0.52, 0.73],
      [26.3, 0.47, 0.65],
    ])
      shrub(k, ...front(u, v), size, size > 0.8 ? '#5c793b' : '#7d9145')
  },
} satisfies Place
