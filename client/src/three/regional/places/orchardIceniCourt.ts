import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { panel, shaded } from '../homeFinish'
import { buff, casement } from '../orchardAsterParts'
import { garageDoor, gardenRails, pipe } from '../orchardFacades'
import { at, bentRoof, mix } from '../orchardSweetpeaBends'
import { blue, chalk, entrance, trim, verge } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { sheet, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { clearance, garden, houses, rails } from './plans/orchardIceniCourt'

const tile = 'plain:#89715f'
const eaves = 5.392
const ridge = 7.737
const d = 9.438

// Use the same ridge along the two depths at the back. A short triangular
// return closes the step between the lower and taller parts of the wall.
function roof(k: Kit, p: Vec2[], ten: boolean) {
  const back = ten ? 5 : 7
  const apex = (i: number) =>
    at(mix(p[i], p[i ? 2 : back], d / 2 / (i ? (ten ? 9.55 : 6.945) : ten ? 7.406 : 7.701)), ridge)
  const a = apex(0),
    b = apex(1)
  const point = (i: number) => at(p[i], eaves)
  const mid = (t: number): [number, number, number] => [
    a[0] + t * (b[0] - a[0]),
    ridge,
    a[2] + t * (b[2] - a[2]),
  ]
  const left = mid(ten ? 0.537 : 0.432)
  sheet(k, [point(0), point(1), b, a], tile)
  sheet(k, [point(1), point(2), b], buff.tint)
  if (ten) {
    sheet(k, [point(5), point(6), a], buff.tint)
    sheet(k, [point(6), point(0), a], buff.tint)
  } else sheet(k, [point(back), point(0), a], buff.tint)
  if (ten) {
    sheet(k, [a, left, point(4), point(5)], tile)
    sheet(k, [point(3), point(4), left], buff.tint)
    sheet(k, [left, b, point(2), point(3)], tile)
  } else {
    const right = mid(0.886)
    sheet(k, [a, left, point(6), point(7)], tile)
    sheet(k, [point(5), point(6), left], buff.tint)
    sheet(k, [left, right, point(4), point(5)], tile)
    sheet(k, [point(3), point(4), right], buff.tint)
    sheet(k, [right, b, point(2), point(3)], tile)
  }
  k.rod(...a, ...b, 0.071, tile, 6)
}

function solar(k: Kit) {
  const pitch = Math.atan2(ridge - eaves, d / 2)
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 2; j++) {
      const x = 1.014 + 1.121 * i,
        offset = 1.271 + 1.672 * j
      const y = eaves + Math.sin(pitch) * offset,
        z = -Math.cos(pitch) * offset
      k.box(x, y + 0.074, z, 1.114, 0.073, 1.66, 'metal:#898b90', pitch)
      k.box(x, y + 0.119, z, 1.077, 0.026, 1.613, 'metal:#22354e', pitch)
    }
}

function house(k: Kit, site: Feature) {
  const ten = site.id === 'w262226512'
  const { floor, pier, ring } = houses[site.id]
  const colour = ten ? chalk : blue
  const dark = shaded(buff, 0.653)
  roof(k, ring, ten)
  sheet(k, floor.map((p) => at(p, clearance)).reverse(), '#91785a')
  walls(
    k,
    site,
    clearance,
    ({ w }, bottom, i) => panel(k, -w / 2, w / 2, bottom, clearance, 0, i === 0 ? buff : dark),
    pier
  )
  bentRoof(k, floor, 5.253, 7.331, buff.tint, tile, 'both')
  walls(
    k,
    site,
    5.253,
    ({ w }, _, i) => {
      if (i === 1) return
      panel(k, -w / 2, w / 2, clearance, 5.253, 0, buff)
      if (i === 3) return
      casement(k, 0, 4.048, 1.071, 1.209)
      k.box(0, clearance + 0.112, 0.038, w, 0.211, 0.167, trim)
      k.box(0, 5.235, 0.134, w + 0.071, 0.115, 0.228, 'metal:#47433d')
      if (i === 0) pipe(k, -w / 2 + 0.24, 5.253)
    },
    floor
  )
  walls(
    k,
    site,
    eaves,
    ({ w }, base, i) => {
      const flank = i === ring.length - 1 || i === 1
      panel(k, -w / 2, w / 2, base, eaves, 0, i === 0 ? colour : flank ? shaded(colour, 0.846) : buff)
      if (i === 0) {
        k.at(-w / 2, 0, 0, 0, () => {
          k.box(w / 2, eaves - 0.089, 0.062, w, 0.189, 0.175, 'enamel:#e6d7c2')
          k.box(w / 2, eaves, 0.121, w, 0.093, 0.228, 'metal:#544e48')
          verge(k, 0.069, d, eaves, ridge)
          pipe(k, 0.333, eaves)
          if (ten) solar(k)
          casement(k, 1.919, 1.498, 1.809, 1.127, 3)
          casement(k, 1.919, 4.193, 1.277, 1.171)
          casement(k, 4.319, 4.139, 0.496, 0.759, 1)
          entrance(k, 4.318, 'enamel:#eee8dc', 1.928)
          const x = w - 1.365
          k.box(x, (base + 5.217) / 2, 0.173, 2.189, 5.217 - base, 0.508, 'matte:#876f5c')
          for (let j = -6; j <= 6; j++)
            k.box(x + j * 0.165, 2.739, 0.427, 0.149, 4.991, 0.022, j % 3 ? 'matte:#998575' : 'matte:#ae9b82')
          k.box(x, 5.249, 0.189, 2.277, 0.109, 0.549, 'metal:#655948')
          k.at(x, 0, 0.441, 0, () => {
            casement(k, 0, 1.431, 1.055, 1.227)
            casement(k, 0, 4.037, 1.084, 1.182)
          })
        })
      } else if ((ten && (i === 2 || i === 4)) || (!ten && (i === 4 || i === 6))) {
        casement(k, 0, 4.158, 1.257, 1.082)
        casement(k, 0.637, 1.383, 1.229, 1.212)
        pipe(k, w / 2 - 0.183, eaves)
      }
    },
    ring
  )
}

function garage(k: Kit, site: Feature) {
  const [a, b, c, d] = site.points
  bentRoof(k, [b, c, d, a], 2.381, 3.232, buff.tint, 'slate:#686864', 'both')
  walls(k, site, 2.381, ({ w }, base, i) => {
    panel(k, -w / 2, w / 2, base, 2.381, 0, buff)
    if (i === 0) garageDoor(k, 0, 2.527, 'enamel:#565752')
  })
}

export default {
  homes: { w262226511: house, w262226512: house, w262296068: garage, w262296069: garage },
  *paint(k) {
    yield* paintYard(k, garden)
    yield* gardenRails(k, rails)
  },
} satisfies Place
