import type { Kit } from '../kit'
import { beam, prism, slope } from '../regional/conduitShell'
import type { P3 } from '../regional/placeParts'
import { unit163 } from '../regional/places/plans/scienceParkEastYard'
import { glazing } from './trinityCentreParts'
import { glazedEntrance } from './shopDisplays'
import { hall, kitchen } from './scienceParkEastService'
import { clear, silver } from './scienceParkOfficeParts'
import type { BuildingDetail } from './types'

const roof = 'ribbedMetal:#e9e9e5',
  brick = 'paintedStock:#9d9894:#c0bbb5:0.48'
const black = 'enamel:#222426',
  cap = 'metal:#969796',
  lining = 'render:#d9d7ce'

// The broad and narrow hips terminate below the short raised ridge.
// Heights reference the local foundation and TL4560 surface returns.
function hip(k: Kit, start: number, end: number) {
  const front = start - 8.43,
    back = end + 8.43
  const a: P3 = [0.249, 3.038, start],
    b: P3 = [20.534, 3.038, start],
    c: P3 = [20.534, 3.038, end],
    d: P3 = [0.249, 3.038, end]
  const top: P3 = [10.61, 5.321, front],
    tail: P3 = [10.61, 5.321, back]
  for (const ring of [
    [a, b, top],
    [b, c, tail, top],
    [c, d, tail],
    [d, a, top, tail],
  ]) {
    slope(k, ring, roof, 'ribbedMetal:#ede9df')
    beam(k, ring[0], ring[1], 0.104, 0.131, cap)
    beam(k, ring[0], ring[ring.length - 1], 0.097, 0.124, silver)
  }
  beam(k, top, tail, 0.108, 0.179, silver)
  for (const x of [0.293, 20.492]) {
    k.box(x < 5 ? 0.931 : 19.797, 2.922, (start + end) / 2, 1.529, 0.099, start - end, silver)
    k.box(x, 2.882, (start + end) / 2, 0.124, 0.259, start - end, silver)
    k.box(x, 2.771, (start + end) / 2, 0.159, 0.049, start - end, 'metal:#828482')
  }
  for (const z of [start, end]) {
    k.box(10.389, 2.874, z, 20.331, 0.272, 0.118, silver)
    k.box(10.315, 2.916, z + (z === start ? -0.436 : 0.436), 17.684, 0.114, 0.92, silver)
  }
}

type Opening = [left: number, right: number, panels: number, blind?: number]
function wall(k: Kit, width: number, openings: Opening[]) {
  k.box(width / 2, -0.238, 0, width, 0.627, 0.28, 'castConcrete:#686665')
  k.box(width / 2, 2.882, 0, width, 0.529, 0.279, lining)
  let from = 0
  const pier = (to: number) => {
    if (to > from) k.box((from + to) / 2, 1.355, 0, to - from, 2.57, 0.289, brick)
  }
  for (const [l, r, n, blind] of openings) {
    pier(l)
    const mid = (l + r) / 2
    k.at(l, 0.075, 0.034, 0, () => glazing(k, r - l, 2.561, n, clear, black))
    for (const y of [0.712, 1.353, 1.992]) k.box(mid, y, 0.067, r - l, 0.053, 0.083, black)
    if (blind) {
      k.box(mid, 2.571 - blind / 2, -0.143, r - l, blind, 0.021, '#9fa5a2')
      k.box(mid, 2.571 - blind, -0.141, r - l, 0.034, 0.051, cap)
    }
    from = r
  }
  pier(width)
}

function west(k: Kit, width: number, short: boolean) {
  const bays: Opening[] = short
    ? [
        [1.2, 6.515, 3],
        [8.77, 12.61, 2, 1.09],
        [13.686, 17.25, 2, 2.07],
      ]
    : [
        [1.615, 5.123, 2, 1.946],
        [6.493, 9.886, 2],
        [11.153, 18.967, 5, 0.537],
        [21.018, 24.921, 3, 1.24],
        [25.978, 29.281, 2],
        [30.541, 35.304, 3, 0.321],
        [36.24, 37.54, 1],
      ]
  wall(k, width, bays)
  for (let i = 0; i * 6.616 + 0.924 < width; i++) {
    const u = 0.924 + 6.616 * i
    k.box(u, 1.465, 0.661, 0.093, 2.949, 0.093, cap)
    k.box(u, 2.742, 0.694, 0.102, 0.089, 1.139, silver)
    if (i % 2 === 0) {
      k.cyl(u, 1.394, 0.823, 0.052, 0.052, 2.832, silver, 7)
      k.box(u, 1.598, 0.823, 0.133, 0.031, 0.127, cap)
    }
  }
  for (const x of short ? [12.984] : [0.679, 5.871, 19.842, 38.214]) {
    k.box(x, 2.284, 0.207, 0.263, 0.146, 0.184, '#57504b')
    k.box(x, 2.276, 0.306, 0.212, 0.083, 0.037, '#ded4bc')
  }
}

function link(k: Kit) {
  k.at(6.868, 0, -43.899, -Math.PI / 2, () => {
    k.box(0, 0.061, -3.531, 4.904, 0.126, 7.141, 'flags:#ada69b')
    k.box(0, 2.761, -3.523, 4.957, 0.104, 7.114, lining)
    k.box(0, 2.815, 3.269, 4.683, 0.158, 6.516, lining)
    k.box(0, 1.384, -7.041, 4.921, 3.126, 0.141, brick)
    for (const s of [-1, 1]) {
      k.at(s < 0 ? -2.387 : 1.077, 0.071, 0.065, 0, () => glazing(k, 1.31, 2.568, 1, clear, black))
      k.box(s * 2.416, 1.39, -3.531, 0.122, 2.877, 7.094, brick)
      k.box(s * 2.017, 1.403, 5.85, 0.111, 2.848, 0.11, silver)
      slope(
        k,
        [
          [s * 2.38, 2.908, 6.581],
          [s * 2.38, 2.908, -7.163],
          [0, 3.602, -7.163],
          [0, 3.602, 6.581],
        ],
        roof,
        silver
      )
      beam(k, [s * 2.38, 2.908, 6.598], [0, 3.602, 6.598], 0.089, 0.181, silver)
    }
    k.at(0, 0.071, 0, 0, () => glazedEntrance(k, 2.149, 2.581, black, true, true))
    k.box(0, 2.676, 0, 4.807, 0.133, 0.241, cap)
    prism(
      k,
      [
        [-2.373, 2.837],
        [2.373, 2.837],
        [0, 3.54],
      ],
      6.433,
      6.567,
      lining
    )
    k.box(0, 2.78, 6.509, 4.823, 0.14, 0.216, silver)
  })
}

const model: BuildingDetail = {
  id: 'w28875307',
  name: '163 Cambridge Science Park',
  view: [2204.14, -3326.83, 2225.04, -3327.22, 1.51],
  eaves: 3.038,
  roofRise: 2.283,
  roof,
  wall: brick,
  mass(k) {
    k.at(...unit163, () => {
      hip(k, -0.183, -42.267)
      k.at(1.55, 0, -41.439, -Math.PI / 2, () => west(k, 40.484, false))
      k.at(19.05, 0, -0.955, Math.PI / 2, () =>
        wall(k, 40.484, [
          [1.676, 6.426, 3],
          [9.167, 12.586, 2],
          [15.27, 20.472, 3],
          [23.218, 28.297, 3],
          [30.818, 34.415, 2],
        ])
      )
      k.at(1.55, 0, -0.955, 0, () =>
        wall(k, 17.5, [
          [1.339, 5.973, 3],
          [10.338, 14.319, 2],
        ])
      )
      k.at(19.05, 0, -41.439, Math.PI, () =>
        wall(k, 17.5, [
          [1.406, 4.862, 2],
          [12.867, 16.148, 2],
        ])
      )
      hall(k)
      hip(k, -45.597, -64.784)
      k.at(1.55, 0, -64.179, -Math.PI / 2, () => west(k, 17.889, true))
      k.at(1.55, 0, -46.29, 0, () =>
        wall(k, 17.5, [
          [1.655, 4.926, 2],
          [13.852, 16.511, 2],
        ])
      )
      k.at(19.05, 0, -46.29, Math.PI / 2, () =>
        wall(k, 17.889, [
          [2.023, 6.186, 3],
          [12.956, 14.538, 1],
          [14.538, 15.857, 1],
          [15.857, 17.889, 1],
        ])
      )
      k.at(19.05, 0, -64.179, Math.PI, () =>
        wall(k, 17.5, [
          [0, 4.863, 3],
          [10.021, 15.882, 4],
        ])
      )
      k.box(3.611, 0.037, -55.207, 4.121, 0.148, 17.911, 'aggregate:#827e76')
      k.box(12.351, 0.061, -50.072, 13.406, 0.157, 7.617, 'aggregate:#827e76')
      k.at(19.05, 0, -64.179, -Math.PI / 2, () => kitchen(k))
      link(k)
    })
    return true
  },
}
export default model
