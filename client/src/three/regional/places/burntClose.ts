import { rng } from '../../../art/pixel'
import type { Feature, Vec2 } from '../../../geo'
import { foundationLevel } from '../../foundations'
import { rigid, type Kit } from '../../kit'
import { foliage, leafSprays } from '../../plants'
import { bar, casement, paintWall, type Hole } from '../homeFronts'
import { coat, sheet as panel, type Point } from '../homeFinish'
import type { Place } from '../placePainters'
import { lampColumn, sheet } from '../placeParts'
import { paintYard } from '../yardParts'
import {
  annex,
  base,
  birch,
  depth,
  end,
  gate,
  lamp,
  origin,
  rose,
  shed,
  span,
  start,
  stop,
  trellis,
  yard,
  yaw,
} from './plans/burntClose'

const buff = coat('gault:#c3a05f:#957848:.62'),
  pale = coat('gault:#cdc0a0:#9b876b:.31')
const red = 'stock:#955235',
  frame = '#efece4',
  iron = 'metal:#37322a'
const slate = 'slate:#615343',
  eaves = 5.371,
  ridge = 8.224
const light = (x: number, w: number, low: number, top: number, lights = 2): Hole => ({
  kind: lights ? 'window' : 'door',
  x,
  w,
  low,
  top,
  lights,
  deep: 0.103,
})

// The return faces have shorter openings, without the red heads of the front.
function wall(k: Kit, w: number, holes: Hole[], h = eaves, finish = buff, front = false) {
  paintWall(k, {
    w,
    base: -0.547,
    tops: [
      [0, h],
      [w, h],
    ],
    holes,
    paint: () => finish,
  })
  for (const { x, w, deep, top, low, lights } of holes) {
    if (front) {
      k.box(x, top + 0.124, -0.016, w + 0.11, 0.224, 0.075, red)
      const count = Math.round(w / 0.075)
      for (let i = 0; i < count; i++)
        k.box(x - w * 0.5 + (i * w) / count, top + 0.126, 0.026, 0.014, 0.226, 0.011, '#ba8967')
    }
    if (!lights) continue
    const blind = lights === 3
    casement(
      k,
      x,
      low,
      w,
      top - low,
      -deep,
      lights,
      blind ? 'mixed' : front ? 'top' : 'plain',
      frame,
      1,
      undefined,
      blind ? '#999472' : undefined
    )
    if (blind) {
      for (let i = 1; i < 9; i++) {
        const y = low + ((top - low) * i) / 10
        panel(k, x - 0.309, x + 0.309, y, y + 0.017, -0.086, '#bbb287')
      }
    }
    k.box(x, low - 0.04, -0.011, w + 0.112, 0.076, 0.216, frame)
  }
}

function entry(k: Kit, x: number, south: boolean) {
  const lamp = south ? x - 0.523 : x - 0.296
  k.at(x, 0, 0, 0, () => {
    k.box(0, 1.249, -0.143, 1.458, 2.264, 0.081, '#493e2d')
    k.box(-0.221, 1.231, -0.083, 0.932, 2.224, 0.085, frame)
    for (const u of [-0.398, -0.08]) {
      panel(k, u - 0.111, u + 0.111, 0.997, 2.027, -0.036, 'glass:#77776d')
      k.box(u, 0.564, -0.032, 0.219, 0.636, 0.051, '#d1cfc4')
    }
    casement(k, 0.462, 1.047, 0.499, 1.319, -0.081, 1, 'plain', frame, 4)
    k.box(0.462, 0.574, -0.054, 0.482, 0.949, 0.074, frame)
    k.box(-0.221, 0.922, -0.013, 0.31, 0.087, 0.036, 'metal:#866737')
    k.box(0.143, 1.084, 0.017, 0.146, 0.038, 0.069, iron)
    for (const u of [-0.71, 0.222, 0.709]) bar(k, u, 1.249, -0.028, 0.065, 2.251, 0.082, frame)
    bar(k, 0, 2.367, -0.033, 1.512, 0.072, 0.102, frame)
    k.box(0, 0.048, 0.088, 1.589, 0.164, 0.302, 'stone:#93816f')
  })
  k.rod(lamp, 2.816, 0.025, lamp, 2.927, 0.197, 0.03, iron, 6)
  k.rod(lamp, 2.927, 0.197, lamp, 2.906, 0.327, 0.03, iron, 6)
  k.cyl(lamp, 2.817, 0.337, 0.079, 0.177, 0.101, iron, 6)
  k.cyl(lamp, 2.661, 0.337, 0.105, 0.068, 0.224, '#c2b68d', 5)
  k.box(lamp, 2.538, 0.337, 0.141, 0.055, 0.154, iron)
}

// Each home owns one continuous half-hip to the centre line. Mirroring
// the faces keeps their slate courses and flashing aligned across the join.
function roofs(k: Kit, south: boolean) {
  const x = (d: number) => (south ? end - d : d),
    z = -depth / 2,
    over = 0.161
  const h = eaves - (over * (ridge - eaves)) / -z,
    corner = x(3.654),
    edge = x(-over)
  function pitch(ring: Point[]) {
    sheet(k, south ? ring.reverse() : ring, slate)
  }
  for (const side of [-1, 1]) {
    const v = z + side * (-z + over)
    const r: Point[] = [
      [edge, h, v],
      [span, h, v],
      [span, ridge, z],
      [corner, ridge, z],
    ]
    pitch(side > 0 ? r : r.reverse())
    k.rod(edge, h + 0.044, v, corner, ridge + 0.034, z, 0.073, '#8b7756', 6)
    k.box((edge + span) / 2, h - 0.035, v - side * 0.079, span + over, 0.085, 0.192, frame)
    k.box((edge + span) / 2, h - 0.026, v + side * 0.042, span + over, 0.105, 0.107, iron)
  }
  pitch([
    [edge, h, -depth - over],
    [edge, h, over],
    [corner, ridge, z],
  ])
  k.box(edge, h - 0.052, z, 0.152, 0.12, depth + over * 2, iron)
  k.rod(span, ridge + 0.046, z, corner, ridge + 0.046, z, 0.076, '#7e6b4b', 6)
  if (south) return
  const angle = Math.atan2(ridge - eaves, -z)
  k.box(3.864, 6.936, -1.811, 1.008, 0.101, 1.233, '#777169', angle)
  k.box(3.864, 7.004, -1.766, 0.877, 0.048, 1.102, '#809398', angle)
  k.box(span, 8.206, z, 0.648, 1.539, 1.643, buff.tint)
  k.box(span, 8.923, z, 0.736, 0.156, 1.711, buff.tint)
  for (let i = -2; i <= 2; i++) {
    const where = z + i * 0.327
    k.cyl(span, 9.132, where, 0.109, 0.127, 0.315, '#aa4e26', 8)
    k.cyl(span, 9.276, where, 0.133, 0.127, 0.058, '#c16032', 8)
    k.cyl(span, 9.306, where, 0.082, 0.086, 0.012, '#40251f', 8)
  }
}

function utility(k: Kit) {
  const h = 2.805,
    w = stop - start,
    d = annex - depth
  k.at(stop, 0, -annex, Math.PI, () => wall(k, w, [], h, pale))
  k.at(start, 0, -annex, -Math.PI / 2, () => wall(k, d, [light(1.412, 0.711, 1.443, 2.309, 1)], h, pale))
  k.at(stop, 0, -depth, Math.PI / 2, () => {
    wall(k, d, [light(0.632, 0.94, 0.186, 2.322, 0), light(1.723, 0.831, 1.202, 2.306)], h, pale)
    k.box(0.632, 1.239, -0.122, 0.942, 2.141, 0.075, 'wood:#74604b')
    casement(k, 0.632, 1.132, 0.818, 1.096, -0.084, 2, 'plain', frame, 3)
  })
  k.box((start + stop) / 2, h - 0.022, -depth - d / 2, w + 0.138, 0.194, d + 0.122, frame)
  k.box((start + stop) / 2, h + 0.107, -depth - d / 2, w + 0.16, 0.084, d + 0.152, '#5f5951')
}

function home(k: Kit, site: Feature) {
  const south = site.id === 'w179424785'
  const from = south ? span : 0,
    door = south ? 4.13 : 1.214,
    u = south ? 1.689 : 3.52
  k.at(origin[0], k.scope === 'building' ? 0 : base - foundationLevel(site), origin[1], yaw, () => {
    k.at(from, 0, 0, 0, () => {
      wall(
        k,
        span,
        [
          light(door, 1.458, 0.118, 2.382, 0),
          light(u, 1.647, 1.047, 2.43, south ? 3 : 2),
          light(u, 1.647, 3.722, 4.957, south ? 3 : 2),
        ],
        eaves,
        buff,
        true
      )
      entry(k, door, south)
    })
    k.at(from + span, 0, -depth, Math.PI, () =>
      wall(k, span, [
        light(1.527, 1.273, 3.714, 4.879),
        light(3.876, 1.283, 3.696, 4.879),
        ...(south ? [] : [light(1.617, 1.488, 1.134, 2.322), light(4.219, 0.732, 1.315, 2.295, 1)]),
      ])
    )
    k.at(south ? end : 0, 0, south ? 0 : -depth, south ? Math.PI / 2 : -Math.PI / 2, () =>
      wall(k, depth, [light(4.984, 0.874, 1.218, 2.223, 1)])
    )
    roofs(k, south)
    if (south) utility(k)
    else {
      k.cyl(5.082, 2.539, 0.098, 0.054, 0.054, 5.112, iron, 7)
      k.rod(5.082, 5.052, 0.098, 5.052, 5.268, 0.225, 0.055, iron, 6)
    }
    k.cyl(south ? end - 0.085 : 0.095, 2.561, -depth - 0.078, 0.052, 0.052, 5.172, iron, 7)
  })
}

function upright(k: Kit, [x, z]: Vec2, draw: () => void) {
  rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, draw))
}

function garden(k: Kit) {
  upright(k, shed, () =>
    k.at(1.089, 0, 0, Math.PI / 2, () => {
      casement(k, 0, 1.07, 1.391, 0.742, 0.006, 2, 'plain', '#a57a61', 7)
      k.box(0, 1.859, 0.036, 1.48, 0.085, 0.091, 'wood:#613325')
    })
  )
  upright(k, trellis, () => {
    for (let i = 0; i <= 6; i++) {
      const a = -1.088 + i * 0.348
      for (const s of [-1, 1]) {
        const d = Math.min(1.136, 2.211 - i * 0.348)
        k.rod(
          0.023 * s,
          s < 0 ? 1.758 : 0.034,
          a,
          0.023 * s,
          s < 0 ? 1.758 - d * 1.511 : 0.034 + d * 1.511,
          a + d,
          0.023,
          '#a1957b',
          4
        )
      }
    }
    for (const s of [-1, 1]) k.box(0, 0.902, s * 1.108, 0.061, 1.804, 0.07, 'wood:#736a57')
  })
  const random = rng(179424785)
  upright(k, birch, () => {
    // The garden photograph shows the thin crown well above the fence.
    const leaf = foliage('#91a453')
    const bark = '#c1b8a8'
    k.rod(0, -0.15, 0, -0.193, 2.679, 0.142, 0.122, bark, 8)
    for (let i = 0; i < 5; i++) {
      const turn = i * 2.394 + 0.063
      const u = Math.cos(turn),
        v = Math.sin(turn)
      const x = -0.187 + u * (0.694 + random(0.34)),
        z = 0.14 + v * 0.981
      const y = 3.448 + random(0.674)
      k.rod(-0.175, 2.372, 0.122, x, y, z, 0.058, '#ac9b8b', 6)
      for (let j = 0; j < 4; j++) {
        const a = turn + j * 1.163 - 1.741
        const l = 0.484 + random(0.486)
        const hi = y + 0.722 + random(1.136)
        const X = x + l * Math.cos(a),
          Z = z + l * Math.sin(a)
        k.rod(x, y, z, X, hi, Z, 0.022, '#826f61', 5)
        leafSprays(k, [X, hi, Z], 0.802 + random(0.436), leaf, random, 22)
      }
      const h = 0.893 + i * 0.364,
        t = (h + 0.15) / 2.829
      k.cyl(-0.193 * t, h, 0.142 * t, 0.124, 0.126, 0.021, '#716056', 8, 0.061)
    }
  })
  upright(k, rose, () => {
    // The bush rises behind the opening on the right of the gate.
    // Leave the lantern and the two tiers of casements in view.
    const leaves = foliage('#647030')
    for (let i = 0; i < 9; i++) {
      const a = i * 2.399
      const u = 0.82 * Math.cos(a),
        v = 0.448 * Math.sin(a) - 0.132
      const h = 1.868 + random(0.852)
      k.rod(0.076 * Math.sin(a), -0.06, 0, u, h, v, 0.028, 'wood:#5d4434', 5)
      for (let j = 0; j < 4; j++) {
        const t = j * 0.215 + 0.355
        const x = u * t,
          y = h * t,
          z = v * t
        const p = x + 0.633 * Math.cos(a + j * 1.465)
        const r = z - 0.287 * Math.sin(j * 1.288)
        const hi = y + 0.724 + random(0.712)
        k.rod(x, y, z, p, hi, r, 0.012, '#684832', 4)
        leafSprays(k, [p, hi - 0.146, r], 0.462, leaves, random, 17)
        if (j % 2 || i % 3 === 0) k.cyl(p, hi, r, 0.018, 0.029, 0.042, '#a94833', 5, 0.389)
      }
    }
  })
}

export default {
  homes: { w179424785: home, w201415366: home },
  *paint(k) {
    yield* paintYard(k, yard)
    lampColumn(k, ...lamp, yaw, 4.562)
    upright(k, gate[0], () => {
      k.box(0.466, 0.653, 0.012, 0.933, 1.115, 0.081, 'wood:#5c2d1f')
      for (let i = 0; i < 10; i++) k.box(0.043 + i * 0.094, 0.655, 0.052, 0.087, 1.117, 0.023, 'wood:#693621')
      for (const x of [0, 0.938]) k.box(x, 0.617, 0.012, 0.09, 1.293, 0.115, 'wood:#73432b')
    })
    yield
    garden(k)
  },
} satisfies Place
