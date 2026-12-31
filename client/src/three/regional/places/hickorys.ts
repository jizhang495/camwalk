import type { Vec2 } from '../../../geo'
import { panel, type Point } from '../../blocks/botolphMasonry'
import { bistro } from '../../blocks/displayJoinery'
import type { Kit } from '../../kit'
import { festoon } from '../festoon'
import { stand } from '../parkerFurniture'
import { alongParts, gravelUV, hedge, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { lightBicycle } from '../stEdmundsCycles'
import { barrels, fence, hedges, patio, poles, rack, sign, tables, yaw } from './plans/hickorys'

// In October the garden had a row of loose chairs beneath an open pergola,
// two barrel tables, new pickets and a low row of wheel stands.
// https://camra.org.uk/pubs/hickorys-smokehouse-cambridge-131220 (images 1–4)
const timber = '#786c60',
  iron = 'metal:#26252a',
  cream = '#f5e6c3',
  red = '#874231'

function star(k: Kit, x: number, y: number, r: number, z: number, paint: string) {
  const point = (i: number): Point => [
    x + Math.sin((i * Math.PI) / 5) * r * (i % 2 ? 0.47 : 1),
    y + Math.cos((i * Math.PI) / 5) * r * (i % 2 ? 0.47 : 1),
    z,
  ]
  for (let i = 0; i < 10; i++) k.tri([x, y, z + 0.135 * r], point(i), point(i + 1), paint)
}

function board(k: Kit) {
  const style = { font: 'Georgia,serif', weight: 800, border: false, height: 0.94 }
  k.box(0, 2.019, 0, 0.175, 4.327, 0.141, iron)
  k.box(0, 3.509, 0, 1.866, 1.025, 0.174, iron)
  k.box(0, 2.42, 0, 1.798, 0.857, 0.177, '#765042')
  for (const s of [-1, 1]) {
    k.box(s * 0.701, 4.723, 0, 0.054, 1.435, 0.062, iron)
    k.box(0, 4.723 + s * 0.691, 0, 1.446, 0.062, 0.057, iron)
    k.rod(-0.461, 4.723 + s * 0.482, 0, 0.465, 4.723 - s * 0.481, 0, 0.018, iron, 5)
  }
  for (const angle of [0, Math.PI])
    k.at(0, 0, 0, angle, () => {
      for (let i = 0; i < 20; i++) {
        const p = (j: number): Point => [
          0.665 * Math.cos((j * Math.PI) / 10),
          4.723 + 0.665 * Math.sin((j * Math.PI) / 10),
          0.014,
        ]
        k.rod(...p(i), ...p(i + 1), 0.012, iron, 4)
      }
      star(k, 0, 4.723, 0.557, 0.037, cream)
      star(k, 0, 4.723, 0.514, 0.063, red)
      panel(k, 0, 3.509, 0.096, 1.754, 0.924, red)
      for (let i = -4; i <= 4; i++) panel(k, 0.192 * i, 3.509, 0.101, 0.011, 0.911, '#633932')
      k.sign(0, 3.641, 0.111, 1.581, 0.514, "HICKORY'S", 'transparent', cream, 0, style)
      for (let j = -2; j <= 2; j++) star(k, j * 0.235, 3.238, 0.095, 0.112, cream)
      panel(k, 0, 2.427, 0.101, 1.676, 0.727, cream)
      panel(k, 0, 2.407, 0.107, 1.565, 0.034, red)
      k.sign(0, 2.597, 0.119, 1.408, 0.243, 'AUTHENTIC BBQ', 'transparent', red, 0, style)
      k.sign(0, 2.227, 0.119, 1.442, 0.242, 'OPEN 8 DAYS A WEEK', 'transparent', '#403023', 0, style)
      k.box(0, 5.556, 0.369, 1.601, 0.052, 0.076, iron)
      for (const x of [-0.503, 0.503]) k.rod(x, 5.441, 0, x, 5.546, 0.369, 0.019, iron, 6)
    })
}

function pergola(k: Kit) {
  for (const at of poles)
    stand(k, at, yaw, () => {
      k.box(0, 1.337, 0, 0.152, 2.968, 0.156, timber)
      for (const s of [-1, 1]) k.box(s * 0.238, 2.459, 0, 0.123, 0.797, 0.122, timber, 0, 0, -s * 0.747)
      k.box(0, 2.39, -0.272, 0.127, 0.932, 0.121, timber, 0.756)
    })
  stand(k, patio(7, 2.649), yaw, () => {
    for (const z of [0, -2.601]) k.box(0, 2.764, z, 14.108, 0.181, 0.129, '#7c6d5c')
    for (let i = 0; i <= 20; i++) k.box((i - 10) * 0.687, 2.928, -1.215, 0.091, 0.188, 3.048, '#897c6b')
  })
  festoon(
    k,
    poles.map((p): [Vec2, number] => [p, 2.738])
  )
}

function wheelRack(k: Kit) {
  const steel = 'metal:#85888a'
  for (const x of [-0.239, 0.262]) k.box(x, 0.059, 0, 0.047, 0.067, 3.837, steel)
  for (let i = 0; i < 7; i++) {
    const z = (i - 3) * 0.563
    for (const v of [z - 0.045, z + 0.045]) {
      k.rod(-0.233, 0.075, v, 0.071, 0.363, v, 0.016, steel, 5)
      k.rod(0.071, 0.363, v, 0.255, 0.07, v, 0.016, steel, 5)
    }
  }
  k.at(0.623, 0.018, 0.63, 0, () => lightBicycle(k, 4))
}

export default {
  *paint(k) {
    pave(
      k,
      [
        patio(-3.448, -0.07),
        patio(13.977, -0.07),
        patio(14.043, -5.128),
        patio(19.988, -5.128),
        patio(20.038, 2.76),
        patio(23.307, 2.76),
        patio(23.307, 7.706),
        patio(-3.448, 7.706),
      ],
      0.007,
      'pavers:#a09280'
    )
    pave(
      k,
      [
        patio(20.058, -4.305),
        patio(25.5, -4.305),
        patio(25.5, -2.489),
        patio(28.558, -2.489),
        patio(28.558, -6.921),
        patio(29.685, -6.921),
        patio(29.581, 8.918),
        patio(23.36, 8.918),
        patio(23.36, 2.762),
        patio(20.058, 2.762),
      ],
      0.006,
      'asphalt:#6f6b66',
      gravelUV
    )
    stand(k, sign, yaw - Math.PI / 2, () => board(k))
    stand(k, rack, yaw, () => wheelRack(k))
    for (const [i, line] of hedges.entries())
      hedge(k, line, i ? 1.393 : 1.072, 0.919, i ? '#758353' : '#a5a465')
    for (const line of fence)
      yield* alongParts(k, line, 1.568, (span, _i, last) => {
        for (const x of last ? [-span / 2, span / 2] : [-span / 2])
          k.box(x, 0.544, 0, 0.084, 1.231, 0.091, '#967b4e')
        for (const y of [0.265, 0.861]) k.box(0, y, 0, span, 0.09, 0.054, '#a98e5b')
        const n = Math.ceil(span / 0.19)
        for (let i = 0; i < n; i++)
          k.box(span * ((i + 0.5) / n - 0.5), 0.605, 0.058, 0.105, 1.053, 0.042, '#c8ac73')
      })
    pergola(k)
    yield
    for (const point of tables) {
      stand(k, point, yaw, () => {
        bistro(k, '#8f7552', '#8d322a')
        k.box(0, 0.874, -0.112, 0.168, 0.242, 0.033, '#75302c')
        panel(k, 0, 0.887, -0.087, 0.114, 0.093, '#f1dfb7')
      })
      yield
    }
    for (const point of barrels)
      stand(k, point, yaw, () => {
        k.cyl(0, 0.458, 0, 0.283, 0.36, 0.948, '#6b3026', 12)
        for (const y of [0.124, 0.714]) k.cyl(0, y, 0, 0.364 - y * 0.076, 0.364 - y * 0.076, 0.063, iron, 12)
        k.cyl(0, 0.953, 0, 0.462, 0.462, 0.062, timber, 14)
      })
    for (let i = 0; i < 9; i++)
      shrub(k, ...patio(1.128 + i * 2.3, 4.588), 0.564 + (i % 3) * 0.146, i % 2 ? '#76844e' : '#92743e')
    // Taller new planting inside the pickets, away from the cycle rack.
    shrub(k, ...patio(19.276, 2.232), 1.869, '#90944a')
    shrub(k, ...patio(19.285, 0.603), 1.537, '#6c743b')
    shrub(k, ...patio(20.197, 5.39), 1.393, '#a7a153')
  },
} satisfies Place
