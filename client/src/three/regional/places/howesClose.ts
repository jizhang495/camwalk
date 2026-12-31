import { rng } from '../../../art/pixel'
import { rigid, terrain, type Kit } from '../../kit'
import { clump, foliage, leafCard, leafSprays } from '../../plants'
import { sheetSign } from '../kingStreetEast'
import type { Place } from '../placePainters'
import { along, sheet, shrub, type P3 } from '../placeParts'
import { thicket, tuft } from '../ruralParts'
import { quad } from '../wychfieldParts'
import { at, gate, lights, scrub, stopCentre, stopDepth, stops, wire, yaw } from './plans/howesClose'

// Hugh Venables, 26 January 2024, https://www.geograph.org.uk/photo/7700557.
// Look in from Whitehouse Lane. The centre latch, right-hand hinge and
// ends of the two blocks fix the approximate widths of the folded leaves.
const green = 'enamel:#134736'
const steel = 'metal:#92968e'

function palisade(k: Kit) {
  for (const side of [-1, 1]) {
    k.box(side * 2, 0.704, 0, 0.134, 1.562, 0.134, green)
    k.box(side * 0.034, 0.771, 0, 0.058, 1.37, 0.082, green)
    k.box(side * 1.87, 0.74, 0, 0.055, 1.31, 0.055, green)
    for (const y of [0.22, 1.22]) {
      k.box(side * 0.96, y, -0.012, 1.8, 0.093, 0.056, green)
      k.cyl(side * 1.916, y, 0.018, 0.024, 0.024, 0.12, steel, 7)
    }
    // Two folds and a pointed crown let daylight through from the
    // opposite side, including the thin edge of each pale in profile.
    for (let i = 0; i < 12; i++) {
      const x = side * (0.136 + i * 0.152)
      for (const d of [-1, 1]) {
        const u = x + 0.033 * d
        sheet(
          k,
          [
            [x, 0.084, 0.021],
            [u, 0.084, 0.057],
            [u, 1.409, 0.057],
            [x, 1.46, 0.021],
          ],
          d > 0 ? 'enamel:#1b6046' : 'enamel:#0d3027'
        )
        quad(k, Math.min(u, u + d * 0.008), Math.max(u, u + d * 0.008), 0.084, 1.41, 0.057, green)
      }
      k.box(x, 1.22, 0.032, 0.012, 0.012, 0.017, 'metal:#646a60')
    }
    k.box(side * 0.12, 0.987, 0.047, 0.21, 0.041, 0.04, green)
    k.box(side * 0.207, 0.884, 0.047, 0.037, 0.223, 0.04, green)
  }
  // Hanging chain across the latch, with alternate links edge-on.
  for (let i = -5; i <= 5; i++) {
    const x = i * 0.038,
      y = 0.857 + x * x * 2.6
    const turn = Math.atan(5.2 * x)
    if (i % 2) k.box(x, y, 0.091, 0.057, 0.008, 0.024, steel, 0, 0, turn)
    else {
      for (const d of [-1, 1]) {
        k.box(x, y + 0.011 * d, 0.091, 0.047, 0.006, 0.006, steel, 0, 0, turn)
        k.box(x + d * 0.018, y + d * 0.018 * Math.tan(turn), 0.091, 0.006, 0.025, 0.006, steel)
      }
    }
  }
  k.box(0.049, 0.808, 0.098, 0.079, 0.069, 0.037, 'metal:#825534')
  k.box(0.94, 0.845, 0.07, 1.14, 0.73, 0.018, '#989990')
  sheetSign(k, [0.94, 0.845, 0.084], 1.132, 0.722, 600, (ctx, w, h) => {
    ctx.fillStyle = '#18234e'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#fcfbf3'
    ctx.font = '500 22px Arial'
    ctx.fillText('Anglia Ruskin', w * 0.73, h * 0.138)
    ctx.fillText('University', w * 0.73, h * 0.202)
    ctx.textAlign = 'center'
    ctx.font = '400 61px Arial'
    ctx.fillText('Private Property', w / 2, h * 0.47)
    ctx.font = '36px Arial'
    ctx.fillText('Access to and use of this land', w / 2, h * 0.64)
    ctx.fillText('only with permission of', w / 2, h * 0.764)
    ctx.fillText('Anglia Ruskin University', w / 2, h * 0.888)
  })
}

// The concrete stops have two rows of tapered bosses and chipped top arrises.
function stop(k: Kit, width: number, top: number) {
  const cast = 'castConcrete:#b7a38f',
    worn = 'castConcrete:#837365'
  const rand = rng(Math.round(width * 100))
  function casting(x: number, z: number, y: number, w: number, d: number, rise: number, cut: number) {
    const ring = (height: number, inset: number): P3[] =>
      [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ].map(([a, b]) => {
        const bevel = inset * (0.8 + rand(0.4))
        return [x + a * (w / 2 - bevel), height, z + b * (d / 2 - bevel)]
      })
    const foot = ring(y, 0),
      head = ring(y + rise, cut)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      sheet(k, [foot[i], foot[j], head[j], head[i]], rand() < 0.26 ? worn : cast)
    }
    sheet(k, head, rise < 0.04 ? 'aggregate:#766659' : 'aggregate:#a69481')
  }
  k.box(0, top / 2 - 0.055, 0, width, top + 0.04, stopDepth, cast)
  casting(0, 0, top - 0.035, width, stopDepth, 0.035, 0.031)
  for (let i = 0; i < 4; i++)
    for (const z of [-0.166, 0.166])
      casting(((i - 1.5) * (width - 0.3)) / 3, z, top, 0.165, 0.17, 0.043 + rand(0.012), 0.049)
  k.cyl(0, top + 0.001, 0, 0.056, 0.061, 0.006, 'metal:#756955', 12)
  k.cyl(0, top + 0.005, 0, 0.042, 0.042, 0.004, '#332c25', 12)
  for (let i = 0; i < 55; i++) {
    const x = (rand() - 0.5) * (width - 0.05)
    const y = top - 0.036 - rand() ** 2 * 0.114
    const z = stopDepth / 2 + 0.001
    k.tri([x, y, z], [x + rand(0.017), y, z], [x - rand(0.006), y - rand(0.028), z], worn)
  }
}

// Thorny stems trail from the right post and catch in the top rail.
// Keep the summer foliage used by neighbouring stretches of the lane.
function brambles(k: Kit) {
  const rand = rng(7700557)
  const stem = (nodes: P3[]) => {
    for (let i = 1; i < nodes.length; i++) {
      const [x, y, z] = nodes[i - 1],
        [u, v, w] = nodes[i]
      k.rod(x, y, z, u, v, w, 0.006, '#644532', 5)
      for (let j = 0; j < 4; j++) {
        const t = j / 4,
          side = j % 2 ? 1 : -1
        const dx = side * (0.036 + rand(0.092)),
          dy = 0.137 - rand(0.29)
        leafCard(
          k,
          (a, b) => [
            x + t * (u - x) + dx * b - dy * a * 0.35,
            y + t * (v - y) + dy * b + dx * a * 0.35,
            z + t * (w - z) + 0.036 * b,
          ],
          side > 0 ? '#85885d' : '#91a271'
        )
      }
    }
  }
  stem([
    [2.96, 1.11, 0],
    [2.27, 0.8, 0.1],
    [1.71, 0.87, 0.13],
    [1.21, 0.74, 0.14],
    [0.73, 0.65, 0.16],
    [0.2, 0.69, 0.18],
  ])
  stem([
    [2.58, 0.89, 0.01],
    [2.2, 0.71, 0.33],
    [1.77, 0.78, 0.43],
    [1.18, 0.73, 0.67],
    [1.37, 0.65, 0.9],
  ])
  stem([
    [1.21, 0.74, 0.14],
    [1.03, 0.95, 0.116],
    [0.82, 1.16, 0.12],
    [0.56, 1.36, 0.074],
    [0.4, 1.44, 0.039],
  ])
  stem([
    [-2.12, 1.42, 0.12],
    [-1.72, 1.29, 0.14],
    [-1.54, 1.19, 0.09],
    [-1.27, 1.13, 0.079],
  ])
  stem([
    [0.25, 0.025, 0.72],
    [0.14, 0.32, 0.79],
    [0.061, 0.54, 0.48],
    [0.2, 0.69, 0.18],
  ])
  stem([
    [2.4, 0.06, 0.04],
    [2.18, 0.34, 0.47],
    [2.11, 0.61, 0.55],
    [1.62, 0.78, 0.57],
  ])
}

// The lane trees carry the high crowns. A lower fork reaches across the
// entrance from the east trunk. Leave the sightline to the pavilion below.
function overhang(k: Kit) {
  const rand = rng(370695829),
    { tints } = foliage('#637641')
  // Leaf sprays on a bare branch need a stem all the way to each card.
  const twig = (a: P3, b: P3, radius: number) => {
    k.rod(...a, ...b, radius, 'bark:#594934', 4)
    for (let j = 1; j <= 5; j++) {
      const t = j / 5,
        dx = (j % 2 ? 1 : -1) * (0.05 + rand(0.11)),
        dy = rand(0.24) - 0.13,
        dz = rand(0.24) - 0.12
      leafCard(
        k,
        (u, v) => [
          a[0] + t * (b[0] - a[0]) + dx * v - dy * u * 0.27,
          a[1] + t * (b[1] - a[1]) + dy * v + dx * u * 0.27,
          a[2] + t * (b[2] - a[2]) + dz * v,
        ],
        tints[j % tints.length]
      )
    }
  }
  const limb = (radius: number, nodes: P3[]) => {
    for (let i = 1; i < nodes.length; i++) {
      const a = nodes[i - 1],
        b = nodes[i]
      k.rod(...a, ...b, radius * (1 - (i - 1) / nodes.length), 'bark:#594934', 6)
      for (const side of [-1, 1]) {
        const tip: P3 = [b[0] + side * (0.17 + rand(0.4)), b[1] - 0.16 + rand(0.53), b[2] + rand() - 0.5]
        twig(b, tip, 0.012)
        for (const d of [-1, 1])
          twig(tip, [tip[0] + side * rand(0.27), tip[1] + d * rand(0.28), tip[2] + rand(0.36) - 0.18], 0.006)
      }
    }
  }
  const fork: P3 = [1.82, 3.49, -1.42]
  limb(0.081, [[3.3, 3.57, -0.55], [2.7, 3.52, -0.99], fork, [0.35, 3.27, -1.66], [-0.95, 3.39, -2.2]])
  limb(0.041, [fork, [1.34, 3.16, -1.68], [0.9, 2.63, -1.84], [0.64, 2.32, -2.06]])
  limb(0.032, [fork, [0.91, 3.41, -1.06], [0.32, 3.04, -0.83]])
  limb(0.047, [
    [-2.5, 3.2, -1.55],
    [-2.03, 2.85, -1.4],
    [-1.46, 2.61, -1.95],
  ])
}

function verge(k: Kit) {
  const rand = rng(304)
  const ivy = foliage('#546630')
  for (let i = 0; i < 21; i++) {
    const [x, z] = at(2.7 + rand(0.72), 0.16 + rand(0.34))
    leafSprays(k, [x, k.ground(x, z) + 0.23 + i * 0.118, z], 0.29, ivy, rand, 16)
  }
  for (let i = 0; i < 53; i++) {
    const [x, z] = at(rand(5.5) - 2.65, -0.42 - rand(1.92))
    clump(k, [x, k.ground(x, z) - 0.04, z], 0.37 + rand(0.6), 0.77, '#707044', { cards: 6, seed: i })
  }
  // Uncut grass by the fence, at the margins of the drive and below
  // the pavilion windows. Leave a gap in front of the blue door.
  for (const side of [-1, 1])
    for (let i = 0; i < 28; i++) {
      const [x, z] = at(side * (1.88 + rand(1.36)), -0.2 - i * 0.67)
      clump(k, [x, k.ground(x, z) - 0.05, z], 0.28 + rand(0.55), 0.55 + rand(0.45), '#989158', {
        cards: 5,
        seed: i,
      })
      if (i % 4 === 2) tuft(k, x, z, 0.55 + rand(0.47), '#958651')
    }
  for (let i = 0; i < 26; i++) {
    const [x, z] = at(3.2 + rand(11), -3 - rand(12))
    clump(k, [x, k.ground(x, z) - 0.04, z], 0.39 + rand(0.49), 0.73 + rand(1.36), '#b4a971', {
      cards: 5,
      seed: i,
    })
  }
  for (let i = 0; i < 20; i++) {
    const x = -1512.9 + i * 0.222,
      z = -2291.34 - i * 0.33
    clump(k, [x, k.ground(x, z) - 0.03, z], 0.55 + rand(0.72), 0.94, '#7c7648', { cards: 6, seed: i })
    if (i % 6 === 0) shrub(k, x, z, 0.69, '#65743c')
  }
}

export default {
  *paint(k) {
    rigid(k, k.ground(...gate), () =>
      k.at(gate[0], 0, gate[1], yaw, () => {
        palisade(k)
        for (const { x, width, height } of stops) k.at(x, 0, stopCentre, 0, () => stop(k, width, height))
        brambles(k)
        overhang(k)
      })
    )
    yield
    along(k, wire, 2, (w) => {
      k.box(w / 2, 0.68, 0, 0.047, 1.57, 0.047, green)
      for (let y = 0.18; y < 1.48; y += 0.124) quad(k, -w / 2, w / 2, y, y + 0.008, 0, green)
      for (let x = 0.072; x < w; x += 0.093) quad(k, x - w / 2, x - w / 2 + 0.007, 0.09, 1.44, 0.005, green)
    })
    yield
    for (const [, line, depth, height] of scrub) {
      thicket(k, line, depth, height, { size: 0.73, sprays: 6, core: ['#496438', '#445b32', '#536935'] })
      yield
    }
    verge(k)
    yield
    for (const [x, z, h] of lights) {
      terrain(k, () =>
        k.at(x, 0, z, yaw, () => {
          k.cyl(0, h / 2 - 0.08, 0, 0.041, 0.076, h + 0.12, steel, 8)
          k.box(0, h - 0.12, 0, 1.19, 0.055, 0.066, steel)
          for (const side of [-1, 0, 1])
            k.at(side * 0.5, h, 0, side * 0.59, () => {
              k.box(0, 0, 0, 0.36, 0.25, 0.19, 'metal:#827f70', -0.5)
              k.box(0, -0.055, -0.096, 0.32, 0.211, 0.042, '#e7e2d8', -0.5)
            })
        })
      )
      yield
    }
  },
} satisfies Place
