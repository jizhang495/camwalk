import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import { panel } from '../homeFinish'
import { casement, frame } from '../orchardAsterParts'
import {
  bench,
  buff,
  chalk,
  coping,
  corner,
  guard,
  hip,
  lobby,
  peach,
  stairLight,
  vent,
} from '../orchardChariotParts'
import { door, pipe, slate } from '../orchardFacades'
import { balcony, mullions } from '../orchardFoxgloveParts'
import { at, bentRoof, mix } from '../orchardSweetpeaBends'
import type { Place } from '../placePainters'
import { sheet, walls } from '../placeParts'
import { paintYard, rails as ironwork } from '../yardParts'
import {
  bollard,
  gap,
  garden,
  head,
  hood,
  houses,
  jamb,
  link,
  rails,
  seat,
  seatYaw,
  stair,
  tower,
  wing,
} from './plans/orchardChariotCorner'

const eaves = 8.558,
  ridge = 10.993
const white = 'enamel:#efeade'

function porch(k: Kit, base: number) {
  for (const sign of [-1, 1]) {
    panel(k, sign < 0 ? -jamb : gap, sign < 0 ? -gap : jamb, base, head, hood, buff)
    k.at(sign * jamb, 0, hood / 2, (sign * Math.PI) / 2, () =>
      panel(k, -hood / 2, hood / 2, base, 5.634, 0, buff)
    )
    k.at(sign * gap, 0, hood / 2, (-sign * Math.PI) / 2, () =>
      panel(k, -hood / 2, hood / 2, base, head, 0, chalk)
    )
  }
  panel(k, -gap, gap, base, head, 0, chalk)
  door(k, -0.057, 'enamel:#272923', 'single', false)
  k.box(0, head + 0.051, hood / 2, 1.548, 0.104, hood + 0.016, white)
  panel(k, -jamb, jamb, head, 5.636, hood, buff)
  k.at(0, 0, hood, 0, () => casement(k, 0, 4.021, 0.867, 1.326))
  k.box(0, 5.657, hood / 2, jamb * 2 + 0.124, 0.104, hood + 0.175, coping)
  casement(k, 0, 6.794, 1.252, 2.087, 2, 'none')
  guard(k, 0, 5.713, 1.802, hood - 0.034)
  // A small transverse gable marks each entrance.
  const H = 9.627,
    l = 1.375
  sheet(
    k,
    [
      [-l, eaves, 0.054],
      [l, eaves, 0.054],
      [0, H, 0.054],
    ],
    chalk.tint
  )
  for (const s of [-1, 1]) {
    const a = at([s * l, 0.222], eaves),
      b = at([0, 0.222], H + 0.12),
      c = at([0, -2.201], H + 0.12)
    sheet(k, s === 1 ? [a, c, b] : [a, b, c], slate)
    k.rod(...a, ...b, 0.143, white, 4)
  }
}

function home(k: Kit, site: Feature) {
  const { shell, bay, i } = houses[site.id]
  bentRoof(k, shell, eaves, ridge, chalk.tint, slate, i === 0 ? 'left' : undefined)
  walls(
    k,
    site,
    eaves,
    ({ w }, base, j) => {
      const l = -w / 2,
        r = w / 2
      if ((j === 3 && i !== 0) || j === 1) return
      if (j === 0) {
        panel(k, l, bay - jamb, base, 2.361, 0, buff)
        panel(k, bay + jamb, r, base, 2.361, 0, buff)
        panel(k, l, bay - jamb, 2.361, 5.644, 0, chalk)
        panel(k, bay + jamb, r, 2.361, 5.644, 0, chalk)
        panel(k, l, r, 5.644, eaves, 0, chalk)
        k.at(bay, 0, 0, 0, () => porch(k, base))
        const u = (l + bay - jamb) / 2
        casement(k, u, 1.483, 0.864, 1.111)
        casement(k, u, 4.123, 0.634, 1.082, 1)
        casement(k, u, 7.496, 0.583, 0.678, 1)
        k.box(l + (w - 2.723) / 2, eaves - 0.093, 0.066, w - 2.73, 0.151, 0.193, white)
        pipe(k, l + 0.107, eaves)
        k.box(bay - 0.067, 10.828, -4.704, 0.566, 1.104, 0.568, 'render:#cbbb9c')
        k.box(bay - 0.066, 11.422, -4.704, 0.667, 0.125, 0.668, coping)
      } else {
        panel(k, l, r, base, 2.361, 0, buff)
        panel(k, l, r, 2.361, eaves, 0, chalk)
        if (j === 3) return
        for (const y of [4.133, 6.881]) for (const s of [-1, 1]) casement(k, s * w * 0.219, y, 1.121, 1.133)
        casement(k, -0.967, 1.112, 1.717, 2.096)
        casement(k, 1.087, 1.447, 1.112, 1.123)
      }
    },
    shell
  )
}

function west(k: Kit, site: Feature) {
  bentRoof(k, wing, eaves, ridge, buff.tint, slate)
  walls(
    k,
    site,
    eaves,
    ({ w }, base, j) => {
      if (j === 1 || j === 3) return
      const l = -w / 2,
        r = w / 2
      panel(k, l, r, base, eaves, 0, buff)
      k.box(0, eaves - 0.085, 0.203, w, 0.153, 0.53, white)
      k.box(0, eaves, 0.486, w, 0.097, 0.086, frame)
      if (j === 2) {
        for (const y of [1.43, 4.236, 7.173]) for (const s of [-1, 0, 1]) mullions(k, w * 0.303 * s, y, 1.167)
        return
      }
      for (const y of [1.373, 4.144, 7.026]) {
        mullions(k, l + 1.974, y, 1.494, 2.063)
        mullions(k, l + 4.921, y, 1.175, 1.352)
        mullions(k, l + 7.583, y, 0.717, 1.349, 1)
        if (y > 2) balcony(k, l + 1.974, y - 1.063, 2.167)
      }
      pipe(k, l + 0.264, eaves)
    },
    wing
  )
}

function core(k: Kit, site: Feature) {
  const h = 9.937
  walls(
    k,
    site,
    h,
    ({ w }, base, j) => {
      const l = -w / 2,
        r = w / 2
      panel(k, l, r, base, h, 0, peach)
      k.box(0, h + 0.049, 0.035, w + 0.093, 0.107, 0.123, coping)
      if (j === 0) {
        lobby(k, 1.639, 1.172)
        stairLight(k, 0, 4.784, true)
        stairLight(k, 0, 8.491, true)
      } else if (j === 1) {
        stairLight(k, 0.117, 8.481, true)
        for (const y of [1.157, 4.292]) mullions(k, 0.096, y, w - 0.442, 2.121, 2)
      } else if (j === 2) {
        for (const y of [1.157, 4.292]) mullions(k, 0, y, w - 0.034, 2.121, 1)
      }
    },
    stair
  )
  sheet(
    k,
    stair.slice(0, 4).map((q) => at(q, h + 0.025)),
    peach.tint
  )
  sheet(k, [at(stair[0], h + 0.025), at(stair[3], h + 0.025), at(wing[2], h + 0.025)], peach.tint)
}

// The corner room is glazed on two sides at the first three levels.
// Above it a glass screen encloses the flat terrace under the hip.
function east(k: Kit, site: Feature) {
  const h = 9.172,
    H = 11.94
  const upper = [tower[0], mix(tower[0], tower[1], 0.748), mix(tower[2], tower[4], 0.276), tower[4]]
  hip(k, upper, H, 13.893, 0.303)
  walls(
    k,
    site,
    h,
    ({ w }, base, j) => {
      const l = -w / 2,
        r = w / 2
      if (j === 0) {
        panel(k, l, l + 2.342, base, h, 0, chalk)
        panel(k, l + 2.342, r, base, h, 0, buff)
        for (const y of [1.433, 4.315, 7.264]) {
          mullions(k, l + 1.117, y, 0.844, 1.487, 1)
          if (y === 4.315) vent(k, l + 1.117, y + 0.561, 0.784, 0.348)
        }
        k.at(r, 0, 0, 0, () => corner(k, 1.807, 1.469))
        pipe(k, r - 2.216, H)
        k.box(r - 0.974, h - 0.043, 0.021, 2.018, 0.09, 0.182, coping)
        guard(k, r - 0.964, h, 1.818, 0.021)
      } else if (j === 1) {
        panel(k, l, l + 1.699, base, h, 0, buff)
        panel(k, l + 1.699, r, base, h, 0, chalk)
        for (const y of [1.462, 4.291, 7.212]) {
          mullions(k, l + 4.292, y, 0.852, 1.394, 1)
          mullions(k, r - 1.248, y, 1.154, 1.311)
        }
        guard(k, l + 1.622, h, 3.18, 0.026)
      } else {
        panel(k, l, r, base, h, 0, buff)
        if (j === 3) mullions(k, 0, 6.981, 1.437)
      }
    },
    tower
  )
  sheet(
    k,
    tower.slice(0, 5).map((p) => at(p, h)),
    'castConcrete:#c9bc9f'
  )
  walls(
    k,
    site,
    H,
    ({ w }, _, j) => {
      const l = -w / 2,
        r = w / 2
      if (j === 0) {
        panel(k, l, l + 2.342, h, H, 0, chalk)
        panel(k, l + 2.342, r, h, H, 0, buff)
        mullions(k, l + 1.117, 10.436, 0.847, 1.471, 1)
        pipe(k, l + 0.247, H)
      } else {
        panel(k, l, r, h, H, 0, j === 1 ? chalk : buff)
        if (j === 1) casement(k, l + 1.622, 10.285, 1.619, 2.067)
        else if (j === 2) casement(k, 0, 10.411, 1.382, 1.411)
      }
    },
    upper
  )
  const ret = [link[3], link[0], link[1], link[2]]
  bentRoof(k, ret, 3.519, 5.663, buff.tint, slate, 'both')
  walls(
    k,
    site,
    3.519,
    ({ w }, base, j) => {
      if (j === 0 || j === 2) return
      panel(k, -w / 2, w / 2, base, 3.519, 0, buff)
      if (j === 1) door(k, -0.357, 'enamel:#343738', 'single', false)
    },
    ret
  )
}
function flats(k: Kit, site: Feature) {
  west(k, site)
  core(k, site)
  east(k, site)
}

export default {
  homes: { w262206634: flats, w262206602: home, w262264229: home, w262264230: home },
  *paint(k) {
    yield* paintYard(k, garden)
    for (const side of rails) {
      ironwork(k, side, 1.119, 'stone:#b4a28d', 'stone:#ae9e84', 0.074)
      yield
    }
    onGround(k, seat, seatYaw, () => bench(k))
    onGround(k, bollard, 0, () => {
      k.cyl(0, 0.423, 0, 0.058, 0.084, 1.013, frame, 8)
      k.cyl(0, 0.814, 0, 0.093, 0.091, 0.098, frame, 8)
    })
  },
} satisfies Place
