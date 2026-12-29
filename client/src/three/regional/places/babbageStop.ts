import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { terrain, type Kit } from '../../kit'
import { pavementEdge } from '../../pavementEdge'
import { babbageShelter } from '../babbageShelter'
import { face } from '../eddingtonGround'
import { raisedFootway } from '../footways'
import type { Place } from '../placePainters'
import { pave, type P3 } from '../placeParts'
import { clearance, localFootway, roadSection } from '../roadSection'
import { at, local, trees } from './plans/babbageStop'

// North pavement of Charles Babbage Road, opposite the Materials Science plaza.
// Hugh Venables, 9 Nov 2018 https://www.geograph.org.uk/photo/6004346 and
// 11 Aug 2022 https://www.geograph.org.uk/photo/7254359. Both show a single
// field of transverse blocks, with a stretcher course behind the kerb.
const road = region.roads.find((f) => f.id === 'w53600488')!
const blocks = 'flags:#dfdcd5'

// As in footways.ts, make 100 mm courses of 150–247 mm blocks. Keep one
// phase across the raised pavement, its back slope and the flat apron.
const joints = ([x, z]: Vec2): Vec2 => {
  const [t, r] = local(x, z)
  return [3 * r, 4.5 * t]
}
const course =
  (offset: number, width: number, scale: number) =>
  ([x, z]: Vec2): Vec2 => {
    const [t, r] = local(x, z)
    return [scale * t, (0.45 * (r - offset)) / width]
  }

function pavement(k: Kit) {
  const section = roadSection(road, 1)
  const back = section.half + localFootway
  const join: Vec2[] = []
  const level = -0.008
  terrain(k, () => {
    // Follow both ramps and the existing 170 mm stone lip. Lift the
    // finish 7 mm clear of the underlying flags, including at the mitre.
    raisedFootway(road, 1, 1, section, undefined, (a, b, c, d) => {
      function row(p: P3, q: P3) {
        const top = (width: number) =>
          p.map((v, i) => v + ((q[i] - v) * width) / localFootway + (i === 1 ? 0.007 : 0)) as P3
        const [t] = local(q[0], q[2])
        // Ease the fall to grade before the grilles. The nearest starts
        // 2.4 m behind the standard pavement. Share the edge with the apron.
        const [x, z] = at(t, back + 2.2)
        const toe: P3 = [x, level, z]
        return [top(0), top(0.17), top(0.185), top(0.335), top(localFootway), toe]
      }
      const from = row(a, b),
        to = row(d, c)
      const band = (i: number, finish: string, map = joints) => {
        const [p, q, r, s] = [from[i], from[i + 1], to[i + 1], to[i]]
        const uv = ([x, , z]: P3) => map([x, z])
        face(k, p, q, r, finish, [uv(p), uv(q), uv(r)])
        face(k, p, r, s, finish, [uv(p), uv(r), uv(s)])
      }
      k.groundWall(a, from[0], to[0], d, 'stone:#918e88')
      band(0, 'flags:#bcb8ad', course(section.half, 0.17, 0.69))
      band(1, 'marking:#474740')
      band(2, 'flags:#c8c6b9', course(section.half + 0.185, 0.15, 2.8))
      band(3, blocks)
      band(4, blocks)
      if (!join.length) join.push([b[0], b[2]], [from[5][0], from[5][2]])
      join.push([to[5][0], to[5][2]])
    })
  })

  // Fill the private paved outline w266636685 up to the back of the
  // returning footway on w53600489. Keep both public paths underneath.
  const perimeter: Vec2[] = [
    at(3.5, back),
    [-2223.1, -673.4],
    [-2222.6, -677.4],
    [-2222.3, -679.6],
    at(86.84, 12.4),
  ]
  const apron = [...perimeter, ...join.reverse()]
  pave(k, apron, level, blocks, joints)
  terrain(k, () => {
    const rim = ([x, z]: Vec2): P3 => [x, level, z]
    for (let i = 1; i <= perimeter.length && i < apron.length; i++)
      pavementEdge(k, rim(apron[i - 1]), rim(apron[i]), blocks)
  })

  // Paint ends are estimates at the two kerb drops. No stop cage is
  // visible in either photograph. The carriageway itself stays intact.
  function strip(left: number, right: number, finish: string) {
    const end = section.d - clearance
    pave(k, [at(clearance, left), at(end, left), at(end, right), at(clearance, right)], 0.001, finish)
  }
  strip(section.half - 0.09, section.half, 'asphalt:#cac6bc')
  for (const inset of [0.27, 0.155])
    strip(section.half - inset - 0.032, section.half - inset + 0.032, 'marking:#bd9547')
}

export default {
  *paint(k) {
    pavement(k)
    yield
    for (const [t, r] of trees) {
      const pit = (w: number) => [at(t - w, r - w), at(t + w, r - w), at(t + w, r + w), at(t - w, r + w)]
      pave(k, pit(0.65), 0.001, 'grate:#5b5853')
      pave(k, pit(0.22), 0.008, 'aggregate:#625344')
    }
    yield
    babbageShelter(k)
  },
} satisfies Place
