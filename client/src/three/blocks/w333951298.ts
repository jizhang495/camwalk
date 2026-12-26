import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck, opening } from '../regional/accordiaParts'
import { door, pierced, type Opening } from '../regional/ironworksParts'
import { walls } from '../regional/placeParts'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'

// The C3 Centre, Brooks Road. December 2016 Kawneer case study, p. 2,
// on the three storeys, faceted glulam structure, aluminium screens and
// salvaged cross. Architect's photos show the projecting eaves and lobby.
// https://www.kawneer.co.uk/kawneer_files/projects/76.%20C3%20Cambridge%20Community%20Church/cambridge_community_church_case_study.pdf#page=2
// https://www.bcr-infinityarchitects.co.uk/projects/c3-cambridge-community-church
// https://www.sarahgallowayglass.com/c3-church-cambridge-illuminated-art
// Four plain colour fields suggest the seasonal art above the doors.
// The outside arc follows the mapped facets. EA gives 7.6 / 11.3 m.
// Estimate the upper setback, glazing divisions, entrances and service side.
const brick = 'stock:#d0af92'
const aluminium = 'metal:#3e474e'
const fascia = 'metal:#495968'
const sedum = '#788061'
const beam = '#b78450'
const eaves = 7.6
const ridge = 11.3

// Deep frame with individual reflection panels behind the pressed caps.
// At a doorway the two centre panes reach the sill and have pull bars.
function curtain(count: number, entry = false): NonNullable<Opening['fill']> {
  return (k, w, h) => {
    const pitch = w / count
    panel(k, 0, h / 2, 0, w, h, aluminium)
    for (let i = 0; i < count; i++) {
      const x = (i + 0.5) * pitch - w / 2
      const leaf = entry && Math.abs(x) < pitch
      const bands = [0, 2.35, 3.45, h - 0.72, h]
      for (let j = 1; j < bands.length; j++) {
        const a = bands[j - 1],
          b = bands[j]
        const glass = j === 1 ? 'glass:#394c55' : j === 3 ? 'glass:#60727c' : 'glass:#4b606a'
        panel(k, x, (a + b) / 2, 0.014, pitch - 0.062, b - a - 0.079, glass)
      }
      if (leaf) {
        panel(k, x, 0.11, 0.038, pitch - 0.04, 0.2, aluminium)
        k.box(Math.sign(x) * 0.13, 1.12, 0.105, 0.039, 0.82, 0.05, 'metal:#cfcebd')
        for (const y of [0.77, 1.47]) k.box(Math.sign(x) * 0.13, y, 0.067, 0.035, 0.034, 0.081, aluminium)
      }
      for (const y of [1, 1.48]) panel(k, x, y, 0.026, pitch - 0.15, 0.045, '#c1cac4')
      if (i) k.box(x - pitch / 2, h / 2, 0.034, 0.062, h, 0.091, aluminium)
    }
    for (const y of [2.35, 3.45, h - 0.72]) k.box(0, y, 0.035, w, 0.074, 0.096, aluminium)
  }
}

function entrance(k: Kit, w: number) {
  // The hanging colours sit in front of the glazed lobby. Keep the
  // stone identification panel on the pier, clear of the approach.
  const colours = ['#a73730', '#dab138', '#58916d', '#367da8']
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * w * 0.205
    k.box(x, 4.97, -0.155, w * 0.146, 2.36, 0.065, aluminium)
    panel(k, x, 4.97, -0.115, w * 0.146 - 0.06, 2.29, colours[i])
    panel(k, x, 4.97, -0.108, 0.025, 2.29, '#d5c1a4')
    for (const dx of [-0.4, 0.4]) panel(k, x + dx, 6.55, -0.15, 0.024, 0.81, aluminium)
  }
  k.box(w / 2 - 0.35, 1.52, 0.04, 0.64, 1.18, 0.1, 'stone:#cdbfaf')
  k.sign(w / 2 - 0.35, 1.57, 0.099, 0.5, 0.37, 'C3', 'transparent', '#384448')
}

// Recessed strips arranged about the arc. Timber fins follow the
// local wall plane, including the short projecting bay by the junction.
function arcade(k: Kit, w: number, base: number, i: number) {
  const entry = i === 10 || i === 3
  const foot = entry ? 0 : 0.25
  const wide = w - (entry ? 1.5 : 0.85)
  const count = entry ? (i === 10 ? 6 : 8) : Math.max(3, Math.round(wide / 1.26))
  pierced(k, [-w / 2, w / 2], [base, eaves], brick, [
    opening(0, foot, wide, 6.93 - foot, curtain(count, entry), entry ? 0.43 : 0.21, aluminium),
  ])
  if (i === 10) entrance(k, w)
  const canopy = entry ? 1.56 : 0.6
  k.box(0, 7.15, canopy / 2 - 0.035, w + 0.16, 0.22, canopy + 0.15, beam)
  k.box(0, 7.45, canopy / 2 - 0.055, w + 0.22, 0.38, canopy + 0.27, fascia)
  if (entry) return
  // Groups of narrow vertical blades alternate with open glazing runs.
  const blades = i >= 13 && i <= 15 ? 4 : 3
  for (let n = 0; n < blades; n++) {
    const x = -wide / 2 + 0.13 + n * 0.215
    k.box(x, 3.6, 0.008, 0.094, 6.86, 0.32, n % 2 ? '#9d6e46' : beam)
  }
  k.box(w / 2 - 0.23, 3.62, 0.046, 0.17, 6.87, 0.21, beam)
  if (i === 14) {
    for (const y of [3.1, 5.75]) k.box(0.5, y, -0.06, 0.065, 0.065, 0.31, aluminium)
    k.box(0.5, 4.36, 0.136, 0.16, 3.5, 0.16, 'metal:#dbd5bf')
    k.box(0.5, 5.11, 0.145, 1.94, 0.16, 0.16, 'metal:#dbd5bf')
  }
}

// The quieter returns have punched openings. Retain a physical reveal
// and sill but combine the small fixed frames behind each pair of lights.
const casements: NonNullable<Opening['fill']> = (k, w, h, deep) => {
  panel(k, 0, h / 2, 0, w, h, aluminium)
  for (const s of [-1, 1]) {
    const x = s * (w / 4 - 0.014)
    panel(k, x, (h - 0.44) / 2, 0.018, w / 2 - 0.092, h - 0.56, 'glass:#465565')
    panel(k, x, h - 0.25, 0.018, w / 2 - 0.092, 0.38, 'glass:#63737b')
  }
  k.box(0, -0.012, deep / 2, w, 0.046, deep + 0.078, aluminium)
}

function returns(k: Kit, w: number, base: number, i: number) {
  const openings: Opening[] = []
  const service = i === 7 || i === 23 || i === 26
  const bays = Math.floor(w / 2.75)
  if (i !== 12 && i !== 16) {
    for (let j = 0; j < bays; j++) {
      const x = w * ((j + 0.5) / bays - 0.5)
      if (service && j === 0) openings.push(opening(x, 0, 1.22, 2.32, door('#586570', aluminium)))
      else if (i !== 7 && (!service || j % 2 === 0))
        openings.push(opening(x, 0.95, 1.74, 1.52, casements, 0.16))
      if (i !== 7 || j % 3 === 1) openings.push(opening(x, 4.36, 1.7, 1.68, casements, 0.16))
    }
  }
  pierced(k, [-w / 2, w / 2], [base, eaves], brick, openings)
  k.box(0, 7.46, -0.03, w + 0.03, 0.32, 0.24, fascia)
}

const model: BuildingDetail = {
  id: 'w333951298',
  name: 'The C3 Church',
  aliases: ['The C3 Centre', 'Cambridge Community Church'],
  view: [2728.5, 410.2, 2722.85, 406.5, 3.85],
  eaves,
  roofRise: ridge - eaves,
  wall: brick,
  roof: sedum,
  mass(k, site) {
    walls(k, site, eaves, ({ w }, base, i) => {
      if (i === 3 || (i >= 8 && i <= 20 && i !== 12 && i !== 16)) arcade(k, w, base, i)
      else returns(k, w, base, i)
    })
    deck(k, site.points, eaves, sedum)
    // Fan-shaped upper volume. Keep its inner edge inside the deep
    // cut-out on the west and its outer edge behind the lower eaves.
    const upper: Vec2[] = [
      [2706, 411.5],
      [2712.7, 415.3],
      [2716.1, 406.7],
      [2716.7, 397.6],
      [2715.3, 388.4],
      [2712.6, 380.8],
      [2708.5, 374],
      [2703, 368.7],
      [2697.9, 373.1],
      [2703.7, 377.5],
      [2693.5, 388.1],
      [2695.4, 395.4],
      [2706, 396.3],
    ]
    walls(
      k,
      site,
      ridge,
      ({ w }, _, i) => {
        panel(k, 0, (eaves + ridge) / 2, 0, w, ridge - eaves, fascia)
        if (i > 0 && i < 7) {
          const n = Math.round(w / 1.45)
          for (let j = 0; j < n; j++)
            panel(k, ((j + 0.5) / n - 0.5) * w, 9.32, 0.02, w / n - 0.095, 2.24, 'glass:#586f7c')
          k.box(0, 8.12, 0.014, w, 0.16, 0.18, beam)
        }
        k.box(0, ridge - 0.16, -0.04, w + 0.1, 0.4, 0.62, 'metal:#354855')
      },
      upper
    )
    deck(k, upper, ridge, sedum)
    return true
  },
}
export default model
