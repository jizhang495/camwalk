import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { coat, dim, soldiers, type Point } from '../homeFinish'
import { heightAt, homePlans, type HomePlan } from '../homePlan'
import { slopes } from '../homeRoof'
import type { Place } from '../placePainters'
import { threshold } from '../suburbanHome'

// John Sutton, 4 August 2020, CC BY-SA 2.0.
// https://www.geograph.org.uk/photo/6559228
// Worn concrete laps stand out along the fronts and down the hips.
// Follow the gauge and UV origin of homeRoof.tiles. Only the noses
// project above the existing tile finish. The ridge and hips stay put.
const edges = ['#746459', '#6b6057', '#655a52', '#786e61', '#6c6052']
function courses(k: Kit, home: HomePlan) {
  for (const { plane, ring } of slopes(home, home.main)) {
    const [a, b] = plane
    const steep = Math.hypot(a, b)
    if (steep < 0.02 || b < -0.5 * steep) continue
    const climb = steep / Math.hypot(1, steep)
    const along = ([u, v]: Vec2) => (b * u - a * v) / steep
    // Slice the convex slope at the base of each visible row.
    const first = home.eaves + (4 * 0.32 - 1.3) * climb
    for (let row = 0; first + row * 0.32 * climb < home.ridge - 0.05; row++) {
      const h = first + row * 0.32 * climb
      const ends: Vec2[] = []
      for (let j = 0; j < ring.length; j++) {
        const p = ring[j],
          q = ring[(j + 1) % ring.length]
        const x = heightAt(plane, p),
          y = heightAt(plane, q)
        if (x < h === y < h) continue
        const t = (h - x) / (y - x)
        ends.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])])
      }
      if (ends.length !== 2) continue
      const [l, r] = ends.sort((p, q) => along(p) - along(q))
      const length = along(r) - along(l)
      if (length < 0.15) continue
      const at = (t: number, up: number, lift: number): Point => [
        l[0] + (r[0] - l[0]) * t + (up * a) / steep,
        h + up * steep + lift,
        -l[1] - (r[1] - l[1]) * t - (up * b) / steep,
      ]
      const span = Math.ceil(length / 1.5)
      for (let i = 0; i < span; i++) {
        const s = i / span,
          t = (i + 1) / span
        const p = at(s, 0, 0.032),
          q = at(t, 0, 0.032)
        const nose = edges[(home.seed + row * 3 + i) % edges.length]
        k.tri(at(s, 0, -0.003), at(t, 0, -0.003), q, '#433e39')
        k.tri(at(s, 0, -0.003), q, p, '#433e39')
        k.tri(p, q, at(t, 0.065, 0.004), nose)
        k.tri(p, at(t, 0.065, 0.004), at(s, 0.065, 0.004), nose)
      }
    }
  }
}

function entrances(k: Kit, home: HomePlan) {
  const { door, options, wide } = home
  const h = threshold(home) + 2.14
  const [w, depth] = options.porchSize!
  const left = door - w / 2 - 0.08,
    right = door + w / 2 + 0.08
  const brick = coat('gault:#a79772:#b5ac93:0.77')
  soldiers(
    k,
    [
      [left, h, 0.027],
      [right, h, 0.027],
      [right, h + 0.2, 0.027],
      [left, h + 0.2, 0.027],
    ],
    brick,
    0.2,
    left,
    right
  )
  k.box(door, h - 0.016, -depth / 2, w, 0.036, depth + 0.05, '#918675')
  // The light inset is a small stone tablet. Its lettering is unresolved.
  for (const [at, width, low, high] of options.patches ?? [])
    k.box(wide * at, (low + high) / 2, 0.031, width - 0.05, high - low - 0.05, 0.04, 'honedStone:#c7bfae')
}

function gardens(k: Kit, home: HomePlan) {
  // The photographed drive lies entirely beside the end wall. Extend
  // to the same pavement join as the paths and leave both gates clear.
  if (home.id === 'w161613793-1') {
    const [near, far] = home.options.fences!
    const l = near[2][0] + 0.04,
      r = far[1][0] - 0.04
    k.convexGround(
      [
        [l, 3.72],
        [r, 3.72],
        [r, -home.depth],
        [l, -home.depth],
      ],
      -0.014,
      'asphalt:#827e78'
    )
  }
  for (const { kind, a, b, height, colour } of home.garden?.items ?? []) {
    const dx = b[0] - a[0],
      dz = b[1] - a[1]
    if (kind === 'hedge' && dx > 1) {
      const leaves = foliage(home.options.leaves ?? '#647341')
      const n = Math.ceil(dx / 0.65)
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n
        const x = a[0] + dx * t
        const y = height - 0.38 + 0.11 * Math.sin(i * 2.58)
        const z = -a[1] - dz * t - 0.17
        rigid(k, k.ground(x, z), () =>
          leafyShrub(k, [x, y, z], 0.84, 0.68, leaves, { seed: i + home.seed, cards: 13, sides: 5 })
        )
      }
    }
    if (kind !== 'picket' || !colour) continue
    // The street-plan pales are flat. Give them timber returns at the
    // oblique angle of the approach, inside their existing collision line.
    const length = Math.hypot(dx, dz)
    const count = Math.max(2, Math.round(length / 0.17))
    k.at((a[0] + b[0]) / 2, 0, -(a[1] + b[1]) / 2, Math.atan2(dz, dx), () => {
      for (let i = 0; i < count; i++) {
        const x = ((i + 0.5) / count - 0.5) * length
        k.box(x, height / 2, -0.012, 0.078, height - 0.1, 0.04, dim(colour, 0.76))
      }
      for (const sign of [-1, 1])
        k.box(sign * (length / 2 - 0.04), height / 2, 0, 0.08, height + 0.04, 0.08, colour)
    })
  }
}

export default {
  *paint(k) {
    for (const id of ['w161613793', 'w161613791', 'w161613789']) {
      for (const home of homePlans.get(id) ?? []) {
        const { frame, datum } = home
        const yaw = Math.atan2(-frame.dz, frame.dx)
        rigid(k, datum, () =>
          k.at(frame.x, 0, frame.z, yaw, () => {
            courses(k, home)
            if (id === 'w161613793') entrances(k, home)
          })
        )
        yield
        terrain(k, () => k.at(frame.x, 0, frame.z, yaw, () => gardens(k, home)))
        yield
      }
    }
  },
} satisfies Place
