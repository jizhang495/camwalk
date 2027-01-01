import type { Feature, Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { coat, panel as masonry } from '../homeFinish'
import { motorcycle } from '../parkedMotorcycle'
import type { Place } from '../placePainters'
import { glazed, houseDoor, sheet, threshold, walls, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import { courtyard, bike } from './plans/greenEndCrescent'

// D10 B262. Behind the small gable the ridge turns once, above the two
// dormers. The higher three houses face into the court between the wings.
// https://www.rightmove.co.uk/house-prices/details/80c51d01-a446-4a51-80cc-c9d5e48c17b1
// https://democracy.cambridge.gov.uk/Data/North%20Area%20Committee/20090319/Agenda/Item%203.3%20-%20208%20Green%20End%20Road.pdf
const buff = coat('gault:#d8bf94:#c9bca2:0.43')
const lime = 'render:#e9e6dc'
const cedar = 'matte:#50505a'
const trim = 'matte:#37363b'
const slate = 'slate:#808085'
const white = 'enamel:#e7e5df'
const eaves = 6.092,
  low = 3.015
const at = ([x, z]: Vec2, h: number): P3 => [x, h, z]
const middle = (a: Vec2, b: Vec2, h: number): P3 => [(a[0] + b[0]) / 2, h, (a[1] + b[1]) / 2]

// Two runs of pitched roof share the valley above the corner door
// and the diagonal hip towards the rear gardens.
function slope(k: Kit, a: Vec2, b: Vec2, h: number, left: P3, right: P3) {
  sheet(k, [at(a, h), at(b, h), right, left], slate)
  k.rod(...at(a, h), ...at(b, h), 0.061, trim, 7)
}

function upperEnd(k: Kit, a: Vec2, b: Vec2, h: number, peak: P3, finish: string) {
  sheet(k, [at(a, h), at(b, h), peak], finish)
  for (const p of [a, b]) k.rod(...at(p, h), ...peak, 0.068, white, 5)
}

function wall(k: Kit, w: number, base: number, h: number) {
  k.box(w / 2, (base + h) / 2, -0.083, w + 0.018, h - base, 0.154, lime)
  masonry(k, 0, w, base, 2.342, 0, buff)
  k.box(w / 2, 0.148, 0.015, w, 0.127, 0.041, 'brick:#946647')
}

function boards(k: Kit, start: number, end: number, top: number) {
  const x = (start + end) / 2,
    w = end - start
  k.box(x, (top + 2.342) / 2, 0.021, w, top - 2.342, 0.056, cedar)
  const n = Math.round((top - 2.342) / 0.158)
  for (let i = 1; i < n; i++) panel(k, x, 2.342 + ((top - 2.342) * i) / n, 0.054, w, 0.015, trim)
}

function dormer(k: Kit, x: number, w: number) {
  k.box(x, 7.383, -2.193, w, 1.988, 2.894, cedar)
  k.box(x, 8.399, -2.177, w + 0.165, 0.099, 3.113, 'metal:#777882')
  k.box(x, 8.305, -0.699, w + 0.057, 0.067, 0.094, trim)
  k.at(0, 0, -0.739, 0, () => glazed(k, x, 6.716, 1.339, 1.294, { lights: 2 }))
}

// Narrow glazed panels fill the upper leaves facing into the court.
function courtDoor(k: Kit, x: number, y: number) {
  houseDoor(k, x, y, 'enamel:#37383b', trim, false)
  for (const side of [-1, 1]) {
    panel(k, x + side * 0.141, y + 1.487, 0.086, 0.213, 0.797, 'glass:#64717b')
    panel(k, x + side * 0.141, y + 0.507, 0.086, 0.213, 0.611, 'enamel:#262628')
  }
  k.box(x, y + 0.944, 0.098, 0.285, 0.048, 0.036, 'metal:#b5b3a3')
}

function court(k: Kit, site: Feature) {
  const [a, b, c, d, e, f, g, h, i, j] = site.points
  // Intersections of the two long fronts with the outside flank walls.
  const left: Vec2 = [2021.097, -1787.198],
    right: Vec2 = [2029.554, -1765.471]
  const l = middle(left, i, 8.937),
    mid = middle(c, h, 8.937),
    r = middle(right, g, 8.937)
  slope(k, left, c, eaves, l, mid)
  slope(k, c, right, eaves, mid, r)
  slope(k, g, h, eaves, r, mid)
  slope(k, h, i, eaves, mid, l)
  k.rod(...mid, ...at(h, eaves), 0.055, trim, 6)
  for (const end of [l, r]) k.rod(...mid, ...end, 0.081, trim, 6)
  upperEnd(k, i, left, eaves, l, lime)
  upperEnd(k, right, g, eaves, r, lime)
  walls(
    k,
    site,
    eaves,
    (face, base, n) => {
      const w = face.w
      k.at(-w / 2, 0, 0, 0, () => {
        wall(k, w, base, eaves)
        const door = (x: number) => courtDoor(k, x, threshold(k, site, face, x - w / 2))
        if (n === 1 || n === 2) {
          const x = n === 1 ? 2.267 : 5.586
          k.rod(x, base, 0.066, x, eaves, 0.066, 0.049, trim)
        }
        if (n === 1) {
          boards(k, 2.326, w, 5.929)
          door(3.169)
          glazed(k, 1.158, 1.061, 0.913, 1.112)
          glazed(k, 4.299, 1.324, 0.528, 0.814, { lights: 1 })
          glazed(k, 1.131, 3.796, 0.956, 1.399)
          k.at(0, 0, 0.058, 0, () => {
            glazed(k, 3.956, 3.728, 1.249, 1.213)
            glazed(k, 5.353, 3.763, 0.589, 1.192, { lights: 1 })
          })
          dormer(k, 1.091, 1.883)
          dormer(k, 5.715, 1.961)
        } else if (n === 2) {
          boards(k, 0, 5.496, 5.929)
          door(1.43)
          door(4.935)
          for (const x of [2.471, 3.853]) glazed(k, x, 1.342, 0.563, 0.814, { lights: 1 })
          k.at(0, 0, 0.058, 0, () => {
            glazed(k, 1.429, 3.734, 0.561, 1.217, { lights: 1 })
            glazed(k, 2.387, 4.465, 0.473, 0.471, { lights: 1 })
            glazed(k, 3.898, 3.759, 1.394, 1.253)
          })
          glazed(k, 6.873, 1.063, 1.357, 1.061)
          glazed(k, 6.875, 3.794, 1.095, 1.368)
          dormer(k, 7.513, 1.871)
        } else if (n === 5 || n === 6) {
          for (const part of [0.171, 0.493, 0.824]) {
            glazed(k, w * part, 0.196, 2.023, 2.036)
            glazed(k, w * part, 3.472, 1.401, 1.389)
          }
        }
      })
    },
    [left, b, c, d, right, g, h, i]
  )
  wing(k, site, left, j, a, b, 2)
  wing(k, site, d, e, f, right, 0)
}

// The white verge frames a pair of casements in the dark boarding.
// The second, less visible, end uses the same section in reverse.
function wing(k: Kit, site: Feature, backLeft: Vec2, left: Vec2, right: Vec2, backRight: Vec2, entry: number) {
  const peak = middle(left, right, 5.836),
    back = middle(backLeft, backRight, 5.836)
  slope(k, backLeft, left, low, back, peak)
  slope(k, right, backRight, low, peak, back)
  upperEnd(k, left, right, low, peak, cedar)
  k.rod(...peak, ...back, 0.065, trim, 6)
  walls(
    k,
    site,
    low,
    (face, base, n) => {
      if (n === 3) return
      const w = face.w
      k.at(-w / 2, 0, 0, 0, () => {
        wall(k, w, base, low)
        boards(k, 0, w, low)
        if (n === 1) {
          k.at(0, 0, 0.059, 0, () => glazed(k, w / 2, 4.014, 1.972, 1.027))
          glazed(k, 1.243, 0.911, 1.317, 1.247)
          for (const x of [w - 2.111, w - 1.238]) glazed(k, x, 0.957, 0.481, 1.19, { lights: 1 })
        } else if (n === entry) {
          houseDoor(k, w / 2, threshold(k, site, face, 0), 'enamel:#37383b', trim)
        }
      })
    },
    [backLeft, left, right, backRight]
  )
}

export default {
  homes: { w135932562: court },
  *paint(k) {
    yield* paintYard(k, courtyard)
    const [x, z] = bike.at
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, bike.yaw, () => {
        motorcycle(k)
        k.box(0, 0.732, -0.746, 0.278, 0.073, 0.041, 'enamel:#b94f32')
        k.box(0, 0.598, -0.762, 0.196, 0.142, 0.021, 'matte:#e6bd56', 0.126)
      })
    )
  },
} satisfies Place
