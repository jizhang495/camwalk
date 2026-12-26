import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { bay, block, flue, hole, pergola, solar, terrace } from './janesCourt'
import { onFront } from './parkerParts'

// Janes Court along Seymour Street between the two finished blocks of flats: the corner flats
// with their high north end, and the houses 23 and 25 between two stores with roof terraces.
//
// North and west side of the high part with its solar panels, two small windows and grey frame:
// https://www.geograph.org.uk/photo/3835551 (3 February 2014).
// East side in a flat angle, with the frames of 23 and 25, their high windows and the lower wing of
// the corner flats: https://www.geograph.org.uk/photo/3835545 (3 February 2014).
// Eaves and ridges: Environment Agency height survey flown on 11 December 2019.
// Estimated: the order of the windows on the east side beyond the frames, both garden sides, the
// doors to the inner lawn and the pergola of the northern terrace, which follows the southern one.

/** Corner flats: three storeys, higher at the north end, and the stores south of them. */
export function janesCornerFlats(k: Kit, site: Feature) {
  // The high part, seen from the north. Its sides are not square to the front.
  onFront(k, site, 8, (_, base) => {
    const slopes = block(k, base, {
      box: [0, 9.8, 0, -10.6],
      run: 'deep',
      lean: 0.045,
      eaves: [10, 10],
      ridge: 11.55,
      holes: {
        front: [
          hole('glazed', 2.9, 1.95, 0.06, 2.42),
          hole('tall', 7.35, 0.95, 0.12, 2.42),
          hole('tall', 7.35, 0.95, 3.16, 5.32),
          hole('tall', 7.35, 0.95, 6.08, 8.27),
        ],
        right: [hole('small', 1.4, 0.78, 4.42, 5.2), hole('small', 1.4, 0.78, 7.4, 8.18)],
        left: [1.7, 4.6, 7.6].flatMap((x) => [
          hole('small', x, 1.02, 1.06, 2.42),
          hole('tall', x, 1.02, 3.16, 5.32),
          hole('tall', x, 1.02, 6.08, 8.27),
        ]),
      },
      boxes: [{ side: 'front', x: 2.9, w: 2.65, low: 2.72, top: 8.72, style: 'rails' }],
      pipes: [
        ['right', 0.35],
        ['left', 0.3],
      ],
    })!
    const [, west] = slopes
    solar(k, west, [0.08, 0.86, 0.28, 0.9], 6, 2)
    flue(k, 4.4, 11.4, -2.4)
    flue(k, 5.3, 11.4, -6.4)
  })
  // The lower wing bends by a few degrees where it meets the high part.
  onFront(k, site, 5, (_, base) => {
    block(k, base, {
      box: [-0.02, 6.1, 0, -8.3],
      eaves: [8.2, 8.25],
      ridge: 9.6,
      at: 0.46,
      skip: ['left', 'right'],
      holes: { front: bay(3.4, 3) },
    })
  })
  onFront(k, site, 4, (_, base) => {
    block(k, base, {
      box: [0, 10.35, 0, -8.65],
      eaves: [8.2, 8.25],
      ridge: 9.6,
      at: 0.46,
      skip: ['right'],
      holes: {
        front: [...bay(1.6, 3), ...bay(4.1, 3), ...bay(7.9, 3)],
        rear: [...bay(1.9, 3), ...bay(4.4, 3)],
      },
      pipes: [
        ['front', 0.25],
        ['front', 10],
        ['rear', 0.5],
      ],
    })
    // Stair and hall towards the lawn.
    block(k, base, {
      box: [0.95, 4.5, -8.6, -9.8],
      eaves: [8.2, 8.05],
      ridge: 8.24,
      at: 0.05,
      skip: ['front'],
      holes: {
        rear: [
          hole('glazed', 1.8, 1.9, 0.08, 2.42),
          hole('pair', 1.8, 1.6, 3.3, 5.18),
          hole('pair', 1.8, 1.6, 6, 7.6),
        ],
      },
    })
    flue(k, 3.2, 9.5, -5)
    terrace(k, base, [-4.9, 0, -0.95, -8.72], 4.2, {
      front: [hole('plank', 1.7, 1.22, 0.03, 2.43), hole('plank', 3.2, 1.2, 0.03, 2.43)],
      rear: [hole('plank', 1.4, 1, 0.03, 2.2), hole('small', 3.2, 1, 1.3, 2.42)],
    })
    pergola(k, -4.65, -0.2, -1.6, -5.6, 3.05, 5.1)
  })
  return true
}

/** 25 at the south end and 23 beside it, one the mirror of the other. */
export function janesPair(k: Kit, site: Feature) {
  const south = site.id === 'w245291296'
  onFront(k, site, 0, (w, base, grade) => {
    const x = (v: number) => (south ? v : w - v)
    block(k, base, {
      box: [0, w, 0, -9.62],
      eaves: [7.4, 7.35],
      ridge: 9.1,
      at: 0.52,
      skip: [south ? 'right' : 'left'],
      holes: {
        front: [
          hole('plank', x(1.5), 1.02, grade(x(1.5), 0.3) + 0.02, 2.3),
          hole('glazed', x(4.35), 1.9, 0.1, 2.42),
          hole('tall', x(1.5), 1, 3.16, 5.18),
          hole('small', x(1.5), 1, 5.8, 7.2),
        ],
        rear: [
          hole('glazed', w / 2, 2.2, 0.08, 2.42),
          hole('pair', w / 2 - 1.3, 1.4, 3.3, 5.05),
          hole('pair', w / 2 + 1.4, 1.4, 3.3, 5.05),
          hole('pair', w / 2, 1.8, 5.8, 7.05),
        ],
      },
      boxes: [{ side: 'front', x: x(4.35), w: 2.7, low: 2.72, top: 8.5, style: 'rails' }],
      pipes: [
        ['front', x(0.24)],
        ['front', x(2.55)],
        ['rear', south ? w - 0.3 : 0.3],
      ],
    })
    flue(k, x(4), 9, -6)
    // Lamp beside the door.
    k.box(x(2.24), 2.05, 0.05, 0.14, 0.22, 0.1, '#dcdcd4')
  })
  return true
}
