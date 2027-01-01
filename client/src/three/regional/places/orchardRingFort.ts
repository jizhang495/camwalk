import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import { coat, panel } from '../homeFinish'
import { casement } from '../orchardAsterParts'
import { gardenRails, pipe } from '../orchardFacades'
import { at, bentRoof, mix } from '../orchardSweetpeaBends'
import { entry, square, steel } from '../orchardSweetpeaFlats'
import { keyed, slate, trim, verge } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { lampColumn, sheet, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { angle, blade, cabinet, entrySign, garden, lamps, rails, warning } from './plans/orchardRingFort'

const stock = coat('gault:#d6ad7e')
const cream = 'render:#eadfc7'
const rose = 'render:#ce8977'
const lilac = 'render:#dbbcbd'
const h = 8.511
const ridge = 11.473
const levels = [1.419, 4.307, 7.189]
const navy = 'enamel:#214262'

function stack(k: Kit, x: number, project?: string, balcony = false) {
  const offset = project ? (balcony ? 0.432 : 0.333) : 0
  if (project) {
    k.box(x, 4.293, offset / 2 - 0.024, balcony ? 3.774 : 2.163, 9.128, offset + 0.048, project)
    k.box(x, 8.887, offset / 2, balcony ? 3.86 : 2.214, 0.083, offset + 0.118, 'metal:#867365')
  }
  k.at(x, 0, offset, 0, () => {
    if (project) casement(k, 0, levels[0], 1.155, 1.201)
    else keyed(k, 0, levels[0], 1.175, 1.197)
    if (balcony) {
      const w = project ? 3.282 : 3.138
      for (const y of [2.853, 5.741]) square(k, 0, y, w)
      for (const s of [-1, 1]) k.box((s * w) / 2, 3.367, 1.03, 0.07, 7.229, 0.068, steel)
    } else {
      for (const y of levels.slice(1)) casement(k, 0, y, 1.146, 1.163)
    }
  })
}

// The two communal entrances share a shallow bow canopy and solid
// lower panels. The taller stair has a four-light landing at each floor.
function entrance(k: Kit, x: number, large: boolean) {
  entry(k, x, 1.423)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.354, 0.482, 0.11, 0.632, 0.813, 0.042, 'enamel:#373733')
    k.box(x + s * 0.354, 0.485, 0.136, 0.499, 0.692, 0.026, '#353331')
  }
  k.box(x - 0.917, 1.133, 0.095, 0.186, 0.319, 0.087, 'metal:#717469')
  k.box(x - 0.923, 1.118, 0.146, 0.067, 0.152, 0.027, '#342e29')
  k.box(x + 1.072, 1.947, 0.104, 0.134, 0.304, 0.144, 'metal:#94816a')
  k.box(x + 1.071, 1.964, 0.178, 0.107, 0.178, 0.047, '#ede2ca')
  k.box(x, 5.671, 0.032, 0.379, 0.382, 0.087, trim)
  if (large) {
    for (const y of [4.468, 7.404]) casement(k, x, y, 2.253, 1.165, 4, 'none')
  }
}
function rear(k: Kit, w: number) {
  const n = Math.max(1, Math.round(w / 3.172))
  for (let j = 0; j < n; j++) stack(k, w * ((j + 0.5) / n - 0.5))
  pipe(k, w / 2 - 0.188, h)
}

// The building bends in the centre of the cream stair. Bring the
// two roof ridges together on the actual party lines at either end.
function centre(k: Kit, site: Feature) {
  const [a, b, c, d, e, f] = site.points
  bentRoof(k, [d, e, b, c], h, ridge, stock.tint, slate)
  bentRoof(k, [e, f, a, b], h, ridge, stock.tint, slate)
  walls(k, site, h, ({ w }, base, i) => {
    if (i === 2 || i === 5) return
    panel(k, -w / 2, w / 2, base, h, 0, stock)
    if (i < 2) return rear(k, w)
    k.box(0, h - 0.053, 0.103, w, 0.118, 0.218, 'metal:#49433e')
    k.at(-w / 2, 0, 0, 0, () => {
      if (i === 3) {
        for (const x of [0.955, 3.823, 6.421, 9.644, 12.42]) stack(k, x)
        verge(k, 2.271, 7.323, h, ridge)
        verge(k, w - 1.626, 7.526, h, ridge)
        pipe(k, 2.073, h)
      } else {
        for (const x of [3.113, 6.39]) stack(k, x)
        stack(k, 11.113, rose, true)
        verge(k, 1.624, 7.439, h, ridge)
        verge(k, 13.893, 7.274, h, ridge)
        pipe(k, 13.633, h)
      }
    })
  })
  k.at(e[0], 0, e[1], -2.048, () => {
    k.box(0, 4.216, 0.145, 3.132, 8.653, 0.452, cream)
    k.at(0, 0, 0.372, 0, () => entrance(k, 0, true))
  })
}

function north(k: Kit, site: Feature) {
  const [a, b, c, d, e, f] = site.points
  const p = at(mix(a, b), ridge),
    q = at(mix(c, f), ridge),
    r = at(mix(d, e), ridge)
  sheet(k, [at(e, h), at(f, h), q, r], slate)
  sheet(k, [at(f, h), at(a, h), p, q], slate)
  sheet(k, [at(b, h), at(c, h), q, p], slate)
  sheet(k, [at(c, h), at(d, h), r, q], slate)
  sheet(k, [at(a, h), at(b, h), p], stock.tint)
  for (const [u, v] of [
    [p, q],
    [q, r],
  ])
    k.rod(...u, ...v, 0.068, slate, 6)
  walls(k, site, h, ({ w }, base, i) => {
    if (i === 3) return
    panel(k, -w / 2, w / 2, base, h, 0, stock)
    if (i === 0) return
    if (i < 3) return rear(k, w)
    k.box(0, h - 0.056, 0.081, w, 0.115, 0.202, 'metal:#524941')
    k.at(-w / 2, 0, 0, 0, () => {
      if (i === 4) {
        stack(k, 2.413, undefined, true)
        stack(k, 5.936, lilac)
        stack(k, 8.614)
        k.box(w - 1.483, 4.188, 0.046, 2.967, 8.711, 0.203, cream)
        k.at(0, 0, 0.149, 0, () => entrance(k, w - 1.469, false))
        verge(k, w - 2.969, 7.4, h, ridge)
        pipe(k, 4.663, h)
      } else {
        k.box(1.634, 4.207, 0.058, 3.269, 8.683, 0.172, cream)
        k.at(0, 0, 0.145, 0, () => {
          for (const y of [4.166, 7.124]) casement(k, 1.618, y, 1.237, 1.131)
        })
        for (const x of [5.145, 11.126, 13.269]) stack(k, x)
        stack(k, 8.174, rose)
        verge(k, 3.271, 7.466, h, ridge)
        verge(k, w - 0.129, 7.441, h, ridge)
        pipe(k, 3.028, h)
      }
    })
  })
}

function south(k: Kit, site: Feature) {
  const [a, b, c, d, e, f, g, j] = site.points
  const left = at(mix(f, b), ridge),
    right = at(mix(j, a), ridge),
    end = at(mix(c, d), ridge)
  sheet(k, [at(g, h), at(j, h), right, left], slate)
  sheet(k, [at(a, h), at(b, h), left, right], slate)
  for (const [u, v] of [
    [e, f],
    [f, g],
  ])
    sheet(k, [at(u, h), at(v, h), left], slate)
  sheet(k, [at(b, h), at(c, h), end, left], slate)
  sheet(k, [at(d, h), at(e, h), left, end], slate)
  sheet(k, [at(c, h), at(d, h), end], stock.tint)
  for (const t of [end, right]) k.rod(...t, ...left, 0.068, slate, 6)
  walls(k, site, h, ({ w }, base, i) => {
    if (i === 7) return
    panel(k, -w / 2, w / 2, base, h, 0, stock)
    if (i <= 1) return rear(k, w)
    if (i === 2 || i === 4) return
    k.box(0, h - 0.045, 0.101, w, 0.114, 0.213, 'metal:#534c47')
    k.at(-w / 2, 0, 0, 0, () => {
      if (i === 6) {
        stack(k, 1.879)
        stack(k, 4.299, lilac)
        stack(k, 7.838)
        pipe(k, 5.645, h)
        verge(k, 0.184, 7.332, h, ridge)
      } else if (i === 3) {
        for (const x of [1.671, 4.735, 10.996, 13.241]) stack(k, x)
        stack(k, 7.971, lilac)
        verge(k, 0.137, 7.54, h, ridge)
        pipe(k, 6.67, h)
      } else {
        k.box(w / 2, 4.167, 0.056, w, 8.727, 0.118, cream)
        k.at(0, 0, 0.117, 0, () => {
          entrance(k, w / 2, false)
          for (const y of [4.226, 7.026]) casement(k, w / 2, y, 1.249, 1.137)
        })
      }
    })
  })
}

function crossing(k: Kit) {
  const enamel = 'enamel:#e7e5d7'
  const paint = 'enamel:#c3382e'
  const ink = '#282828'
  k.rod(0, -0.162, 0, 0, 2.53, 0, 0.043, 'metal:#8c8a83')
  k.box(0, 2.054, 0.027, 0.637, 0.193, 0.047, enamel)
  k.sign(0, 2.054, 0.054, 0.604, 0.173, 'School', '#edeade', ink, 0, { weight: 600, border: true })
  sheet(
    k,
    [
      [-0.378, 2.168, 0.054],
      [0.378, 2.168, 0.054],
      [0, 2.817, 0.054],
    ],
    paint
  )
  sheet(
    k,
    [
      [-0.273, 2.221, 0.058],
      [0.273, 2.221, 0.058],
      [0, 2.699, 0.058],
    ],
    enamel
  )
  for (const s of [-1, 1]) {
    const y = 2.421 + s * 0.033,
      x = s * 0.078
    k.ball(x + 0.018, y + 0.093, 0.065, 0.028, 0.03, 0.009, ink)
    k.box(x, y, 0.065, 0.045, 0.129, 0.012, ink, 0, 0, -0.461)
    for (const t of [-1, 1])
      k.rod(x - 0.027, y - 0.051, 0.065, x - 0.021 + t * 0.065, y - 0.123, 0.065, 0.014, ink, 5)
  }
}

export default {
  homes: { w868757915: centre, w868757916: south, w868757917: north },
  *paint(k) {
    yield* paintYard(k, garden)
    yield* gardenRails(k, rails)
    for (const [p, yaw] of lamps) lampColumn(k, ...p, yaw, 5.741, navy)
    onGround(k, blade, angle, () => {
      k.box(0, 0.902, 0.024, 1.194, 0.169, 0.071, '#e2dcc8')
      k.sign(0, 0.902, 0.062, 1.184, 0.155, 'ICENI WAY', '#eee7d8', '#273037', 0, { weight: 600, border: true })
    })
    onGround(k, warning, -0.961, () => crossing(k))
    onGround(k, entrySign, -1.826, () => {
      k.rod(0, -0.177, 0, 0, 2.511, 0, 0.056, navy)
      k.rod(0, -0.177, 0, 0, 0.787, 0, 0.093, navy)
      k.ball(0, 2.441, 0.058, 0.348, 0.348, 0.041, '#f2efdf')
      k.ball(0, 2.441, 0.083, 0.331, 0.331, 0.039, 'enamel:#ba2829')
      k.box(0, 2.441, 0.119, 0.527, 0.132, 0.024, '#fbf5e7')
    })
    onGround(k, cabinet, -2.096, () => {
      k.box(0, 0.471, 0, 0.749, 1.077, 0.419, 'enamel:#27624b')
      k.box(0, 1.027, 0, 0.778, 0.049, 0.441, 'metal:#344039')
      k.box(0, 0.553, 0.217, 0.597, 0.841, 0.041, 'enamel:#21563e')
      k.box(-0.254, 0.566, 0.247, 0.062, 0.112, 0.031, steel)
    })
  },
} satisfies Place
