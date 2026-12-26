import type { Vec2 } from '../../geo'

// Shop corners on the south side of Fitzroy Street that stand back under their
// first floors. The map draws the upper walls. Plans hold no drawing code,
// because the route planner loads them first. The painters use the same points.
export const cornerShops = 'w104589293',
  shoeShop = 'w104589294',
  bank = 'w972913154'

/** Point on the way from A to B at a distance from A. */
export const toward = (a: Vec2, b: Vec2, d: number): Vec2 => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [a[0] + ((b[0] - a[0]) * d) / l, a[1] + ((b[1] - a[1]) * d) / l]
}

/** Corner of an outline with the lengths cut off along the walls before and after it. */
export const cuts: Record<string, Record<number, Vec2>> = {
  // Both corners of 22 to 28, at Eden Street and at the Backway.
  [cornerShops]: { 8: [2.7, 2.7], 9: [2.7, 2.7] },
  [shoeShop]: { 6: [1.7, 1.7] },
}

/** The bank turns its corner in a curve. Its two fronts meet at a point outside the mapped edge. */
export const bankCorner = (p: Vec2[]) => {
  const [a, b, c, d] = [p[3], p[4], p[5], p[6]]
  const [ux, uz, vx, vz] = [b[0] - a[0], b[1] - a[1], d[0] - c[0], d[1] - c[1]]
  const t = ((c[0] - a[0]) * vz - (c[1] - a[1]) * vx) / (ux * vz - uz * vx)
  const tip: Vec2 = [a[0] + ux * t, a[1] + uz * t]
  const run = 4.4
  return { tip, run, from: toward(tip, a, run), to: toward(tip, d, run) }
}

export function southRings(points: (id: string) => Vec2[]): [string, Vec2[]][] {
  const rings = Object.entries(cuts).map(([id, corners]): [string, Vec2[]] => {
    const p = points(id),
      n = p.length
    return [
      id,
      p.flatMap((q, i): Vec2[] => {
        const c = corners[i]
        return c ? [toward(q, p[(i + n - 1) % n], c[0]), toward(q, p[(i + 1) % n], c[1])] : [q]
      }),
    ]
  })
  const p = points(bank)
  if (p.length === 7) {
    const { from, to } = bankCorner(p)
    rings.push([bank, p.flatMap((q, i): Vec2[] => (i === 4 ? [from] : i === 5 ? [to] : [q]))])
  }
  // The doors of Eden Chapel stand 0.6 m back across two sides of the corner.
  const c = points('w93900094')
  if (c.length === 8)
    rings.push([
      'w93900094',
      [...c.slice(0, 3), [818.59, -308.45], [820.58, -307.4], [822.75, -307.22], ...c.slice(4)],
    ])
  return rings.filter(([, ring]) => ring.length > 3)
}
