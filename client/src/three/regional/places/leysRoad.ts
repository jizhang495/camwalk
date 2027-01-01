import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { casement } from '../homeFronts'
import { homePlans, toWorld, type HomePlan } from '../homePlan'
import type { Place } from '../placePainters'
import { gravelUV, pave } from '../placeParts'
import { cabinet, plate, pump, screen, signPost } from './plans/leysRoad'

function along(k: Kit, [[x, z], [u, v]]: [Vec2, Vec2], work: (wide: number) => void) {
  rigid(k, k.ground((x + u) / 2, (z + v) / 2), () =>
    k.at(x, 0, z, Math.atan2(z - v, u - x), () => work(Math.hypot(u - x, v - z)))
  )
}

function gravel(k: Kit, home: HomePlan, l: number, r: number, front: number, back: number) {
  const at = (u: number, v: number) => toWorld(home.frame, [u, v])
  pave(k, [at(l, back), at(r, back), at(r, front), at(l, front)], -0.006, 'aggregate:#c3b497', gravelUV)
}

// The square concrete screen in front of the garage at 2A is open
// between the bars. Keep the capitals pale and the cap dark.
// https://www.rightmove.co.uk/house-prices/details/e6ac5dee-2f08-4ec9-a129-149db647bf81
function garage(k: Kit) {
  along(k, screen, (wide) => {
    const white = '#e6e1d7'
    const dark = '#6b635b'
    k.box(wide / 2, 0.042, 0, wide, 0.291, 0.165, 'stock:#ccaf84')
    for (const i of [0, 1, 2, 3]) {
      const x = 0.109 + ((wide - 0.218) * i) / 3
      k.box(x, 0.467, 0, 0.218, 1.184, 0.213, 'stock:#d5ba88')
      k.box(x, 1.081, 0, 0.261, 0.068, 0.259, dark)
      if (i === 3) break
      const span = (wide - 0.218) / 3 - 0.218,
        step = span / 5
      const mid = x + 0.109 + span / 2
      for (const y of [0.208, 0.473, 0.722, 0.986]) k.box(mid, y, 0, span, 0.046, 0.131, white)
      k.box(mid, 1.023, 0, span, 0.046, 0.174, dark)
      for (let n = 0; n < 5; n++) {
        const u = x + 0.109 + (n + 0.5) * step
        if (n > 0) k.box(u - step / 2, 0.594, 0, 0.039, 0.797, 0.142, white)
        for (const s of [-1, 1]) {
          k.box(u, 0.851, 0, 0.038, 0.432, 0.098, white, 0, 0, s * 0.916)
          k.box(u + s * step * 0.27, 0.467, 0, 0.042, 0.187, 0.114, white)
          k.box(u + s * step * 0.142, 0.467 + 0.087 * s, 0, 0.156, 0.042, 0.114, white)
        }
      }
    }
    // The round light is set high in the blank gable.
    const u = wide / 2
    k.cyl(u, 3.594, -0.447, 0.376, 0.376, 0.108, '#cbb084', 28, Math.PI / 2)
    k.cyl(u, 3.594, -0.385, 0.307, 0.307, 0.036, '#edeae2', 28, Math.PI / 2)
    k.cyl(u, 3.594, -0.36, 0.269, 0.269, 0.022, 'glass:#405064', 28, Math.PI / 2)
  })
  gravel(k, homePlans.get('w166367543')![0], 0.086, 4.201, -7.362, -0.068)
}

// A single dormer breaks the steep red roof of No. 14. The left
// gable has fine dark timber framing above the white canted bay.
// https://www.rightmove.co.uk/house-prices/details/6ab99819-b00f-41c9-999b-1f0102ba8efc
function dormer(k: Kit) {
  const home = homePlans.get('w166367509')![0]
  const { frame, datum, wide, seed } = home
  rigid(k, datum, () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      const dark = '#382b26'
      k.box(wide / 2, 5.481, 0.051, wide, 0.122, 0.109, dark)
      for (let i = -3; i <= 3; i++) {
        const x = wide / 2 + 0.532 * i,
          h = 1.793 - 0.435 * Math.abs(i)
        k.box(x, 5.512 + h / 2, 0.048, 0.102, h, 0.103, dark)
      }
      const u = 6.367,
        y = 4.288,
        z = -1.894
      const left = u - 1.211,
        right = u + 1.211,
        roof = y + 1.23
      k.tri([left, y - 0.132, z], [left, roof, z], [left, roof, z - 1.706], '#925842')
      k.tri([right, y - 0.132, z], [right, roof, z - 1.706], [right, roof, z], '#925842')
      k.box(u, y - 0.081, z, 2.424, 0.164, 0.115, '#826352')
      casement(k, u, y, 2.418, 1.207, z, 4, 'plain', '#ebe6df', seed)
      k.box(u, roof + 0.054, z - 0.831, 2.591, 0.114, 1.902, '#c9c8be')
      for (const dx of [-0.923, -0.303, 0.303, 0.923])
        k.box(u + dx, roof + 0.116, z - 0.831, 0.033, 0.031, 1.874, '#96948c')
    })
  )
  gravel(k, home, -2.564, 9.969, -3.951, -0.045)
}

// Across from No. 23 the road ends in a cycle cut. The post stands
// beside the fence, and the green box is set behind the street plate.
// https://www.rightmove.co.uk/house-prices/details/3fde16ef-6f31-4eac-88f2-27c23c6f5a91
function junction(k: Kit) {
  const [x, z] = signPost
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 2.256, () => {
      const white = '#f0ede1',
        blue = '#17408d'
      k.cyl(0, 1.477, 0, 0.038, 0.04, 3.222, 'metal:#888988', 8)
      k.box(0, 2.621, 0.049, 0.682, 0.944, 0.035, 'metal:#727572')
      k.box(0, 2.751, 0.071, 0.677, 0.677, 0.014, white)
      k.box(0, 2.751, 0.081, 0.641, 0.641, 0.009, blue)
      k.box(0, 2.691, 0.089, 0.108, 0.346, 0.01, white)
      k.box(0, 2.927, 0.089, 0.421, 0.135, 0.01, white)
      k.box(0, 2.927, 0.097, 0.393, 0.105, 0.008, '#b6292c')
      k.box(0, 2.273, 0.072, 0.673, 0.217, 0.023, white)
      k.sign(-0.124, 2.273, 0.09, 0.336, 0.151, 'Except', white, '#282a27', 0, {
        border: false,
        font: 'Arial',
        weight: 600,
      })
      for (const u of [0.109, 0.24]) {
        k.cyl(u, 2.246, 0.09, 0.043, 0.043, 0.011, '#252826', 12, Math.PI / 2)
        k.cyl(u, 2.246, 0.097, 0.033, 0.033, 0.006, white, 12, Math.PI / 2)
      }
      for (const [a, b, c, d] of [
        [0.109, 2.246, 0.151, 2.313],
        [0.147, 2.326, 0.174, 2.246],
        [0.109, 2.246, 0.174, 2.246],
        [0.151, 2.313, 0.213, 2.313],
        [0.174, 2.246, 0.213, 2.313],
        [0.205, 2.342, 0.24, 2.246],
        [0.203, 2.342, 0.237, 2.342],
      ])
        k.rod(a, b, 0.106, c, d, 0.106, 0.005, '#252826', 5)
    })
  )
  along(k, cabinet, (wide) => {
    k.box(wide / 2, 0.452, 0, wide, 0.936, 0.365, 'metal:#475831')
    k.box(wide / 2, 0.932, 0, wide + 0.046, 0.04, 0.393, 'metal:#3c4c34')
    k.box(wide / 2, 0.47, 0.187, wide - 0.057, 0.821, 0.017, 'metal:#546634')
    k.box(0.092, 0.478, 0.202, 0.024, 0.074, 0.02, '#1e2823')
  })
}

// 65 Highworth Avenue. The photograph is filed under 63, but shows
// the number on the brick corner and the covered entrance to the flats.
// https://www.rightmove.co.uk/house-prices/details/81fdd9ac-07be-49f7-87a4-f42528ed5788
function flats(k: Kit) {
  const { frame, datum, seed } = homePlans.get('w166367524')![0]
  const point = (u: number, v: number) => toWorld(frame, [u, v])
  pave(
    k,
    [point(-13.53, 4.127), point(-10.859, 4.127), point(-10.859, -16.651), point(-13.53, -16.651)],
    -0.006,
    'pavement:#b0a58d'
  )
  pave(
    k,
    [point(-10.861, -2.39), point(-3.051, -2.39), point(-3.051, -3.754), point(-10.861, -3.754)],
    -0.006,
    'pavement:#b0a58d'
  )
  rigid(k, datum, () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      const cedar = '#79442c'
      for (const [x, w] of [
        [-7.902, 1.883],
        [-5.323, 0.918],
      ])
        k.box(x, 4.017, 2.345, w, 0.063, 0.071, cedar)
      k.box(-6.957, 0.103, 2.419, 7.809, 0.147, 0.047, '#424547')
      k.sign(-10.614, 1.537, 2.413, 0.265, 0.147, '65', 'transparent', '#d5d4c9', 0, {
        font: 'Arial',
        height: 1.18,
        border: false,
        raised: true,
      })
      // The end view shows only the thin cheeks of the first three
      // dormers. The approved section confirms a row on each roof slope.
      for (const side of [-1, 1])
        for (const v of [0.086, 5.315, 10.212]) {
          const x = side < 0 ? -10.782 : -3.131
          k.at(x, 4.256, -v, (side * Math.PI) / 2, () => {
            const w = 0.927,
              y = 1.132,
              d = 1.242
            const grey = '#646360'
            k.tri([-w, -0.174, 0], [-w, y, 0], [-w, y, -d], grey)
            k.tri([w, -0.174, 0], [w, y, -d], [w, y, 0], grey)
            k.box(0, -0.077, 0, w * 2, 0.161, 0.095, grey)
            casement(k, 0, 0, w * 2, y, 0, 2, 'plain', cedar, seed + v + side)
            k.box(0, y + 0.071, -0.583, 2.025, 0.161, 1.456, cedar)
            k.box(0, y + 0.165, -0.58, 2.044, 0.049, 1.481, grey)
          })
        }
      k.box(-12.197, 2.521, -1.984, 2.667, 0.049, 4.304, '#744a36')
      k.box(-12.197, 2.625, 0.189, 2.712, 0.193, 0.093, '#96694a')
      k.cyl(-11.79, 2.481, -1.147, 0.153, 0.153, 0.032, '#fff0cc', 12)
      for (let i = 0; i < 4; i++) {
        const z = -2.457 - i * 0.307
        k.box(-10.972, 1.646, z, 0.23, 0.365, 0.301, 'metal:#252829')
        k.box(-11.094, 1.741, z, 0.019, 0.03, 0.248, '#555554')
        k.box(-11.094, 1.588, z, 0.02, 0.035, 0.033, '#a49475')
        k.box(
          -10.887,
          1.474 + (i % 2) * 0.141,
          -0.291 - Math.floor(i / 2) * 0.147,
          0.06,
          0.086,
          0.059,
          '#e6e2da'
        )
      }
    })
  )
  along(k, pump, (wide) => {
    const x = wide / 2
    k.box(x, 0.798, 0, wide, 1.361, 0.386, '#cbc8ba')
    for (const s of [-1, 1]) {
      k.box(x + s * 0.339, 0.014, 0, 0.082, 0.258, 0.345, '#615e5a')
      const y = 0.798 + s * 0.313
      k.cyl(x - 0.126, y, 0.197, 0.284, 0.284, 0.047, '#4b4f50', 16, Math.PI / 2)
      for (let j = -3; j <= 3; j++)
        k.box(x - 0.126, y + j * 0.069, 0.226, 2 * Math.sqrt(0.079 - j * j * 0.00476), 0.015, 0.016, '#aba99d')
    }
  })
}

export default {
  *paint(k) {
    flats(k)
    yield
    garage(k)
    yield
    dormer(k)
    const modern = homePlans.get('w166367508')![0]
    gravel(k, modern, -1.834, 11.462, -8.766, -1.073)
    gravel(k, modern, 4.291, 7.343, -1.073, 2.443)
    yield
    junction(k)
    along(k, plate, (wide) => {
      for (const u of [0.061, wide - 0.061]) k.box(u, 0.345, 0, 0.036, 0.919, 0.046, 'metal:#635e53')
      k.box(wide / 2, 0.733, 0, wide, 0.243, 0.043, '#5a584e')
      k.sign(wide / 2, 0.733, 0.027, wide - 0.02, 0.218, 'LEYS AVENUE', '#f4f2ec', '#2f3440', 0, {
        tracking: 0.04,
        weight: 600,
      })
    })
    yield
  },
} satisfies Place
