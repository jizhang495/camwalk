import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { windowGlass } from '../../wallPanel'
import { onGround } from '../brickWalls'
import { coat, panel } from '../homeFinish'
import { casement, cream, frame } from '../orchardAsterParts'
import { pipe } from '../orchardFacades'
import { at, mix } from '../orchardSweetpeaBends'
import type { Place } from '../placePainters'
import { sheet, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { arc, east, garden, store, west, yaw } from './plans/orchardCranesbillCourt'

const buff = coat('gault:#d5b88e')
const dark = 'metal:#353538'
const zinc = 'metal:#605854'
const white = 'enamel:#ede8de'
const levels = [1.388, 4.327, 7.292, 10.213, 13.156]
const low = 9.113,
  high = 14.687

function windowAt(k: Kit, x: number, y: number, width = 1.017, cross = false) {
  const n = cross ? 2 : 1
  casement(k, x, y, width, cross ? 1.712 : 1.036, n, 'none')
  if (cross) k.box(x, y + 0.053, 0.138, width, 0.058, 0.036, frame)
}
function timberPanel(k: Kit, x: number) {
  for (const y of [2.825, 5.807]) {
    k.box(x, y, 0.024, 1.121, 1.955, 0.142, 'matte:#775742')
    for (let j = 0; j < 10; j++) k.box(x, y - 0.85 + j * 0.179, 0.093, 1.126, 0.015, 0.019, 'matte:#694732')
  }
}
function wingEntry(k: Kit) {
  k.box(0, 1.108, 0.033, 1.196, 2.316, 0.175, dark)
  k.box(0, 1.122, 0.14, 0.964, 2.209, 0.072, white)
  for (const [y, h] of [
    [0.531, 0.762],
    [1.609, 0.963],
  ])
    windowGlass(k, 0, y, 0.182, 0.722, h, 3)
  k.box(0.361, 1.106, 0.201, 0.116, 0.036, 0.065, dark)
  k.box(0.846, 1.269, 0.061, 0.213, 0.511, 0.113, 'metal:#686359')
  k.box(0, 2.491, 0.56, 2.239, 0.129, 1.318, white)
  k.box(0, 2.611, 0.556, 2.362, 0.124, 1.42, dark)
  for (const s of [-1, 1]) k.box(0.943 * s, 1.268, 0.982, 0.068, 2.612, 0.069, dark)
  for (const y of [4.226, 7.258]) windowAt(k, 0, y)
}
function cornice(k: Kit, w: number, h: number) {
  k.box(0, h - 0.094, 0.226, w + 0.191, 0.24, 0.598, zinc)
  k.box(0, h + 0.033, 0.51, w + 0.296, 0.078, 0.126, frame)
}
function cap(k: Kit, ring: Vec2[], h: number) {
  const c: Vec2 = [0, 0]
  for (const [x, z] of ring) {
    c[0] += x / ring.length
    c[1] += z / ring.length
  }
  for (let j = 0; j < ring.length; j++)
    sheet(k, [at(ring[j], h), at(ring[(j + 1) % ring.length], h), at(c, h)], zinc)
}
function wing(k: Kit, site: Feature, ring: Vec2[], south: boolean) {
  cap(k, ring, low)
  walls(
    k,
    site,
    low,
    ({ w }, base, i) => {
      if (i === ring.length - 1) return
      const entrance = i === (south ? 5 : 0)
      const timber = i === (south ? 4 : 1)
      const end = i === (south ? 3 : 2)
      panel(k, -w / 2, w / 2, base, low, 0, entrance ? cream : buff)
      cornice(k, w, low)
      if (entrance) {
        const x = south ? 0.673 : 0
        k.at(x, 0, 0, 0, () => wingEntry(k))
        pipe(k, -w / 2 + 0.113, low)
      } else if (timber) {
        const dir = south ? -1 : 1
        for (const x of [-0.337, -w / 2 + 1.035]) {
          timberPanel(k, x * dir)
          for (let j = 0; j < 3; j++) windowAt(k, x * dir, levels[j])
        }
        for (let j = 0; j < 3; j++) windowAt(k, dir * (w / 2 - 1.115), levels[j], 1.533, true)
        pipe(k, dir * (-w / 2 + 0.136), low)
      } else if (!end) {
        if (!south) {
          // Recessed ground-floor doors run under both projecting cream bays.
          // The northern one turns onto the narrow path past No. 87.
          const dir = i === 3 ? -1 : 1
          for (let j = 0; j < 3; j++) {
            windowAt(k, dir * (1.152 - w / 2), levels[j], 1.524, true)
            casement(k, -dir * 0.521, levels[j], 0.409, 1.69, 1, 'none')
          }
          const x = dir * (w / 2 - 1.354)
          k.at(x, 0, 0, 0, () => {
            const edge = 1.354,
              lip = 0.232
            k.box(0, (2.483 + low) / 2, 0.071, edge * 2, low - 2.483, 0.312, cream.tint)
            for (const s of [-1, 1]) {
              k.box(s * 1.066, 1.348, 0.071, 0.576, 2.276, 0.312, cream.tint)
              k.box(s * 0.057, 1.16, 0.183, 0.034, 0.174, 0.098, white)
            }
            casement(k, 0, 1.298, 1.554, 2.194, 2, 'none')
            panel(k, -edge, edge, 2.481, low, lip, cream)
            k.at(0, 0, lip, 0, () => {
              for (const y of [levels[1], levels[2]]) windowAt(k, 0, y, 1.442, true)
              k.box(0, low, 0.061, 2.785, 0.091, 0.222, zinc)
            })
          })
        } else {
          for (let y of levels.slice(0, 3)) {
            windowAt(k, -w / 2 + 1.037, y, 1.599, true)
            windowAt(k, w * 0.179, y, 1.255, true)
          }
        }
      }
    },
    ring
  )
}

// Narrow upper sashes sit either side of the glass lift. The wider
// casements turn onto the return at each change of height.
function tower(k: Kit, site: Feature, ring: Vec2[]) {
  cap(k, ring, high)
  walls(
    k,
    site,
    high,
    ({ w }, base, i) => {
      const side = i === 4 || i === 8
      const h = side ? low - 0.042 : base
      const topBand = i !== 6
      panel(k, -w / 2, w / 2, h, topBand ? 11.785 : high, 0, buff)
      if (topBand) panel(k, -w / 2, w / 2, 11.785, high, 0, cream)
      cornice(k, w, high)
      if (side || i === 6) return
      if (i === 1 || i === 2) {
        const dir = i === 1 ? -1 : 1
        const x = dir * (3.613 - w / 2)
        k.box(x, (h + high) / 2, 0.011, 2.538, high - h, 0.277, buff.tint)
        panel(k, x - 1.269, x + 1.269, h, high, 0.156, buff)
        k.at(x, 0, 0.156, 0, () => {
          for (const y of levels) windowAt(k, 0, y)
          cornice(k, 2.517, high + 0.092)
        })
        for (const y of levels) windowAt(k, dir * (w / 2 - 1.264), y)
        pipe(k, dir * (w / 2 - 0.249), high)
      } else if (i === 0 || i === 3) {
        for (const y of levels) windowAt(k, 0, y, 1.513, true)
      } else {
        const dir = i === 5 ? 1 : -1
        for (const y of levels) {
          windowAt(k, -dir * 0.464, y)
          if (i === 7 || y > low) {
            windowAt(k, -dir * 2.448, y, 1.534, true)
          }
        }
        pipe(k, -dir * 1.481, high)
      }
    },
    ring
  )
}

function glassFloor(k: Kit, w: number, count: number) {
  const span = w / count
  k.box(0, 7.966, 0.032, w, 16.124, 0.116, 'metal:#384856')
  for (let j = 0; j <= 5; j++) {
    const y = j * 2.74 + 1.145
    for (let i = 0; i < count; i++) {
      const x = (i + 0.5) * span - w / 2
      windowGlass(k, x, y, 0.101, span - 0.064, 2.224, i + j * 3)
      if ((i === 0 || i === count - 1) && count > 1 && j > 0)
        k.box(x, y - 0.181, 0.121, span, 0.072, 0.048, dark)
    }
    k.box(0, y + 1.346, 0.114, w, 0.337, 0.063, 'metal:#3a4b58')
  }
  for (let i = 0; i <= count; i++) k.box(i * span - w / 2, 7.983, 0.16, 0.048, 16.169, 0.047, dark)
}
function stairs(k: Kit, site: Feature) {
  // The bowed glass at the bend runs to the ground. The opposite stair
  // has straight panes above the court entrance and its white canopy.
  const curve = [...arc, west(5.925, -0.09), west(2.081, -0.09)]
  walls(
    k,
    site,
    16.27,
    ({ w }, base, i) => {
      if (i < arc.length - 1) glassFloor(k, w, 1)
      else panel(k, -w / 2, w / 2, base, 16.218, 0, buff)
    },
    curve
  )
  const [x, z] = east(0.057, 1.02)
  k.at(x, 0, z, yaw, () => {
    k.box(0, 15.197, -6.176, 4.157, 1.984, 12.436, buff.tint)
    k.box(0, 16.283, -6.409, 5.061, 0.223, 15.061, zinc)
    k.box(0, 16.174, 0.75, 5.019, 0.099, 0.22, dark)
    for (const s of [-1, 1]) k.box(s * 1.99, 7.982, -0.579, 0.374, 16.394, 1.316, buff.tint)
    glassFloor(k, 3.601, 4)
    k.box(0.619, 1.174, 0.163, 1.217, 2.342, 0.063, 'enamel:#1d2830')
    k.box(0.985, 1.094, 0.215, 0.067, 0.393, 0.077, 'metal:#afa592')
    k.box(0.062, 2.53, 0.586, 4.991, 0.182, 1.321, white)
    k.box(0.071, 2.647, 0.571, 5.034, 0.086, 1.383, zinc)
  })
  const [u, v] = west(-0.101, 0.711)
  k.at(u, 0, v, Math.atan2(-7.7, 2), () => {
    k.box(0, 7.131, -0.61, 3.453, 15.063, 1.292, buff.tint)
    k.box(0, 7.24, 0.072, 1.873, 14.601, 0.123, 'metal:#435568')
    k.at(0, 0, 0.136, 0, () => {
      for (const y of levels) windowAt(k, 0, y, 1.758, true)
    })
    cornice(k, 3.456, high + 0.15)
  })
}
function flats(k: Kit, site: Feature) {
  const p = site.points,
    south = mix(p[7], p[8], 0.553),
    north = mix(p[10], p[11], 0.508)
  wing(k, site, [p[2], p[3], p[4], p[5], p[6], p[7], south], true)
  wing(k, site, [north, p[11], p[12], p[13], p[14], p[15]], false)
  tower(k, site, [south, p[8], p[9], p[10], north, p[15], p[0], p[1], p[2]])
  stairs(k, site)
}
export default {
  homes: { w552133305: flats },
  *paint(k) {
    yield* paintYard(k, garden)
    onGround(k, store, yaw, () => {
      k.box(0, 1.019, 0, 3.306, 2.437, 2.74, buff.tint)
      k.box(0, 1.076, 1.41, 1.598, 2.112, 0.119, 'matte:#906245')
      for (let j = -5; j <= 5; j++) k.box(j * 0.141, 1.042, 1.479, 0.017, 2.031, 0.019, 'matte:#604633')
      const base = [
        [-1.838, 2.214, 1.476],
        [1.838, 2.214, 1.476],
        [1.838, 2.214, -1.476],
        [-1.838, 2.214, -1.476],
      ] as const
      for (let i = 0; i < 4; i++)
        sheet(k, [[...base[i]], [...base[(i + 1) % 4]], [0, 3.127, 0]], 'slate:#625b56')
    })
  },
} satisfies Place
