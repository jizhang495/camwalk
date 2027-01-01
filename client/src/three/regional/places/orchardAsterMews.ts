import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { coat, panel, shaded } from '../homeFinish'
import { buff, casement, glassCanopy } from '../orchardAsterParts'
import { garage, garageDoor, pipe, slate } from '../orchardFacades'
import { verge } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { pitched, sheet, walls, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import { clearance, drive, garden } from './plans/orchardAsterMews'

const chalk = coat('render:#eee8e2')
const lower = coat('brick:#984d37')
const boards = 'enamel:#e9e9dd'
const zinc = 'metal:#777169'

function bay(k: Kit, x: number, tall: boolean) {
  const w = tall ? 2.622 : 2.433,
    h = tall ? 5.375 : 2.697
  k.box(x, 0.382, 0.162, w, 1.143, 0.622, lower.tint)
  k.box(x, (h + 0.948) / 2, 0.163, w, h - 0.948, 0.612, boards)
  for (let y = 1.073; y < h; y += 0.185) k.box(x, y, 0.481, w, 0.018, 0.021, '#ada59c')
  k.box(x, h, 0.197, w + 0.156, 0.108, 0.842, zinc)
  k.at(0, 0, 0.496, 0, () => {
    casement(k, x, 1.604, 1.041, 1.217)
    if (tall) casement(k, x, 4.133, 1.077, 1.223)
  })
}

// The clay slope falls over a small return at the rear. Across the
// narrower part of the house the return wall reaches further up the roof.
function four(k: Kit, site: Feature) {
  const h = 5.414,
    ridge = 7.967,
    depth = 9.367
  const tiles = coat('plain:#964636')
  walls(k, site, h, ({ w }, base, i) => {
    if (i === 4) return
    panel(k, -w / 2, w / 2, base, i === 5 ? 6.623 : h, 0, chalk)
    if (i === 0) {
      sheet(
        k,
        [
          [-w / 2, h, 0],
          [w / 2, h, 0],
          [-w / 2, 6.623, 0],
        ],
        chalk.tint
      )
    }
    if (i === 5) {
      for (const y of [1.35, 4.137]) for (const x of [-1.572, 1.435]) casement(k, x, y, 1.277, 1.236)
      return
    }
    k.at(-w / 2, 0, 0, 0, () => {
      if (i === 2) {
        bay(k, 4.284, false)
        casement(k, 2.977, 4.131, 0.741, 1.291, 1)
        casement(k, 5.937, 4.131, 0.748, 1.292, 1)
        return
      }
      if (i !== 3) return
      k.at(w / 2, 0, -depth / 2, 0, () =>
        pitched(k, {
          w: w / 2,
          d: depth / 2,
          eaves: h,
          ridge,
          finish: tiles.tint,
          wall: chalk.tint,
          verge: 0.048,
          over: 0.144,
          trim: boards,
        })
      )
      verge(k, 0.147, depth, h, ridge)
      for (const y of [1.415, 4.203]) {
        casement(k, 1.843, y, 1.114, 1.267)
        casement(k, 6.095, y, 1.039, y < 2 ? 1.086 : 1.243)
      }
      casement(k, 3.863, 4.617, 0.443, 0.623, 1)
      casement(k, 4.814, 1.817, 0.421, 0.564, 1)
      glassCanopy(k, 3.82, '#eaeae2')
      k.box(5.358, 0.853, 0.061, 0.359, 0.594, 0.149, boards)
      bay(k, 8.637, true)
      pipe(k, 0.363, h)
      pipe(k, 7.276, h)
    })
  })
}

// Keep the whole mapped length of the service lane clear to the garages.
// The two walls of the passage and the underside meet the upper storey
// at the same height as its collision surface.
function six(k: Kit, site: Feature) {
  const low = 5.422
  for (const ring of [drive.left, drive.right]) {
    walls(
      k,
      site,
      clearance,
      ({ w }, base, i) => {
        const interior = ring === drive.left ? i === 1 : i === 3
        panel(k, -w / 2, w / 2, base, clearance, 0, interior ? shaded(buff, 0.751) : buff)
        if (i !== 0) return
        if (ring === drive.left) garageDoor(k, 0, 1.479)
        else {
          glassCanopy(k, -1.431, '#444b45')
          casement(k, 1.221, 1.347, 1.477, 1.188, 2, 'both')
        }
      },
      ring
    )
  }
  sheet(k, drive.upper.map(([x, z]): P3 => [x, clearance, z]).reverse(), '#726655')
  walls(
    k,
    site,
    low,
    ({ w }, _, i) => {
      panel(k, -w / 2, w / 2, clearance, low, 0, i === 0 ? chalk : buff)
      if (i === 0 || i === 2)
        for (const f of [0.135, 0.357, 0.648, 0.844]) casement(k, w * (f - 0.5), 4.113, 1.116, 1.209)
      if (i !== 0) return
      k.at(0, 0, -3.577, 0, () =>
        pitched(k, {
          w: w / 2,
          d: 3.577,
          eaves: low,
          ridge: 7.328,
          finish: slate,
          wall: buff.tint,
          over: 0.147,
          verge: 0.044,
        })
      )
      k.box(4.074 - w / 2, clearance + 0.119, 0.042, 4.309, 0.237, 0.143, 'castConcrete:#cab78e')
      for (const s of [-1, 1]) pipe(k, s * (w / 2 - 0.121), low)
    },
    drive.upper
  )
}

export default {
  homes: {
    w262596838: four,
    w262596736: six,
    w262596744: (k, s) => garage(k, s, 2, 2, false),
    w262596794: (k, s) => garage(k, s, 0, 1, false),
  },
  *paint(k) {
    yield* paintYard(k, garden)
  },
} satisfies Place
