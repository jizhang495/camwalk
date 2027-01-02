import { rigid, terrain, type Kit } from '../../kit'
import { busMarking } from '../busMarking'
import { signal } from '../coleridgeRoadParts'
import { footwayBack, forecourt } from '../footwayBack'
import { homePlans } from '../homePlan'
import { mark, dashes } from '../laidPavement'
import { busShelter } from '../huntingdonFurniture'
import { cycle } from '../madingleyFurniture'
import type { Place } from '../placePainters'
import { pave, type P3 } from '../placeParts'
import type { Frame } from '../solidSpans'
import { lightBicycle } from '../stEdmundsCycles'
import { column, paintYard, stand, stripe, yellow } from '../yardParts'
import {
  at,
  boxes,
  cycles,
  frontYaw,
  depth,
  inset,
  north,
  road,
  signals,
  signs,
  stops,
  turn,
  width,
  yard,
  yaw,
} from './plans/mowbrayNorth'

// The through path passes behind a verge of pollarded limes. In the 2024
// photographs cycles and scooters stand on the boarding pad at Glebe Road.
// https://www.geograph.org.uk/photo/7714534
// https://www.geograph.org.uk/photo/7905589
const tar = 'asphalt:#96948d'
const steel = 'metal:#899290'
const cream = '#e8e8dc'
const black = '#242726'

// The small fittings on the completed pale-brick gable (7649535), tied
// to the datum of the original house. The upper units clear the passage.
function flats(k: Kit) {
  const [house] = homePlans.get('w177351283')!
  const { x, z } = house.frame
  rigid(k, house.datum, () =>
    k.at(x, 0, z, frontYaw, () => {
      for (const u of boxes) {
        for (const side of [-1, 1]) k.box(u + side * 0.21, 0.41, 0.54, 0.04, 1.18, 0.04, black)
        k.box(u, 1.02, 0.54, 0.57, 0.59, 0.29, black)
        for (const y of [0.86, 1.03, 1.2]) k.box(u, y, 0.691, 0.49, 0.025, 0.027, 'metal:#64696d')
      }
      k.cyl(6.64, 2.47, 0.23, 0.137, 0.137, 0.1, cream, 12, Math.PI / 2)
      k.box(-0.065, 3.86, -5.74, 0.09, 8, 0.09, black)
      for (const y of [2.57, 5.24]) {
        k.box(-0.09, y - 0.37, -4.52, 0.074, 0.082, 2.48, black)
        k.at(-0.18, y, -3.21, -Math.PI / 2, () => {
          k.box(0, 0, 0, 0.87, 0.63, 0.33, '#c0bfaf')
          k.cyl(-0.091, 0, 0.172, 0.244, 0.244, 0.028, '#66675f', 14, Math.PI / 2)
          k.cyl(-0.091, 0, 0.189, 0.076, 0.076, 0.034, '#93948b', 8, Math.PI / 2)
          for (let j = -3; j <= 3; j++) k.box(-0.091, j * 0.059, 0.213, 0.481, 0.012, 0.01, '#c4c1af')
        })
      }
    })
  )
}

function shelter(k: Kit) {
  busShelter(k, width, depth)
  // Green fascia, timetable and the near-side stop flag on the end post.
  const green = 'enamel:#244c40'
  k.box(0, 2.395, 0.05, width + 0.19, 0.155, depth + 0.26, green)
  const end = -width / 2 + 0.04
  k.cyl(end, 2.62, 0.55, 0.026, 0.026, 0.98, steel, 8)
  k.box(end, 2.826, 0.376, 0.03, 0.544, 0.33, '#dbb866')
  for (const side of [-1, 1]) {
    k.box(end + side * 0.017, 2.89, 0.376, 0.007, 0.061, 0.33, '#49658a')
    k.box(end + side * 0.018, 2.706, 0.376, 0.007, 0.235, 0.295, '#eddbad')
    k.sign(end + side * 0.02, 2.989, 0.376, 0.326, 0.116, 'BUS', '#c9723f', cream, (side * Math.PI) / 2, {
      border: false,
    })
  }
  k.box(end, 1.32, -0.12, 0.07, 1.47, 0.69, 'metal:#444947')
  for (const side of [-1, 1]) {
    k.box(end + side * 0.042, 1.32, -0.12, 0.012, 1.36, 0.61, side < 0 ? '#838780' : cream)
    k.box(end + side * 0.052, 1.877, -0.12, 0.008, 0.11, 0.57, green)
    for (let j = 0; j < 9; j++)
      k.box(end + side * 0.053, 1.71 - j * 0.103, -0.12, 0.006, 0.018, 0.47, side < 0 ? '#a8afac' : '#888b7e')
  }
}

function hireBike(k: Kit) {
  lightBicycle(k, 29)
  const red = 'enamel:#de4838'
  k.rod(-0.44, 0.29, 0, -0.09, 0.29, 0, 0.051, red, 6)
  k.rod(-0.09, 0.29, 0, 0.36, 0.76, 0, 0.065, red, 6)
  k.rod(0.53, 0.34, 0, 0.42, 0.67, 0, 0.031, red, 5)
  // Open basket and a lock over the rear wheel.
  k.box(0.475, 0.798, 0, 0.31, 0.031, 0.34, black)
  for (const side of [-1, 1]) {
    k.box(0.475, 0.922, side * 0.157, 0.31, 0.029, 0.027, black)
    k.box(0.475 + side * 0.145, 0.922, 0, 0.025, 0.029, 0.34, black)
    for (let j = -2; j <= 2; j++) k.box(0.475 + j * 0.069, 0.86, side * 0.157, 0.012, 0.115, 0.012, black)
  }
  k.box(-0.545, 0.665, 0, 0.41, 0.127, 0.112, black)
  for (const x of [-0.52, 0.53])
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 4
      const w = 0.304 * Math.cos(a)
      const h = 0.304 * Math.sin(a)
      k.rod(x - w, 0.335 - h, 0, x + w, 0.335 + h, 0, 0.005, 'metal:#999d96', 3)
    }
  k.rod(-0.08, 0.28, 0, -0.159, 0, 0.18, 0.012, black, 5)
}

// Blue cycle plate on the lamp column. Views in both directions.
// https://www.geograph.org.uk/photo/5170523
// https://www.geograph.org.uk/photo/5348397
function plate(k: Kit) {
  const blue = 'enamel:#244c80'
  k.box(0, 2.57, 0.074, 0.69, 0.35, 0.031, cream)
  k.box(0, 2.57, 0.092, 0.66, 0.32, 0.012, blue)
  k.box(0.225, 2.57, 0.102, 0.014, 0.317, 0.014, cream)
  for (const s of [-1, 1]) {
    const x = -0.046 + s * 0.119
    k.cyl(x, 2.525, 0.105, 0.084, 0.084, 0.008, cream, 12, Math.PI / 2)
    k.cyl(x, 2.525, 0.11, 0.069, 0.069, 0.005, blue, 12, Math.PI / 2)
    k.rod(x, 2.525, 0.119, x - 0.047, 2.686, 0.119, 0.009, cream, 4)
  }
  k.rod(-0.206, 2.64, 0.119, 0.024, 2.64, 0.119, 0.009, cream, 4)
  k.rod(0.024, 2.64, 0.119, -0.06, 2.525, 0.119, 0.009, cream, 4)
  k.rod(-0.06, 2.525, 0.119, -0.169, 2.525, 0.119, 0.009, cream, 4)
}

function apron(k: Kit, frame: Frame, start: number, end: number, left: number, right: number, finish = tar) {
  for (let a = start; a < end; a += 4) {
    const b = Math.min(a + 4, end)
    pave(k, [frame(a, left), frame(a, right), frame(b, right), frame(b, left)], -0.026, finish)
  }
}

// The boarding pad rises gently to the existing pavement, running
// under the shelter and back to the path just behind it.
function boardingPad(k: Kit, stop: (typeof stops)[number]) {
  const { s, at, name } = stop
  const station = name === 'glebe' ? s : s + Math.hypot(55.1, 181.6) + Math.hypot(55.9, 181.4)
  const edge = footwayBack('w56213864', -1, station - 6.06, station + 2.78)
  const rear = [at(s - 6.06, -6.98), at(s - 5.34, -7.94), at(s + 2.78, -7.94)]
  terrain(k, () => forecourt(edge, rear, (a, b, c) => k.tri(a, b, c, 'asphalt:#9a958d')))
}

// Short grass patches reach the kerb between the paved crossings.
// Follow the same crossfall as the raised pavement and its back slope.
function grass(k: Kit, from: number, to: number) {
  const row = (s: number, dir: number) =>
    [
      [0.41, -4.19, 0.046],
      [0, -5.88, 0.077],
      [0, -6.34, -0.033],
    ].map(([d, r, h]): P3 => {
      const [x, z] = at(s + d * dir, r)
      return [x, h, z]
    })
  const a = row(from, 1)
  const b = row(to, -1)
  terrain(k, () => {
    for (let i = 0; i < 2; i++) {
      k.tri(a[i + 1], a[i], b[i], 'grass:#899d57')
      k.tri(a[i + 1], b[i], b[i + 1], 'grass:#899d57')
    }
  })
}

// Worn yellow bus bays. The painted limits are estimates from 7905589
// and 7714534. Interrupt the white cycle-lane lines at the stops.
function bay(k: Kit, frame: Frame, s: number) {
  const mark = (a: number, b: number, l: number, r: number) =>
    pave(k, [frame(s + a, l), frame(s + a, r), frame(s + b, r), frame(s + b, l)], -0.001, yellow)
  for (let n = -10; n < 10; n += 2) {
    mark(n, n + 1, -1.21, -1.108)
    mark(n, n + 2, -3.89, -3.72)
  }
  for (const n of [-10, 9.9]) {
    mark(n, n + 0.1, -3.56, -2.53)
    mark(n, n + 0.1, -2.27, -1.23)
  }
  terrain(k, () => busMarking(k, (forward, right) => frame(s + forward, right - 2.46), yellow))
}

export default {
  *paint(k) {
    // Join the broad drive aprons to the separate path behind the verge.
    apron(k, at, 5.76, 198.6, -9.91, -7.68)
    pave(k, [at(198.6, -9.91), at(198.6, -7.68), at(200.83, -5.83), at(203.41, -5.83)], -0.026, tar)
    grass(k, 11.36, 15.45)
    grass(k, 166.62, 172.57)
    apron(k, at, 7.82, 11.36, -7.68, -5.83, 'asphalt:#aaa69c')
    apron(k, at, 29.39, 32.27, 5.84, 11.29)
    apron(k, at, 29.45, 32.67, -15.21, -5.84, 'asphalt:#aba59f')
    apron(k, north, 2.82, 53.25, -9.43, -7.63)
    flats(k)
    yield* paintYard(k, yard)
    const garage = yard.sheds![0]
    const [x, z] = garage.at
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, garage.yaw, () => {
        const front = garage.size[1] / 2
        k.box(0, 1.041, front + 0.07, 2.45, 2.13, 0.042, 'matte:#756e63')
        k.box(0, 1.006, front + 0.095, 2.31, 2.02, 0.021, 'enamel:#d6d5ce')
        for (let j = 1; j < 11; j++) k.box(0, 0.182 * j, front + 0.109, 2.25, 0.013, 0.009, 'metal:#adafa9')
      })
    )
    for (const stop of stops) {
      const { s, at, yaw } = stop
      boardingPad(k, stop)
      stand(k, at(s, inset), yaw, () => shelter(k))
      bay(k, at, s)
      yield
    }
    for (const bike of cycles) stand(k, bike.centre, bike.yaw, () => k.at(0, 0.045, 0, 0, () => hireBike(k)))
    yield
    for (const [i, point] of signs.entries()) {
      stand(k, point, yaw + Math.PI * i, () => {
        column(k, 8.14, steel)
        k.at(0, 0, 0, -Math.PI / 2, () => plate(k))
      })
    }
    yield
    const white = { wide: 0.096, finish: 'marking:#d8d5c9', y: -0.002 }
    stripe(k, road, [5, 11.5], -2.91, white)
    stripe(k, road, [31.75, 392.95], -2.91, white)
    stripe(k, road, [15, 421.45], 2.91, white)
    terrain(k, () => {
      cycle(k, ...at(8.16, -3.51), yaw - Math.PI / 2)
      cycle(k, ...at(107.89, 3.51), yaw + Math.PI / 2)
      cycle(k, ...at(173.15, -3.51), yaw - Math.PI / 2)
    })
    yield
    // Crossing between the two short approaches in 8052974. The
    // temporary works sign and cones in that view are omitted.
    for (const side of [-1, 1]) {
      const stop = 53.12 + side * 3.4
      mark(k, [north(stop, side * 0.18), north(stop, side * 3.83)], 0.215)
      const edge = 53.12 + side * 1.51
      dashes(k, [north(edge, -3.68), north(edge, 3.68)], 0.14, 0.48, 0.12)
    }
    for (const p of signals) signal(k, p, [turn + Math.PI / 2, turn - Math.PI / 2], true)
  },
} satisfies Place
