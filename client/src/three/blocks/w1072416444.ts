import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { rigid, type Kit } from '../kit'
import { pitch } from '../regional/magdaleneRiver'
import { panel } from '../wallPanel'
import { bistro, counter, lining, shelves } from './displayJoinery'
import { charcoal, clear, ribbon, silver } from './scienceParkOfficeParts'
import { glazedEntrance } from './shopDisplays'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const brick = 'brick:#ad503b',
  bronze = 'metal:#534039'
const pier = 'castConcrete:#d4d3cc',
  wood = 'wood:#ad754b'
const parapet = 24.75,
  canopy = 27.58

// Two shop doors on the line surveyed at n11361923497 and n11361853128.
// The café now lists this address despite the early map note.
function shop(k: Kit, a: number, b: number, entrance: number, cafe: boolean) {
  const x = (a + b) / 2,
    w = b - a
  k.at(x, 0, 0, 0, () => lining(k, w, 4.57, 7.14, cafe ? '#a57756' : '#9c9b8c', '#928877'))
  for (const [l, r] of [
    [a, entrance - 1.35],
    [entrance + 1.35, b],
  ])
    k.at(l, 0, 0.012, 0, () => glazing(k, r - l, 3.672, Math.round((r - l) / 1.61), clear, bronze))
  k.at(entrance, 0, -0.115, 0, () => glazedEntrance(k, 2.7, 3.677, bronze, true, true))
  const band = cafe ? '#71402e' : '#1c5953'
  k.box(x, 4.104, 0.01, w, 0.944, 0.182, band)
  k.sign(
    entrance,
    4.116,
    0.105,
    cafe ? 4.8 : 6.1,
    0.676,
    cafe ? 'BEAN THEORY' : 'East of England Co-op',
    band,
    '#fffcef',
    0,
    { font: cafe ? 'Georgia,serif' : 'Arial,sans-serif', height: 0.78, weight: 600, border: false }
  )
  if (cafe) {
    k.at(entrance + 0.56, 0, -4.752, 0, () => counter(k, 6.4, wood, '#d2c8b1'))
    k.at(entrance + 0.84, 0, -6.899, 0, () => shelves(k, 4.69, bronze, ['#cdc1ad', '#a8582e', '#5a4439']))
    for (const seat of [a + 1.97, a + 5.25, b - 5.7, b - 2.34])
      k.at(seat, 0, -1.8, 0.19, () => bistro(k, wood, '#974e2f'))
  } else {
    const stock = ['#be954d', '#a55e45', '#526876', '#d0bc8e', '#779166']
    for (const cx of [a + 2.24, a + 6.51, b - 2.27, b - 7.18])
      k.at(cx, 0, -2.67, -0.32, () => shelves(k, 2.48, charcoal, stock, 3))
    k.at(entrance + 0.15, 0, -4.8, 0, () => counter(k, 4.926, '#285851', '#afa894'))
  }
}

function retail(k: Kit, w: number) {
  const end = w - 3.2
  k.at(0, 0.08, -0.822, 0, () => {
    shop(k, 3.58, 24.61, 13.93, true)
    shop(k, 24.61, end, 35.5, false)
  })
  k.box((3.58 + end) / 2, -0.117, -1.22, end - 3.58, 0.394, 0.815, pier)
  k.box((3.58 + end) / 2, 4.773, -1.071, end - 3.58, 0.168, 1.914, bronze)
  k.box((3.58 + end) / 2, 6.246, -0.927, end - 3.58, 2.89, 0.126, charcoal)
  k.at(0, 0, -0.724, 0, () => ribbon(k, 3.58, end, 5.03, 7.031, 29, bronze))
  for (const x of [3.86, 10.63, 17.59, 24.61, 31.55, 38.53, 45.16, end - 0.28])
    k.cyl(x, 3.738, -0.36, 0.326, 0.326, 7.75, pier, 12)
  for (const [l, r] of [
    [0, 3.58],
    [end, w],
  ])
    k.box((l + r) / 2, 3.74, -0.456, r - l, 7.76, 0.912, brick)
  k.box(w / 2, 7.75, -0.548, w, 0.303, 1.115, brick)
}

// Four office bands above the two-storey base. Deep brick end
// bays and a bronze jamb separate each run from the stair slit.
function stripes(k: Kit, w: number, west: boolean) {
  const a = west ? 0.94 : 6.01,
    b = w - (west ? 3.84 : 2.22),
    bays = Math.round((b - a) / 1.66)
  const low = 7.89
  for (const [l, r] of [
    [0, a],
    [b, w],
  ])
    k.box((l + r) / 2, (low + parapet) / 2, -0.142, r - l, parapet - low, 0.284, brick)
  let foot = low
  for (let j = 0; j < 4; j++) {
    const sill = 9.022 + 3.75 * j,
      head = sill + 2.15
    k.box((a + b) / 2, (foot + sill) / 2, -0.257, b - a, sill - foot, 0.514, brick)
    k.at(0, 0, -0.288, 0, () => ribbon(k, a, b, sill, head, bays, bronze))
    for (let i = 0; i <= bays; i += west ? 2 : 1)
      k.box(a + ((b - a) * i) / bays, (head + sill) / 2, -0.16, 0.089, head - sill, 0.283, bronze)
    if (!west) {
      k.box(4.78, (head + sill) / 2, 0.01, 1.006, 2.23, 0.077, 'brick:#6e4032')
      panel(k, 4.78, (head + sill) / 2, 0.056, 0.836, 2.045, 'glass:#353e42')
    }
    foot = head
  }
  k.box((a + b) / 2, (foot + parapet) / 2, -0.24, b - a, parapet - foot, 0.48, brick)
}

function busway(k: Kit, w: number) {
  k.box(w / 2 + 0.127, 3.82, -0.476, w - 0.254, 8.14, 0.142, bronze)
  k.box(0.145, 3.82, -0.067, 0.29, 8.14, 0.11, bronze)
  k.at(0, 0, -0.272, 0, () => ribbon(k, 1.21, w - 3.84, 0.21, 7.33, Math.round(w / 1.71), bronze))
  for (let i = 0; i <= 8; i++) {
    const x = 0.87 + (i * (w - 5.07)) / 8
    k.box(x, 3.812, -0.178, 0.563, 8.04, 0.353, brick)
  }
  k.box(w / 2, 4.27, -0.127, w, 0.514, 0.292, brick)
  k.box(w - 1.91, 3.845, -0.334, 3.82, 8.09, 0.668, brick)
}

function entrance(k: Kit, w: number) {
  const lobby = w - 4.76
  k.at(0.44 + lobby / 2, 0.081, -0.363, 0, () => {
    lining(k, lobby, 6.91, 8.37, '#8c8a78', '#b2ae99')
    // The entrance looks towards the north end of Milton Avenue.
    k.at(-1.82, 0, -5.916, 0, () => counter(k, 5.86, wood, '#c9c5bb'))
    for (const s of [-1, 1]) k.at(s * 5.35, 0, -2.32, 0.29, () => bistro(k, wood, bronze))
    k.at(0, 0, -0.104, 0, () => glazedEntrance(k, 3.316, 3.59, charcoal, true, true))
    for (const a of [-lobby / 2, 1.658])
      k.at(a, 0, 0.012, 0, () => glazing(k, lobby / 2 - 1.658, 6.91, 5, clear, charcoal))
    k.at(-1.658, 3.59, 0.012, 0, () => glazing(k, 3.316, 3.32, 2, clear, charcoal))
    k.sign(0, 4.87, 0.098, 4.91, 0.644, 'ONE CAMBRIDGE SQUARE', 'transparent', '#f8f4eb', 0, {
      font: 'Arial,sans-serif',
      tracking: 0.1,
    })
  })
  k.box(w / 2 - 0.227, -0.101, -0.448, w - 0.454, 0.364, 0.87, pier)
  k.box(w - 2.17, 3.414, -0.169, 4.34, 7.216, 0.338, brick)
  for (const x of [0.324, w - 4.3, w - 0.66]) k.cyl(x, 3.42, -0.245, 0.313, 0.313, 7.23, pier, 12)
  for (let j = 0; j < 5; j++) {
    const sill = 7.022 + 3.55 * j
    k.at(0, 0, -0.17, 0, () => ribbon(k, 0, w, sill, sill + 3.55, 12, bronze))
    k.box(w / 2, sill + 0.126, -0.119, w, 0.292, 0.274, 'metal:#706c63')
  }
}

function nose(k: Kit, w: number) {
  k.box(w / 2, parapet / 2 - 0.118, -0.215, w, parapet + 0.236, 0.43, brick)
  // The busway exposes the tall slit on this small chamfer.
  k.box(2.42, 12.41, 0.006, 0.936, 23.07, 0.066, 'brick:#734236')
  panel(k, 2.42, 12.41, 0.043, 0.77, 22.81, 'glass:#4c535c')
  for (let j = 0; j <= 6; j++) k.box(2.42, 1.06 + 3.75 * j, 0.062, 0.815, 0.071, 0.113, silver)
}

function storey(k: Kit, p: Vec2[]) {
  pitch(
    k,
    p.map(([x, z]) => [x, parapet, z]),
    'metal:#817b72'
  )
  const line: Vec2[] = p.map(([x, z]) => [2704 + (x - 2704) * 0.86, -2300 + (z + 2300) * 0.86])
  line.forEach((a, i) =>
    along(k, a, line[(i + 1) % line.length], (w) => {
      ribbon(k, 0, w, parapet, canopy - 0.275, Math.max(1, Math.round(w / 1.64)))
    })
  )
  // Pale projecting roof above the recessed glazed floor. The shallow
  // curves at each corner are estimated from the two square views.
  along(k, p[1], p[2], () => {
    const outline: Vec2[] = [
      [-4.26, -3.56],
      [-4, -2.42],
      [-2.4, -0.46],
      [-0.8, 1.04],
      [1, 1.5],
      [57, 1.5],
      [70.8, 0.15],
      [72.4, -1.4],
      [73, -5.3],
      [72.1, -8.6],
      [42.15, -40.6],
      [40.2, -40.8],
      [38.6, -39.7],
      [-3.7, -5.18],
    ]
    pitch(
      k,
      outline.map(([x, z]) => [x, canopy, z]),
      'metal:#a9adad'
    )
    const y = canopy - 0.332
    outline.forEach((a, i) => {
      const b = outline[(i + 1) % outline.length]
      k.tri([35, y, -12], [b[0], y, b[1]], [a[0], y, a[1]], 'metal:#959a9c')
      along(k, a, b, (w) => k.box(w / 2, canopy - 0.172, -0.097, w + 0.019, 0.344, 0.194, silver))
    })
    k.box(42, canopy + 1.088, -16, 18.34, 2.176, 11.26, 'metal:#767976')
    for (const s of [-1, 1])
      for (let j = 0; j < 7; j++)
        k.box(42, canopy + 0.14 + 0.31 * j, -16 + s * 5.636, 18.41, 0.074, 0.072, 'metal:#9d9e9b')
  })
}

export default {
  id: 'w1072416444',
  name: 'One Cambridge Square',
  aliases: ['East of England Co-op', 'Bean Theory'],
  view: [2725.48, -2230.69, 2710.02, -2285.31, 10.16],
  wall: brick,
  roof: 'metal:#a9adad',
  eaves: canopy,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    rigid(k, foundationLevel(site), () => {
      p.forEach((a, i) =>
        along(k, a, p[(i + 1) % p.length], (w) => {
          if (i === 0) return nose(k, w)
          if (i === 2) return entrance(k, w)
          if (i === 1) retail(k, w)
          else busway(k, w)
          stripes(k, w, i !== 1)
        })
      )
      storey(k, p)
    })
    return true
  },
} satisfies BuildingDetail
