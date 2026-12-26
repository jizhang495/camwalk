import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pipe, plot, rect, type Plot } from '../regional/fitzroyParts'
import { cover } from '../regional/fitzroySouthParts'
import { plate } from '../regional/magdaleneRiver'
import { arc, at, black, cream, door, front, lean, main, masonry, otherWalls, returns, sash, sooty, stack, wall, wing } from '../regional/paradiseParts'
import type { BuildingDetail } from './types'

// 33, 34 and 34a Paradise Street: sooty gault brick with tall white sashes under
// splayed white lintels, and three doors side by side under one wide arch.
// https://capturingcambridge.org/projects/the-kite/paradise-street/ (photograph of 33 and 34, May 2026)
// https://www.rightmove.co.uk/properties/172893080 (34a, 2026)
// https://www.geograph.org.uk/photo/7783945 (28 May 2024)
// Heights follow the 2019 survey. The rear is an estimate.
const flared = { kind: 'flared', tint: cream, h: 0.36 } as const
const six = sash({ cols: 3, rows: 4, jamb: cream, lintel: flared }),
  plain = sash({ cols: 1, rows: 2, jamb: cream, lintel: flared })
const ink = 'enamel:#25272b'

/** Three doors in white frames below a white arch with brick in its head. */
function doors(k: Kit, p: Plot) {
  const [l, m] = [3.62, 4.95],
    y = p.grade(m)
  k.at(m, y, 0, 0, () => {
    const inner = arc(0, 2.24, 1.36, 0.42, 0, Math.PI, 14),
      outer = arc(0, 2.24, 1.6, 0.64, 0, Math.PI, 14)
    for (let i = 1; i < inner.length; i++) masonry(k, [inner[i - 1], outer[i - 1], outer[i], inner[i]], [], cream, 0.03)
    returns(k, [...outer, ...inner.slice().reverse()], 0.03, cream, 0.03)
    plate(k, rect(-1.62, 2.08, 1.62, 2.24), [], cream, 0.012)
  })
  return [0, 1, 2].map((i) =>
    door(l + 0.45 + i * 0.88, y, 0.86, 2.08, { leaf: i === 1 ? 'enamel:#43332c' : ink, face: 'six', jamb: cream, deep: 0.1, number: i === 1 ? undefined : i ? '34' : '33' })
  )
}

const model: BuildingDetail = {
  id: 'w171152275',
  name: '33–34a Paradise Street',
  view: [1012.6, -184.6, 1013.5, -173.1, 3],
  wall: 'stock:#cdbf9f',
  roof: 'slate:#77756f',
  eaves: 5.7,
  roofRise: 1.5,
  mass(k, site) {
    if (site.points.length !== 11) return false
    plot(k, site, 8, (p) => {
      const { ring: r, base, w, grade } = p,
        tint = 'slate:#7f7c76'
      const range = main({ s: [0, w], d: [0, 7.2], e: 5.72, ridge: 7.2, at: 3.6, rear: 5.5, tint, ends: [0.06, 0] }),
        wings = [wing([1.45, 4.9], [6, 10.2], 5.3, 6.6, tint), wing([5.1, 8.55], [6, 10.2], 5.3, 6.6, tint)],
        low = [lean([1.45, 8.55], [10, 12.9], 3.6, 2.6, tint), lean([0, 1.45], [7, 8.75], 3.3, 2.5, tint), lean([8.58, 13.42], [7, 9], 3.6, 2.7, tint), lean([11.4, 13.42], [8.9, 12.55], 3, 2.4, tint)],
        roofs = [range, ...wings, ...low],
        top = cover(roofs)
      for (const q of roofs) q.paint(k, black, 'matte:#8d8475', 0.1)
      front(k, p, 0, 9.12, (q) => range.height(q) ?? 5.7, sooty, [
        ...[1.85, 7.65].flatMap((x) => [at(x, grade(x) + 0.58, 0.98, 1.74, six), at(x, 3.2, 0.96, 1.62, six)]),
        at(4.95, 3.2, 0.94, 1.62, six),
        ...doors(k, p),
      ])
      front(k, p, 9.12, w, (q) => range.height(q) ?? 5.7, 'gault:#a89a80', [
        at(10.35, 3.5, 0.86, 1.62, plain),
        at(12.2, 3.5, 0.86, 1.62, plain),
        at(10.7, grade(10.7) + 0.78, 1, 1.78, plain),
        door(12.58, grade(12.6), 0.94, 2.2, { leaf: ink, face: 'four', jamb: cream, deep: 0.12 }),
      ])
      pipe(k, 9.12, base, 5.55, 0.08, black)
      pipe(k, 0.12, base, 5.55, 0.08, black)
      const window = sash({ cols: 2, rows: 2 })
      // Rear wall above the low roofs, and the sides of the wings.
      wall(k, [w, 7.18], [0, 7.18], 2.3, (q) => range.height([q[0], 7.1]) ?? 5.5, sooty, [at(3, 3.6, 0.9, 1.3, window), at(w - 0.72, 3.6, 0.7, 1.2, window)])
      wings.forEach((q, i) => {
        const [a, b] = i ? [5.1, 8.55] : [1.45, 4.9]
        wall(k, [b, 10.18], [a, 10.18], 2.4, (u) => q.height([u[0], 10.1]) ?? 5.3, sooty, [at(1.7, 3.8, 0.9, 1.2, window)])
        wall(k, [b, 7], [b, 10.18], 2.2, 5.3, sooty)
        wall(k, [a, 10.18], [a, 7], 2.2, 5.3, sooty)
      })
      // The east gable stands free above the mews.
      const back = (x: number) => [at(x, base + 0.05, 0.95, 2.05 - base, sash({ cols: 1, rows: 1, glass: 'enamel:#d8dad5' })), at(x + 1.6, 0.9, 1.1, 1.15, window)]
      otherWalls(k, p, [0], top, sooty, undefined, { 1: [], 5: back(1), 6: back(1.4), 3: back(0.8) })
      for (const x of [0.32, 5.1, 8.95]) stack(k, x, 3.6, 6.2, 8.2, 0.5, 0.95, 2)
    })
    return true
  },
}
export default model
