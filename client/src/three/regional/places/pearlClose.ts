import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { panel, windowGlass } from '../../wallPanel'
import { onGround } from '../brickWalls'
import { coat, panel as masonry } from '../homeFinish'
import type { Place } from '../placePainters'
import { pave, pitched, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { apron, columns, court, ground, low, posts, yaw } from './plans/pearlClose'

// The wing over the passage has its own dormer spacing. See the
// photograph of the first-floor flat at w135700039, Pearl Close.
const brick = coat('gault:#d3aa79')
const trim = 'enamel:#f4f1e9'
const iron = 'metal:#333739'
const stone = 'castConcrete:#e3c997'
const lead = 'metal:#747372'
const eaves = 6.014

function windowPair(k: Kit, x: number, y: number, count: number, stonework: boolean) {
  const w = count * 0.446 + 0.075
  k.box(x, y + 0.595, 0.035, w, 1.19, 0.101, trim)
  for (let i = 0; i < count; i++) {
    const centre = x + (i - (count - 1) / 2) * 0.446
    windowGlass(k, centre, y + 0.454, 0.09, 0.382, 0.766, Math.round(x * 11))
    windowGlass(k, centre, y + 1.013, 0.09, 0.382, 0.223, Math.round(x * 11) + 1)
  }
  if (stonework) {
    k.box(x, y + 1.292, 0.024, w + 0.222, 0.199, 0.077, stone)
    k.box(x, y - 0.057, 0.037, w + 0.222, 0.125, 0.131, stone)
  }
}

function elevation(k: Kit, length: number, front: boolean) {
  const bays = front
    ? [
        [2.436, 4],
        [4.936, 2],
        [7.412, 2],
      ]
    : [
        [1.965, 3],
        [4.943, 2],
        [7.641, 2],
        [10.831, 4],
        [14.281, 3],
        [17.562, 3],
        [21.224, 3],
      ]
  for (const [x, count] of bays) {
    windowPair(k, x, 3.706, count, true)
    const w = count * 0.446 + 0.472
    k.box(x, 6.949, -1.358, w, 1.534, 1.993, lead)
    k.box(x, 7.769, -1.376, w + 0.18, 0.137, 2.24, 'metal:#656460')
    k.at(x, 0, -0.36, 0, () => windowPair(k, 0, 6.357, count, false))
  }
  k.box(length - 0.139, 3.224, 0.09, 0.084, 5.362, 0.113, iron)
}

function passage(k: Kit, site: Feature) {
  walls(k, site, eaves, ({ w }, _, i) => {
    masonry(k, -w / 2, w / 2, low + 0.158, eaves, 0, brick)
    if (i % 2) k.at(-w / 2, 0, 0, 0, () => elevation(k, i === 1 ? 9.167 : w, i === 1))
  })
  const outline = ground.map(([x, z]) => court(x, z))
  walls(
    k,
    site,
    low,
    ({ w }, base, i) => {
      masonry(k, -w / 2, w / 2, base, low, 0, brick)
      if (i === 4) for (const x of [-7.068, -3.782, -0.883, 5.314, 8.037]) windowPair(k, x, 1.017, 3, true)
      if (i !== 0 && i !== 4) return
      const x = i === 0 ? -1.327 : 2.368
      k.box(x, 1.138, 0.037, 1.472, 2.288, 0.102, stone)
      panel(k, x, 1.037, 0.104, 1.185, 2.16, iron)
      windowGlass(k, x, 1.362, 0.115, 0.819, 1.142, 18)
      k.box(x + 0.41, 1.084, 0.149, 0.041, 0.53, 0.039, trim)
    },
    outline
  )
  const [x, z] = court(0, 0)
  k.at(x, 0, z, yaw, () => {
    k.box(11.694, low + 0.087, -4.177, 23.464, 0.174, 8.392, stone)
    for (const [u, v] of columns) k.cyl(u, 1.136, v, 0.113, 0.113, 2.574, iron, 8)
    k.sign(1.968, 2.684, 0.066, 0.282, 0.371, '2 m', '#e6cc68', '#23272c', 0, { height: 0.445 })
    k.at(11.698, 0, -4.177, 0, () =>
      pitched(k, {
        w: 11.729,
        d: 4.196,
        eaves,
        ridge: 9.869,
        finish: 'slate:#656462',
        wall: brick.tint,
        over: 0.134,
        trim,
      })
    )
  })
}

function balcony(k: Kit, w: number) {
  k.box(0, 2.48, 0.545, w, 0.147, 1.117, iron)
  const n = Math.ceil(w / 0.139)
  for (let i = 0; i <= n; i++) k.box(w * (i / n - 0.5), 3.052, 1.081, 0.027, 1.047, 0.027, iron)
  k.box(0, 3.578, 1.081, w + 0.042, 0.062, 0.053, iron)
  for (const x of [-w / 2, w / 2]) {
    k.box(x, 3.578, 0.542, 0.053, 0.062, 1.081, iron)
    for (let i = 1; i <= 7; i++) k.box(x, 3.052, i * 0.136, 0.027, 1.047, 0.027, iron)
  }
}

export default {
  homes: { w135700039: passage },
  *paint(k) {
    // The through drive is a tunnel in OSM. Keep its low-friction surface
    // continuous across both door thresholds and out to the rear apron.
    pave(
      k,
      [court(0.141, 2.812), court(4.197, 2.812), court(4.197, -9.53), court(0.141, -9.53)],
      -0.009,
      'asphalt:#8d8374'
    )
    pave(
      k,
      [court(3.716, -1.891), court(9.081, -1.891), court(9.081, 14.68), court(3.716, 14.68)],
      -0.018,
      'aggregate:#beb4a1'
    )
    pave(
      k,
      [court(-5.515, 0.959), court(-0.011, 0.959), court(-0.011, 3.379), court(-5.515, 3.379)],
      -0.018,
      'flags:#d2c6ac'
    )
    pave(
      k,
      [court(4.143, 1.798), court(8.412, 1.798), court(8.412, 2.512), court(4.143, 2.512)],
      -0.006,
      'flags:#e0cfac'
    )
    // Across the narrow rear verge, from the door to the parking aisle.
    pave(
      k,
      [court(10.7, -8.32), court(12.04, -8.32), court(12.04, -12.335), court(10.7, -12.335)],
      -0.012,
      'flags:#c2b59d'
    )
    yield
    onGround(k, court(-2.764, 0.925), yaw, () => balcony(k, 4.857))
    yield
    onGround(k, court(9.149, 2.601), yaw - Math.PI / 2, () => balcony(k, 5.099))
    for (const [u, v] of posts)
      onGround(k, court(u, v), yaw, () => k.cyl(0, 1.129, 0, 0.068, 0.068, 2.636, iron, 8))
    yield
    yield* paintYard(k, apron)
  },
} satisfies Place
