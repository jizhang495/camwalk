import type { Feature } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { coat, panel, shaded } from '../homeFinish'
import { casement } from '../orchardAsterParts'
import { door, garageDoor, pipe } from '../orchardFacades'
import { blue, chalk, entrance, keyed, red, slate, stock } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { pitched, sheet, walls, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import { drives, ground, limit, posts } from './plans/orchardSweetpeaBridge'

// The two rectangular brick heads at 36 stand above the adjacent eaves.
// Short metal cheeks close the gap back to the lower pitched roof.
function parapet(k: Kit, x: number, w: number) {
  k.box(x, 5.546, -0.423, w, 0.959, 1.017, red.tint)
  k.box(x, 6.011, -0.497, w + 0.106, 0.087, 1.259, 'metal:#535456')
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.047), 5.681, -0.441, 0.096, 0.633, 0.939, 'metal:#686767')
    k.at(0, 0, 0.087, 0, () => casement(k, x + s * (w / 2 - 0.854), 4.796, 1.158, 1.511))
  }
}

function hazard(k: Kit) {
  k.box(3.261, 2.538, 0.034, 1.334, 0.123, 0.058, '#ebc93f')
  for (const s of [-1, 1])
    for (let i = 0; i < 3; i++)
      k.box(3.261 + s * (0.599 - 0.073 * i), 2.538, 0.067, 0.033, 0.137, 0.016, '#222421', 0, 0, s * 0.676)
}

function overway(k: Kit, site: Feature) {
  const west = site.id === 'w262427078'
  const drive = drives[site.id as keyof typeof drives]
  const brick = west ? red : stock
  const lower = west ? chalk : blue
  const low = west ? 5.477 : 5.597,
    high = west ? 7.189 : 8.269
  const d = west ? 6.878 : 6.721
  for (const ring of [drive.left, drive.right]) {
    walls(
      k,
      site,
      limit,
      ({ w }, base, edge) => {
        const inside = ring === drive.left ? edge === 1 : edge === 3
        const face = inside ? shaded(brick, 0.68) : edge === 0 ? lower : brick
        panel(k, -w / 2, w / 2, base, limit, 0, face)
        if (inside) k.box(0, 0.091, 0.017, w, 0.183, 0.064, '#655951')
        if (edge !== 0) return
        if (west && w > 3) {
          k.at(-w / 2, 0, 0, 0, () => {
            door(k, 1.023, '#394748', 'single', false)
            garageDoor(k, 3.897, 2.63)
            pipe(k, 2.117, low)
          })
        }
        if (!west) {
          if (ring === drive.left) entrance(k, 0, '#315787', 1.762)
          else keyed(k, 0.097, 1.394)
        }
      },
      ring
    )
  }
  sheet(k, drive.upper.map(([x, z]): P3 => [x, limit, z]).reverse(), '#82786a')
  for (const t of [0.411, d - 0.423]) {
    const [x, z] = drive.upper[0],
      [a, b] = drive.upper[1]
    k.at(x, 0, z, Math.atan2(z - b, a - x), () =>
      k.box(west ? 3.235 : 3.811, limit + 0.032, -t, 0.413, 0.093, 0.213, '#e0d8c5')
    )
  }
  walls(
    k,
    site,
    low,
    ({ w }, _, edge) => {
      const base = edge === 0 ? 2.915 : limit
      if (edge === 0) panel(k, -w / 2, w / 2, limit, base, 0, lower)
      panel(k, -w / 2, w / 2, base, low, 0, brick)
      if (edge === 2) {
        for (let j = 0; j < 3; j++) casement(k, (w * (j - 1)) / 3, 4.076, 1.259, 1.224)
        return
      }
      if (edge !== 0) return
      k.at(0, 0, -d / 2, 0, () =>
        pitched(k, {
          w: w / 2,
          d: d / 2,
          eaves: low,
          ridge: high,
          finish: west ? coat('plain:#624c46').tint : slate,
          trim: '#e8dccb',
          wall: brick.tint,
          verge: 0.048,
          over: 0.151,
        })
      )
      k.at(-w / 2, 0, 0, 0, () => {
        if (west) {
          hazard(k)
          parapet(k, 3.339, 3.646)
          parapet(k, 9.945, 3.965)
          pipe(k, 0.371, low)
        } else {
          keyed(k, 2.826, 4.276, 1.426, 1.152)
          keyed(k, 7.515, 4.286, 1.336, 1.174)
          k.box(3.805, limit + 0.134, 0.037, 4.298, 0.265, 0.149, 'castConcrete:#c2a97e')
        }
        pipe(k, w - 0.138, low)
      })
    },
    drive.upper
  )
}

function lowWing(k: Kit, site: Feature) {
  walls(k, site, 2.791, ({ w }, base, i) => {
    panel(k, -w / 2, w / 2, base, 2.791, 0, red)
    if (i !== 1) return
    k.at(0, 0, -2.714, 0, () =>
      pitched(k, {
        w: w / 2,
        d: 2.714,
        eaves: 2.791,
        ridge: 5.418,
        finish: slate,
        wall: red.tint,
        hips: [0, 2.716],
        over: 0.143,
      })
    )
    pipe(k, 0.235 - w / 2, 2.752)
  })
}

export default {
  homes: { w262427078: overway, w262596726: overway, w869928293: lowWing },
  *paint(k) {
    yield* paintYard(k, ground)
    terrain(k, () => {
      for (const [x, z] of posts) {
        k.rod(x, -0.092, z, x, 0.969, z, 0.059, 'metal:#2b3a3a', 8)
        k.rod(x, 0.942, z, x, 0.993, z, 0.078, 'metal:#1e2d2e', 8)
      }
    })
  },
} satisfies Place
