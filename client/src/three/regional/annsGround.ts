import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import {
  beds,
  carFence,
  carHedge,
  gateLeaves,
  gatePiers,
  loggiaBack,
  library,
  pierSize,
  rail,
  railHigh,
  shrubs,
  streetHedge,
} from './annsLibraryPlan'
import { bars, brick } from './annsLibrary'
import { clippedHedge } from './clippedHedge'
import { clump, foliage } from '../plants'
import { along, boardFence, hedge } from './placeParts'
import { bush, featherGrass, leaves } from './rayDolbyPlants'
import { thicket } from './ruralParts'

// Ground of Ann's Court: the gate and railings on Grange Road, the hedges, the
// paving round the library, the beds and the clipped shrubs. The gate follows
// https://www.geograph.org.uk/photo/5426555 (10 June 2017, three brick piers)
// and https://www.geograph.org.uk/photo/8347356 (14 June 2026, railings and
// hedge in front of the library). The beds and paving were seen from the air on
// https://www.sel.cam.ac.uk/alumni/anns-court-north (2025).
const paving = 'flags:#b3a78f',
  stone = 'portland:#e3dccd',
  iron = 'enamel:#1f2322'

/** Repeatable scatter, so a reloaded district looks the same. */
const chance = (a: number, b: number) => {
  const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453
  return v - Math.floor(v)
}

function gate(k: Kit) {
  gatePiers.forEach(([x, z], i) =>
    rigid(k, k.ground(x, z), () => {
      const s = pierSize
      k.box(x, 1.12, z, s, 2.5, s, brick)
      k.box(x, 0.12, z, s + 0.1, 0.34, s + 0.1, brick)
      k.box(x, 2.38, z, s + 0.06, 0.07, s + 0.06, stone)
      k.box(x, 2.46, z, s + 0.18, 0.1, s + 0.18, stone)
      k.box(x, 2.55, z, s + 0.04, 0.09, s + 0.04, stone)
      // Glazed notice case on the north pier. Its text is too small to read.
      if (!i) {
        const face = x - s / 2
        k.box(face - 0.03, 1.5, z, 0.06, 0.62, 0.5, iron)
        k.box(face - 0.063, 1.5, z, 0.008, 0.5, 0.38, 'matte:#e5eddd')
        k.box(face - 0.07, 1.635, z, 0.008, 0.145, 0.327, 'matte:#637663')
        for (const y of [1.39, 1.46, 1.49]) k.box(face - 0.07, y, z, 0.008, 0.014, 0.285, 'matte:#778176')
      }
    })
  )
  for (const { hinge, yaw, w, h } of gateLeaves)
    rigid(k, k.ground(...hinge), () =>
      k.at(hinge[0], 0, hinge[1], yaw, () => {
        bars(k, w, 0.08, h, 0.12)
        k.box(w / 2, h * 0.52, 0, w, 0.04, 0.03, iron)
        for (const x of [0, w]) k.box(x, h / 2, 0, 0.05, h, 0.05, iron)
      })
    )
}

function railings(k: Kit) {
  along(k, rail, 2.7, (size, _, last) => {
    k.at(-size / 2, 0, 0, 0, () => bars(k, size, 0.06, railHigh, 0.135))
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) {
      k.box(x, railHigh / 2, 0, 0.05, railHigh + 0.16, 0.05, iron)
      k.ball(x, railHigh + 0.11, 0, 0.04, 0.045, 0.04, iron)
    }
  })
  // The June view shows leafy sprays between the bars along the library,
  // with a low patch beside the gate. Run north to south so the shoots face
  // the street. Allow for the rounded ends before the pier and the tall cut.
  const [a, b, c, ...rest] = streetHedge
  const nearPier = (t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  const trim = { core: ['#a7b479', '#97a76c', '#a9b580'], rough: 0.06, sprays: 8, size: 0.39 }
  thicket(k, [nearPier(0.25), nearPier(0.06)], 0.68, 0.49, trim)
  thicket(k, [c, b, nearPier(0.27)], 0.72, 1.42, trim)
  clippedHedge(k, [c, ...rest], 1.45, 0.8, '#91a970', 1.35)
  hedge(k, carHedge, 1.3, 0.7, '#6a8a4c')
  boardFence(k, carFence, 1.2, '#6a5344')
}

const sedge = foliage('#8a9a52'),
  salvia = ['#8577a6', '#9a8bb8', '#7f719f'],
  warm = ['#c4b078', '#b58f9c']
/** Perennials in drifts, after the summer planting in the photograph of June 2021. */
function planting(k: Kit) {
  for (const { ring, high, seed } of beds) {
    terrain(k, () => k.convexGround(ring, 0.035, 'aggregate:#6d5a48'))
    const [a, b, c, d] = ring,
      long = Math.hypot(b[0] - a[0], b[1] - a[1]),
      deep = Math.hypot(d[0] - a[0], d[1] - a[1]),
      nu = Math.round(long / 0.98),
      nv = Math.max(1, Math.round(deep / 0.98))
    for (let i = 0; i < nu; i++)
      for (let j = 0; j < nv; j++) {
        const n = i * 17 + j * 5 + seed,
          u = (i + 0.5 + 0.45 * (chance(n, 1) - 0.5)) / nu,
          v = (j + 0.5 + 0.45 * (chance(n, 2) - 0.5)) / nv
        const [x, z] = [0, 1].map(
          (m) => (1 - u) * (1 - v) * a[m] + u * (1 - v) * b[m] + u * v * c[m] + (1 - u) * v * d[m]
        )
        // Neighbours share a kind, so that drifts form.
        const kind = Math.floor(chance(Math.floor(i / 2.4), Math.floor(j / 2) + seed) * 6),
          size = 1.5 * high * (0.82 + 0.4 * chance(n, 3))
        rigid(k, k.ground(x, z), () => {
          // Fine flower spikes rise a little above the leaves.
          const spikes = (tints: string[]) => {
            for (let m = 0; m < 2; m++)
              clump(
                k,
                [x + 0.34 * (chance(n, 6 + m) - 0.5), 0.2 * size, z + 0.34 * (chance(n, 8 + m) - 0.5)],
                0.5 * size,
                0.34 * size,
                tints[(n + m) % tints.length],
                { seed: n + m, cards: 6, spikes: true }
              )
          }
          if (kind < 2) {
            bush(k, x, -0.02, z, size, n, kind ? leaves.sage : leaves.green)
            spikes(salvia)
          } else if (kind === 2) featherGrass(k, x, 0, z, 1.1 * size, n)
          else if (kind === 3) {
            bush(k, x, -0.02, z, size, n, sedge)
            spikes(warm)
          } else bush(k, x, -0.02, z, size * 1.12, n, kind === 4 ? leaves.green : leaves.dark)
        })
      }
  }
  shrubs.forEach(([x, z, r], i) =>
    rigid(k, k.ground(x, z), () => {
      bush(k, x, -0.03, z, 2.05 * r, i * 3, leaves.dark)
      bush(k, x + 0.1, 0.34 * r, z - 0.08, 1.5 * r, i * 3 + 1, leaves.dark)
    })
  )
}

/** Irregular stone paving of the forecourt, and in front of the loggia and the tower. */
function pavement(k: Kit) {
  terrain(k, () => {
    const slabs: Vec2[][] = [
      [
        [-821.2, 207.1],
        [-821.35, 212.6],
        [-809, 213.6],
        [-809, 206.4],
      ],
      [
        [-809, 206.4],
        [-809, 213.6],
        [-791.4, 214.5],
        [-791.2, 206.4],
      ],
      [
        [-796, 191.2],
        [-796, 206.5],
        [-791.2, 206.5],
        [-790.2, 191.2],
      ],
      [
        [-795, 182],
        [-795, 191.3],
        [-790.2, 191.3],
        [-789.5, 182.1],
      ],
    ]
    // Corner between the tower and the north gable.
    slabs.push([
      [-799.6, 180.9],
      [-799.6, 185],
      [-794.9, 185.3],
      [-794.9, 181.1],
    ])
    // South of the loggia, and between the gate piers and the pavement.
    slabs.push(
      [
        [-799.95, 202.5],
        [-799.95, 206.5],
        [-795.8, 206.5],
        [-795.8, 202.7],
      ],
      [
        [-822.3, 207.1],
        [-822.4, 212.6],
        [-821.3, 212.6],
        [-821.15, 207.1],
      ]
    )
    for (const ring of slabs) k.convexGround(ring, 0.024, paving)
    k.convexGround([loggiaBack, library[7], library[8], library[9]], 0.026, paving)
  })
}

export function annsGround(k: Kit) {
  pavement(k)
  gate(k)
  railings(k)
  planting(k)
}
