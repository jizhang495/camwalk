import { terrain, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { shrub } from '../placeParts'
import { sapling, strip, tuft } from '../ruralParts'
import { front, posts, rack, railYaw } from './plans/carltonNorth'

// Follow the dogleg on the two-way path at Arbury Primary School.
// There is a separate walk straight through the southern turn.
// https://hembrow.eu/cambridgecycling/cambridge.html
const ribbon: NonNullable<Place['ribbon']> = (k, f, i, section) => {
  const { d, half } = section
  if (f.id !== 'w356317764') {
    // The north end tapers into the path along the Brimley Road corner.
    const taper = f.id === 'w400576768' && i === 1
    if (f.id === 'w928562990') {
      strip(k, section, -half, half, 'asphalt:#99938b', 0.007, 0.53, 1)
      return
    }
    strip(k, section, taper ? [-half, -0.86] : -half, half, 'asphalt:#99938b', 0.007)
    strip(k, section, half - 0.075, half, 'stone:#bbb5a7', 0.012)
    return
  }

  strip(k, section, -half, half, 'asphalt:#ada9a4', -0.008)
  // Keep the channel flush at the way junctions, drives and crossings.
  const edge = (side: number, l = 0, r = d) => {
    strip(k, section, side * half, side * (half + 0.15), 'stone:#aaa69d', 0.004, l / d, r / d)
    strip(k, section, side * (half - 0.09), side * half, 'asphalt:#847c73', -0.001, l / d, r / d)
  }
  if (i === 0) edge(-1, 4.5, 32.6)
  else if (i === 1) {
    edge(-1, 34.8, 40.6)
    edge(-1, 49.7, d - 2.84)
    edge(1, 2.5, 51.8)
    edge(1, 59.5, d - 2.84)
  } else if (i === 2) edge(1, 1.8)
  else if (i === 3) {
    // Separate drops at Nos. 83 and 85. Leave a strip of grass for each
    // timber post and carry the footway across the drives.
    strip(k, section, -6.96, -half, 'asphalt:#8f8c88', -0.012, 10.34 / d, 14.98 / d)
    strip(k, section, -6.91, -half, 'asphalt:#928b7f', -0.012, 17.68 / d, 22.51 / d)
    edge(-1, 14.98, 17.68)
    edge(1, 0, 10.8)
    edge(1, 58.2, d - 4.7)
  } else if (i === 4) {
    edge(-1, 1.7, d - 4.4)
    edge(1, 4.6)
  } else if (i === 5) {
    edge(-1, 4.8)
    edge(1)
  } else if (i === 6) {
    edge(-1, 0, d - 3.2)
    edge(1, 6.9)
  } else if (i === 7) {
    edge(-1, 3.4)
    edge(1)
  } else {
    for (const side of [-1, 1]) edge(side, i === 8 ? 0 : 1.8, d - (i === 8 ? 1.8 : 4.1))
  }
}

// A low wheel rack under the long front window of No. 42.
function wheelRack(k: Kit) {
  const steel = 'metal:#999c99'
  for (const z of [-0.17, 0.17]) k.box(0, 0.035, z, 1.95, 0.034, 0.045, steel)
  for (const x of [-0.8, -0.4, 0, 0.4, 0.8]) {
    for (const u of [x - 0.036, x + 0.036]) {
      k.rod(u, 0.04, -0.17, u, 0.39, 0.09, 0.013, steel, 5)
      k.rod(u, 0.04, 0.17, u, 0.39, 0.09, 0.013, steel, 5)
    }
  }
}

export default {
  ribbon,
  *paint(k) {
    // No. 85. Red and white reflectors both sides of the entrance.
    for (const [x, z] of posts) {
      terrain(k, () =>
        k.at(x, 0, z, 1.165, () => {
          k.box(0, 0.47, 0, 0.155, 1.22, 0.155, 'weatheredOak:#897159')
          k.box(0, 0.91, 0, 0.159, 0.096, 0.159, 'enamel:#d4ccba')
          k.box(0, 0.92, 0, 0.163, 0.036, 0.163, 'enamel:#9b3330')
        })
      )
      for (const t of [-1, 1]) tuft(k, x - t * 0.06, z + t * 0.13, 0.18, '#68733d')
    }
    sapling(k, ...front(5.81, 2.25), 2.16, 1.71)
    shrub(k, ...front(0.98, 2.3), 0.88, '#7d8c4e')
    shrub(k, ...front(5.81, 2.25), 1.36, '#778148')
    yield
    // The gravel at No. 89 meets a narrow concrete path to its dark garage.
    terrain(k, () =>
      k.at(204.1, 0, -2230.8, 1.3325, () => {
        k.convexGround(
          [
            [0.48, 0.03],
            [0.48, 5.6],
            [7.75, 6.2],
            [7.75, 0.03],
          ],
          -0.009,
          'aggregate:#ceb893'
        )
        k.convexGround(
          [
            [7.75, -2.6],
            [7.75, 6.2],
            [8.96, 6.2],
            [8.96, -2.6],
          ],
          -0.008,
          'asphalt:#c5b8a7'
        )
      })
    )
    terrain(k, () => k.at(rack[0], 0, rack[1], railYaw, () => wheelRack(k)))
    terrain(k, () =>
      k.at(235.7, 0, -2240.3, -1.9513, () =>
        k.sign(-1.03, 2.02, -0.217, 0.29, 0.18, '50', '#625746', '#eee8dc')
      )
    )
  },
} satisfies Place
