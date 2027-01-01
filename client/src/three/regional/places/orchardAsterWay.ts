import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { coat, panel, shaded } from '../homeFinish'
import { attic, buff, casement, cream, glassCanopy } from '../orchardAsterParts'
import { garage, garageDoor, pipe, slate, terrace } from '../orchardFacades'
import type { Place } from '../placePainters'
import { lampColumn, pitched, sheet, walls, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import {
  brickPiers,
  clearance,
  first,
  firstFloor,
  garden,
  lamps,
  third,
  thirdFloor,
  thirdYaw,
} from './plans/orchardAsterWay'

const cap = 'castConcrete:#cfb28f'

function verge(k: Kit, x: number, eaves: number, high: number, d: number) {
  for (const s of [-1, 1]) {
    const z = ((s - 1) * d) / 2
    k.rod(x, eaves + 0.186, z, x, high + 0.115, -d / 2, 0.113, cap, 6)
    k.rod(x, eaves, z, x, high - 0.064, -d / 2, 0.157, buff.tint, 6)
    k.box(x, eaves - 0.095, z, 0.353, 0.611, 0.286, buff.tint)
    k.box(x, eaves + 0.261, z, 0.404, 0.096, 0.374, cap)
  }
}

// The drive continues under two brick rooms to the garage. Keep a
// structural pier between the two openings and shade the inner returns.
function arch(k: Kit, site: Feature, floor: Vec2[], start: number) {
  const low = 5.136
  const d = 5.859
  sheet(k, floor.map(([x, z]): P3 => [x, clearance, z]).reverse(), '#796e61')
  for (const pier of brickPiers.slice(start, start + 2)) {
    walls(
      k,
      site,
      clearance,
      ({ w }, b, i) => panel(k, -w / 2, w / 2, b, clearance, 0, i === 0 ? buff : shaded(buff, 0.67)),
      pier
    )
  }
  walls(
    k,
    site,
    low,
    ({ w }, _, i) => {
      if (i % 2 !== 0) return
      panel(k, -w / 2, w / 2, clearance, low, 0, buff)
      casement(k, 0, 3.904, 1.16, 1.189)
      if (i === 0)
        k.at(0, 0, -d / 2, 0, () =>
          pitched(k, {
            w: w / 2,
            d: d / 2,
            eaves: low,
            ridge: 7.668,
            finish: slate,
            wall: buff.tint,
            over: 0.182,
            verge: 0.012,
          })
        )
    },
    floor
  )
}

function endHouse(k: Kit, site: Feature) {
  const left = site.id === 'w262596808'
  const front = left ? 6 : 1
  const low = left ? 5.76 : 5.806,
    high = left ? 8.973 : 9.044,
    d = left ? 7.413 : 9.678
  arch(k, site, left ? firstFloor : thirdFloor, left ? 0 : 2)
  walls(
    k,
    site,
    low,
    ({ w }, b, i) => {
      const side = left ? i === 1 : i === 5
      const shade = left ? cream : buff
      panel(k, -w / 2, w / 2, b, low, 0, side ? shaded(shade, 0.598) : shade)
      if (i === front) {
        k.at(0, 0, -d / 2, 0, () =>
          pitched(k, {
            w: w / 2,
            d: d / 2,
            eaves: low,
            ridge: high,
            finish: slate,
            wall: buff.tint,
            over: 0.15,
            verge: 0.043,
          })
        )
        verge(k, w / 2 - 0.095, low, high, d)
        k.at(-w / 2, 0, 0, 0, () => {
          if (left) {
            k.box(1.337, 2.171, 0.172, 2.418, 4.719, 0.484, cream.tint)
            k.box(1.337, 4.574, 0.211, 2.594, 0.115, 0.566, 'metal:#62615a')
            k.at(0, 0, 0.412, 0, () => {
              for (const y of [1.364, 3.727]) casement(k, 1.337, y, 1.137, 1.241)
            })
            for (const y of [1.471, 4.032]) casement(k, 7.361, y, 1.712, 1.243)
            casement(k, 4.588, 4.087, 0.621, 0.923, 1)
            glassCanopy(k, 4.831, '#deded1')
            pipe(k, w - 0.17, low)
            return
          }
          const bay = 1.438
          k.box(bay, 2.994, 0.213, 2.374, 6.438, 0.748, cream.tint)
          k.box(bay, 6.238, 0.213, 2.478, 0.092, 0.823, cap)
          k.at(bay, 0, 0.586, 0, () => {
            casement(k, 0, 1.434, 1.073, 1.321)
            casement(k, 0, 4.164, 1.069, 1.315)
          })
          attic(k, 1.867, low, high, d)
          glassCanopy(k, 4.346, '#342923')
          casement(k, 4.681, 4.132, 1.254, 1.323, 2, 'both')
          casement(k, 5.749, 1.854, 0.51, 0.581, 1)
          pipe(k, w - 0.276, low)
        })
      }
      if (i === (left ? 2 : 3)) {
        for (const s of [-1, 1]) for (const y of [1.471, 4.067]) casement(k, s * w * 0.25, y, 1.104, 1.293)
      }
      if (left && i === 4) {
        for (const y of [1.471, 4.067]) casement(k, 0, y)
        k.box(0, low, 0.007, w + 0.021, 0.137, 3.544, 'metal:#75665f')
      }
    },
    left ? first : third
  )
}

// The garage roof beside no. 2 is occupied above the doors. The first
// floor changes from buff brick to pale render at the rainwater pipe.
function even(k: Kit, site: Feature) {
  const garage = site.id === 'w262596842',
    low = garage ? 5.443 : 5.482,
    high = 8.891
  terrace(
    k,
    site,
    1,
    low,
    high,
    (w, b, d) => {
      const l = -w / 2
      panel(k, l, -l, b, garage ? 2.682 : low, 0, buff)
      if (garage) {
        panel(k, l, -l, 2.682, low, 0, coat('render:#ece0ca'))
        for (const s of [-1, 1]) {
          garageDoor(k, (w * s) / 4, 2.132, 'enamel:#714033')
          casement(k, 1.194 * s, 4.074, 1.047, 1.294)
        }
        pipe(k, l + 0.12, low)
        return
      }
      glassCanopy(k, l + 3.344, 'enamel:#eee9dc')
      casement(k, l + 3.376, 4.064, 0.579, 1.211, 1, 'both')
      casement(k, l + 1.083, 1.412, 1.624, 1.165, 3, 'both')
      casement(k, l + 0.923, 4.103, 1.103, 1.242, 2, 'both')
      casement(k, l + 5.302, 1.426, 1.356, 1.188, 2, 'both')
      casement(k, l + 5.325, 4.087, 1.069, 1.231, 2, 'both')
      attic(k, l + 1.157, low, high, d)
      attic(k, l + 5.114, low, high, d)
      pipe(k, l + 2.522, low)
      pipe(k, -l - 0.114, low)
      verge(k, -l - 0.062, low, high, d)
    },
    { colour: buff }
  )
}

export default {
  homes: {
    w262596808: endHouse,
    w262596811: endHouse,
    w262596812: (k, s) => garage(k, s, 3, 2),
    w262596841: even,
    w262596842: even,
  },
  *paint(k) {
    yield* paintYard(k, garden)
    for (const [i, p] of lamps.entries()) lampColumn(k, ...p, thirdYaw, i ? 5.783 : 5.142, 'metal:#6f7777')
  },
} satisfies Place
