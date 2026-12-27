import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { arcadeFloor, hallPoint } from '../arcadePlan'
import { later, type Kit } from '../kit'
import { lionShadows } from './lionFixtures'
import { church, fisher, link, lion, lionWalls, petty, rise } from './plan'

// Square panels at the umbrella, wider movement joints, inset entrance
// mats and the silver channel at Church Walk. Tile size and mat placement
// are estimated. Fisher Square borrows the narrower Church Walk treatment.
// https://torridon.london/wp-content/uploads/2025/08/1012777-Lion-Yard-Kiosk-Unit-Leasing-v6.pdf#page=1
// https://www.geograph.org.uk/photo/7009260 (Church Walk)
// https://fmx.co.uk/wp-content/uploads/Cambridge-Petty-Cury.pdf#page=6
// Keep the joints in the existing enamel pass. Filter them over a pixel
// so the 40 m approaches don't shimmer at grazing angles.
export const lionPolish = `
       vec2 pixel = max(fwidth(slab), vec2(.0001));
       if (slab.x >= 72. && (slab.x >= 90. || slab.y <= 105.5)) {
         beyond = true;
         vec2 grid = slab / .6;
         vec2 line = abs(fract(grid + .5) - .5) * .6;
         vec2 joint = mix(vec2(.002), vec2(.007), step(mod(floor(grid + .5), 6.), vec2(.1)));
         vec2 ink = clamp((joint + .5 * pixel - line) / pixel, vec2(0.), min(vec2(1.), 2. * joint / pixel));
         float tile = fract(52.982 * fract(dot(floor(grid), vec2(.06711, .00584))));
         vec3 finish = vec3((.92 + .16 * tile) * (1. - .58 * max(ink.x, ink.y)));
         if (slab.x < 72.09) outgoingLight *= abs(slab.x - 72.045) < .029 ? .38 : .88;

         // Resolve the ray across the relevant pair of display windows.
         float gate = 100., edge = 0.;
         if (slab.y < 92.75) {
           walk.x -= 98.625;
           width = 2.625; first = 54.; last = 92.75;
           gate = slab.y - 50.84;
           edge = 1.88 - abs(walk.x);
         } else if (slab.y > 110.4) {
           walk.x -= 97.5;
           width = 3.5; first = 110.4; last = 123.;
           if (slab.x < 94.) {
             gate = 128.64 - slab.y;
             edge = 1.1 - abs(slab.x - 91.525);
           }
         } else {
           walk = slab.yx;
           ray.xz = ray.zx;
           if (slab.x > 112.75) {
             walk.x -= 107.575;
             width = 2.825; first = 112.75; last = 155.;
             gate = 158.705 + walk.x * .09735 - slab.x;
             edge = 2.79 - abs(walk.x);
           } else {
             walk.x -= slab.x < 94. ? 99.75 : 102.2;
             width = slab.x < 94. ? 5.75 : 8.2;
             first = 73.5; last = 112.75;
           }
         }
         if (gate < 3.55) {
           // At Petty Cury the mat spans practically the full opening.
           bool cury = slab.x > 112.75;
           float blur = max(pixel.x, pixel.y);
           float rib = cos(gate * 157.) * (1. - smoothstep(.006, .026, blur));
           float seam = min(edge, min(gate - (cury ? .05 : .36), 3.53 - gate));
           vec3 matting = cury ? vec3(.09, .098, .106) : vec3(.107, .127, .149);
           if (seam > 0.) {
             float join = abs(fract(edge / .36 + .5) - .5) * .36;
             finish = matting * (1. + .23 * rib - .29 * (1. - smoothstep(.0, .007, join)));
             reflection = .02;
           } else if (seam > -.019) finish = vec3(.52, .57, .66);
           if (!cury && abs(gate - .17) < .065) finish = vec3(.19 + .06 * rib);
         }
         outgoingLight *= finish;
       }`

// Every plan here has a single span per row. Break the rows at each
// corner, grade change and fixture so the plaster feet and chamfers
// meet the floor exactly, even across the dogleg to Fisher Square.
function stations(values: number[], extra: number[]) {
  const min = Math.min(...values),
    max = Math.max(...values)
  const stops = [...new Set([...values, ...extra.filter((v) => v > min && v < max)])].sort((a, b) => a - b)
  const cuts = [stops[0]]
  for (let i = 1; i < stops.length; i++) {
    const a = stops[i - 1],
      b = stops[i]
    const count = Math.ceil((b - a) / 1.35)
    for (let j = 1; j <= count; j++) cuts.push(a + ((b - a) * j) / count)
  }
  return cuts
}

// Select the two walls at the middle of the course. Extend those walls
// to s so a row ending at a corner uses the correct side of the join.
export function floorSpan(ring: Vec2[], s: number, mid = s): Vec2 {
  let left = Infinity,
    right = -Infinity
  let a = ring[ring.length - 1]
  for (const b of ring) {
    if (a[1] < mid !== b[1] < mid) {
      const x = a[0] + ((b[0] - a[0]) * (s - a[1])) / (b[1] - a[1])
      left = Math.min(left, x)
      right = Math.max(right, x)
    }
    a = b
  }
  return [left, right]
}

// A window's pool of light turns the corner with the display. Measure
// from the walls alone so it doesn't sweep across an open junction.
const edges = [...lionWalls, [link[0], link[3]], [link[1], link[2]]].flatMap((wall) =>
  wall.slice(1).map(([x, s], i) => {
    const dx = wall[i][0] - x,
      ds = wall[i][1] - s
    return { x, s, dx, ds, scale: 1 / (dx * dx + ds * ds) }
  })
)

function light(x: number, s: number, night: boolean, rain: boolean) {
  let nearest = 9
  for (const e of edges) {
    const dx = x - e.x,
      ds = s - e.s
    const t = Math.max(0, Math.min(1, (dx * e.dx + ds * e.ds) * e.scale))
    nearest = Math.min(nearest, (dx - t * e.dx) ** 2 + (ds - t * e.ds) ** 2)
  }
  const distance = Math.sqrt(nearest)
  const pool = Math.max(0, 1 - Math.abs(distance - 0.9) * 0.5)
  const sky = Math.max(0, Math.min(1, (x - 73.5) / 4, (153 - x) / 4, (s - 57) / 5, (116 - s) / 6))
  const across = s < 92.75 || s > 110.4
  const phase = (across ? s + x * 0.4 : x + s * 0.4) * 1.18
  const wash = Math.cos(phase)
  const day = (rain ? 0.31 : 0.45) + 0.16 * wash
  let factor = night ? 0.7 + (1.38 + 0.24 * wash) * pool : 0.72 + 0.54 * pool + sky * day
  for (const {
    points: [a, , b],
  } of lionShadows) {
    const dx = Math.max(0, a[0] - x, x - b[0])
    const ds = Math.max(0, a[1] - s, s - b[1])
    factor *= 1 - 0.82 / (1 + 12 * (dx * dx + ds * ds))
  }
  return factor * Math.min(1, 0.56 + distance)
}

type Point = [number, number, number]
const limestone = 'enamel:#cdb397'
export function lionFloor(k: Kit, night = false, rain = false) {
  later(k, () => lionCourses(k, night, rain))
}

function* lionCourses(k: Kit, night: boolean, rain: boolean) {
  const contact = (axis: 0 | 1) =>
    lionShadows.flatMap(({ points: [a, , b] }) => [a[axis] - 0.38, a[axis], b[axis], b[axis] + 0.38])
  const vertex = (x: number, s: number) => {
    // Within the three aprons the ground catches up with the deck.
    // Keep the mat just above the draped paving and its inlaid bands.
    let y = rise(x, s)
    if (x > 149 || s < 58 || s > 124) y = Math.max(y, terrainHeight(...hallPoint(x, s)) - arcadeFloor + 0.017)
    return { p: [x, y, -s] as Point, l: light(x, s, night, rain) }
  }
  for (const ring of [link, lion, church, petty, fisher]) {
    const xs = stations(
      ring.map((p) => p[0]),
      [73, 91, 132, ...contact(0), 152, 153, 154, 155, 156, 157, 158]
    )
    const rows = stations(
      ring.map((p) => p[1]),
      [63, 125, ...contact(1), 51, 52, 53, 54, 55, 56, 126, 127, 128]
    )
    // Share height and lighting samples along consecutive rows, except
    // at the ends of walls where the span opens or closes abruptly.
    type Row = ReturnType<typeof vertex>[]
    function course(s: number, mid: number, previous?: Row) {
      const [left, right] = floorSpan(ring, s, mid)
      return xs.map((u, i) => {
        const x = Math.max(left, Math.min(right, u))
        const prior = previous?.[i]
        return prior && prior.p[0] === x ? prior : vertex(x, s)
      })
    }
    let previous: Row | undefined
    for (let i = 1; i < rows.length; i++) {
      const lo = rows[i - 1],
        hi = rows[i],
        mid = (lo + hi) * 0.5
      const near = course(lo, mid, previous),
        far = course(hi, mid)
      for (let j = 1; j < xs.length; j++) {
        const a = near[j - 1],
          b = near[j],
          c = far[j],
          d = far[j - 1]
        if (b.p[0] > a.p[0]) k.tri(a.p, b.p, c.p, limestone, undefined, [a.l, b.l, c.l])
        if (c.p[0] > d.p[0]) k.tri(a.p, c.p, d.p, limestone, undefined, [a.l, c.l, d.l])
      }
      previous = far
      if (i % 2 === 0) yield
    }
  }
}
