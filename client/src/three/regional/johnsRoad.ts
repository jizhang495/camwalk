import type { Feature, Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { yawOf } from '../streetPlan'
import {
  bands,
  brickwork,
  front,
  gault,
  iron,
  johnsSection,
  lead,
  light,
  partyStack,
  red,
  redPot,
  roof,
  type Shell,
} from './parkParade'
import { cabinets, johns, johnsGardens } from './parkParadePlan'
import { garden } from './parkParadeHouse'
import { backs, onFace, rowOf, skin } from './richmondParts'
import { stack } from './tenisonMasonry'
import { dormerOn } from './parkParade'

// 13 to 22 St John's Road: ten houses of 5.4 m in one mapped outline. No. 13 stands next to
// the yards of Park Parade, No. 22 on the corner of New Park Street.
const s = johnsSection,
  level = 2.21,
  wingEaves = 5.3

export function johnsRoad(k: Kit, site: Feature) {
  const p = site.points
  if (p.length !== 24) return false
  const row = rowOf(p[22], p[23], level),
    w = row.length / johns.length
  // Back wall of the main block in the recesses between the paired wings.
  const rears = [
    [2, 3],
    [4, 5],
    [8, 9],
    [12, 13],
    [16, 17],
  ]
    .slice(1)
    .flatMap((e) => e.map((i) => row.local(p[i])))
  const depth = rears.reduce((sum, [, d]) => sum + d, 0) / rears.length,
    deep = depth - 0.02
  onFace(k, site, level, row.a, row.b, (_, base, grade) => {
    johns.forEach((h, i) => {
      const shell: Shell = { ...h, w, deep, ...(h.no === 21 ? { number: '21' } : {}) }
      k.at(i * w, 0, 0, 0, () => {
        front(k, shell, s, base, (x) => grade(i * w + x))
        roof(k, shell, s)
        // The bays of two neighbours share a stack over the wall between them.
        if (h.hand < 0 && h.top !== 'corner') partyStack(k, w, s, h.kind === 'timber' ? 'timber' : 'red', 2.3)
      })
    })
    // Gables at the back of both corner houses.
    for (const right of [false, true]) {
      const c = right ? row.length - 1.79 : 1.79 + 0.0
      const slope = (s.ridge - s.eaves) / 2.04,
        run = (s.ridge - 0.05 - s.eaves) / slope
      skin(
        k,
        [
          [c - run, s.eaves, -deep - 0.02],
          [c + run, s.eaves, -deep - 0.02],
          [c, s.ridge - 0.05, -deep - 0.02],
        ],
        [0, 0, -1],
        gault
      )
    }
  })
  // The shared painter of the terrace opposite works for eaves 0.3 m lower.
  backs(
    k,
    site,
    { ...row, ground: level + 0.3 },
    [21, 22, 23],
    () => depth,
    () => 2,
    gault,
    'slate:#b9bcc6'
  )
  end(k, site, p[23], p[0], deep, 1)
  end(k, site, p[21], p[22], deep, -1)
  if (k.scope !== 'district') return true
  johnsGardens(p).forEach((g, i) =>
    garden(k, g, { ...johns[i], no: johns[i].no }, i > 2 && i < 8 ? 'brick:#c98f7c' : undefined)
  )
  corner(k, p[23], p[0])
  return true
}

/** End walls. `way` is 1 where the front lies on the left, as on New Park Street. */
function end(k: Kit, site: Feature, a: Vec2, b: Vec2, deep: number, way: 1 | -1) {
  onFace(k, site, level, a, b, (w, base) => {
    const at = (d: number) => (way > 0 ? d : w - d),
      rim = s.eaves + 0.1
    const line: Vec2[] = [
      [at(0), base],
      [at(w), base],
      [at(w), wingEaves],
      [at(deep), wingEaves],
      [at(deep), rim],
      [at(0), rim],
    ]
    brickwork(k, line)
    const [l, r] = [at(0.02), at(deep)].sort((p, q) => p - q)
    // The slates fall towards this wall. Their section holds the roof lights and the stacks.
    k.box((l + r) / 2, s.eaves - 0.2, 0.03, r - l, 0.14, 0.09, red)
    k.box((l + r) / 2, s.eaves - 0.07, 0.07, r - l, 0.12, 0.2, red)
    k.box((l + r) / 2, s.eaves + 0.0, 0.2, r - l, 0.11, 0.13, iron)
    const wing = [at(deep + 0.1), at(w)].sort((p, q) => p - q)
    k.box((wing[0] + wing[1]) / 2, wingEaves - 0.03, 0.12, wing[1] - wing[0], 0.1, 0.13, iron)
    if (way > 0) {
      const x = at(6.75)
      bands(k, 'red', l, r, [
        [x - 0.88, x + 0.88, 0, 2.7],
        [x - 0.88, x + 0.88, 3.5, 5.5],
      ])
      for (const [low, high] of [
        [0.95, 2.36],
        [3.72, 5.12],
      ]) {
        for (const e of [-1, 1]) light(k, x + e * 0.37, 0.68, low, high)
        k.box(x, high + 0.14, 0.016, 1.8, 0.24, 0.05, red)
      }
      stack(k, at(3.55), -0.44, s.eaves - 0.1, s.ridge + 2.3, 1.45, 0.82, gault, 3, redPot, red)
      k.box(at(3.55), s.ridge + 1.75, -0.44, 1.52, 0.1, 0.88, red)
      k.box(at(3.55), s.ridge + 0.6, -0.44, 1.5, 0.1, 0.87, red)
      stack(k, at(deep + 0.55), -1.9, 5, s.ridge + 1.7, 0.85, 1.25, gault, 4, redPot, red)
      k.at(at(6), 0, 0, 0, () => dormerOn(k, s))
      // Plain windows of the wing on New Park Street.
      for (const d of [deep + 2.6, deep + 6.4]) {
        light(k, at(d), 1, 0.95, 2.3, true)
        light(k, at(d), 0.9, 3.4, 4.6, true)
      }
      k.sign(at(1.5), 3.12, 0.03, 1.5, 0.17, 'NEW PARK STREET', '#e8e6dc', '#23252a', 0, { border: true })
    } else {
      bands(k, 'timber', l, r)
      stack(k, at(5.3), -0.44, s.eaves - 0.1, s.ridge + 1.9, 1.9, 0.82, gault, 4, redPot, red)
      k.box(at(5.3), s.ridge + 1.35, -0.44, 1.97, 0.1, 0.88, red)
      light(k, at(7.4), 0.55, 1.2, 2.3)
      light(k, at(deep + 2.2), 0.9, 1, 2.3, true)
      light(k, at(deep + 2.2), 0.8, 3.4, 4.6, true)
    }
  })
}

/** Block paving up to the end wall on New Park Street and the green cabinets on it. */
function corner(k: Kit, a: Vec2, b: Vec2) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  k.at(a[0], 0, a[1], yawOf(a, b), () =>
    terrain(k, () => {
      // It turns the corner beside the garden of No. 22.
      for (let i = -1; i < 6; i++) {
        const [u, v] = [i < 0 ? -3.4 : (l * i) / 6, (l * (i + 1)) / 6]
        const far = (x: number) => 6.6 + x * 0.02
        k.tri([u, -0.03, 0], [u, -0.03, far(u)], [v, -0.03, far(v)], 'herringbone:#b0a498')
        k.tri([u, -0.03, 0], [v, -0.03, far(v)], [v, -0.03, 0], 'herringbone:#b0a498')
      }
      for (const x of cabinets) {
        k.box(x, 0.66, 0.36, 1.25, 1.3, 0.48, 'enamel:#5f7566')
        k.box(x, 1.33, 0.36, 1.3, 0.05, 0.54, 'enamel:#6b8272')
        k.box(x, 0.68, 0.605, 0.015, 1.14, 0.012, '#38473d')
        for (const y of [0.25, 1.1]) k.box(x, y, 0.606, 1, 0.05, 0.012, '#4c5f52')
      }
    })
  )
}
export { lead }
