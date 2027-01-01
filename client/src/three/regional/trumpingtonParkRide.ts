import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import {
  counter,
  divider,
  north,
  panes,
  seats,
  sides,
  south,
  vending,
  wing,
} from './places/plans/trumpingtonParkRide'
import { sheet, type P3 } from './placeParts'

// The EA 1 m return shows a 10.8 m deep roof running east from a
// taller square roof set diagonally. Keep their two valleys continuous.
// The later Geograph view shows one row of photovoltaics on the south.
export const aluminium = 'ribbedMetal:#a19f98'
export const wall = 'concreteBlock:#dda984'
const fascia = 'metal:#8a8173',
  edge = 'metal:#c7c1b4'

function terminalRoof(k: Kit) {
  const peak: P3 = [-6.45, 8.13, 5.075],
    west: P3 = [-16.95, 3.06, 5.075]
  const meet: P3 = [-1.74, 5.864, 5.075],
    end: P3 = [33.505, 5.864, 5.075]
  const line = (a: P3, b: P3, r = 0.047, finish = edge) => k.rod(...a, ...b, r, finish, 5)
  const rim = (a: P3, b: P3) => {
    const lowered = (p: P3): P3 => [p[0], p[1] - 0.244, p[2]]
    sheet(k, [a, lowered(a), lowered(b), b], fascia)
    line(a, b, 0.071, 'metal:#81796c')
  }
  const a = 12.368,
    b = 17.385
  for (const s of [-1, 1]) {
    const corner: P3 = [-6.45, 3.06, 5.075 + s * 10.5],
      elbow: P3 = [-1.395, 3.06, 5.075 + s * 5.445],
      tip: P3 = [28.082, 3.06, 5.075 + s * 5.445]
    const face = (q: P3[]) => sheet(k, s > 0 ? q : [q[1], q[0], ...q.slice(2).reverse()], aluminium)
    face([west, corner, peak])
    face([corner, elbow, meet, peak])
    if (s < 0) face([elbow, tip, end, meet])
    else {
      // The raised gable above the east benches appears in the October
      // 2022 view and as a 4.3 m crest in the one-metre survey. Cut the
      // main roof to its two valleys, visible from below the eaves.
      const centre = (a + b) / 2
      const crest: P3 = [centre, 4.426, 10.52]
      const valley: P3 = [centre, 4.426, 7.868]
      const left: P3 = [a, 3.06, 10.52],
        right: P3 = [b, 3.06, 10.52]
      face([elbow, left, [a, meet[1], meet[2]], meet])
      face([right, tip, end, [b, end[1], end[2]]])
      face([left, valley, [a, meet[1], meet[2]]])
      face([valley, right, [b, end[1], end[2]]])
      face([valley, [b, end[1], end[2]], [a, meet[1], meet[2]]])
      for (const e of [left, right]) {
        const roof = [e, crest, valley]
        face(e === left ? roof : roof.reverse())
        sheet(k, [[e[0], 2.813, 10.52], [centre, 4.179, 10.52], crest, e], fascia)
        line(e, crest, 0.072)
      }
      line(crest, valley)
    }
    const central: P3 = [-6.45, 2.82, 5.075],
      over: P3 = [end[0], 2.82, end[2]]
    const soffit = (ring: P3[]) =>
      sheet(
        k,
        (s > 0 ? ring.reverse() : ring).map(([x, , z]) => [x, 2.82, z]),
        'metal:#7c7363'
      )
    soffit([west, corner, elbow, central])
    if (s < 0) soffit([central, elbow, tip, over])
    else {
      const returnZ = south + 0.035
      const A: P3 = [elbow[0] - (10.52 - returnZ), 2.82, returnZ]
      const B: P3 = [tip[0] + (10.52 - returnZ), 2.82, returnZ]
      soffit([central, A, B, over])
      for (const [v, w] of [
        [A, elbow],
        [tip, B],
      ]) {
        const x = v === A ? elbow[0] : tip[0]
        soffit([v, w, [x, 2.82, returnZ]])
      }
      // The two valley lines continue on the underside. The centre
      // timber lining meets the higher glazing above the seats.
      const centre = (a + b) / 2
      const inset = ((centre - a) * (3.851 - 2.817)) / (4.179 - 2.817)
      const left: P3 = [a + inset, 3.851, returnZ]
      const top: P3 = [centre, 4.179, returnZ]
      const right: P3 = [b - inset, 3.851, returnZ]
      const back: P3[] = [[elbow[0], 3.851, returnZ], left, top, right, [tip[0], 3.851, returnZ]]
      const front: P3[] = [
        [elbow[0], 2.817, 10.52],
        [a, 2.817, 10.52],
        [centre, 4.179, 10.52],
        [b, 2.817, 10.52],
        [tip[0], 2.817, 10.52],
      ]
      for (let i = 0; i < 4; i++)
        sheet(
          k,
          [back[i], back[i + 1], front[i + 1], front[i]],
          i === 1 || i === 2 ? 'wood:#896d50' : 'metal:#6c665a'
        )
      sheet(k, [left, right, top], fascia)
    }
    const heel: P3 = [tip[0], 2.82, tip[2]]
    sheet(k, s > 0 ? [tip, heel, over, end] : [end, over, heel, tip], fascia)
    line(tip, end, 0.091, fascia)
    line(corner, peak)
    line(elbow, meet, 0.063, fascia)
    if (s > 0) {
      rim(west, corner)
      rim(corner, elbow)
      rim(elbow, [a, 3.06, 10.52])
      rim([b, 3.06, 10.52], tip)
    } else {
      rim(corner, west)
      rim(elbow, corner)
      rim(tip, elbow)
    }
  }
  line(west, peak)
  // Raised seams run straight down the long plane. The back pitch is
  // mostly seen from the distant car park, so use the folded finish there.
  for (let i = 0; i < 44; i++) {
    const x = -0.82 + i * 0.665
    if (x > a && x < b) continue
    k.box(x, 4.472, 7.797, 0.032, 0.038, 6.101, edge, 0.4755)
  }
  for (let i = 0; i < 20; i++) {
    k.box(2.034 + i * 1.133, 5.214, 6.535, 1.11, 0.072, 1.931, 'glass:#343d4e', 0.4755)
  }
  line(meet, end)
  k.cyl(-6.45, 8.15, 5.075, 0.029, 0.362, 0.215, edge, 4)
  k.cyl(-6.45, 8.49, 5.075, 0.018, 0.018, 0.758, fascia, 5)
}

const frame = 'enamel:#467f79',
  trim = 'enamel:#334f4b'
const ink = '#142239',
  dark = 'metal:#33383b',
  cream = '#e9e6dc'

function glazing(k: Kit) {
  for (const [[a, b], [c, d]] of panes) {
    const w = Math.hypot(c - a, d - b),
      count = Math.ceil(w / 1.834)
    k.at((a + c) / 2, 0, (b + d) / 2, Math.atan2(d - b, a - c), () => {
      panel(k, 0, 1.464, 0, w, 2.659, 'plateGlass:#a1bcb7')
      k.box(0, -0.063, 0, w, 0.425, 0.109, 'brick:#a57158')
      for (const y of [0.155, 0.812, 1.57, 2.259, 2.764]) k.box(0, y, 0, w, 0.052, 0.087, y > 2 ? trim : frame)
      for (let i = 0; i <= count; i++) {
        k.box(w * (i / count - 0.5), 1.407, 0, 0.058, 2.773, 0.104, i === 0 || i === count ? trim : frame)
      }
    })
  }
  for (const s of [-1, 1]) {
    k.at(-0.32, 0, s === 1 ? south : north, s === 1 ? 0 : Math.PI, () => {
      // The sliding leaf is withdrawn over the neighbouring pane.
      k.box(0, 2.299, 0, 2.157, 0.172, 0.172, trim)
      k.box(0, 2.343, 0.105, 0.282, 0.126, 0.073, dark)
      panel(k, 0, 2.577, 0, 1.094, 0.373, 'plateGlass:#a1bcb7')
      k.box(0, 2.769, 0, 1.092, 0.088, 0.113, trim)
      for (const x of [0.571, 1.596]) k.box(x, 1.143, 0.083, 0.059, 2.194, 0.058, frame)
      for (const y of [0.126, 1.101, 2.188]) k.box(1.08, y, 0.083, 1.042, 0.052, 0.059, frame)
      k.box(1.078, 1.459, 0.125, 0.324, 0.263, 0.03, ink)
      panel(k, 1.078, 1.522, 0.143, 0.228, 0.088, cream)
      k.box(0, 2.489, -0.358, 1.571, 0.382, 0.045, ink)
      k.sign(0, 2.489, -0.329, 1.421, 0.294, 'Waiting room', ink, cream)
    })
  }
  // Cast shoes and slender diagonal stays at the change of roof.
  for (const [a, b] of [sides[1], sides[0], sides[5]]) {
    k.cyl(a, 1.331, b, 0.057, 0.057, 2.959, fascia, 7)
    const sign = b > 5 ? 1 : -1
    k.rod(a, 2.346, b, a, 2.799, b + 1.482 * sign, 0.043, edge, 6)
  }
}

export function stationSeat(k: Kit, rails = false) {
  for (const x of [-0.69, 0.69]) k.box(x, 0.221, 0, 0.147, 0.448, 0.371, 'castConcrete:#aeaca1')
  k.box(0, 0.452, 0, 2.11, 0.102, 0.493, 'castConcrete:#d8d1c1')
  if (!rails) return
  for (const x of [-1.047, 1.047]) {
    const finish = 'enamel:#713b4d'
    for (const z of [-0.263, 0.263]) k.rod(x, 0.016, z, x, 1.886, -0.283, 0.035, finish, 6)
    k.rod(x, 0.766, -0.269, x, 0.766, 0.05, 0.033, finish, 6)
    k.cyl(x, 1.919, -0.283, 0.044, 0.074, 0.117, finish, 6)
  }
}

function waitingRoom(k: Kit) {
  // AccessAble documents the seating, machines and counter height.
  // Their positions within the heated room are estimates.
  for (const [x, z, a] of seats) k.at(x, 0, z, a, () => stationSeat(k))
  k.at(counter[0], 0, counter[1], -Math.PI / 2, () => {
    k.box(0, 0.32, 0, 3.298, 0.913, 1.085, 'enamel:#4f7580')
    k.box(0, 0.796, 0, 3.327, 0.062, 1.135, '#b78755')
    k.box(-0.878, 0.922, 0, 1.436, 0.231, 0.984, 'metal:#6e777c')
    k.box(-0.878, 1.06, 0, 1.462, 0.063, 1.124, '#b78755')
    k.box(-0.714, 1.288, -0.116, 0.519, 0.354, 0.113, dark)
    k.box(0, 1.973, -0.49, 2.171, 0.394, 0.115, ink)
    k.sign(0, 1.973, -0.425, 2.03, 0.335, 'Information', ink, cream)
  })
  k.at(vending[0], 0, vending[1], 0, () => {
    for (const s of [-1, 1]) {
      const x = s * 0.542
      k.box(x, 0.901, 0, 1.039, 2.101, 0.947, s < 0 ? 'enamel:#8c423c' : dark)
      panel(k, x, 1.271, 0.476, 0.931, 1.175, 'glass:#212529')
      for (let i = 0; i < 4; i++) {
        const y = 0.78 + i * 0.263
        for (let j = 0; j < 5; j++)
          panel(
            k,
            x + (j - 2) * 0.156,
            y,
            0.481,
            0.098,
            0.146,
            ['#cc8938', '#b14a44', '#7e9750', '#5198bc'][(j + i + (s === 1 ? 2 : 0)) % 4]
          )
        panel(k, x, y - 0.104, 0.481, 0.84, 0.023, cream)
      }
      panel(k, x, 0.382, 0.479, 0.704, 0.192, ink)
    }
  })
  for (const [x, z] of [
    [-7.4, 3.08],
    [-7.4, 7.01],
    [-1, 5],
    [4.71, 5],
  ]) {
    k.box(x, 2.754, z, 1.453, 0.105, 0.336, trim)
    k.box(x, 2.693, z, 1.366, 0.03, 0.283, '#fff8df')
  }
  // A suspended departure display, clear of the through route.
  k.at(-3.685, 0, 4.978, Math.PI / 2, () => {
    k.box(0, 2.416, 0, 1.612, 0.539, 0.132, dark)
    for (const x of [-0.59, 0.59]) k.box(x, 2.729, 0, 0.047, 0.189, 0.055, trim)
    k.sign(0, 2.504, 0.071, 1.442, 0.194, 'Departures', ink, cream)
    k.sign(0, 2.305, 0.071, 1.442, 0.186, 'City centre', ink, '#eed27a')
  })
}

function closedWing(k: Kit) {
  const length = wing - divider
  k.box(divider + length / 2, 1.255, (south + north) / 2, length, 3.152, south - north, wall)
  k.box(27.67, 1.255, 5.075, 2.34, 3.152, 4.284, wall)
  k.box(divider + length / 2, 0.109, south, length, 0.354, 0.127, 'brick:#985f4c')
  k.box(divider + length / 2, 2.51, south, length, 0.388, 0.123, 'glass:#3a4444')
  for (const y of [2.322, 2.737]) k.box(divider + length / 2, y, south, length, 0.074, 0.199, trim)
  for (let i = 0; i <= 11; i++) k.box(divider + (i * length) / 11, 2.535, south, 0.066, 0.441, 0.175, trim)
  k.box(divider + length / 2, 3.329, south, length, 1.12, 0.133, 'glass:#334440')
  for (const x of [7.96, 10.93, 17.385, 22.424]) {
    k.box(x, 1.837, south + 0.103, 0.218, 3.957, 0.206, trim)
    k.rod(x, 2.228, south + 0.105, x, 2.889, 10.422, 0.036, edge, 5)
  }
  // The narrow backlit cases beside the seats are purple, like the
  // tubular handrails. Omit temporary advertising.
  for (const x of [8.864, 9.69, 10.516, 13.869, 14.687]) {
    k.box(x, 1.445, south + 0.074, 0.661, 0.981, 0.111, 'enamel:#65374d')
    panel(k, x, 1.445, south + 0.134, 0.553, 0.864, x === 9.69 ? '#d5b881' : '#e2ddd0')
  }
  for (const x of [11.942, 18.977, 24.235]) {
    k.box(x, 1.119, south + 0.04, 1.223, 2.404, 0.1, trim)
    k.box(x, 1.077, south + 0.096, 1.062, 2.186, 0.041, 'enamel:#618688')
    k.box(x + 0.372, 1.078, south + 0.143, 0.047, 0.322, 0.052, edge)
    if (x < 13) k.sign(x, 1.654, south + 0.122, 0.392, 0.154, 'Toilets', ink, cream)
    else panel(k, x, 1.654, south + 0.12, 0.287, 0.239, ink)
  }
}

export function station(k: Kit) {
  terminalRoof(k)
  glazing(k)
  closedWing(k)
  waitingRoom(k)
}
