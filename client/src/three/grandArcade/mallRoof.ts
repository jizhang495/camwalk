import { BufferGeometry, CylinderGeometry, Matrix4, Vector3 } from 'three'
import type { Kit } from '../kit'
import { mallPiers } from './mallShops'
import { mallFar, mallNear } from './plan'
import { sunlight } from './roof'

// The long wing narrows towards Lion Yard. Count twelve lights under the
// end arch and estimate the rise and tie spacing from the two opposing views.
// https://commons.wikimedia.org/wiki/File:Cambridge_Grand_Arcade.jpg
// https://www.greatercambridgeplanning.org/media/1v1i0wsz/lion-yard-and-the-grand-arcade.pdf#page=1
// The transom of the upper bridge covers x=12..15.5.
const start = 15.5,
  end = 72
const rows = 48,
  bays = 12
const sill = 13.45,
  eave = 14.78,
  rise = 1.42
const white = '#e2eaec',
  wire = 'metal:#8d979f'
type Point = [number, number, number]

// Every rib ends inside its neighbour or the perimeter beam. Instancing
// one open tube saves two hidden caps on each of the 576 lengths.
// Keep it a plain stamp. Kit's cylinder simplifier expects closed ends.
const tube = new BufferGeometry().copy(new CylinderGeometry(0.066, 0.066, 1, 6, 1, true)).rotateX(Math.PI / 2)
const up = new Vector3(0, 1, 0)
function rib(k: Kit, p: Point, q: Point) {
  const a = new Vector3(...p),
    b = new Vector3(...q)
  const place = new Matrix4().lookAt(a, b, up)
  place.scale(new Vector3(1, 1, a.distanceTo(b) + 0.012))
  place.setPosition(a.lerp(b, 0.5).addScaledVector(up, -0.07))
  k.stamp(tube, place, white)
}

function node(i: number, j: number): Point {
  const x = start + ((end - start) * i) / rows
  const t = j / bays
  const s = mallNear(x) + (mallFar(x) - mallNear(x)) * t
  return [x, eave + 4 * rise * t * (1 - t), -s]
}

// Sunlight reaches a narrowing strip of stone by Skechers and Levi's.
// One receiver for the tiles and the fronts of the five limestone piers.
// https://greenstreetnews.com/article/uss-signs-trio-of-retailers-for-cambridges-grand-arcade/
export function mallLight() {
  const positions: number[] = [],
    indices: number[] = []
  function quad(a: Point, b: Point, c: Point, d: Point) {
    const i = positions.length / 3
    positions.push(...a, ...b, ...c, ...d)
    indices.push(i, i + 1, i + 2, i + 2, i + 1, i + 3)
  }
  const tile = (x: number, inset: number): Point => [x, 0.005, -mallNear(x) - inset]
  quad(tile(35, 0), tile(68, 0), tile(35, 4.2), tile(68, 2.5))
  const slope = mallNear(13) - mallNear(12)
  const scale = Math.hypot(1, slope)
  const pier = (x: number, y: number): Point => [x, y, -mallNear(x) - 0.046 * scale]
  for (const x of mallPiers.near) {
    if (x < 35 || x >= 68) continue
    const l = x - 0.25 / scale,
      r = x + 0.25 / scale
    quad(pier(r, 0), pier(l, 0), pier(r, 3.9), pier(l, 3.9))
  }

  // Start at the eave, then refine the ray height against the same
  // taper and parabolic section used by node(). At grazing angles fade
  // towards the average open area before the diamonds become subpixel.
  return sunlight(
    positions,
    indices,
    `
    float h = ${eave - 0.07} - p.y;
    vec2 hit;
    float t;
    for (int i = 0; i < 3; i++) {
      hit = vec2(p.x, -p.z) + h * sunRay;
      float edge = ${mallNear(start)} + ${slope} * (hit.x - ${start});
      float span = ${mallFar(start)} + ${mallFar(13) - mallFar(12)} * (hit.x - ${start}) - edge;
      t = (hit.y - edge) / span;
      h = ${eave - 0.07} - p.y + ${4 * rise} * max(0., t * (1.-t));
    }
    vec2 uv = vec2((hit.x - ${start}) * ${rows / (end - start)}, t * ${bays.toFixed(1)});
    float sun = mix(lattice(uv), .76, smoothstep(.09, .42, length(fwidth(uv))));
    sun *= smoothstep(.05, .47, uv.x) * (1. - smoothstep(.969, 1.01, t));
    sun *= (1. - smoothstep(65., 68., p.x)) * (.82 + .18 * cos(dot(hit, vec2(.31, .55))));
    float gleam = 1. - smoothstep(.0, .085, abs(t - .91));
    float strength = p.y > .02 ? .205 * (1. - smoothstep(3.15, 3.9, p.y)) : .087 + .042 * gleam;
    gl_FragColor = vec4(1., .87, .58, strength * sun);`
  )
}

// As in St Andrew's Arcade the transmitted sky is opaque, with a brighter
// horizon and a soft variation that continues across adjacent panes.
function light([x, y, z]: Point) {
  return 0.9 + 0.22 * (eave + rise - y) + 0.16 * Math.cos(x * 0.31 + z * 0.55) + 0.08 * Math.sin(x * 0.73 - z)
}

function pane(k: Kit, a: Point, b: Point, c: Point, d: Point, sky: string) {
  const p = light(a),
    q = light(b),
    r = light(c),
    s = light(d)
  k.tri(a, b, c, sky, undefined, [p, q, r])
  k.tri(a, c, d, sky, undefined, [p, r, s])
}

function fanlight(k: Kit, row: number, sky: string) {
  const x = node(row, 0)[0]
  const face = x + (row ? -0.075 : 0.075)
  const near = mallNear(x),
    far = mallFar(x)
  k.box(face, sill + 0.086, -(near + far) / 2, 0.23, 0.175, far - near, 'metal:#b6aaa0')
  for (let j = 0; j < bays; j++) {
    const a = node(row, j),
      b = node(row, j + 1)
    pane(k, a, b, [x, sill, b[2]], [x, sill, a[2]], sky)
    if (j) k.box(face, (sill + a[1]) / 2, a[2], 0.16, a[1] - sill, j % 2 ? 0.11 : 0.071, white)
    k.rod(face, a[1] - 0.084, a[2], face, b[1] - 0.084, b[2], 0.101, white, 6)
  }
}

// Continuous ventilation blades over the right-hand shops. The opposite
// gallery admits daylight between the deep silver posts.
function clerestory(k: Kit, louvres: boolean, sky: string) {
  const side = louvres ? -1 : 1
  const j = louvres ? 0 : bays
  const a = node(0, j),
    b = node(rows, j)
  const span = Math.hypot(end - start, a[2] - b[2])
  const height = eave - sill
  if (!louvres) pane(k, a, b, [end, sill, b[2]], [start, sill, a[2]], sky)
  k.at(start, sill, a[2], Math.atan2(a[2] - b[2], end - start), () => {
    k.box(span / 2, 0.086, 0, span, 0.175, 0.26, 'metal:#b6aaa0')
    k.box(span / 2, height - 0.068, 0, span, 0.2, 0.29, 'metal:#8494a5')
    if (louvres) {
      k.box(span / 2, height / 2, 0.035, span, height, 0.075, 'metal:#303946')
      for (let h = 0.25; h < height - 0.2; h += 0.165)
        k.box(span / 2, h, -0.065, span, 0.046, 0.115, wire, -0.39)
    }
    for (let i = 0; i <= rows; i += 2)
      k.box((i * span) / rows, height / 2, side * 0.073, 0.15, height, 0.156, white)
  })
}

function* diagrid(k: Kit, sky: string) {
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < bays; j++) {
      const a = node(i, j),
        b = node(i + 1, j),
        c = node(i + 1, j + 1),
        d = node(i, j + 1)
      // Keep the split in each twisted quadrilateral under its glazing bar.
      if ((i + j) % 2) {
        pane(k, b, c, d, a, sky)
        rib(k, b, d)
      } else {
        pane(k, a, b, c, d, sky)
        rib(k, a, c)
      }
    }
    if (i % 4 === 3) yield
  }
}

export function mallRoof(k: Kit, night = false, rain = false) {
  const sky = night ? '!#263753' : rain ? '!#b9cbd5' : '!#bedff9'
  k.later(() => diagrid(k, sky))
  for (let j = 1; j < bays; j++) {
    const [x, y, z] = node(0, j)
    k.rod(x, y - 0.02, z, end, y - 0.02, node(rows, j)[2], 0.009, wire, 6)
  }
  for (let i = 2; i < rows; i += 4) {
    const [x, y, z] = node(i, bays / 2)
    const joint = eave - 0.44
    k.rod(x, y, z, x, joint, z, 0.029, white, 6)
    k.cyl(x, joint, z, 0.096, 0.096, 0.072, wire, 6)
    for (const r of [i - 2, i + 2])
      for (const j of [0, bays]) {
        const [u, v, w] = node(r, j)
        k.rod(x, joint, z, u, v - 0.07, w, 0.013, wire, 6)
      }
  }
  fanlight(k, 0, sky)
  fanlight(k, rows, sky)
  clerestory(k, true, sky)
  clerestory(k, false, sky)
}
