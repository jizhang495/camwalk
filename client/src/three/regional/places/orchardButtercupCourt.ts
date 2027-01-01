import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { coat, panel, shaded } from '../homeFinish'
import { casement } from '../orchardAsterParts'
import { door, gardenRails, pipe } from '../orchardFacades'
import { at, bentRoof } from '../orchardSweetpeaBends'
import { entrance, slate, stock, trim } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { sheet, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { bays, clearance, corner, garden, piers, pink, porch, port, rails } from './plans/orchardButtercupCourt'

const brick = coat('gault:#cf986a')
const coral = coat('render:#f2a698')
const eave = 5.456

// The hip turns at the end of the L. Keep the roof over the angled
// front door and the floor above the parking bay as separate faces.
function cornerHouse(k: Kit, site: Feature) {
  const [a, b, c, d, e, f] = site.points
  const m = at(pink(3.073, -3.103), 7.513)
  const n = at(pink(9.704, -3.279), 7.513)
  const r = at(pink(10.278, -5.533), 7.513)
  sheet(k, [at(f, eave), at(a, eave), n, m], slate)
  sheet(k, [at(a, eave), at(b, eave), r, n], slate)
  sheet(k, [at(b, eave), at(c, eave), r], slate)
  sheet(k, [at(c, eave), at(d, eave), n, r], slate)
  sheet(k, [at(d, eave), at(e, eave), m, n], slate)
  sheet(k, [at(e, eave), at(f, eave), m], slate)
  k.rod(...m, ...n, 0.08, slate, 6)
  k.rod(...n, ...r, 0.08, slate, 6)
  for (const p of [port, corner]) sheet(k, p.map((t) => at(t, clearance)).reverse(), '#766250')
  walls(
    k,
    site,
    clearance,
    ({ w }, base, i) => {
      const front = i === 2 || i === 3 || i === 7 || i === 8
      const inside = i >= 4 && i <= 6
      panel(k, -w / 2, w / 2, base, clearance, 0, front ? coral : inside ? shaded(brick, 0.66) : brick)
      if (i === 0) {
        door(k, 0, 'enamel:#f0ebdc', 'single', false)
        k.box(0, 2.286, 0.365, w + 0.027, 0.082, 0.727, 'metal:#877d6d')
        k.box(0.742, 1.866, 0.081, 0.128, 0.282, 0.14, '#a0763a')
        k.box(0.742, 1.85, 0.149, 0.089, 0.169, 0.122, '#f5e7c9')
      } else if (i === 6) {
        door(k, w / 2 - 1.753, 'enamel:#252422', 'single', false)
      } else if (i === 9) {
        k.box(0.143, 2.054, 0.081, 2.189, 0.609, 0.157, 'render:#efdec6')
      } else if (i === 11 || i === 13) casement(k, 0, 1.334, 1.431)
    },
    porch
  )
  walls(k, site, eave, ({ w }, _, i) => {
    panel(k, -w / 2, w / 2, clearance, eave, 0, brick)
    k.box(0, eave - 0.091, 0.049, w + 0.183, 0.18, 0.21, '#f1e4d4')
    k.box(0, eave, 0.109, w + 0.189, 0.078, 0.245, 'metal:#51493f')
    if (i === 5) {
      k.at(-w / 2, 0, 0, 0, () => {
        k.box(4.919, 4.452, 0.207, 3.767, 4.188, 0.551, coral.tint)
        k.box(4.919, 6.563, 0.207, 3.856, 0.082, 0.634, 'metal:#8c7760')
        k.at(0, 0, 0.483, 0, () => casement(k, 4.909, 4.86, 2.383, 1.177, 4, 'none'))
        casement(k, 1.441, 4.284, 0.499, 1.157, 1, 'none')
        k.box(9.81, 3.568, 0.08, 2.234, 3.311, 0.175, 'render:#efdec6')
        k.at(0, 0, 0.167, 0, () => {
          casement(k, 9.813, 3.63, 1.677, 2.529, 3, 'none')
          k.box(9.813, 3.588, 0.14, 1.677, 0.065, 0.075, 'metal:#3e3931')
        })
        pipe(k, 2.884, eave)
      })
    } else if (i === 1 || i === 3) casement(k, 0, 4.088, 1.226, 1.164)
  })
}

function coachHouse(k: Kit, site: Feature) {
  const [a, b, c, d] = site.points
  const h = 5.175
  bentRoof(k, [b, c, d, a], h, 7.142, stock.tint, slate, 'right')
  for (const opening of bays) sheet(k, opening.map((p) => at(p, clearance)).reverse(), '#766964')
  const inset = shaded(stock, 0.689)
  walls(
    k,
    site,
    clearance,
    ({ w }, base, i) => {
      if (i === 19) return
      panel(k, -w / 2, w / 2, base, clearance, 0, i < 16 && i % 4 !== 0 ? inset : stock)
      if (i === 8) entrance(k, 0, 'enamel:#eee4d0', 1.827)
    },
    piers
  )
  walls(k, site, h, ({ w }, _, i) => {
    if (i === 0) return
    panel(k, -w / 2, w / 2, clearance, h, 0, stock)
    if (i === 1) {
      k.box(0, clearance + 0.116, 0.053, w - 0.551, 0.236, 0.153, trim)
      for (const s of [-1, 1]) {
        const u = s * 3.243
        k.box(u, 4.979, 0.041, 4.467, 1.409, 0.172, stock.tint)
        k.box(u, 5.762, 0.047, 4.493, 0.177, 0.191, 'metal:#494a47')
        k.at(0, 0, 0.13, 0, () => {
          for (const x of [-1.236, 1.236]) casement(k, u + x, 4.401, 1.253, 1.181)
        })
        pipe(k, s * (w / 2 - 0.217), h)
      }
      pipe(k, -0.952, h)
    } else if (i === 3) {
      for (const x of [-4.73, -2.17, 2.174, 4.716]) casement(k, x, 4.031, 1.084, 1.122)
    }
  })
}

export default {
  homes: { w262226518: cornerHouse, w262600691: coachHouse },
  *paint(k) {
    yield* paintYard(k, garden)
    yield* gardenRails(k, rails)
  },
} satisfies Place
