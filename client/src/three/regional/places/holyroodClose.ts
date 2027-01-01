import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { homePlans, toWorld } from '../homePlan'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { paintYard } from '../yardParts'
import { drive as forecourt } from './plans/holyroodClose'

// The last few drives turn off the short arm of w4076122, at an
// angle to the main street. Widths and finishes are estimates. The
// planning reports show shared approaches beside Nos. 7 and 9.
// https://democracy.cambridge.gov.uk/Data/Planning/20030122/Agenda/C021115FP%209%20Holyrood%20Close.pdf
// https://democracy.cambridge.gov.uk/documents/g2396/Public%20reports%20pack%2006th-Mar-2014%2019.00%20West%20Central%20Area%20Committee.pdf?T=10#page=31
function access(k: Kit, id: string) {
  const { frame } = homePlans.get(id)![0]
  return (points: Vec2[], finish = 'asphalt:#bdb4a4', h = 0.021) =>
    pave(
      k,
      points.map((p) => toWorld(frame, p)),
      h,
      finish
    )
}

function sharedDrives(k: Kit) {
  // In the frame of No. 7. The turning head is to the right.
  const end = access(k, 'w190442442')
  end(
    [
      [0.21, -14.18],
      [8.32, -14.18],
      [9.58, -11.46],
      [0.21, -11.46],
    ],
    'herringbone:#ad8272'
  )
  // The garage along the common boundary has a separate entrance.
  end(
    [
      [-6.61, -10.97],
      [0.57, -10.97],
      [0.57, -11.51],
      [3.07, -11.51],
      [3.07, -8.57],
      [-6.61, -8.57],
    ],
    'asphalt:#bdb4a4',
    0.018
  )
  end(
    [
      [-6.12, -8.63],
      [12.01, -8.63],
      [13.26, -5.17],
      [-1.21, -5.17],
      [-1.21, -1.68],
      [1.55, -1.68],
      [1.55, -0.04],
      [-6.12, -0.04],
    ],
    'herringbone:#b5937c'
  )
  end(
    [
      [11.54, -8.47],
      [13.39, -8.75],
      [16.14, -6.44],
      [16.14, 10.51],
      [13.36, 10.51],
      [13.36, -0.08],
      [11.54, -0.08],
    ],
    'asphalt:#b6a995',
    0.026
  )
  // The garage drives of Nos. 3 and 5 continue beyond their gables.
  access(
    k,
    'w190442444'
  )([
    [-2.53, 8.79],
    [-0.08, 8.79],
    [-0.19, 12.78],
    [-2.89, 12.78],
  ])
  access(k, 'w190442443')(
    [
      [-2.57, 9.49],
      [-0.08, 9.49],
      [-0.21, 12.71],
      [-3.09, 12.71],
    ],
    'asphalt:#b7ab94'
  )

  // No. 9 and the larger bungalow behind it share the west opening.
  const west = access(k, 'w163036884')
  west(
    [
      [-2.52, -15.71],
      [0.44, -13.17],
      [0.44, -7.88],
      [8.39, -7.88],
      [8.39, -5.74],
      [0.44, -5.74],
      [0.44, -4.61],
      [8.18, -4.61],
      [8.18, -0.04],
      [6.73, -0.04],
      [6.73, -1.47],
      [-2.52, -1.47],
    ],
    'herringbone:#ae8a74'
  )
}

// The letting photograph shows a slab path beside parallel concrete
// strips and a low lilac hedge by the short timber fence. Placement on
// the west pair is approximate.
// https://www.onthemarket.com/details/17484141/
function lavender(k: Kit) {
  const id = 'w190442441'
  const { frame } = homePlans.get(id)![0]
  const drive = access(k, id)
  for (const x of [6.78, 8.21])
    drive([
      [x, -12.55],
      [x + 1.18, -12.55],
      [x + 1.41, 9.92],
      [x, 9.92],
    ])
  drive(
    [
      [5.81, -10.47],
      [6.78, -11.35],
      [6.78, 0],
      [5.81, 0],
    ],
    'asphalt:#a49f93'
  )
  for (let i = 1; i <= 11; i++) {
    const v = -0.96 * i
    drive(
      [
        [5.84, v],
        [6.76, v],
        [6.76, v + 0.019],
        [5.84, v + 0.019],
      ],
      '#746f5b',
      0.025
    )
  }
  for (const [u, v, w, h] of [
    [1.24, -0.34, 0.92, 0.58],
    [1.97, -0.41, 1.11, 0.59],
    [2.89, -0.36, 1.36, 0.66],
    [0.12, -2.84, 1.59, 1.33],
    [0.29, -3.79, 1.84, 1.32],
    [-0.62, -3.93, 2.01, 1.54],
    [10.16, 4.68, 1.03, 2.11],
    [10.34, 5.64, 1.21, 2.29],
    [10.09, 6.48, 1.56, 1.98],
  ]) {
    const [x, z] = toWorld(frame, [u, v])
    const seed = Math.round(u * 71)
    rigid(k, k.ground(x, z), () => {
      leafyShrub(k, [x, 0, z], w, h, foliage(h < 0.8 ? '#67704d' : '#465f3b'), {
        seed,
        cards: h < 0.8 ? 32 : 76,
      })
      if (h < 1.7)
        for (let n = 0; n < 8; n++) {
          const a = seed + 2.4 * n
          const spread = 0.27 * w * (n % 2 ? 1 : 0.5)
          clump(
            k,
            [x + spread * Math.cos(a), h * (n % 2 ? 0.64 : 0.78), z + spread * Math.sin(a)],
            h * 0.22,
            w * 0.21,
            h < 0.8 ? '#9786a5' : '#873965',
            { seed: seed + n, cards: 3, spikes: true }
          )
        }
    })
  }
}

export default {
  *paint(k) {
    sharedDrives(k)
    yield
    lavender(k)
    yield* paintYard(k, forecourt)
  },
} satisfies Place
