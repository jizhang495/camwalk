import { rigid, type Kit } from '../kit'
import { clump, foliage, leafyShrub } from '../plants'
import { along, gravelUV, pave } from './placeParts'
import { gate, pots, screen, seat, timber } from './places/plans/ansteyEast'

// The photographs show cream stone next to the oak doors, with pale
// block paving out to the mapped access drive w833775638.
function walks(k: Kit) {
  const e = timber[0].frame.at,
    s = timber[1].frame.at
  const slabs = 'flags:#e5d6bf',
    blocks = 'herringbone:#decfc2'
  pave(k, [e(0.122, 0), e(28.742, 0), e(28.742, 1.239), e(0.122, 1.239)], 0.041, slabs)
  pave(k, [s(2.934, 0), s(30.19, 0), s(30.19, 1.727), s(2.934, 1.727)], 0.041, slabs)
  pave(
    k,
    [
      s(2.934, 1.727),
      s(30.19, 1.727),
      s(30.19, 3.782),
      s(27.881, 4.522),
      s(8.141, 5.589),
      s(3.924, 5.584),
      e(5.18, 9.731),
      gate[2],
      e(1.331, 1.239),
      e(26.799, 1.239),
      s(2.934, 0),
    ],
    0.019,
    blocks
  )
  pave(k, [gate[1], gate[2], e(1.331, 1.239), e(0.181, 1.239)], 0.026, 'looseGravel:#998268', gravelUV)
  pave(
    k,
    [s(3.438, 0.127), s(7.062, 0.127), s(7.062, 1.884), s(3.438, 1.884)],
    0.052,
    'looseGravel:#92724c',
    gravelUV
  )
  pave(
    k,
    [s(10.843, 0.126), s(14.624, 0.126), s(14.624, 2.629), s(10.843, 2.629)],
    0.053,
    'looseGravel:#73563f',
    gravelUV
  )
  pave(
    k,
    [e(22.589, 1.326), e(26.452, 1.326), e(26.452, 4.512), e(22.589, 4.512)],
    0.047,
    'looseGravel:#73563f',
    gravelUV
  )
}

function bench(k: Kit) {
  const timber = 'weatheredOak:#c1a177'
  for (const s of [-1, 1]) {
    for (const d of [-1, 1]) k.box(s * 0.833, 0.339, d * 0.232, 0.074, 0.718, 0.077, timber)
    k.box(s * 0.833, 0.711, 0, 0.086, 0.067, 0.639, timber)
    k.box(s * 0.833, 0.841, -0.23, 0.063, 0.243, 0.072, timber)
  }
  for (let i = -2; i <= 2; i++) k.box(0, 0.465, i * 0.106, 1.678, 0.039, 0.086, timber)
  for (let i = 0; i < 4; i++) k.box(0, 0.543 + i * 0.079, -0.222, 1.608, 0.054, 0.037, timber)
  const crest = (x: number) => 0.874 + 0.253 * Math.max(0, 1 - (x / 0.518) ** 2) ** 2
  for (let i = -6; i <= 6; i++) {
    const x = i * 0.129
    k.box(x, (crest(x) + 0.771) / 2, -0.216, 0.041, crest(x) - 0.771, 0.051, timber)
    if (i < 6) k.rod(x, crest(x), -0.216, x + 0.129, crest(x + 0.129), -0.216, 0.048, timber, 5)
  }
}

function plants(k: Kit) {
  const bay = foliage('#637042')
  for (const [i, [x, z]] of pots.entries()) {
    const large = i >= 4,
      w = large ? 0.636 : 0.393,
      h = large ? 0.612 : 0.41
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, timber[large ? 1 : 0].frame.yaw, () => {
        k.box(0, h / 2, 0, w, h, w, 'metal:#454748')
        k.box(0, h, 0, w - 0.043, 0.021, w - 0.043, '#55453b')
        const stem = large || i === 0 || i === 3
        if (stem) {
          k.cyl(0, h + 0.283, 0, 0.029, 0.042, 0.635, '#806343', 6)
          if (large)
            for (const side of [-1, 1])
              k.rod(0, h + 0.083, 0, side * 0.152, h + 0.414, 0.053, 0.021, '#806343', 4)
        }
        const radius = large ? 0.468 : 0.239
        leafyShrub(k, [0, h + (stem ? 0.311 : 0), 0], radius * 2.5, radius * 1.98, bay, {
          seed: 61 + i,
          cards: large ? 103 : 56,
          size: radius * 0.626,
        })
      })
    )
  }
  const e = timber[0].frame.at,
    s = timber[1].frame.at
  for (const [i, [x, z]] of [
    e(0.856, 2.38),
    e(0.873, 3.185),
    e(0.947, 4.069),
    e(1.625, 4.649),
    e(2.587, 4.901),
    e(2.838, 4.323),
    e(1.425, 2.532),
    e(2.794, 3.473),
    e(1.74, 3.808),
    s(5.253, 1.053),
    s(5.881, 1.103),
    s(11.442, 0.592),
    s(12.051, 1.273),
    s(13.234, 0.814),
    s(13.848, 1.551),
    s(11.175, 1.956),
    e(23.672, 2.861),
    e(24.438, 2.534),
    e(25.767, 2.897),
    e(25.955, 3.602),
    // A low bank wraps the end of the screen beside the entrance.
    s(34.167, -6.003),
    s(34.342, -5.161),
    s(34.369, -4.194),
    s(33.476, -4.329),
    s(33.113, -3.497),
    s(32.512, -2.731),
  ].entries()) {
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, 0, z], 0.966 + (i % 3) * 0.148, 0.649, foliage(i % 2 ? '#799049' : '#706134'), {
        seed: 291 + i,
        cards: 95,
        size: 0.29,
      })
    )
  }
  // Agnese Sanvito's courtyard view shows the three beds flowering
  // around the flagstone walk. Keep the path and the doors clear.
  for (const [i, [x, z]] of [
    s(3.842, 1.212),
    s(4.542, 1.585),
    s(6.745, 1.454),
    s(11.346, 1.369),
    s(12.112, 2.193),
    s(13.682, 2.252),
    s(14.271, 1.387),
    e(22.888, 1.877),
    e(23.042, 3.353),
    e(24.225, 3.714),
    e(25.376, 4.169),
  ].entries()) {
    rigid(k, k.ground(x, z), () => {
      clump(k, [x, 0.045, z], 0.613 + (i % 3) * 0.108, 0.761, '#6f8e48', { seed: 23 + i, spikes: true })
      for (let j = 0; j < 3; j++) {
        const a = i + j * 2.416,
          h = 0.918 + 0.179 * Math.sin(a),
          u = x + 0.211 * Math.cos(a),
          v = z + 0.213 * Math.sin(a)
        k.rod(x, 0.161, z, u, h, v, 0.011, '#718449', 3)
        const petal = (i + j) % 2 ? '#a59adc' : '#eee7db'
        k.cyl(u, h, v, 0.073, 0.017, 0.124, petal, 4)
        k.cyl(u, h + 0.074, v, 0.031, 0.052, 0.073, petal, 4)
      }
    })
  }
}

export function timberYard(k: Kit) {
  walks(k)
  rigid(k, k.ground(...seat), () => k.at(seat[0], 0, seat[1], timber[0].frame.yaw, () => bench(k)))
  for (const line of [screen, gate])
    along(k, line, 1.881, (w) => {
      k.box(-w / 2, 0.886, 0, 0.112, 1.896, 0.134, 'weatheredOak:#958675')
      for (let i = 0; i < 17; i++) {
        k.box(0, 0.071 + i * 0.105, i % 2 ? 0.022 : -0.021, w, 0.069, 0.043, 'weatheredOak:#948370')
      }
      for (const s of [-1, 1]) k.box((s * w) / 6, 0.911, 0, 0.043, 1.699, 0.045, 'weatheredOak:#746d5c')
    })
  plants(k)
}
