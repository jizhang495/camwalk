import { BufferGeometry, Float32BufferAttribute } from 'three'

/** Section of a shell in metres from the springing, with its outward normal and rain staining. */
type Ring = [radius: number, height: number, normalAngle: number, shade: number]

/**
 * Revolve the section either side of +X. Keep smooth normals where the concrete curves,
 * sharp edges against the reveals and UVs in metres. The last row can be a single pole.
 * Kit stamps also feed triangle-only survey collectors, so emit unindexed triangles.
 */
export function shell(
  rows: Ring[],
  turn: number | ((row: number, u: number) => number),
  sides: number,
  lap = 0
) {
  const positions: number[] = [],
    normals: number[] = [],
    colours: number[] = [],
    uv: number[] = []
  let rise = 0
  const lengths = rows.map(([r, y], j) => {
    if (j) rise += Math.hypot(r - rows[j - 1][0], y - rows[j - 1][1])
    return rise
  })
  function vertex(i: number, j: number) {
    const [r, y, angle, tint] = rows[j],
      u = i / sides,
      a = typeof turn === 'number' ? turn * (1 - 2 * u) : turn(j, u),
      x = Math.cos(a),
      z = Math.sin(a),
      scale = 1 + lap * (1 - u),
      shade = tint * (1 - (0.09 * Math.abs(Math.sin(i * 2.1)) * lengths[j]) / rise)
    positions.push(x * r * scale, y * scale, z * r * scale)
    normals.push(x * Math.cos(angle), Math.sin(angle), z * Math.cos(angle))
    colours.push(shade, shade, shade)
    uv.push(-r * a, lengths[j])
  }
  for (let j = 1; j < rows.length; j++)
    for (let i = 1; i <= sides; i++) {
      vertex(i - 1, j - 1)
      vertex(i, j - 1)
      vertex(i, j)
      if (rows[j][0] < 0.001) continue
      vertex(i - 1, j - 1)
      vertex(i, j)
      vertex(i - 1, j)
    }
  const shape = new BufferGeometry()
  shape.setAttribute('position', new Float32BufferAttribute(positions, 3))
  shape.setAttribute('normal', new Float32BufferAttribute(normals, 3))
  shape.setAttribute('color', new Float32BufferAttribute(colours, 3))
  shape.setAttribute('uv', new Float32BufferAttribute(uv, 2))
  return shape
}

/** A quarter ellipse, including the change of slope between the drum and the crown. */
export function arcRing(r: number, h: number, fraction: number, shade: number): Ring {
  const a = (fraction * Math.PI) / 2
  return [r * Math.cos(a), h * Math.sin(a), Math.atan2(r * Math.sin(a), h * Math.cos(a)), shade]
}
