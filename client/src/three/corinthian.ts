import { BufferGeometry, Float32BufferAttribute, Matrix4 } from 'three'
import { stamp, type Kit } from './kit'

type Point = [number, number, number]
let column: BufferGeometry | undefined, pilaster: BufferGeometry | undefined

// Engaged Corinthian order. The leaf ridges and returning scrolls cast
// shadows in side view. Only the visible arc wraps the fluted shaft.
function head(round: boolean) {
  const positions: number[] = [],
    shades: number[] = []
  function facet(a: Point, b: Point, c: Point, light: number, bLight = light, cLight = light) {
    positions.push(...a, ...b, ...c)
    shades.push(light, light, light, bLight, bLight, bLight, cLight, cLight, cLight)
  }
  function strip(a: Point, b: Point, c: Point, d: Point, light: number) {
    facet(a, b, c, light)
    facet(a, c, d, light)
  }

  // Neck moulding and recessed bell. The pilaster has two short returns.
  const count = round ? 8 : 3
  for (let i = 0; i < count; i++) {
    function rim(j: number, y: number, lip: number): Point {
      if (!round) return [j < 2 ? -0.513 - lip : 0.513 + lip, y, j === 0 || j === 3 ? -0.25 : 0.012 + lip]
      const a = ((j - 4) * Math.PI) / 6
      return [Math.sin(a) * (0.431 + lip), y, Math.cos(a) * (0.431 + lip)]
    }
    const band = (y: number, r: number, top: number, edge: number, light: number) =>
      strip(rim(i, y, r), rim(i + 1, y, r), rim(i + 1, top, edge), rim(i, top, edge), light)
    band(0, 0, 0.048, 0.046, 0.61)
    band(0.048, 0.046, 0.112, 0.015, 1)
    band(0.112, 0.015, 1.214, 0.079, 0.19)
  }

  // Two staggered rows of acanthus. Two narrow lobes flank each raised
  // midrib. Cut back into the shadow between them, then curl the tip down.
  for (let tier = 0; tier < 2; tier++) {
    const start = tier ? 0.431 : 0.093
    const half = tier ? 1.5 : round ? 2 : 1
    for (let i = -half; i <= half; i++) {
      const angle = round ? (i * Math.PI) / 4 : 0
      const height = tier ? 1.06 : 0.98
      const point = (u: number, v: number, out: number): Point => {
        const d = (round ? 0.442 : 0.022) + tier * 0.042 + out
        const x = round ? 0 : i * (tier ? 0.294 : 0.331)
        return [
          x + Math.cos(angle) * u + Math.sin(angle) * d,
          start + v * height,
          Math.cos(angle) * d - Math.sin(angle) * u,
        ]
      }
      const foot = point(0, 0, -0.02),
        spine = point(0, 0.267, 0.087),
        crest = point(0, 0.476, 0.131),
        bend = point(0, 0.445, 0.194),
        tip = point(0, 0.332, 0.216)
      for (const s of [-1, 1]) {
        const lower = point(s * 0.164, 0.262, 0.078),
          cleft = point(s * 0.063, 0.208, 0.037),
          upper = point(s * 0.136, 0.415, 0.113),
          lip = point(s * 0.061, 0.367, 0.189)
        facet(foot, lower, cleft, 0.33, 0.92, 0.17)
        facet(foot, cleft, spine, 0.52, 0.16, 0.97)
        facet(spine, cleft, upper, 0.6, 0.16, 0.97)
        facet(spine, upper, crest, 0.64, 0.9, 0.94)
        facet(crest, upper, bend, 0.98)
        facet(bend, upper, lip, 0.95, 0.6, 0.74)
        facet(bend, lip, tip, 1, 0.71, 0.86)
        facet(tip, lip, spine, 0.7, 0.36, 0.1)
        facet(spine, lip, upper, 0.12, 0.28, 0.47)
      }
    }
  }

  // Volutes tuck into the corners of the swept abacus. A flower stands
  // proud in the middle of its concave face.
  const depth = round ? 0.539 : 0.148
  for (const s of [-1, 1]) {
    // The raised lip winds inwards one turn, leaving a deep eye.
    const scroll = (i: number, lip: boolean): Point => {
      const a = Math.PI - (i * Math.PI) / 5
      const r = (lip ? 0.115 : 0.176) - i * 0.006
      return [s * (0.48 + Math.cos(a) * r), 1.029 + Math.sin(a) * r, depth + (lip ? 0.154 : 0.086)]
    }
    const eye: Point = [s * 0.478, 1.029, depth + 0.061]
    const root: Point = [s * 0.288, 0.742, depth - 0.082]
    for (let i = 0; i < 10; i++) {
      const p = scroll(i, false),
        q = scroll(i + 1, false)
      const u = scroll(i, true),
        v = scroll(i + 1, true)
      facet(q, p, root, 0.68, 0.68, 0.23)
      facet(p, q, v, 0.74, 0.74, 1)
      facet(p, v, u, 0.74, 1, 1)
      facet(u, v, eye, 0.46, 0.46, 0.08)
    }
    facet(root, scroll(0, false), scroll(0, true), 0.32, 0.71, 1)
    facet(root, scroll(0, true), eye, 0.24, 0.64, 0.11)
    const low: Point = [0, 1.145, depth],
      high: Point = [0, 1.322, depth]
    const a: Point = [s * 0.642, 1.181, depth + 0.106],
      b: Point = [s * 0.642, 1.322, depth + 0.106]
    const back = round ? -0.15 : -0.25
    const c: Point = [s * 0.642, 1.181, back],
      d: Point = [s * 0.642, 1.322, back]
    strip(low, a, b, high, 0.95)
    strip(a, c, d, b, 0.83)
    strip(low, [0, 1.145, back], c, a, 0.55)
    strip(high, b, d, [0, 1.322, back], 0.88)
  }
  function petal(i: number): Point {
    const a = (i * Math.PI) / 6,
      r = i % 2 ? 0.089 : 0.135
    return [Math.cos(a) * r, 1.152 + Math.sin(a) * r, depth + (i % 2 ? 0.043 : 0.093)]
  }
  for (let i = 0; i < 12; i++) facet(petal(i), petal(i + 1), [0, 1.152, depth + 0.132], 0.83, 0.81, 0.25)

  // Non-indexed for Kit's triangle collectors. Project metre UVs along
  // the dominant normal of each facet, including the folded undersides.
  const shape = new BufferGeometry()
  shape.setAttribute('position', new Float32BufferAttribute(positions, 3))
  shape.setAttribute('color', new Float32BufferAttribute(shades, 3))
  shape.computeVertexNormals()
  const uv: number[] = []
  const { position, normal } = shape.attributes
  for (let i = 0; i < position.count; i++) {
    const x = Math.abs(normal.getX(i)),
      y = Math.abs(normal.getY(i)),
      z = Math.abs(normal.getZ(i))
    uv.push(
      x > y && x > z ? position.getZ(i) : position.getX(i),
      y >= x && y > z ? position.getZ(i) : position.getY(i)
    )
  }
  shape.setAttribute('uv', new Float32BufferAttribute(uv, 2))
  return shape
}

/** Anchor the neck at the column axis or the outer face of a pilaster. */
export function corinthianCapital(
  k: Kit,
  x: number,
  y: number,
  z: number,
  round: boolean,
  stone: string,
  width = 1.284
) {
  const shape = round ? (column ??= head(true)) : (pilaster ??= head(false))
  stamp(k, shape, new Matrix4().makeScale(width / 1.284, 1, 1).setPosition(x, y, z), stone)
}
