import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { blade, casement, storefront } from './kingStreet'

// https://camra.org.uk/pubs/king-street-brew-house-cambridge-131202
// https://www.kingstbrewhousecambridge.co.uk/
// The new name was in use by November 2025. Keep the historic OSM label searchable.
const green = '#244442'
const gold = '#f7e0a5'
const brass = 'metal:#b49b62'
const iron = 'enamel:#2b3030'

function trough(k: Kit, x: number, i: number, width = 2.87) {
  k.box(x, 3.592, 0.312, width, 0.214, 0.388, green)
  const n = Math.floor(width / 0.5)
  for (let j = -n; j <= n; j++) {
    const u = x + j * 0.25
    const v = 3.739 + 0.073 * Math.sin(i * 3 + j * 5)
    k.ball(u, v, 0.42, 0.22, 0.136, 0.18, j % 2 ? '#44522c' : '#657238')
    if (j % 3) k.ball(u, v + 0.041, 0.565, 0.065, 0.067, 0.064, j % 2 ? '#ac3547' : '#ffddd2')
  }
}

// The shared pub joinery leaves 90 mm between the lining and the plate glass.
// Keep the fittings to either side of the more deeply recessed double doors.
function bar(k: Kit, w: number, entrance: number, label?: string) {
  storefront(k, w, { paint: green, room: '#453932', pub: true, serif: true, ink: gold, entrance, label })
  const door = (entrance - 0.5) * w
  for (const side of [-1, 1]) {
    const start = door + side * 0.815
    const span = w / 2 - side * start
    const count = Math.max(1, Math.round(span / 1.48))
    const pitch = span / count
    const mid = start + (side * span) / 2
    k.box(mid, 2.48, 0.062, span, 0.45, 0.024, '#2c2622')
    k.box(mid, 0.986, 0.071, span - 0.1, 0.35, 0.04, side < 0 ? '#855235' : '#365046')
    for (let i = 0; i < count; i++) {
      const x = start + side * (i + 0.5) * pitch
      const lamp = x + side * pitch * (i % 2 ? 0.18 : -0.15)
      const y = 1.93 + (i % 3) * 0.071
      k.box(lamp, (2.68 + y) / 2, 0.101, 0.015, 2.68 - y, 0.013, iron)
      k.box(lamp, y, 0.1, 0.207, 0.063, 0.063, brass)
      k.ball(lamp, y - 0.05, 0.1, 0.054, 0.06, 0.03, 'light:#ffcb80')
      if (pitch < 0.8) continue
      k.box(x, 1.03, 0.113, 0.79, 0.065, 0.035, '#a37449')
      k.box(x, 0.93, 0.109, 0.082, 0.17, 0.031, iron)
      if (i % 3 === 1) {
        k.box(x, 1.35, 0.075, 0.96, 0.043, 0.046, '#986a43')
        for (let j = -2; j <= 2; j++) {
          const u = x + j * 0.145
          const tint = j % 2 ? '#885328' : '#4c613e'
          k.box(u, 1.467, 0.075, 0.085, 0.19, 0.043, tint)
          k.box(u, 1.591, 0.075, 0.038, 0.06, 0.035, tint)
        }
      } else {
        const u = x + side * (i % 2 ? -0.24 : 0.19)
        k.box(u, 1.575, 0.063, 0.44, 0.495, 0.03, '#251e1c')
        k.box(u, 1.575, 0.081, 0.37, 0.43, 0.012, '#ceb991')
        k.box(u, 1.575, 0.089, 0.29, 0.35, 0.01, i % 2 ? '#594838' : '#78624b')
      }
    }
  }
}

// Malcolm Street, looking east. The 2021 view (Geograph 7017908) shows
// one high strip of four lights around a pale central panel.
function malcolm(k: Kit, w: number, h: number) {
  const left = -w / 2
  k.box(0, h - 0.12, 0.035, w, 0.24, 0.082, '#494139')
  k.box(0, h - 0.24, 0.052, w, 0.039, 0.137, 'metal:#c4c6c5')
  const white = '#e6e8e4'
  const cx = left + 3.05
  const cy = h - 1.52
  k.box(cx, cy, 0.023, 4.58, 1.037, 0.057, '#413933')
  for (let i = -2; i <= 2; i++) {
    const x = cx + i * 0.89
    k.box(x, cy, 0.067, 0.88, 0.87, 0.024, i === 0 ? '#c1c8cb' : 'glass:#31404c')
    k.box(x - 0.445, cy, 0.095, 0.073, 0.914, 0.079, white)
  }
  k.box(cx + 2.225, cy, 0.095, 0.073, 0.914, 0.079, white)
  for (const s of [-1, 1]) k.box(cx, cy + s * 0.426, 0.102, 4.52, 0.077, 0.082, white)
  k.box(cx, cy - 0.487, 0.1, 4.57, 0.046, 0.201, 'enamel:#c0c1bd')

  // Suspended blade and the smaller framed menu case to its north.
  const post = left + 4.56
  k.box(post, 5.035, 0.65, 0.069, 0.071, 1.31, iron)
  k.rod(post, 5.33, 0, post, 5.035, 0.73, 0.023, iron)
  for (const z of [0.36, 1.07]) k.box(post, 4.944, z, 0.029, 0.154, 0.029, iron)
  k.box(post, 4.217, 0.72, 0.104, 1.32, 0.957, green)
  for (const s of [-1, 1]) {
    const angle = (s * Math.PI) / 2
    const x = post + s * 0.057
    k.sign(x, 4.431, 0.72, 0.9, 0.22, 'KING STREET', 'transparent', gold, angle, { weight: 600 })
    k.sign(x, 4.155, 0.72, 0.9, 0.31, 'BREW HOUSE', 'transparent', '#f1e9d7', angle, { weight: 700 })
    k.box(post, 4.217 + s * 0.626, 0.72, 0.117, 0.073, 0.986, iron)
  }
  const board = left + 2.22
  k.box(board, 1.47, 0.059, 0.94, 1.29, 0.121, iron)
  k.box(board, 2.123, 0.102, 1.12, 0.084, 0.215, iron)
  k.sign(board, 1.866, 0.126, 0.755, 0.231, 'MENU', 'transparent', gold, 0, { tracking: 0.1 })
  for (let i = 0; i < 6; i++)
    k.box(board, 1.625 - i * 0.12, 0.124, i % 2 ? 0.52 : 0.704, 0.028, 0.012, '#b6b2a2')
  k.box(left + 5.98, 6.41, 0.072, 0.293, 0.42, 0.158, iron)
  k.box(left + 5.98, 6.41, 0.157, 0.205, 0.313, 0.035, '#c2cbd0')

  // Shorten only the glazed run. Retain the door's position on the full wall.
  const blank = 5.33
  const width = w - blank
  k.at(blank / 2, 0, 0, 0, () => {
    bar(k, width, (0.64 * w - blank) / width)
    for (const side of [-1, 1]) trough(k, (side * width) / 4, side, width / 2 - 0.05)
  })
}

export default {
  id: 'w93900090',
  name: 'King Street Brew House',
  aliases: ['The Cambridge Brew House', 'King Street Brewhouse', '1 King Street'],
  view: [324, -372, 327, -379.2, 3.2],
  wall: 'stock:#c9b69a',
  facade(k, { w, h, yaw }) {
    if (Math.sin(yaw) < -0.94 && w > 9) {
      malcolm(k, w, h)
      return true
    }
    if (Math.cos(yaw) <= 0.94) return false
    const bays = 5
    k.box(0, h - 0.145, 0.066, w, 0.238, 0.19, 'portland:#d9cdb5')
    for (let i = 0; i < bays; i++) {
      const x = w * ((i + 0.5) / bays - 0.5)
      for (const y of [5.04, 6.986]) casement(k, x, y, 2.55, 0.927, '#eae2cd', 4)
      trough(k, x, i)
    }
    bar(k, w, 0.356, 'KING STREET BREW HOUSE')
    blade(k, -w / 2 + 0.48, 'BREW', green, gold)
    for (const x of [-w * 0.421, -w * 0.135, w * 0.156, w * 0.434]) {
      k.rod(x, 3.443, 0.215, x, 3.561, 0.69, 0.023, brass)
      k.cyl(x, 3.492, 0.696, 0.063, 0.154, 0.137, green, 10)
      k.cyl(x, 3.428, 0.696, 0.154, 0.154, 0.029, gold, 10)
    }
    return true
  },
} satisfies BuildingDetail
