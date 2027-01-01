import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { solar } from '../regional/janesCourt'
import { sheet, type P3 } from '../regional/placeParts'
import { lake334 } from '../regional/places/plans/scienceParkLake'
import { panel } from '../wallPanel'
import { louvres } from './alliaParts'
import { kitchen, reception } from './sciencePark334Hall'
import { charcoal, clear, ribbon, silver } from './scienceParkOfficeParts'
import { doors } from './scienceParkNorthParts'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const brick = 'stock:#d9b77f',
  slate = 'slate:#767778',
  dark = 'metal:#363641'
const eaves = 7.932,
  top = 10.801
const outline: Vec2[] = [
  [-0.094, 20.58],
  [0, 0],
  [12.287, 0],
  [12.243, 6.351],
  [29.662, 6.354],
  [29.682, -7.736],
  [41.333, -7.799],
  [52.359, -6.621],
  [52.45, -22.069],
  [29.9, -22.074],
  [29.914, -28.287],
  [14.965, -28.345],
  [14.866, -24.462],
  [-1.249, -24.478],
  [-1.214, -32.493],
  [-19.354, -32.504],
  [-19.407, -15.53],
  [-25.704, -15.49],
  [-25.817, 21.565],
]

// Both ends of the central hall have a shallow bow under the barrel roof.
// The court face has upright blades, the garden face has spandrel panels.
function bow(k: Kit, garden: boolean) {
  const n = garden ? 8 : 18
  const point = (i: number): Vec2 => {
    const u = (2 * i) / n - 1
    return [4.744 * u, -0.092 - 1.013 * u * u]
  }
  const lintel = (x: number) => 8.832 - 0.031 * x * x
  for (let i = 0; i < n; i++) {
    const a = point(i),
      b = point(i + 1)
    along(k, a, b, (w) => {
      if (garden) {
        glazing(k, w, 6.641, 1, clear, dark)
        k.box(w / 2, 3.782, 0, w, 2.442, 0.086, dark)
      } else {
        panel(k, w / 2, 3.394, 0, w, 6.788, clear)
        if ((i < 7 || i > 10) && i % 2 === 0) k.box(w / 2, 3.394, 0.037, w - 0.098, 6.788, 0.077, dark)
        k.box(0.009, 3.36, 0.092, 0.059, 6.723, 0.284, dark)
        if (i % 2 === 0) k.box(0.009, 3.289, -0.079, 0.083, 6.577, 0.111, 'metal:#e7e7e2')
      }
      for (const y of [2.477, 4.22, 6.549]) k.box(w / 2, y, 0.082, w, 0.064, 0.198, charcoal)
      if (garden) k.box(w / 2, 5.087, 0.052, w, 0.098, 0.176, charcoal)
      else k.box(w / 2, 7.197, 0.039, w, 0.057, 0.179, charcoal)
      const l = lintel(a[0]),
        r = lintel(b[0])
      sheet(
        k,
        [
          [0, 6.585, 0],
          [w, 6.585, 0],
          [w, r, 0],
          [0, l, 0],
        ],
        dark
      )
      k.box(0.018, (6.619 + l) / 2, 0.019, 0.061, l - 6.619, 0.167, charcoal)
      sheet(
        k,
        [
          [0, l, -0.021],
          [w, r, -0.021],
          [w, r + 0.846, -0.021],
          [0, l + 0.846, -0.021],
        ],
        charcoal
      )
    })
  }
  k.at(0, 0.109, -0.19, 0, () => doors(k, 0, dark, 2.346))
  for (const s of [-1, 1]) {
    k.box(4.733 * s, 3.341, -1.09, 0.093, 6.734, 0.194, dark)
    k.box(5.448 * s, 3.273, -1.192, 1.423, 7.247, 0.182, brick)
    k.box(5.448 * s, 7.524, -1.173, 1.419, 1.469, 0.177, silver)
    k.box(4.831 * s, 0.011, -1.083, 2.359, 0.216, 0.222, 'castConcrete:#b9ae9b')
    if (garden)
      for (let j = 0; j < 6; j++) k.box(s * 5.446, 7.066 + j * 0.072, -1.061, 0.383, 0.042, 0.083, dark)
  }
}

// The bow only applies to the walls. The silver head follows a constant
// arc from one end of the building to the other, with a lantern over reception.
function vault(k: Kit) {
  const cap = (i: number, z: number): P3 => {
    const x = (i - 6) * 1.101
    return [6.224 + x, 9.702 - 0.0255 * x * x, z]
  }
  for (let i = 0; i < 12; i++) {
    const a = cap(i, 1.256),
      b = cap(i + 1, 1.256),
      c = cap(i + 1, -25.466),
      d = cap(i, -25.466)
    sheet(k, [a, b, c, d], silver)
    for (const [p, q] of [
      [a, b],
      [c, d],
    ]) {
      const [x, y, z] = p,
        [u, v] = q
      sheet(k, [p, q, [u, v - 0.232, z], [x, y - 0.232, z]], silver)
      k.rod(...p, ...q, 0.051, 'metal:#c6c8c8', 5)
    }
  }
  k.box(6.189, 9.934, -3.232, 4.896, 0.748, 1.865, 'ribbedMetal:#adaeb2')
  k.box(6.189, 10.327, -3.232, 4.966, 0.085, 1.914, 'glass:#65838f')
  for (let i = 0; i < 5; i++) k.box(3.882 + i * 1.148, 10.387, -3.232, 0.048, 0.073, 1.914, silver)
}

function wings(k: Kit) {
  outline.forEach((a, i) =>
    along(k, a, outline[(i + 1) % outline.length], (w) => {
      if (i === 1 || i === 12) return
      k.box(w / 2, 3.527, -0.12, w, 7.976, 0.245, brick)
      k.box(w / 2, 7.61, -0.083, w, 0.688, 0.223, charcoal)
      k.box(w / 2, eaves, 0.043, w + 0.077, 0.207, 0.487, silver)
      k.box(w / 2, 0.024, 0.004, w, 0.305, 0.089, 'brick:#79604f')
      if (i === 2) {
        k.at(w / 2, 0.134, 0.063, 0, () => {
          ribbon(k, -1.665, 1.665, 0, 2.526, 4, dark)
          doors(k, 0, dark, 2.526)
        })
        k.box(w / 2, 2.789, 0.212, 3.588, 0.1, 0.673, silver, -0.077)
        return
      }
      if (i === 16) return
      const n = i === 0 ? 3 : Math.max(1, Math.round(w / 5.79))
      for (let j = 0; j < n; j++) {
        const x = ((j + 0.5) * w) / n,
          width = (w / n) * (i === 0 ? 0.775 : i === 9 ? 0.487 : 0.638)
        const l = x - width / 2,
          r = x + width / 2
        for (const h of [0.174, 4.885]) {
          const height = h < 2 ? 2.487 : 2.247,
            panes = width >= 4 ? 4 : 2
          k.at(0, 0, 0.049, 0, () => ribbon(k, l, r, h, h + height, panes, dark))
          panel(k, x, h + 0.984, 0.079, width, 0.072, charcoal)
          if (i !== 0 && i !== 3 && i !== 4) continue
          k.box(x, h + height + 0.131, 0.231, width + 0.244, 0.043, 0.652, silver, -0.077)
          for (const p of [l + 0.263, r - 0.263])
            k.rod(p, h + height + 0.267, 0.044, p, h + height + 0.162, 0.484, 0.024, silver, 6)
        }
      }
    })
  )
  // Dark framed stair screens on the two projecting returns.
  for (const [x, z] of [
    [20.578, 6.351],
    [-10.485, 20.985],
  ]) {
    k.at(x, 0, z + 0.212, 0, () => {
      for (let i = 0; i < 7; i++) {
        const p = i * 1.083 - 3.249
        k.box(p, 3.644, 0.001, 1.084, 7.323, 0.282, i % 2 ? 'glass:#516579' : dark)
        k.box(p, 4.144, 0.154, 1.017, 0.864, 0.158, 'metal:#403f44')
        k.box(p + 0.522, 3.577, 0.175, 0.087, 7.218, 0.242, dark)
        k.box(p, 6.187, 0.159, 1.057, 0.071, 0.093, charcoal)
      }
      k.box(0, 7.357, 0.251, 8.005, 0.496, 0.763, silver)
      k.box(0, 8.056, 0.021, 7.761, 1.025, 0.462, 'ribbedMetal:#aaaeb7')
      louvres(k, -3.841, 3.841, 7.588, 8.529, 7, silver)
    })
  }
}

// Narrow twin gables flank the central hall. The lit edges face the
// court and the photovoltaic modules follow the two photographed slopes.
function gable(k: Kit, l: number, r: number, b: number, f: number, panels = false) {
  const h = eaves + 0.076,
    apex = (l + r) / 2
  for (const z of [b, f]) {
    k.tri([l, h, z], [r, h, z], [apex, top, z], charcoal)
    for (const x of [l, r]) k.rod(x, h, z, apex, top, z, 0.153, silver, 5)
  }
  for (const x of [l, r]) {
    const slope: P3[] = [
      [x, h, b],
      [x, h, f],
      [apex, top, f],
      [apex, top, b],
    ]
    sheet(k, slope, slate)
    k.box(x, h - 0.03, (b + f) / 2, 0.192, 0.246, f - b, silver)
    if (x === r && panels) {
      const d = f - b
      solar(k, slope, [1.342 / d, 6.686 / d, 0.117, 0.922], 5, 4)
      if (l < 0) solar(k, slope, [1 - 19.79 / d, 1 - 0.846 / d, 0.117, 0.922], 11, 4)
    }
  }
}

function roof(k: Kit) {
  gable(k, -19.678, -9.416, -32.868, 21.174)
  gable(k, -9.419, 0.198, -32.861, 20.961, true)
  gable(k, 12.039, 20.891, -28.661, 6.728)
  gable(k, 20.897, 30.147, -28.663, 6.725, true)
  k.at(29.835, 0, -22.084, -Math.PI / 2, () => gable(k, -0.241, 15.664, -22.966, 0.28))
  k.box(-22.594, 8.019, 3.027, 6.974, 0.234, 37.431, 'metal:#92959a')
  vault(k)
}

export default {
  id: 'w32554635',
  name: '334 Cambridge Science Park',
  view: [1735.652, -3262.97, 1750.06, -3282.948, 4.842],
  wall: brick,
  roof: '#7d7e82',
  eaves,
  roofRise: top - eaves,
  mass(k) {
    k.at(...lake334, () => {
      wings(k)
      roof(k)
      k.at(6.144, 0, 0, 0, () => bow(k, false))
      k.at(6.419, 0, -24.451, Math.PI, () => bow(k, true))
      // Short connecting windows between the terrace doors and side wings.
      for (const [x, w] of [
        [0.303, 1.572],
        [14.876, 2.352],
      ]) {
        k.at(x, 0, -24.422, Math.PI, () => glazing(k, w, 7.173, 2, 'glass:#46535b', dark))
        k.box(x - w / 2, 7.568, -24.314, w, 0.906, 0.257, silver)
      }
      k.at(6.144, 0.128, -3.843, Math.PI / 2, () => reception(k))
      k.at(6.419, 0.148, -24.256, Math.PI, () => kitchen(k))
    })
    return true
  },
} satisfies BuildingDetail
