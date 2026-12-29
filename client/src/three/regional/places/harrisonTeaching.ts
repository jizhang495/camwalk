import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { clump } from '../../plants'
import { dishLamp } from '../graftonFittingsParts'
import { barRail, panel } from '../libraryParts'
import type { Place } from '../placePainters'
import { gardenWall, pave, shrub } from '../placeParts'
import { clearance, footWidth, ramp, roadSection } from '../roadSection'
import { strip, thicket } from '../ruralParts'
import { drive, fence, hedge, lamps, origin, screen, wall, yaw } from './plans/harrisonTeaching'

// Mr Ignavy, 17 April 2022, https://www.geograph.org.uk/photo/7172057.
// Estimate the two-metre iron bays, stepped end pier and trellis from
// the view towards the Faculty of Education. The enclosure depth, size
// of the tree and shape behind the pale metal screen are uncertain.
const brick = 'stock:#b1b3a6:#8d8b7c'
const iron = 'enamel:#202326'

function gate(k: Kit) {
  const boards = ['#4c372f', '#45332f', '#392b26', '#584037', '#41312f']
  terrain(k, () =>
    k.at(origin[0], 0, origin[1], yaw, () => {
      k.box(19, 1.07, 4.86, 0.42, 2.56, 0.42, brick)
      k.box(19, 2.4, 4.86, 0.45, 0.1, 0.45, 'stone:#b3ab98')
      k.box(19, 2.5, 4.86, 0.3, 0.13, 0.3, brick)
      // Two leaves, with the ledges and stiles on the yard side.
      for (const x of [15.55, 17.71]) {
        for (const y of [0.28, 1.64]) k.box(x, y, 4.74, 2.14, 0.11, 0.055, iron)
        for (const s of [-1, 1]) k.box(x + s * 1.03, 0.96, 4.74, 0.07, 1.8, 0.06, iron)
        for (let i = 0; i < 18; i++) {
          const u = x + (i - 8.5) * 0.119
          k.box(u, 0.96, 4.69, 0.114, 1.8, 0.046, '#352927')
          // Street face looks down local -Z. Run the grain up each plank.
          panel(k, u + 0.057, u - 0.057, 0.06, 1.86, 'weatheredOak:' + boards[i % boards.length], 4.66)
        }
      }
      for (const x of [11.9, 13.15, 14.4]) k.box(x, 0.88, 4.7, 0.085, 1.99, 0.09, '#79553f')
      for (let i = 1; i < 20; i++) {
        if (i !== 10) k.box(11.9 + i * 0.125, 0.98, 4.68, 0.037, 1.72, 0.03, '#a47a4f')
      }
      for (let i = 0; i < 11; i++) k.box(13.15, 0.16 + i * 0.166, 4.72, 2.5, 0.04, 0.052, '#996442')
    })
  )
  const [x, z] = screen
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      k.box(0, 0.96, 0, 3.36, 2.24, 1.49, 'ribbedMetal:#777879')
      k.box(0, 2.62, 0, 3.4, 1.15, 1.56, 'enamel:#bcc7c6')
      for (const y of [2.08, 2.32, 3.18]) k.box(0, y, 0, 3.48, 0.045, 1.65, 'metal:#c7cdcd')
    })
  )
}

function approach(k: Kit) {
  const way = region.roads.find((f) => f.id === 'w4235898')!
  const section = roadSection(way, 10)
  const { d, half, point } = section
  const start = clearance + ramp
  for (const side of [-1, 1]) {
    // Match harrisonCourts at 35 m and keep the service junction drop.
    const walk = side === 1 ? 'asphalt:#b5a999' : 'asphalt:#bea28c'
    const lip = side * (half + 0.17)
    const back = side * (half + footWidth(way))
    strip(
      k,
      section,
      lip,
      back,
      walk,
      [
        [-0.008, 0.041],
        [-0.008, 0.073],
      ],
      clearance / d,
      start / d
    )
    strip(k, section, lip, back, walk, [0.041, 0.073], start / d, 14 / d)
    strip(k, section, lip, back, walk, [0.041, 0.073], 17.2 / d, 26 / d)
    const old = side === 1 ? 'asphalt:#8d8980' : walk
    strip(k, section, lip, back, old, [0.041, 0.073], 26 / d, 35 / d)
    // Six rows of blisters per 400 mm slab, in the kerb frame.
    const inner = lip + side * 0.8
    const [from, to] = side > 0 ? [14 / d, 17.2 / d] : [17.2 / d, 14 / d]
    const a = point(from, lip, 0.041)
    const c = point(to, inner, 0.061)
    const tactile = 'tactile:#d6bf8e'
    k.tri(a, point(from, inner, 0.061), c, tactile, [
      [0, 0],
      [0, 2],
      [8, 2],
    ])
    k.tri(a, c, point(to, lip, 0.041), tactile, [
      [0, 0],
      [8, 2],
      [8, 0],
    ])
    strip(k, section, inner, back, walk, [0.061, 0.073], 14 / d, 17.2 / d)
    // Worn gutter and broken paint, with a gap at the drain.
    strip(k, section, side * (half - 0.15), side * half, 'asphalt:#989083', -0.003, 17.2 / d, 35 / d)
    for (const j of [0, 1]) {
      const r = side * (half - 0.2 - 0.12 * j)
      for (let i = 0; i < 20; i++) {
        const s = 18.2 + i * 0.81 + 0.21 * j
        if (side > 0 && i === 3) continue
        const length = 0.04 + ((i * 7 + 5 * j + side + 1) % 13) * 0.034
        strip(k, section, r, r + side * 0.05, 'marking:#ac9869', 0.0005, s / d, (s + length) / d)
      }
    }
  }
  // Pale crossing and worn approach triangle. The surface stays flush
  // because the existing walking grade continues through here.
  strip(k, section, -half, half, 'aggregate:#ddd7c9', -0.002, 14 / d, 17.2 / d)
  strip(k, section, -half + 0.15, half - 0.15, 'asphalt:#b7b0a6', -0.003, 17.2 / d, 18.65 / d)
  strip(k, section, -half, half, 'asphalt:#938c82', -0.001, 18.65 / d, 18.7 / d)
  k.tri(point(18.2 / d, 1.18, 0), point(17.2 / d, 1.53, 0), point(18.2 / d, 1.88, 0), 'marking:#979589')
  strip(k, section, 2.21, 2.79, 'metal:#514d49', 0.002, 20.62 / d, 21.17 / d)
  strip(k, section, 2.25, 2.75, 'grate:#928e86', 0.006, 20.66 / d, 21.13 / d)
}

function* railGarden(k: Kit) {
  pave(k, [drive(19, 4.62), drive(35, 4.62), wall[2], wall[1]], -0.012, 'grass:#b0e358')
  // Uneven clumps climb through the last two bays of the rail.
  for (let i = 0; i < 10; i++) {
    const s = 19.32 + 0.42 * i
    const size = 0.62 - 0.035 * i + 0.095 * Math.sin(5 * i)
    shrub(k, ...drive(s, 4.7 + 0.08 * Math.cos(i)), size, i % 3 ? '#698b39' : '#527438')
    if (i % 3 === 0) yield
  }
  for (let i = 0; i < 32; i++) {
    const [x, z] = drive(19.4 + 0.24 * i, 5 + 0.21 * Math.sin(i * 2.4))
    const h = i < 18 ? 0.38 + 0.23 * Math.cos(2 * i) : 0.16 + 0.05 * Math.cos(i)
    rigid(k, k.ground(x, z), () =>
      clump(k, [x, -0.04, z], h, 0.52, i % 4 ? '#9eb348' : '#b3a460', { cards: 6, seed: i })
    )
  }
  // The dark planting behind the tree breaks the foot of the back wall.
  thicket(k, [drive(28, 19.45), drive(20, 19.45)], 1.1, 0.78, { size: 0.68, sprays: 8 })
}

export default {
  *paint(k) {
    terrain(k, () => approach(k))
    yield
    barRail(k, fence[0], fence[1], 1.72, iron, 0.105)
    gardenWall(k, wall, 1.88, brick, 'stone:#a9aa96', 0.26)
    gate(k)
    yield
    yield* railGarden(k)
    pave(k, [drive(11.9, 4.43), drive(19, 4.43), drive(19, 10), drive(11.9, 10)], -0.018, 'aggregate:#abab9d')
    for (const [x, z] of lamps) rigid(k, k.ground(x, z), () => k.at(x, 0, z, 0, () => dishLamp(k, 5.28)))
    yield
    for (const s of [12.13, 12.54, 13.15, 13.7, 14.14]) shrub(k, ...drive(s, 4.77), 0.46, '#71813c')
    yield
    thicket(k, hedge, 1.55, 1.97, {
      core: ['#86704e', '#8a624f', '#787949'],
      tints: ['#d0af73', '#d0b399', '#adc071'],
      sprays: 8,
    })
    thicket(k, [drive(-4.6, 5.51), drive(-13, 5.2)], 1.12, 0.65, { size: 0.68, sprays: 9 })
    for (const s of [-4.5, -7, -13.5, -17, -21]) shrub(k, ...drive(s, 5.15), 0.76, '#637d48')
  },
} satisfies Place
