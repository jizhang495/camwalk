import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel, shaded } from './homeFinish'
import { frame } from './orchardAsterParts'
import { canopy, grid, solar, zincDormer } from './orchardCranesbillParts'
import { light, pipe, stock } from './orchardFacades'
import { at, bentRoof, mix } from './orchardSweetpeaBends'
import { chalk, slate } from './orchardSweetpeaParts'
import { head, width, type BayHouse } from './orchardCranesbillBayPlan'
import { sheet, walls } from './placeParts'

const white = 'enamel:#ebe8dd',
  shade = shaded(stock, 0.647)
type Style = {
  colour: string
  end?: 'left' | 'right' | 'both'
  high?: boolean
  dormers?: boolean
  array?: 'front' | 'rear'
  wood?: boolean
  shutter?: 'panels' | 'dark' | 'slats' | 'vertical'
}
function shutter(k: Kit, x: number, kind: Style['shutter']) {
  const dark = kind === 'dark'
  k.box(x, 1.194, 0.068, 2.682, 2.391, 0.173, frame)
  k.box(x, 1.157, 0.148, 2.581, 2.307, 0.109, dark ? 'metal:#2d3334' : white)
  if (kind === 'panels') {
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 4; i++) {
        k.box(x + (i - 1.5) * 0.622, 0.302 + j * 0.561, 0.211, 0.555, 0.392, 0.049, 'enamel:#d6d2ca')
        k.box(x + (i - 1.5) * 0.622, 0.293 + j * 0.561, 0.248, 0.481, 0.321, 0.042, white)
      }
  } else if (kind === 'vertical') {
    for (let i = -13; i <= 13; i++) k.box(x + i * 0.091, 1.157, 0.209, 0.013, 2.264, 0.021, '#c9c5bd')
  } else {
    const slats = dark ? 24 : kind === 'slats' ? 16 : 8
    for (let j = 1; j < slats; j++)
      k.box(x, (2.291 * j) / slats, 0.209, 2.557, 0.013, 0.021, dark ? '#41454a' : '#aca9a1')
  }
  k.box(x, 1.117, 0.224, 0.067, 0.124, 0.061, 'metal:#514c46')
}
function trellis(k: Kit) {
  const timber = 'matte:#71664c'
  for (let j = 0; j < 6; j++) k.box(0, 2.408 + 0.123 * j, 0.147, 2.803, 0.032, 0.034, timber)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 4; i++) k.box((0.879 + 0.149 * i) * s, 1.577, 0.164, 0.041, 3.064, 0.036, timber)
    for (let j = 0; j < 7; j++)
      k.box(
        s * (1.247 - 0.079 * j),
        0.745 + j * 0.311,
        0.23,
        0.175,
        0.317,
        0.149,
        j % 2 ? 'matte:#687245' : 'matte:#6c8244',
        0.157,
        0,
        s * 0.25
      )
  }
}

// Garages and drives share a lintel line. The masonry stops on either
// side of each open drive, whose overhead slab meets the same pier in plan.
export function pairedHouse(k: Kit, site: Feature, h: BayHouse, style: Style) {
  const { shell, body, bay, drive, column, hand, open, depth } = h
  const high = style.dormers ? 9.346 : style.high ? 8.592 : 8.206
  const eaves = style.dormers ? 6.431 : style.high ? 5.821 : 5.617
  const outside = hand === 1 ? 1 : 3
  bentRoof(k, shell, eaves, high, stock.tint, slate, style.end)
  if (open) {
    sheet(k, drive.map((v) => at(v, head)).reverse(), '#958674')
    walls(
      k,
      site,
      head,
      ({ w }, base, i) => panel(k, -w / 2, w / 2, base, head, 0, i === 0 ? stock : shade),
      column
    )
    walls(
      k,
      site,
      head,
      ({ w }, base, i) => {
        if (i !== 4 - outside) return
        panel(k, -w / 2, w / 2, base, head, 0, shade)
        offsetMeter(k, hand * (w / 2 - 2.772))
      },
      body
    )
  }
  walls(
    k,
    site,
    eaves,
    ({ w }, base, i) => {
      if (i === 1 || i === 3) {
        if (style.end === 'both' || style.end === (i === 1 ? 'right' : 'left')) {
          panel(k, -w / 2, w / 2, base, eaves, 0, stock)
        }
        return
      }
      const u = (x: number) => (i === 0 ? hand : -hand) * (x - w / 2)
      if (open) {
        panel(k, -w / 2, w / 2, head, eaves, 0, stock)
        panel(k, Math.min(u(width), u(w)), Math.max(u(width), u(w)), base, head, 0, stock)
      } else panel(k, -w / 2, w / 2, base, eaves, 0, stock)
      k.box(0, eaves - 0.086, 0.079, w, 0.176, 0.176, white)
      k.box(0, eaves + 0.013, 0.219, w + 0.034, 0.105, 0.171, frame)
      if (style.dormers && i === 0) {
        zincDormer(k, u(1.647), false, eaves, high, true)
        zincDormer(k, u(w - 1.535), true, eaves, high, true)
        grid(k, u(3.942), 4.166, 0.694, true, true)
      }
      if (style.array === (i === 0 ? 'front' : 'rear')) solar(k, depth, high, eaves)
      if (i === 2) {
        light(k, u(w - 2.114), 1.147, 2.741, 2.094, 4)
        light(k, u(1.632), 4.174, 1.521, 1.318)
        light(k, u(w - 1.683), 4.171, 1.429, 1.366)
        pipe(k, u(w - 0.238), eaves)
        return
      }
      if (!open) shutter(k, u(1.638), style.shutter)
      grid(k, u(1.662), 4.144, 1.613, style.shutter !== 'dark', true)
      k.box(u(1.641), head + 0.103, 0.048, 2.869, 0.201, 0.174, 'castConcrete:#cab08e')
      if (hand === 1 || style.end === 'both') pipe(k, u(0.091), eaves)
      pipe(k, u(4.836), eaves)
      canopy(k, u(3.942), style.colour)
    },
    shell
  )
  const top = style.dormers ? 5.983 : eaves + 0.055
  walls(
    k,
    site,
    top,
    ({ w }, base, i) => {
      if (i === 2) return
      panel(k, -w / 2, w / 2, base, top, 0, style.dormers ? stock : chalk)
      k.box(0, top - 0.058, 0.086, w + 0.033, 0.181, 0.228, white)
      k.box(0, top + 0.047, 0.17, w + 0.178, 0.083, 0.208, frame)
      if (i !== 0) return
      for (let j = 0; j < 6; j++)
        k.box(0, 0.086 + j * 0.159, 0.05, 1.533, 0.154, 0.101, style.wood ? 'matte:#76503d' : 'matte:#aaa8a4')
      grid(k, 0, 1.511, 1.497, style.shutter !== 'dark', false)
      grid(k, 0, 4.204, 1.484, style.shutter !== 'dark', true)
      if (site.id === 'w641607144') trellis(k)
    },
    bay
  )
  sheet(
    k,
    bay.map((p) => at(p, top)),
    slate
  )
}
function offsetMeter(k: Kit, x: number) {
  k.box(x, 1.123, 0.071, 0.414, 0.536, 0.179, white)
  k.box(x, 0.404, 0.113, 0.063, 0.831, 0.068, 'metal:#89817a')
}
export function cornerWindow(k: Kit, site: Feature, ring: Vec2[], end: 'left' | 'right') {
  const high = 2.381
  walls(
    k,
    site,
    high,
    ({ w }, base, i) => {
      const front = i === (end === 'left' ? 3 : 1)
      if (i === (end === 'left' ? 1 : 3)) return
      panel(k, -w / 2, w / 2, base, high, 0, stock)
      light(k, 0, 1.571, w - 0.135, 1.483, front ? 4 : 1)
      k.box(0, high - 0.064, 0.061, w + 0.084, 0.131, 0.178, white)
    },
    ring
  )
  const [a, b, c, d] = ring.map((p) => at(p, high))
  const left = mix(ring[0], ring[3]),
    right = mix(ring[1], ring[2])
  const top = at(mix(left, right, end === 'left' ? 0.498 : 0), 3.115)
  const opposite = at(mix(left, right, end === 'left' ? 1 : 0.502), 3.115)
  sheet(k, [a, b, opposite, top], slate)
  sheet(k, [c, d, top, opposite], slate)
  if (end === 'left') sheet(k, [d, a, top], slate)
  else sheet(k, [b, c, opposite], slate)
}
