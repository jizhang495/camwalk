import type { Kit } from '../kit'
import { block, bracket, curve, disc, face, punched, rect, ring, soffit, sweep } from '../regional/judgeParts'
import { bays } from '../regional/leysParts'
import {
  ashlar,
  balustrade,
  burroughBrick,
  burroughTile,
  corniceLevel,
  joinery,
  ketton,
  mid,
  pale,
  panels,
  pediment,
  reveal,
  ribbon,
  ridgeLevel,
  sash,
  slope,
  surround,
  wall,
} from './peterhouse'
import type { BuildingDetail } from './types'

// Burrough's Building (1738–42). P8242168 shows the rusticated east end
// with a blind arch and the great Palladian window towards Trumpington
// Street. The RCHME inventory gives the different counts on the long sides.
const spring = 3.12,
  plat = 4.48,
  radius = 0.58
const high = { y: 10.03, w: 1.13, h: 1.56 }
const midFloor = { y: 5.34, w: 1.18, h: 2.54 }
const joint = '#8a7559'

function rustication(k: Kit, c: number, w: number) {
  const l = c - w / 2,
    r = c + w / 2
  for (let i = 0; i < 11; i++) {
    const y = 0.78 + i * 0.325
    const clear = y > spring ? 1.01 : radius
    for (const [a, b] of [
      [l, c - clear],
      [c + clear, r],
    ]) {
      rect(k, a, b, y, y + 0.034, 0.012, joint)
      rect(k, a, b, y + 0.034, y + 0.052, 0.013, ashlar)
      for (let x = a + (i % 2 ? 0.25 : 0.59); x < b; x += 0.65)
        rect(k, x, x + 0.023, y + 0.04, y + 0.321, 0.015, joint)
    }
  }
  for (const s of [-1, 1])
    block(
      k,
      s === -1 ? [l, c - radius] : [c + radius, r],
      [spring - 0.1, spring + 0.025],
      [0, 0.08],
      pale,
      'ftu'
    )
  for (let i = 1; i < 8; i++) {
    const angle = (i * Math.PI) / 8
    const x = Math.cos(angle),
      y = Math.sin(angle)
    face(
      k,
      [
        [c + radius * x, spring + radius * y, 0.025],
        [c + 1.06 * x, spring + 1.06 * y, 0.025],
        [c + 1.06 * x - 0.029, spring + 1.06 * y, 0.025],
        [c + radius * x - 0.02, spring + radius * y, 0.025],
      ],
      joint
    )
  }
}

function archedOpening(k: Kit, c: number, y: number, kind: 'blind' | 'sash' | 'door' | 'niche', red = false) {
  const l = c - radius,
    r = c + radius
  face(
    k,
    [
      [c - 0.125, spring + radius - 0.04, 0.075],
      [c + 0.125, spring + radius - 0.04, 0.075],
      [c + 0.24, plat - 0.14, 0.15],
      [c - 0.24, plat - 0.14, 0.15],
    ],
    pale
  )
  if (red) ring(k, c, spring, 0.036, radius, radius + 0.13, ashlar, 10, Math.PI)
  if (kind === 'blind' || kind === 'niche') {
    rect(k, l, r, y, spring + radius, -0.24, kind === 'blind' ? burroughBrick : ketton)
  } else {
    rect(k, l, r, spring - 0.03, spring + radius, -0.24, 'glass:#313b43')
    ring(k, c, spring, -0.176, radius - 0.06, radius, joinery, 10, Math.PI)
    for (const s of [-1, 0, 1])
      k.box(c + 0.18 * s, spring + 0.22, -0.162, 0.027, 0.55, 0.034, joinery, 0, 0, -s * 0.68)
    if (kind === 'door') {
      panels(k, c, y, radius * 2, spring - y, -0.24, 3, '#42352f', '#201e1e')
      block(k, [l - 0.13, r + 0.13], [y - 0.19, y], [0, 0.19], ashlar, 'flrt')
    } else sash(k, c, { y, w: radius * 2, h: spring - y }, -0.24)
  }
  if (kind !== 'door') block(k, [l - 0.035, r + 0.035], [y - 0.09, y], [0, 0.09], pale, 'flrtu')
}

function upperWindow(k: Kit, c: number, o: typeof high) {
  surround(k, c, o, ashlar, true)
  sash(k, c, o, -0.24, o === high ? 3 : 6)
  for (const x of [c - o.w / 2 + 0.055, c + o.w / 2 - 0.055])
    bracket(k, x, 0.124, [o.y - 0.36, o.y - 0.09], [0, 0.144], reveal)
}

function cap(k: Kit, c: number, segmental: boolean) {
  const y = midFloor.y + midFloor.h + 0.3
  if (!segmental) {
    pediment(k, c, y, 1.89, 0.45, pale)
    return
  }
  const arc = curve(c, y, 0.94, 0.405, 10)
  face(k, arc.map(([x, v]) => [x, v, 0.12] as [number, number, number]).reverse(), ashlar)
  ribbon(k, arc, curve(c, y, 1.01, 0.51, 10), 0.24, pale)
  soffit(k, arc, 0.24, 0.1, reveal)
  block(k, [c - 0.96, c + 0.96], [y - 0.15, y], [0, 0.24], ashlar, 'flrtu')
}

function greatWindow(k: Kit, c: number) {
  const y = 5.4,
    top = 7.95
  const side = { y, h: top - y, w: 0.58 }
  const main = { y, w: 1.2, h: 3.15, rise: 0.6, steps: 12 }
  punched(k, [c - 0.76, c + 0.76], [plat, 9.14], 0, c, [main], ketton, 0.24, reveal)
  for (const s of [-1, 1]) {
    const x = c + s * 1.13
    punched(k, [x - 0.37, x + 0.37], [plat, 9.14], 0, x, [side], ketton, 0.24, reveal)
    sash(k, x, side, -0.24, 6, joinery, 2)
    block(k, [x - 0.55, x + 0.55], [top, top + 0.19], [0, 0.29], ashlar, 'flrtu')
    block(k, [x - 0.58, x + 0.58], [top + 0.19, top + 0.29], [0, 0.36], pale, 'flrtu')
    for (const u of [x - 0.4, x + 0.4]) {
      block(k, [u - 0.094, u + 0.094], [y, top], [0, 0.17], ashlar, 'flr')
      for (const h of [y + 0.055, top - 0.055]) k.box(u, h, 0.087, 0.262, 0.11, 0.24, pale)
      bracket(k, u, 0.201, [y - 0.45, y - 0.1], [0, 0.23], reveal)
      for (const d of [-0.078, 0.078]) disc(k, u + d, top - 0.15, 0.195, 0.075, reveal, 8)
    }
  }
  block(k, [c - 1.68, c + 1.68], [y - 0.13, y], [-0.24, 0.23], pale, 'flrtu')
  sash(k, c, { y, w: main.w, h: top - y }, -0.24, 6)
  rect(k, c - 0.6, c + 0.6, top, top + 0.6, -0.24, 'glass:#333e4c')
  for (const x of [c - 0.19, c + 0.19]) rect(k, x - 0.02, x + 0.02, top, top + 0.32, -0.193, joinery)
  ring(k, c, top + 0.27, -0.189, 0.176, 0.215, joinery, 8, Math.PI)
  ring(k, c, top, 0.034, 0.6, 0.74, pale, 12, Math.PI)
  k.box(c, top + 0.67, 0.042, 0.18, 0.27, 0.23, ashlar)
}

function street(k: Kit, w: number, base: number) {
  const c = w / 2,
    niche = { y: 1.54, w: 2 * radius, h: spring + radius - 1.54, rise: radius, steps: 8 }
  punched(k, [0, w], [base, plat], 0, c, [niche], reveal, 0.24, ketton)
  rustication(k, c, w)
  archedOpening(k, c, niche.y, 'niche')
  rect(k, 0, c - 1.5, plat, 9.14, 0, ketton)
  rect(k, c + 1.5, w, plat, 9.14, 0, ketton)
  greatWindow(k, c)
  punched(k, [0, w], [9.14, corniceLevel], 0, c, [high], ketton, 0.24, reveal)
  upperWindow(k, c, high)
  block(k, [0, w], [base, 0.73], [0, 0.065], plinth, 'ft')
  block(k, [0, w], [0.7, 0.83], [0, 0.15], ashlar, 'ftu')
  stringCourses(k, w)
  pediment(k, c, corniceLevel + 0.06, w + 0.26, 1.98, ashlar, 0.41)
  const y = corniceLevel + 0.71
  disc(k, c, y, 0.386, 0.42, reveal, 16)
  ring(k, c, y, 0.422, 0.33, 0.47, pale, 16)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const a = s * (1.05 + i * 0.34)
      k.box(
        c + a / 2,
        y - 0.07 + 0.095 * i,
        0.4,
        Math.abs(a),
        0.082,
        0.075,
        ketton,
        0,
        0,
        s * (0.36 - 0.12 * i)
      )
    }
  }
  k.rod(c, 14.36, -1.1, c, 17.35, -1.1, 0.04, joinery, 6)
}

const plinth = 'portland:#b29e81'

function stringCourses(k: Kit, w: number) {
  block(k, [0, w], [plat - 0.13, plat], [0, 0.15], ashlar, 'ftu')
  sweep(
    k,
    0,
    w,
    [
      [0, 12.05],
      [0.16, 12.17],
      [0.34, 12.24],
      [0.36, 12.5],
      [0, 12.55],
    ],
    ashlar,
    [1, 1]
  )
}

export default {
  id: 'w157556169',
  name: 'Burrough’s Building, Peterhouse',
  view: [90.208, 307.32, 82.947, 311.259, 6.35],
  wall: ketton,
  roof: burroughTile,
  eaves: 13.5,
  roofRise: 1,
  mass(k, site) {
    const p = site.points
    if (p.length !== 6) return false
    wall(k, site, 3, 1, (w, base) => street(k, w, base))
    for (const north of [false, true])
      wall(k, site, north ? 1 : 5, north ? 0 : 3, (w, base) => {
        const n = north ? 5 : 7,
          pitch = w / n
        bays(0, w, n).forEach((c, i) => {
          const door = !north && i === 3,
            y = door ? 0.13 : 1.18
          const lower = { y, w: radius * 2, h: spring + radius - y, rise: radius, steps: 10 }
          const span: [number, number] = [i * pitch, (i + 1) * pitch]
          punched(k, span, [base, plat], 0, c, [lower], north ? burroughBrick : reveal, 0.24, ashlar)
          if (!north) rustication(k, c, pitch)
          archedOpening(k, c, y, door ? 'door' : north && (i === 1 || i === 3) ? 'blind' : 'sash', north)
          punched(
            k,
            span,
            [plat, corniceLevel],
            0,
            c,
            [midFloor, high],
            north ? burroughBrick : ketton,
            0.24,
            reveal
          )
          upperWindow(k, c, midFloor)
          upperWindow(k, c, high)
          if (!north) cap(k, c, i % 2 === 0)
          else if (i === 0) {
            // Iron fixture beside the high window traditionally associated with Gray.
            k.box(c + 0.86, 10.05, 0.13, 0.05, 0.35, 0.28, '#45413d')
          }
          if (!door) block(k, span, [base, 0.73], [0, 0.065], north ? burroughBrick : plinth, 'ft')
        })
        if (north) block(k, [0, w], [plat - 0.12, plat], [0, 0.08], ashlar, 'ftu')
        else {
          stringCourses(k, w)
          // The plinth stops on either side of the central door.
          for (const s of [-1, 1]) {
            block(
              k,
              s === -1 ? [0, w / 2 - radius] : [w / 2 + radius, w],
              [0.7, 0.83],
              [0, 0.15],
              ashlar,
              'ftu'
            )
            block(
              k,
              s === -1 ? [w / 2 - pitch / 2, w / 2 - radius] : [w / 2 + radius, w / 2 + pitch / 2],
              [base, 0.73],
              [0, 0.065],
              plinth,
              'ft'
            )
          }
        }
        balustrade(k, w, !north)
      })
    wall(k, site, 0, 5, (w, base) => rect(k, 0, w, base, corniceLevel, -0.05, burroughBrick))
    const east = mid(p[3], p[1]),
      west = mid(p[0], p[5])
    slope(k, [p[5], p[3]], [east, west], corniceLevel, ridgeLevel, burroughTile)
    slope(k, [p[1], p[0]], [west, east], corniceLevel, ridgeLevel, burroughTile)
    return true
  },
} satisfies BuildingDetail
