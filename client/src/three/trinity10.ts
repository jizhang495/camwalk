import type { Vec2 } from '../geo'
import { dormer } from './blocks/andrewArcadeRow'
import { panel, type Point } from './blocks/botolphMasonry'
import { foldedPane } from './blocks/collegeGlazing'
import { spray } from './blocks/planting'
import type { Kit } from './kit'
import { box, facet, gothic, jambs, pierced, trefoil } from './regional/oldHallMasonry'

// No. 10 Trinity Street, Magnus Manske, 27 August 2016.
// https://commons.wikimedia.org/wiki/File:10,_Trinity_Street.jpg
// The round turret, three shop arches and Green Street return belong to
// w1288644220. The separate oriel here sits over the first shop pier.
const stone = 'portland:#c7ab8b',
  warm = 'portland:#b48f71',
  pale = 'portland:#dbc4a0',
  shade = 'portland:#88735e',
  timber = '#eeeae4',
  iron = 'metal:#292928',
  slate = 'slate:#7b7980'

// The two top lights have plain pointed heads. The projecting oriel
// and the south window below have cusps inside the stone moulding.
function light(
  k: Kit,
  sill: number,
  half: number,
  spring: number,
  rise: number,
  glass: string,
  facetWidth = 0
) {
  const mouth = gothic(0, sill - 0.056, half + 0.077, spring, rise + 0.109)
  const hood = gothic(0, sill - 0.108, half + 0.132, spring, rise + 0.176)
  if (facetWidth) {
    pierced(k, box(0, 3.73, facetWidth, 2.16), 0, stone, [hood])
    jambs(k, hood, 0.022, 0.022, warm)
  } else {
    // Deep enough to meet the curve of the turret at both edges.
    jambs(k, hood, 0.022, 0.215, warm)
    k.box(0, sill - 0.112, -0.017, 2 * half + 0.34, 0.078, 0.264, pale)
  }
  pierced(k, hood, 0.022, pale, [mouth])
  jambs(k, mouth, 0.022, 0.081, shade)
  const clear = sill < 5 ? trefoil(0, sill, half, spring) : gothic(0, sill, half, spring, rise)
  pierced(k, mouth, -0.059, timber, [clear])
  jambs(k, clear, -0.059, 0.023, '#bdb6aa')
  pierced(k, clear, -0.082, glass)
  const rail = sill + (spring + rise - sill) * 0.505
  k.box(0, rail, -0.048, 2 * half + 0.023, 0.048, 0.053, timber)
  panel(k, 0, rail - 0.033, -0.058, 2 * half, 0.015, '#6c6051')
  if (half > 0.35) {
    panel(k, 0, (sill + rail) / 2, -0.067, 0.022, rail - sill, timber)
    foldedPane(k, half * 0.79, (sill + rail) / 2, -0.072, half * 0.21, rail - sill, 'glass:#a9abb0')
  }
}

// Only two lights face the junction on each storey. Keep the vertical
// stone pier between them, interrupted by short brick panels at the top.
export function trinityTurretWindows(k: Kit) {
  const axis = -Math.PI / 4
  for (const s of [-1, 1]) {
    k.at(0, 0, 0, axis + s * 0.397, () => {
      k.at(0, 0, 1.055, 0, () =>
        light(k, 4.086, 0.163, 5.488, 0.285, s < 0 ? 'glass:#4c4950' : 'glass:#4b5963')
      )
      k.at(0, 0, 1.041, 0, () =>
        light(k, 6.407, 0.157, 7.263, 0.237, s < 0 ? 'glass:#54616d' : 'glass:#7790a2')
      )
    })
  }
  k.at(0, 0, 0, axis, () => {
    k.box(0, 4.989, 0.943, 0.264, 2.041, 0.135, stone)
    for (const y of [6.801, 7.283]) k.box(0, y, 0.925, 0.278, 0.19, 0.098, stone)
  })
}

function planter(k: Kit, width: number, y: number) {
  k.box(0, y, 0.097, width, 0.123, 0.202, shade)
  k.box(0, y + 0.061, 0.11, width + 0.038, 0.041, 0.236, pale)
  for (const s of [-1, 1]) k.box(s * width * 0.331, y - 0.099, 0.036, 0.049, 0.093, 0.21, iron)
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * width * 0.182
    k.ball(x, y + 0.131, 0.091, width * 0.118, 0.119 + (i % 2) * 0.024, 0.106, i % 2 ? '#334830' : '#31432b')
    spray(k, x, y + 0.154, 0.158, 0.124)
  }
}

// Follow each stone bed around the three faces in plan. Narrowing the
// section towards the foot keeps the two pointed shop heads clear.
const plan: Vec2[] = [
  [-1.181, 0],
  [-0.612, 0.658],
  [0.612, 0.658],
  [1.181, 0],
]

function courses(k: Kit, rows: [number, number, string][]) {
  const point = (i: number, y: number, scale: number): Point => [plan[i][0] * scale, y, plan[i][1] * scale]
  for (let j = 1; j < rows.length; j++) {
    const [low, a] = rows[j - 1],
      [high, b, tint] = rows[j]
    for (let i = 0; i < 3; i++) {
      const u = point(i, low, a),
        v = point(i + 1, low, a)
      facet(k, [u, v, point(i + 1, high, b), point(i, high, b)], [u[2] - v[2], a - b, v[0] - u[0]], tint)
    }
  }
}

// Each recess in the openwork band has four leaf-shaped openings
// through the outer stone and a dark shelf visible behind them.
function skirt(k: Kit, width: number, n: number) {
  const holes: Vec2[][] = []
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) / n - 0.5) * width
    for (const s of [-1, 1])
      for (const t of [-1, 1]) {
        const cut: Vec2[] = [
          [0.012, 0.011],
          [0.082, 0.019],
          [0.137, 0.058],
          [0.15, 0.115],
          [0.086, 0.112],
          [0.035, 0.079],
        ]
        holes.push(cut.map(([u, v]) => [x + s * u, 3.497 + t * v]))
      }
  }
  pierced(k, box(0, 3.35, width, 0.294), 0, warm, holes)
  for (const cut of holes) jambs(k, cut, 0, 0.043, shade)
  panel(k, 0, 3.497, -0.046, width - 0.051, 0.292, '#3c312b', 0.69, 0.39)
}

function oriel(k: Kit) {
  courses(k, [
    [2.618, 0.102, shade],
    [2.685, 0.106, stone],
    [2.704, 0.149, pale],
    [2.781, 0.15, warm],
    [2.938, 0.29, stone],
    [3.089, 0.534, warm],
    [3.201, 0.891, stone],
    [3.25, 0.983, shade],
    [3.28, 1.048, warm],
    [3.337, 1.048, pale],
    [3.35, 1, shade],
  ])
  courses(k, [
    [3.644, 1, shade],
    [3.662, 1.058, warm],
    [3.711, 1.058, pale],
    [3.73, 1, stone],
  ])
  for (let i = 0; i < 3; i++) {
    const [x, z] = plan[i],
      [u, v] = plan[i + 1]
    const width = Math.hypot(u - x, v - z)
    k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () => {
      const middle = i === 1
      skirt(k, width, middle ? 3 : 2)
      const r = middle ? 0.39 : 0.211
      light(k, 3.863, r, 5.648 - 1.75 * r, 1.75 * r, middle ? 'glass:#5c5755' : 'glass:#474350', width)
      if (middle) planter(k, 0.857, 3.92)
    })
  }
  courses(k, [
    [5.89, 1, shade],
    [5.92, 1.057, warm],
    [5.965, 1.057, stone],
    [5.994, 1.018, 'metal:#6b625a'],
  ])
  facet(
    k,
    plan.map(([x, z]) => [x * 1.018, 5.994, z * 1.018]),
    [0, 1, 0],
    'metal:#6b625a'
  )
  facet(
    k,
    plan.map(([x, z]) => [x * 0.102, 2.618, z * 0.102]),
    [0, -1, 0],
    shade
  )
}

function sign(k: Kit, x: number) {
  k.box(x, 4.051, 0.073, 0.088, 0.261, 0.165, iron)
  k.rod(x, 4.058, 0.121, x, 4.058, 0.943, 0.017, iron)
  k.rod(x, 4.16, 0.139, x, 4.058, 0.532, 0.011, iron)
  for (const z of [0.406, 0.854]) k.rod(x, 4.064, z, x, 3.929, z, 0.008, iron)
  k.box(x, 3.652, 0.63, 0.036, 0.566, 0.649, iron)
  for (const s of [-1, 1])
    for (const [label, y] of [
      ['WHITE', 3.718],
      ['STUFF', 3.585],
    ] as const)
      k.sign(x + s * 0.023, y, 0.63, 0.547, 0.149, label, 'transparent', '#f1e7ce', (s * Math.PI) / 2, {
        font: 'Georgia',
        weight: 700,
        border: false,
        height: 0.91,
      })
}

export function trinity10(k: Kit, w: number, top: number) {
  // Match the existing west wall's two display axes and south entrance.
  const pier = w / 2 - 0.645
  const south = w / 2 + 2.078
  k.at(pier, 0, 0, 0, () => oriel(k))
  k.at(south, 0, 0.118, 0, () => {
    light(k, 3.602, 0.418, 4.654, 0.732, 'glass:#534c49')
    planter(k, 0.883, 3.641)
  })
  for (const x of [pier, south]) {
    k.at(x, 0, 0.118, 0, () => light(k, 6.118, 0.456, 6.847, 0.467, 'glass:#8091a1'))
    dormer(k, x, top, 1.169, 0.541, slate)
  }
  // Match the return's stone string and stop inside the round cornice.
  const from = 0.975,
    length = w - from
  k.box(from + length / 2, top - 0.107, 0.099, length, 0.232, 0.25, stone)
  k.box(from + length / 2, top - 0.017, 0.119, length, 0.066, 0.299, iron)
  const count = Math.round(length / 0.296)
  for (let i = 0; i < count; i++) {
    const x = from + (length * (i + 0.5)) / count
    k.box(x, top - 0.318, 0.137, 0.139, 0.191, 0.17, warm)
    k.box(x, top - 0.262, 0.156, 0.167, 0.072, 0.188, pale)
  }
  sign(k, w - 0.212)
}
