import type { Kit } from './kit'

type Point = [number, number, number]

// One rigid +Z face. Give the right edge and honed stone tint of each
// block in order. A stain can run across several blocks and bed joints.
// Close the top and returns in the painter, where the next face is known.
export function ashlarCourse(
  k: Kit,
  left: number,
  bottom: number,
  top: number,
  z: number,
  blocks: readonly (readonly [number, string])[],
  shade: (x: number, y: number) => number = () => 1
) {
  // A detached material-colour export needs a uniform tint per triangle.
  const light = k.scope === 'building' ? () => 1 : shade
  function face(l: number, r: number, low: number, high: number, tint: string, gain: number) {
    const a: Point = [l, low, z],
      c: Point = [r, high, z]
    const p = gain * light(l, low),
      q = gain * light(r, low),
      u = gain * light(r, high),
      v = gain * light(l, high)
    k.tri(a, [r, low, z], c, tint, undefined, [p, q, u])
    k.tri(a, c, [l, high, z], tint, undefined, [p, u, v])
  }
  for (let i = 0; i < blocks.length; i++) {
    const [right, tint] = blocks[i]
    // Reserve a thin, flush strip for the joint. No second wall behind
    // it and no hidden sides between blocks. Keep the same metre UVs.
    const edge = i === blocks.length - 1 ? right : right - 0.008
    face(left, edge, bottom, top - 0.009, tint, 1)
    if (edge < right) face(edge, right, bottom, top - 0.009, tint, 0.65)
    face(left, right, top - 0.009, top, tint, 0.72)
    left = right
  }
}
