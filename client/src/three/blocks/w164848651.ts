import { streetThreshold } from '../coreFrontage'
import type { Kit } from '../kit'
import { foliage, workshopDoor, workshopWindow } from './queensEast'
import type { BuildingDetail, Elevation } from './types'

// Holmes, The White Friars, Queens’ College Record 2003, p.19. The
// clunch wall continues west beyond these sheds towards staircase L.
// https://history.queens.cam.ac.uk/sites/default/files/downloads/record-2003.pdf#page=21
const id = 'w164848651'
const stock = 'stock:#c3ab89',
  repair = 'brick:#b78069',
  clunch = 'stone:#c9bda3'
const roof = 'metal:#6e7776',
  gutter = 'metal:#4b4a43'
const eaves = 2.312,
  high = 2.861

function priory(k: Kit, w: number) {
  // The low remains have a brick top and no surviving window sills.
  k.box(0, 0.688, -0.04, w, 2.162, 0.158, clunch)
  k.box(0, (1.765 + high) / 2, -0.045, w + 0.021, high - 1.765, 0.171, repair)
  k.box(0, high + 0.036, -0.048, w + 0.049, 0.146, 0.276, 'stone:#a38e74')
  k.box(-1.836, 0.371, 0.065, w - 3.692, 0.194, 0.126, 'stone:#b6ac93')
  k.box(-1.836, 0.527, 0.061, w - 3.692, 0.113, 0.135, clunch, 0.232)
  // Irregular repairs to the former crossing and the western bays.
  for (const [u, y, span] of [
    [8.614, 1.487, 1.723],
    [20.087, 1.046, 3.774],
    [22.461, 1.377, 0.993],
    [32.159, 1.579, 2.276],
  ]) {
    const x = u - w / 2
    k.box(x, (1.93 + y) / 2, 0.041, span, 1.93 - y, 0.032, repair)
    k.box(x + 0.127, y - 0.092, 0.042, span * 0.673, 0.186, 0.033, repair)
  }
  // Only about 35 m of the seven-bay line is exposed from the garden.
  for (const [u, h] of [
    [2.347, 1.876],
    [8.94, 1.661],
    [15.695, 1.932],
    [23.532, 1.438],
    [30.706, 1.833],
  ]) {
    const x = u - w / 2
    k.box(x, h / 2, 0.096, 0.851, h, 0.213, 'stone:#b8ab93')
    k.box(x, h, 0.108, 0.912, 0.163, 0.244, clunch, 0.217)
    k.box(x, 0.298, 0.108, 0.948, 0.512, 0.269, 'stone:#ab9d85')
  }
  for (const [u, h] of [
    [1.58, 1.242],
    [6.492, 1.845],
    [16.661, 1.59],
    [28.68, 1.844],
    [33.038, 0.968],
  ])
    foliage(k, u - w / 2, 0.199, 2.331, h)
}

function alley(k: Kit, f: Elevation) {
  const left = -f.w / 2
  k.box(0, 0.131, 0.006, f.w, 0.457, 0.073, 'brick:#826f60')
  // The paired workshop doors alternate with smaller staff entrances.
  for (const [u, w] of [
    [2.145, 1.149],
    [12.028, 1.947],
    [20.278, 1.059],
    [32.191, 2.244],
    [39.326, 1.117],
  ]) {
    const x = left + u
    const ground = streetThreshold(k, id, f, x)
    workshopDoor(k, x, ground, w, 2.074 - ground, w > 1.4 ? '#535d56' : '#5f6358')
  }
  for (const [u, w] of [
    [5.293, 2.613],
    [8.999, 1.514],
    [15.667, 2.678],
    [23.787, 2.526],
    [28.331, 1.806],
    [36.367, 2.503],
  ]) {
    workshopWindow(k, left + u, 1.568, w, 0.794, w > 2 ? 4 : 3)
  }
  for (const u of [0.324, 10.394, 18.56, 26.485, 34.128]) {
    const x = left + u
    k.box(x, 1.127, 0.092, 0.089, 2.441, 0.112, gutter)
    k.box(x, 2.108, 0.105, 0.218, 0.193, 0.211, gutter)
    k.box(x, 0.42, 0.128, 0.163, 0.066, 0.132, roof)
  }
  for (const u of [3.538, 13.769, 21.596, 30.201, 37.969]) {
    k.box(left + u, 1.975, 0.051, 0.284, 0.139, 0.153, gutter)
    k.box(left + u, 1.937, 0.113, 0.214, 0.086, 0.121, '#d7c9a8')
  }
}

export default {
  id,
  name: 'Carmelite wall and Friars’ workshops',
  view: [-146.237, 73.032, -143.997, 80.712, 1.735],
  wall: stock,
  roof,
  eaves,
  roofRise: 0,
  facade(k, f) {
    const w = f.w
    if (Math.cos(f.yaw) < -0.83) {
      if (w > 30) priory(k, w)
      else k.box(0, (high + eaves) / 2, -0.074, w, high - eaves, 0.151, stock)
    } else if (Math.cos(f.yaw) > 0.83) {
      k.box(0, eaves - 0.071, 0.068, w + 0.039, 0.147, 0.203, gutter)
      if (w > 30) alley(k, f)
      else workshopWindow(k, 0.201, 1.463, 2.203, 0.894, 4)
    } else {
      const east = f.x > -120,
        span = w / 2
      k.tri([-span, eaves, 0], [span, eaves, 0], [east ? span : -span, high, 0], stock)
      k.box(
        0,
        (high + eaves) / 2,
        0.035,
        Math.hypot(w, high - eaves) + 0.135,
        0.112,
        0.165,
        roof,
        0,
        0,
        (east ? 1 : -1) * Math.atan2(high - eaves, w)
      )
      if (!east) workshopWindow(k, -0.159, 1.561, 1.72, 0.633, 3)
    }
    return true
  },
  extra(k, b) {
    // The survey shows a shallow fall to the alley and a short change
    // of direction at the Dokett end. Keep both halves on that kink.
    const roofPoint = (i: number): [number, number, number] => {
      const [x, z] = b.points[i]
      return [x, (i >= 1 && i <= 3 ? eaves : high) + 0.022, z]
    }
    for (const [a, c, d] of [
      [3, 2, 6],
      [3, 6, 5],
      [3, 5, 4],
      [2, 1, 0],
      [2, 0, 6],
    ]) {
      k.tri(roofPoint(a), roofPoint(c), roofPoint(d), roof)
    }
  },
} satisfies BuildingDetail
