import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { yawOf } from '../streetPlan'
import { dressing } from './chapelCourtStone'
import { bollard, court, drive, holly, lawn, leaves, pier, piers, runs, wall } from './mastersLodgePlan'
import { maufeBrick } from './maufe'
import { paveWay } from './quaysideParts'
import { both } from './selwynStone'
import { along } from './wallFrame'

// Gate, boundary wall, drive and entrance court of the Master's Lodge.
// https://www.geograph.org.uk/photo/5224414 (18 June 2016)
// https://www.geograph.org.uk/photo/5712009 (12 November 2017)
// https://www.geograph.org.uk/photo/3977499 (15 March 2014)
// Trees and a bus shelter hide most of the wall along Bridge Street, so its
// pattern repeats what stands beside the gate. Only the part of the court that
// shows through the gate is known: the rest follows the map.
const iron = 'enamel:#23282a',
  gravel = 'gravel:#8a7358',
  kerb = 'stone:#a8a498',
  notice = '#b7352f',
  grass = 'grass:#78a556'

function ground(k: Kit, ring: Vec2[], y: number, tint: string) {
  const area = ring.reduce((sum, [x, z], i) => {
    const [u, v] = ring[(i + 1) % ring.length]
    return sum + z * u - x * v
  }, 0)
  k.convexGround(area > 0 ? ring : ring.slice().reverse(), y, tint)
}

function wallRun(k: Kit, line: Vec2[]) {
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]],
      w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      n = Math.max(1, Math.round(w / 6))
    for (let j = 0; j < n; j++) {
      const at = (t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t],
        [c, d] = [at(j / n), at((j + 1) / n)],
        level = terrainHeight((c[0] + d[0]) / 2, (c[1] + d[1]) / 2)
      rigid(k, level, () =>
        along(k, c, d, (run) => {
          const { thick, height, coping } = wall
          k.box(run / 2, (height - 0.5) / 2, 0, run + 0.02, height + 0.5, thick, maufeBrick)
          k.box(run / 2, 0.16, 0, run + 0.02, 0.5, thick + 0.1, maufeBrick)
          k.box(run / 2, height - 0.12, 0, run + 0.02, 0.07, thick + 0.05, maufeBrick)
          k.box(run / 2, height + coping / 2, 0, run + 0.02, coping, thick + 0.12, 'stone:#9c968a')
        })
      )
    }
  }
}

function gatePier(k: Kit, [x, z]: Vec2, yaw: number) {
  const { size, height } = pier
  rigid(k, terrainHeight(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      k.box(0, (height - 0.62) / 2, 0, size, height + 0.38, size, maufeBrick)
      k.box(0, 0.1, 0, size + 0.1, 0.5, size + 0.1, maufeBrick)
      for (const [y, o] of [
        [height - 0.21, 0.05],
        [height - 0.13, 0.1],
      ])
        k.box(0, y, 0, size + o, 0.08, size + o, maufeBrick)
      k.box(0, height - 0.04, 0, size + 0.16, 0.1, size + 0.16, 'stone:#9c968a')
      // A bulkhead lamp above a red enamelled notice, whose wording is left out.
      k.box(0, 1.98, size / 2 + 0.05, 0.24, 0.19, 0.1, iron)
      k.box(0, 1.97, size / 2 + 0.105, 0.17, 0.12, 0.02, 'light:#efe6c8')
      k.box(0, 1.62, size / 2 + 0.015, 0.36, 0.28, 0.02, notice)
      for (const y of [1.55, 1.62, 1.69]) k.box(0, y, size / 2 + 0.027, 0.24, 0.018, 0.004, '#efe0d8')
    })
  )
}

/** One leaf of the iron gates: bars, a row of rings and short dog bars below. */
function gateLeaf(k: Kit, a: Vec2, b: Vec2) {
  rigid(k, terrainHeight(...a), () =>
    along(k, a, b, (w) => {
      for (const x of [0.03, w - 0.03]) k.box(x, 1.07, 0, 0.055, 2.06, 0.055, iron)
      for (const y of [0.14, 0.62, 0.8, 2.02]) k.box(w / 2, y, 0, w, 0.045, 0.05, iron)
      const n = 11
      for (let i = 1; i < n; i++) {
        const x = (w * i) / n
        k.box(x, 1.09, 0, 0.02, 2, 0.02, iron)
        k.box(x + w / n / 2, 0.36, 0, 0.016, 0.62, 0.016, iron)
      }
      for (let i = 0; i < 3; i++) {
        const x = (w * (i + 0.5)) / 3
        for (const s of both) k.cyl(x, 0.71, s * 0.022, 0.075, 0.075, 0.016, '#d9d6cb', 12, Math.PI / 2)
      }
    })
  )
}

export function lodgeGrounds(k: Kit) {
  if (k.scope === 'building') return
  terrain(k, () => {
    ground(k, court, 0.02, gravel)
    ground(k, lawn, 0.045, grass)
    const { north, south } = drive
    for (let i = 1; i < north.length; i++)
      ground(k, [north[i - 1], north[i], south[i], south[i - 1]], 0.02, gravel)
  })
  // Flags from the pavement of Bridge Street up to the wall.
  const [first, last] = [runs[1][3], runs[2][1]]
  along(k, last, first, (w) => paveWay(k, 0, w, 0, 'flags:#c4bdb0', 4.2))
  // Stone kerbs along the lawns.
  for (const line of [...Object.values(drive), [...lawn, lawn[0]]])
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]]
      rigid(k, terrainHeight((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), () =>
        along(k, a, b, (w) => k.box(w / 2, 0.01, 0, w + 0.12, 0.2, line.length > 8 ? 0.16 : 0.32, kerb))
      )
    }
  for (const run of runs) wallRun(k, run)
  const yaw = yawOf(piers[0], piers[1])
  for (const p of piers) gatePier(k, p, yaw)
  for (const [p, q] of leaves) gateLeaf(k, p, q)
  rigid(k, terrainHeight(...bollard), () => {
    k.cyl(bollard[0], 0.5, bollard[1], 0.07, 0.07, 1.05, iron, 10)
    k.box(bollard[0], 0.92, bollard[1], 0.15, 0.1, 0.15, dressing)
  })
  // A tall holly before the gable and hydrangeas under the windows.
  const shrub = ([x, z]: Vec2, w: number, h: number, color: string, seed: number) =>
    rigid(k, terrainHeight(x, z), () =>
      leafyShrub(k, [x, 0, z], w, h, foliage(color), { seed, cards: Math.round(70 + 60 * w) })
    )
  shrub(holly[0], holly[1], holly[2], '#35502a', 3)
  const from: Vec2 = [-33.6, -564.2],
    to: Vec2 = [-71, -583.9],
    run = Math.hypot(to[0] - from[0], to[1] - from[1]),
    [u, v] = [(to[0] - from[0]) / run, (to[1] - from[1]) / run]
  for (const [i, s] of [2.2, 3.7, 5.2, 6.7, 8.2, 9.7, 17.6, 19.2, 20.8, 22.4].entries()) {
    const out = 1.05
    shrub([from[0] + u * s - v * out, from[1] + v * s + u * out], 1.7, 0.86, i % 3 ? '#5f8a35' : '#6c9440', i)
  }
}
