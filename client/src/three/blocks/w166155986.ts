import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { arris, battlement, chimney, cill, face, ketton, lead, lights, oakArch } from './trinityGreatCourt'
import type { BuildingDetail } from './types'

// Old Library between the Lodge stair and King Edward's Tower.
// 31 January 2019, Trinity College Library. The two doors coincide with
// narrow upper windows and the pipes split the eight bays 2 + 2 + 2 + 2.
// https://trinitycollegelibrarycambridge.wordpress.com/2019/02/15/before-the-wren-library/
const upper = 'stone:#f4e7ce'
const dressing = 'stone:#ead3ab'
const rainwater = 'metal:#655f54'

function hood(k: Kit, x: number, y: number, span: number) {
  k.box(x, y, 0.123, span, 0.094, 0.251, dressing)
  for (const s of [-1, 1]) {
    const u = x + s * (span / 2 - 0.039)
    k.box(u, y - 0.105, 0.118, 0.079, 0.21, 0.207, dressing)
    k.box(u + s * 0.061, y - 0.225, 0.121, 0.201, 0.051, 0.229, cill)
  }
}

function stair(k: Kit, x: number) {
  oakArch(k, x, 0.553, 1.961, 0.137, dressing)
  hood(k, x, 2.316, 1.795)
  k.box(x, 0.021, 0.051, 1.429, 0.058, 0.36, ketton)
  // Slim bracket and small iron lantern.
  k.box(x, 3.111, 0.198, 0.052, 0.054, 0.429, lead)
  k.cyl(x, 3.204, 0.352, 0.154, 0.097, 0.332, '#c6bfa0', 4, 0, Math.PI / 4)
  k.cyl(x, 3.48, 0.352, 0.019, 0.192, 0.231, lead, 4, 0, Math.PI / 4)
  for (const s of [-1, 1]) k.box(x + 0.081 * s, 3.204, 0.441, 0.023, 0.347, 0.021, lead)
}

function bay(k: Kit, x: number, n: number, door = false, end = false) {
  const count = end ? 2 : 3
  const width = count * 0.487
  if (door) stair(k, x)
  else {
    lights(k, x, 0.796, width, 1.544, count, dressing)
    hood(k, x, 2.556, width + 0.441)
  }
  lights(k, x, 3.912, width, 1.613, count, dressing)
  hood(k, x, 5.749, width + 0.442)
  lights(k, x, 7.438, n * 0.589, 1.877, n, upper)
  hood(k, x, 9.514, n * 0.589 + 0.441)
}

function cornice(k: Kit, w: number, merlons: number, doors: number[] = []) {
  panel(k, 0, 8.426, 0.011, w, 3.975, upper)
  let a = -w / 2
  for (const b of [...doors.map((x) => x - 0.663), w / 2]) {
    k.box((a + b) / 2, 0.121, 0.007, b - a, 0.537, 0.18, cill)
    k.box((a + b) / 2, 0.433, 0.028, b - a, 0.112, 0.231, ketton)
    a = b + 1.326
  }
  k.box(0, 6.408, 0.056, w, 0.098, 0.298, cill)
  k.box(0, 6.482, 0.042, w, 0.061, 0.214, ketton)
  k.box(0, 10.419, 0.054, w, 0.197, 0.393, ketton)
  battlement(k, w, 10.532, merlons, upper)
}

function pipe(k: Kit, x: number) {
  k.cyl(x, 5.121, 0.159, 0.067, 0.067, 10.302, rainwater, 8)
  k.box(x, 0.508, 0.124, 0.229, 1.117, 0.221, rainwater)
  for (const y of [2.714, 4.421, 6.202, 7.685, 9.494]) k.box(x, y, 0.164, 0.231, 0.142, 0.163, rainwater)
  k.cyl(x, 10.067, 0.213, 0.271, 0.101, 0.38, rainwater, 4, 0, Math.PI / 4)
  k.box(x, 10.254, 0.217, 0.488, 0.096, 0.39, rainwater)
}

export default {
  id: 'w166155986',
  name: 'Trinity College · Old Library range',
  view: [-63, -365, -63.85, -382.85, 5.5],
  wall: 'stone:#e3c9a1',
  roof: 'slate:#a3abb2',
  facade: () => true,
  extra(k, { points: p }) {
    // Start at the turret, keeping the concealed 11 m against the Lodge
    // blank. The last two-light bay turns slightly into the clock tower.
    face(k, p[4], p[1], (w) => {
      cornice(k, w, 14, [-2.939, 9.542])
      bay(k, -9.707, 3)
      bay(k, -6.376, 3)
      bay(k, -2.939, 2, true)
      bay(k, 0.287, 3)
      bay(k, 3.387, 2)
      bay(k, 6.427, 3)
      bay(k, 9.542, 2, true)
      for (const x of [-4.642, 1.873, 8.002]) pipe(k, x)
      chimney(k, -6.159, -3.787, 10.858, 2.667, 3)
      chimney(k, 0.716, -3.667, 10.912, 2.628, 3)
    })
    face(k, p[1], p[0], (w) => {
      cornice(k, w, 1)
      bay(k, -0.075, 2, false, true)
    })

    // Three north wall projections separate the broad garden bays.
    // The plan fixes their widths. The garden lights are estimated.
    for (const a of [21, 17, 13]) {
      face(k, p[a], p[a - 1], (w) => {
        k.box(0, 0.229, 0.024, w + 0.098, 0.734, 0.271, cill)
        for (const y of [3.507, 6.477, 10.766]) k.box(0, y, -0.944, w + 0.18, 0.168, 2.182, ketton, 0.066)
      })
    }
    for (const [a, b, offset] of [
      [19, 18, 1.568],
      [15, 14, 1.947],
      [11, 10, 1.605],
      [9, 8, 1.252],
      [7, 6, 0],
      [6, 5, 2.061],
    ]) {
      face(k, p[a], p[b], (w) => {
        k.box(0, 0.212, 0.018, w, 0.712, 0.218, cill)
        k.box(0, 6.408, 0.042, w, 0.121, 0.215, dressing)
        k.box(0, 10.811, 0.037, w, 0.123, 0.235, lead)
        for (const x of offset ? [-offset, offset] : [0]) {
          lights(k, x, 1.045, 1.072, 1.379, 2, ketton)
          lights(k, x, 4.009, 1.091, 1.509, 2, ketton)
          lights(k, x, 7.484, 1.551, 1.839, 3, arris)
        }
      })
    }
  },
} satisfies BuildingDetail
