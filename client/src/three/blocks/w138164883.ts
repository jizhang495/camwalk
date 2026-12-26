import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { between, edge, pitch, wall } from './darwinCollege'
import { casement, cast, edging, folded, grey } from './darwinWest'
import type { BuildingDetail } from './types'

// Darwin College Dining Hall, Newnham Road. Historic England 1466370 and
// the retained hall on sheets 18–24 of Cambridge's 2 April 2025 plans pack.
const floor = 4.208
const eave = 9.6
const undercroft = 0.15
const glass = 'glass:#536372'
const iron = 'enamel:#25303a'

function rails(k: Kit, w: number, y: number, height: number, z: number, spacing: number) {
  for (const h of [0.129, height - 0.098]) k.box(0, y + h, z, w, 0.056, 0.058, iron)
  const n = Math.ceil(w / spacing)
  for (let i = 0; i <= n; i++)
    k.box((i / n - 0.5) * w, y + height / 2, z, i % 9 ? 0.033 : 0.071, height, 0.041, iron)
}

function gate(k: Kit, w: number) {
  rails(k, w, undercroft, 2.394, 0, 0.182)
  k.box(0, 1.383, 0.038, 0.085, 2.435, 0.063, edging)
  k.box(-0.199, 1.324, 0.083, 0.419, 0.112, 0.113, edging)
  for (const s of [-1, 1]) {
    k.box(s * (w / 2 - 0.196), 1.225, 0, 0.421, 2.777, 0.4, grey)
    k.box(s * (w / 2 - 0.196), 2.628, 0, 0.474, 0.131, 0.458, cast)
  }
}

type Point = [number, number, number]
function spiral(k: Kit) {
  // Start under the slab. Only the upper half turns out into the garden,
  // keeping the bottom treads on the building side of the collision line.
  const steps = 22
  const rise = (floor - undercroft) / steps
  const point = (s: number, r: number, y: number): Point => {
    const a = 2 * Math.PI * (1 - s / steps)
    return [r * Math.cos(a), y, 0.133 + r * Math.sin(a)]
  }
  function face(a: Point, b: Point, c: Point, d: Point, tint: string) {
    k.tri(a, b, c, tint)
    k.tri(a, c, d, tint)
  }
  for (let i = 0; i < steps; i++) {
    const y = undercroft + rise * (i + 1)
    const inner = 0.556,
      outer = 1.859
    const a = point(i, inner, y),
      b = point(i, outer, y)
    const c = point(i + 1, outer, y),
      d = point(i + 1, inner, y)
    const e = point(i, inner, y - rise - 0.179),
      f = point(i, outer, y - rise - 0.179)
    const g = point(i + 1, outer, y - 0.179),
      h = point(i + 1, inner, y - 0.179)
    face(a, b, c, d, '#ccc9bd')
    face(h, g, f, e, '#9c9a91')
    face(a, d, h, e, '#a6a395')
    face(b, f, g, c, '#b6b3a8')
    face(a, point(i, inner, y - rise), point(i, outer, y - rise), b, '#ada899')
    const [x, top, z] = point(i, 1.806, y + 0.973)
    const [u, next, v] = point(i + 1, 1.806, y + 0.973 + rise)
    k.box(x, y + 0.479, z, 0.04, 1.026, 0.04, iron)
    k.rod(x, top, z, u, next, v, 0.036, iron, 5)
  }
  k.box(-0.52, floor - 0.107, 0.423, 5.114, 0.214, 0.948, cast)
  k.at(-1.392, 0, 0.85, 0, () => rails(k, 3.316, floor, 1.051, 0, 0.187))
  k.box(-3.019, floor + 0.955, 0.418, 0.059, 0.073, 0.849, iron)
}

// The garden doors and overlight sit behind a shuttered concrete beam.
// Narrow paired lights at the angled faces leave the road wall blind.
function upper(k: Kit, w: number, i: number) {
  const head = 8.37
  k.box(0, floor - 0.257, 0, w + 0.141, 0.52, 0.49, cast)
  k.box(0, 8.574, 0, w + 0.127, 0.418, 0.429, cast)
  k.box(0, 8.948, -0.071, w + 0.037, 0.366, 0.149, glass)
  k.box(0, eave - 0.233, 0.126, w + 0.477, 0.467, 1.059, cast)
  k.box(0, eave, 0.176, w + 0.532, 0.102, 1.108, folded)
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - 0.81)
    if (i % 2 === 1) {
      k.box(x, 8.953, 0.17, 0.362, 0.736, 1.048, cast)
      k.box(x, floor - 0.448, 0.055, 0.457, 0.692, 0.801, cast)
    }
    k.box((s * w) / 6, 8.94, 0.023, 0.05, 0.369, 0.088, edging)
  }
  if (i === 3) {
    const opening = 5.194
    for (const s of [-1, 1])
      k.box((s * (w + opening)) / 4, (floor + head) / 2, -0.129, (w - opening) / 2, head - floor, 0.258, grey)
    casement(k, 0, 5.306, -0.128, opening + 0.037, 2.228, 'glass:#3c4953', 6)
    k.box(0, 6.635, 0.021, opening + 0.835, 0.473, 0.528, cast)
    casement(k, 0, 7.616, -0.106, opening + 0.034, 1.509, 'glass:#78868c')
    for (const s of [-1, 1]) k.box(s * 0.073, 5.262, -0.029, 0.032, 0.395, 0.069, edging)
    spiral(k)
  } else if (i % 2 === 0) {
    const slit = 0.286
    const flange = 0.357
    k.box(0, (floor + head) / 2, -0.149, w - 2 * (slit + flange), head - floor, 0.299, grey)
    for (const s of [-1, 1]) {
      k.box((s * (w - flange)) / 2, (floor + head) / 2, -0.149, flange, head - floor, 0.299, grey)
      casement(
        k,
        s * (w / 2 - flange - slit / 2),
        (floor + head) / 2,
        -0.163,
        slit + 0.039,
        head - floor + 0.028,
        glass
      )
    }
  } else {
    // Recess shared ends very slightly behind the adjacent party walls.
    k.at(0, 0, i === 7 ? 0 : -0.056, 0, () => wall(k, w, head, grey, floor))
  }
}

export default {
  id: 'w138164883',
  name: 'Darwin Dining Hall on Newnham Road',
  partOf: 'w138164880',
  view: [-301.327, 402.025, -290.444, 398.13, 5.238],
  wall: grey,
  roof: folded,
  eaves: eave,
  roofRise: 2.7,
  mass(k, { points: p }) {
    const centre = between(between(p[0], p[4]), between(p[2], p[6]))
    const inset = (i: number, k: number) => between(centre, p[i], k)
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8
      edge(k, p[i], p[j], (w) => {
        upper(k, w, i)
        // Keep all barriers within the mapped solids. The real service
        // gates sit closer to Newnham Road. There is no walkable underpass.
        k.box(0, -0.139, -0.053, w + 0.018, 0.576, 0.143, 'stone:#8c8c84')
        if (i === 7) gate(k, w)
        if (i === 6 || i === 0) {
          wall(k, w, 2.629, grey)
          k.box(0, 2.665, 0, w + 0.107, 0.135, 0.351, cast)
        }
        if (i === 2 || i === 3 || i === 4) rails(k, w, undercroft, 1.072, 0.061, 0.236)
        if (i === 1 || i === 5) k.at(0, 0, -0.038, 0, () => wall(k, w, floor - 0.22, 'stock:#b5ab9d'))
      })
      pitch(k, p[i], p[j], undercroft, centre, centre, undercroft, 'stone:#a8a7a1')
      pitch(k, p[j], p[i], floor - 0.228, centre, centre, floor - 0.228, cast)
      pitch(k, p[i], p[j], eave, inset(i, 0.52), inset(j, 0.52), 10.855, folded)
      pitch(k, inset(i, 0.52), inset(j, 0.52), 10.855, inset(i, 0.132), inset(j, 0.132), 11.684, folded)
      pitch(k, inset(i, 0.132), inset(j, 0.132), 11.684, centre, centre, 12.3, 'glass:#99afb6')
      const [x, z] = inset(i, 0.132)
      k.rod(x, 11.69, z, centre[0], 12.315, centre[1], 0.042, edging, 5)
      if (i % 2 === 1) {
        const s = between(p[i], p[j], 0.099),
          t = between(p[i], p[j], 0.901)
        pitch(
          k,
          between(centre, s, 0.915),
          between(centre, t, 0.915),
          9.878,
          between(centre, s, 0.81),
          between(centre, t, 0.81),
          10.153,
          glass
        )
      }
    }
    edge(k, p[7], p[0], () => {
      for (const x of [-4.083, 4.083]) {
        k.box(x, 3.576, -8.807, 0.53, 0.849, 18.159, cast)
        for (const z of [-4.709, -12.912]) k.box(x, 1.727, z, 0.634, 3.373, 0.634, cast)
      }
      for (const z of [-4.709, -12.912]) k.box(0, 3.56, z, 17.057, 0.766, 0.527, cast)
    })
    return true
  },
} satisfies BuildingDetail
