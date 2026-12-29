import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { strip, stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { lampColumn, pave, type P3 } from '../placeParts'
import { roadFinish } from '../roadFinish'
import { strip as ribbon, thicket } from '../ruralParts'
import { beds, bedWidth, drive, gate, lamps, marker, north, posts } from './plans/pressApproach'

// University Press & Assessment, looking south between the Triangle and
// Printing House. Mr Ignavy, 17 April 2022, https://www.geograph.org.uk/photo/7164557
// Estimate the width from the five bars, footway and centre dashes. The
// EA 1 m DTM falls about 17 cm from the camera to the service entrance.
const { at } = drive
const left = -3.42,
  right = 3.3,
  road = -0.021,
  fitted = -0.016,
  tar = 'asphalt:#9a999a',
  white = 'marking:#ece6ce',
  yellow = 'marking:#ddc278',
  steel = 'metal:#979a9a'

// The blocks turn west at the grass corner. Share that edge with the
// one-way drive from the west and cut back the paving at the opening.
const turn = [at(39.4, right), at(40.06, 3.42), at(40.58, 3.76), at(40.94, 4.26), at(41.12, 4.9), at(41.2, 6.1)]
const west = at(41.2, 15.8),
  carPark = at(46.6, 15.45),
  south = at(46.6, right)

const approach: NonNullable<Place['ribbon']> = (k, f, index, section) => {
  const { half, d, point } = section
  const original = roadFinish(f, false, index)
  if (f.id === 'w4040832' && index === 3) {
    const t = 1 - 25 / d
    const a = point(t, -half, road),
      b = point(t, half, road)
    const c: P3 = [carPark[0], fitted, carPark[1]],
      e: P3 = [west[0], fitted, west[1]]
    ribbon(k, section, -half, half, original, road, 0, t)
    k.tri(a, b, c, original)
    k.tri(a, c, e, original)
    pave(k, [...turn, west, carPark, south, at(43.86, right)], fitted, tar)
    return
  }
  // Both services share their original mitres beyond the photographed
  // approach, including the north end of the loop and the next spur.
  if (f.id !== 'w4040831' || index < 3 || index > 6) return ribbon(k, section, -half, half, original, road)
  // Keep w160916829 and w160916824 under the asphalt at vertex 6.
  // Return to the original level over the same tapers as the width.
  if (index === 3) {
    ribbon(k, section, -half, half, original, road, 0, 4 / d)
    const rise: Vec2 = [road, fitted]
    ribbon(k, section, [-half, left], [half, right], tar, [rise, rise], 4 / d, 10 / d)
    return ribbon(k, section, left, right, tar, fitted, 10 / d)
  }
  if (index === 6) {
    const fall: Vec2 = [fitted, road]
    ribbon(k, section, left, right, tar, fitted, 0, 21 / d)
    return ribbon(k, section, [left, -half], [right, half], tar, [fall, fall], 21 / d)
  }
  ribbon(k, section, left, right, tar, fitted)
}

// The service drive has no raised walking floor. Set the stone just
// above the blocks, with the gutter in the road and a flush crossing.
function kerb(k: Kit, line: Vec2[], side: number) {
  strip(k, line, Math.min(0, 0.13 * side), Math.max(0, 0.13 * side), 0.011, 0.011, 'stone:#ada797')
  strip(k, line, Math.min(0, -0.13 * side), Math.max(0, -0.13 * side), -0.013, -0.013, 'asphalt:#69655f')
  for (let i = 1; i < line.length; i++) {
    const [a, b] = line[side > 0 ? i : i - 1]
    const [x, z] = line[side > 0 ? i - 1 : i]
    k.groundWall([a, 0.011, b], [a, -0.03, b], [x, -0.03, z], [x, 0.011, z], 'stone:#827d74')
  }
}

function walks(k: Kit) {
  const from = at(10, right)
  const blockLine = [from, ...turn, west]
  // Rotate the diagonal bond so that its two runs follow and cross
  // the kerb. Keep UV units in metres for the shared paving texture.
  const angle = drive.yaw(10) + Math.PI / 4
  const along = Math.cos(angle),
    across = Math.sin(angle)
  // The paired lines curve round the corner together. A narrow slot
  // drain cuts through both strokes in the foreground.
  pave(
    k,
    [
      ...blockLine,
      at(39.52, 15.8),
      at(39.38, 10.4),
      at(38.96, 6.9),
      at(38.42, 5.93),
      at(36.84, 5.29),
      at(10, 5.29),
    ],
    -0.003,
    'herringbone:#99a7a4',
    ([x, z]) => [x * along - z * across, x * across + z * along]
  )
  kerb(k, blockLine, 1)
  for (const inset of [0.2, 0.345]) stripe(k, blockLine, -inset, 0.071, yellow)
  const drain = [at(29.82, right - 0.2), at(30.23, right - 0.2)]
  strip(k, drain, -0.197, 0.197, 0.005, 0.005, 'matte:#242827')
  for (let i = 0; i < 7; i++) {
    const s = 29.85 + i * 0.058
    strip(k, [at(s, right - 0.388), at(s, right - 0.012)], -0.011, 0.011, 0.01, 0.01, 'matte:#726452')
  }
  for (let s = 10.8; s < 39.2; s += 0.915)
    strip(k, [at(s, right), at(s, right + 0.13)], -0.005, 0.005, 0.014, 0.014, 'stone:#766f62')
  const east = [at(10, left), at(43.86, left), at(67.98, left), at(91.9, left), at(112, left)]
  kerb(k, east, -1)
  for (const inset of [0.2, 0.345]) stripe(k, east, inset, 0.06, yellow)
  // Finish at the mapped flagged square w779949000. Its continuation
  // w779948999 remains an independent path behind the planting.
  pave(k, [at(30.3, left), at(35.3, left), at(35.3, -7.25), at(30.3, -7.25)], -0.01, 'setts:#dce0e1')
  pave(k, [at(35.3, left), at(39.97, left), at(40.25, -7.36), at(35.3, -7.25)], -0.01, 'pavement:#dbd2be')
  // The tactile shader expects six rows of blisters per 400 mm slab.
  for (const r of [right + 0.14, left - 0.94]) {
    const [x, z] = at(35, r)
    const yaw = drive.yaw(35),
      c = Math.cos(yaw),
      s = Math.sin(yaw)
    pave(k, [at(35, r), at(39, r), at(39, r + 0.8), at(35, r + 0.8)], 0.006, 'tactile:#e6c477', ([a, b]) => [
      ((a - x) * c - (b - z) * s) / 0.4,
      ((a - x) * s + (b - z) * c) / 0.4,
    ])
  }
}

function paintLines(k: Kit) {
  for (const r of [-2.56, -1.42, -0.28, 0.86, 2]) stripe(k, [at(37.26, r), at(38.9, r)], 0, 0.6, white)
  for (const s of [11, 16.6, 22.2, 27.8, 33.4]) stripe(k, [at(s, -0.22), at(s + 2.45, -0.22)], 0, 0.081, white)
  stripe(
    k,
    [at(39.25, -0.22), at(43.86, 0), at(67.98, 0), at(91.9, 0), at(112, 0)],
    0,
    0.081,
    white,
    2.42,
    3.17
  )
  for (const r of [3.43, 3.82])
    stripe(k, [at(41.05, r), at(43.86, r), at(46.65, r)], 0, 0.15, white, 0.52, 0.32)
}

function parking(k: Kit) {
  // Stop inside the western footpath w160916829 and short of its
  // south return, keeping the private continuation w160916824 open.
  const edge = [south, at(67.98, right), at(89.8, right)]
  pave(k, [...edge, at(89.8, 15.55), at(67.98, 15.45), carPark], fitted, 'asphalt:#99989a')
  kerb(k, edge, 1)
  stripe(k, [at(47.4, 5.13), at(67.98, 5.13), at(88.8, 5.13)], 0, 0.074, white)
  for (let s = 51; s < 88; s += 2.55) stripe(k, [at(s, 10.32), at(s, 15.22)], 0, 0.07, white)
  stripe(k, [at(48.8, 10.32), at(67.98, 10.32), at(88, 10.32)], 0, 0.07, white)
  for (let s = 47.5; s < 50; s += 0.7) stripe(k, [at(s, 10.4), at(s + 0.8, 12.55)], 0, 0.1, yellow)
}

function entrance(k: Kit) {
  const [x, z] = lamps[0]
  lampColumn(k, x, z, drive.yaw(51), 5.05, steel)
  lampColumn(k, lamps[1][0], lamps[1][1], drive.yaw(49) + Math.PI, 5.1, steel)
  k.at(x, 2.68, z, north, () => {
    k.cyl(0, 0, 0.058, 0.293, 0.293, 0.04, 'enamel:#992b2b', 20, Math.PI / 2)
    k.cyl(0, 0, 0.08, 0.234, 0.234, 0.012, '#efeee8', 20, Math.PI / 2)
    k.sign(0, 0, 0.09, 0.38, 0.274, '15', 'transparent', '#191c20', 0, {
      border: false,
      height: 1.13,
      weight: 700,
      font: 'Arial, sans-serif',
      pixelsPerMetre: 640,
    })
  })
  k.at(gate[0], 0, gate[1], north, () => {
    const red = 'enamel:#a52d2c'
    k.box(0, 0.46, 0, 0.48, 1.02, 0.43, 'enamel:#7e7951')
    k.box(0, 0.97, 0, 0.5, 0.074, 0.45, 'metal:#474846')
    for (const d of [-1, 1]) k.box(d * 0.11, 0.38, 0.22, 0.15, 0.66, 0.012, red, 0, 0, d * 0.33)
    k.box(1.13, 0.94, 0, 2.5, 0.09, 0.07, 'enamel:#e9e7d7')
    for (const p of [0.43, 1.12, 1.81]) k.box(p, 0.94, 0, 0.2, 0.094, 0.076, red)
    k.cyl(1.12, 0.94, 0.052, 0.154, 0.154, 0.021, red, 12, Math.PI / 2)
    k.box(1.12, 0.94, 0.067, 0.215, 0.056, 0.01, '#f4f0db')
  })
  for (const [u, v] of posts) {
    k.cyl(u, 0.36, v, 0.056, 0.062, 0.87, steel, 8)
    k.cyl(u, 0.727, v, 0.058, 0.058, 0.035, 'metal:#4c5051', 8)
  }
  k.cyl(marker[0], 0.43, marker[1], 0.087, 0.087, 0.98, 'enamel:#35383a', 8)
  k.cyl(marker[0], 0.795, marker[1], 0.089, 0.089, 0.1, '#e4dfcc', 8)
}

export default {
  ribbon: approach,
  *paint(k) {
    for (const part of [walks, paintLines, parking, entrance]) {
      terrain(k, () => part(k))
      yield
    }
    for (const line of beds) {
      thicket(k, line, bedWidth, 0.51, {
        rough: 0.105,
        sprays: 7.4,
        size: 0.35,
        core: ['#5b6b29', '#748833', '#6c812e'],
      })
      yield
    }
    // The crossing sees the end of the first bed. Low, overlapping
    // crowns break up its flat cut without projecting into the walk.
    for (let i = 0; i < 7; i++) {
      const [x, z] = at(40.57 + (i % 3) * 0.1, -9.04 + i * 0.79)
      const leaves = foliage(i % 2 ? '#91ae4d' : '#819f40')
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.03, z], 1.21, 0.67, leaves, { seed: i * 1.45, cards: 56, size: 0.36 })
      )
    }
  },
} satisfies Place
