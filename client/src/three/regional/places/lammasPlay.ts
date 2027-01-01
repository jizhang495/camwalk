import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { bench } from '../kiteFurniture'
import { boxAt } from '../laidStreet'
import { climbingNet, spinnerSeats, swingSeats } from '../lammasClimbers'
import { cradleSwings, logSlide, springRocker } from '../matthewsGroundParts'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { pave, type P3 } from '../placeParts'
import { thicket } from '../ruralParts'
import { frameAt } from '../solidSpans'
import {
  cradles,
  dome,
  horns,
  horse,
  poles,
  rockers,
  roundabout,
  scrub,
  seats,
  spinner,
  timber,
  tower,
  tunnel,
} from './plans/lammasPlay'

const iron = 'metal:#6d7270'
const red = 'enamel:#a84238'
const bark = 'aggregate:#593f35'

function bed(k: Kit, at: Vec2, yaw: number, rx: number, rz: number, finish = bark) {
  const point = frameAt(at, yaw)
  const edge = Array.from({ length: 16 }, (_, i) =>
    point(rx * Math.cos((i * Math.PI) / 8), rz * Math.sin((i * Math.PI) / 8))
  )
  pave(k, edge, -0.009, finish)
}

// Worn rubber squares around the two hanging seats. Keep the occasional
// replacement blue and ochre tile amongst the grey, black, green and red.
function safetyTiles(k: Kit) {
  const palette = ['#5c7874', '#697e73', '#89948b', '#b95d49', '#2d3736', '#54817e', '#adaba0', '#738678']
  const random = rng(25815440)
  terrain(k, () =>
    k.at(spinner[0][0], 0, spinner[0][1], 0.343, () => {
      for (let u = -8; u < 8; u++)
        for (let v = -8; v < 8; v++) {
          if (Math.hypot(u + 0.5, v + 0.5) > 7.986) continue
          const x = u * 0.513,
            z = v * 0.513,
            d = 0.509
          const patch =
            u === -4 && v === 3
              ? '#3f89a1'
              : u === 2 && v === -3
                ? '#be9547'
                : palette[Math.floor(random(palette.length))]
          const tile = 'aggregate:' + patch
          k.tri([x, -0.003, z], [x, -0.003, z + d], [x + d, -0.003, z + d], tile)
          k.tri([x, -0.003, z], [x + d, -0.003, z + d], [x + d, -0.003, z], tile)
        }
    })
  )
}

// Short red roundabout and multi-seat horse, just beside the bank.
// Both are present on 30 July and 1 August 2023.
function riverside(k: Kit) {
  bed(k, roundabout, 0, 2.728, 2.611, 'aggregate:#a15a48')
  stand(k, roundabout, 0.28, () => {
    k.cyl(0, 0.082, 0, 0.997, 1.021, 0.178, 'metal:#47494a', 16)
    k.cyl(0, 0.481, 0, 0.054, 0.054, 0.739, red, 8)
    for (let i = 0; i < 4; i++)
      k.at(0, 0, 0, (i * Math.PI) / 2, () => {
        k.rod(0, 0.81, 0, 0.677, 0.81, 0, 0.024, red, 6)
        k.rod(0.677, 0.81, 0, 0.814, 0.698, 0, 0.024, red, 6)
        k.rod(0.814, 0.698, 0, 0.816, 0.17, 0, 0.024, red, 6)
        k.box(0.52, 0.444, 0.113, 0.364, 0.033, 0.212, '#383938')
        k.rod(0.44, 0.45, 0.113, 0.44, 0.172, 0.113, 0.024, iron, 6)
      })
  })
  bed(k, ...horse, 2.527, 1.612)
  stand(k, ...horse, () => {
    for (const x of [-0.996, 0.996]) {
      k.box(x, 0.207, 0, 0.63, 0.476, 0.126, iron)
      k.rod(x, 0.188, 0, x - 0.169, 0.55, 0, 0.067, '#4b4e45', 7)
    }
    k.box(0, 0.614, 0, 2.864, 0.258, 0.369, red)
    for (const x of [-0.808, 0, 0.808]) {
      k.box(x, 0.78, 0, 0.571, 0.086, 0.383, '#653f30')
      k.rod(x + 0.278, 0.718, 0, x + 0.278, 1.038, 0, 0.032, iron, 6)
      k.rod(x + 0.278, 1.03, -0.234, x + 0.278, 1.03, 0.234, 0.027, iron, 6)
    }
    k.box(1.28, 0.941, 0, 0.251, 0.453, 0.136, red, 0, 0, -0.166)
    k.box(1.327, 1.103, 0, 0.313, 0.149, 0.163, '#e3d6ba')
  })
}

// Small covered slide. The roof and handrails follow the July 2023 view.
// https://cdn.bookplay.co.uk/venues/lammas-land-playground-cambridge/2-1qxb2ky.jpg
function toddlers(k: Kit) {
  bed(k, ...tower, 2.795, 3.25, 'aggregate:#a35d4b')
  stand(k, ...tower, () => {
    const pine = 'enamel:#345444'
    k.box(0, 1.112, 0, 1.08, 0.118, 1.154, '#685442')
    for (const s of [-1, 1]) {
      for (const t of [-1, 1]) k.cyl(s * 0.479, 1.247, t * 0.5, 0.041, 0.041, 2.61, pine, 7)
      k.box(s * 0.334, 2.713, 0, 0.771, 0.069, 1.486, pine, 0, 0, -s * 0.446)
      k.box(s * 0.495, 1.579, 0, 0.04, 0.682, 0.977, '#496f72')
      k.rod(0.49 * s, 1.939, -0.491, 0.49 * s, 1.939, 0.491, 0.038, red, 7)
      k.rod(0.361 * s, 0.079, -1.679, 0.361 * s, 1.215, -0.489, 0.059, red, 7)
      k.rod(0.339 * s, 1.32, 0.489, 0.339 * s, 0.38, 1.93, 0.049, iron, 6)
      k.rod(0.339 * s, 0.38, 1.93, 0.339 * s, 0.373, 2.22, 0.049, iron, 6)
      k.rod(0.267 * s, 0.25, 2.048, 0.267 * s, -0.078, 2.048, 0.041, iron, 6)
    }
    for (let i = 1; i < 6; i++) k.box(0, 0.194 * i, -1.769 + 0.205 * i, 0.701, 0.073, 0.223, '#ad9a67')
    k.box(0, 0.678, 1.21, 0.635, 0.046, Math.hypot(0.941, 1.451), 'metal:#bcc1b9', Math.atan2(0.941, 1.451))
    k.box(0, 0.209, 2.054, 0.635, 0.046, 0.325, 'metal:#bcc1b9')
  })
  pave(k, boxAt(rockers[1][0], -0.249, 6.373, 2.63), -0.012, 'aggregate:#4b4543')
  for (const [i, [at, yaw]] of rockers.entries()) {
    pave(k, boxAt(at, yaw, 0.693, 0.744), -0.003, 'flags:#c2b7a1')
    stand(k, at, yaw, () => k.cyl(0, 0.009, 0, 0.15, 0.17, 0.061, iron, 9))
    springRocker(k, at, yaw, [red, '#5991a3', '#b58b35'][i])
  }
}

function walkway(k: Kit) {
  stand(k, ...tunnel, () => {
    // The inside of the steel crawl tube is visible from the path.
    const rim = (s: number, i: number, r = 0.462): P3 => [
      s * 0.731,
      0.621 + r * Math.sin((i * Math.PI) / 7),
      r * Math.cos((i * Math.PI) / 7),
    ]
    const quad = (a: P3, b: P3, c: P3, d: P3, finish: string) => {
      k.tri(a, b, c, finish)
      k.tri(c, d, a, finish)
    }
    for (let i = 0; i < 14; i++) {
      quad(rim(-1, i), rim(1, i), rim(1, i + 1), rim(-1, i + 1), 'metal:#a4a696')
      quad(rim(-1, i, 0.42), rim(-1, i + 1, 0.42), rim(1, i + 1, 0.42), rim(1, i, 0.42), '#595c56')
      quad(rim(1, i), rim(1, i, 0.42), rim(1, i + 1, 0.42), rim(1, i + 1), iron)
      quad(rim(-1, i), rim(-1, i + 1), rim(-1, i + 1, 0.42), rim(-1, i, 0.42), iron)
    }
    for (const s of [-1, 1]) {
      k.box(0.684 * s, 0.096, 0, 0.146, 0.283, 0.481, '#766244')
      k.box(1.781 * s, 0.264, 0, 2.02, 0.087, 0.733, '#8e795b')
      for (const z of [-0.411, 0.411]) {
        k.rod(0.816 * s, 1.055, z, 2.773 * s, 1.055, z, 0.03, '#c78537', 6)
        for (let i = 0; i <= 3; i++) {
          const x = s * (0.826 + i * 0.637)
          k.rod(x, -0.085, z, x, 1.098, z, 0.046, i % 2 ? red : '#547376', 6)
        }
      }
    }
  })
  for (const [i, post] of horns.entries())
    stand(k, post, i ? 2.24 : -0.16, () => {
      k.cyl(0, 0.566, 0, 0.073, 0.073, 1.224, red, 8)
      k.cyl(0, 1.122, 0.025, 0.127, 0.06, 0.267, red, 9, Math.PI / 2)
      k.cyl(0, 1.122, 0.166, 0.088, 0.088, 0.019, '#432729', 9, Math.PI / 2)
    })
}

export default {
  *paint(k) {
    safetyTiles(k)
    spinnerSeats(k)
    yield
    for (const frame of poles) {
      const { at, yaw, span, pairs } = frame
      bed(k, at, yaw, span / 2 + 1.723, 3.317, pairs === 1 ? 'aggregate:#974d3c' : bark)
      swingSeats(k, frame)
    }
    yield
    bed(k, ...dome, 4.702, 4.565)
    climbingNet(k)
    yield
    riverside(k)
    yield
    toddlers(k)
    yield
    walkway(k)
    bed(k, ...timber, 3.148, 3.814)
    logSlide(k, ...timber)
    stand(k, ...timber, () => {
      const wood = 'matte:#928570'
      for (const x of [-1.78, 1.78]) {
        k.rod(x, -0.112, -1.828, x, 3.392, -1.828, 0.087, wood, 8)
        k.rod(x, 0.071, -1.827, x, 1.924, -1.117, 0.048, wood, 7)
        k.rod(x, 1.91, -1.117, x, 2.464, -1.828, 0.05, wood, 7)
      }
      k.rod(-1.772, 3.054, -1.828, 1.772, 3.054, -1.828, 0.078, wood, 7)
      for (const x of [-0.24, 0.24]) k.rod(x, 3.063, -1.828, x, 1.625, -1.828, 0.027, '#6b6a57', 5)
      k.rod(-0.24, 1.626, -1.828, 0.24, 1.626, -1.828, 0.043, wood, 6)
    })
    yield
    bed(k, ...cradles, 4.34, 3.26)
    cradleSwings(k, ...cradles)
    for (const [point, yaw] of seats) {
      pave(k, boxAt(point, yaw, 2.266, 0.88), -0.014, 'flags:#a29178')
      bench(k, point, yaw, 1.826)
    }
    yield
    for (const { line, high } of scrub) {
      thicket(k, line, 1.503, high, { core: ['#537133', '#466238'], size: 0.724, sprays: 3.43, rough: 0.274 })
      yield
    }
  },
} satisfies Place
