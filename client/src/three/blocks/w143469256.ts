import { Mesh, MeshStandardMaterial, PlaneGeometry } from 'three'
import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { paintedSheet, type Kit } from '../kit'
import { deck, opening, sliders } from '../regional/accordiaParts'
import { archBricks } from '../regional/catharineParts'
import { downpipe, pierced, type Opening } from '../regional/ironworksParts'
import { millRoom, millWindows } from '../regional/millworksInterior'
import { threshold, walls } from '../regional/placeParts'
import { hip, mix, sash } from '../regional/shaftesburyVillas'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'

// Newnham Mill. The 1972 listing describes the sack hoist in the west
// gable, long ridge vent and three windows with glazing bars.
// https://historicengland.org.uk/listing/the-list/list-entry/1331867
// The rear wing and the western steps in the wall follow OSM. EA 2022
// gives eaves and ridge. Estimate the glazing and sign from the recent
// elevations. The hoist dimensions and projection remain approximate.
const gault = 'stock:#cfcabe',
  slate = 'slate:#69727b',
  chalk = 'matte:#e3e2db'
// Stephen McKay, 27 May 2012, https://www.geograph.org.uk/photo/2972277
// The lowest pale strip meets the door head. The other two cross the
// sashes. Estimate the heights in whole courses of the shared stock.
const millStock = 'stock:#d9f8ff:#98a098:0.68'
const buff = 'stock:#e1ffff:#adbdb8:0.31'
const courses = [
  [30 / 13, 36 / 13, buff],
  [50 / 13, 56 / 13, buff],
  [76 / 13, 82 / 13, buff],
] as const
const red = 'stock:#e39280:#98a098:0.56'
const grey = 'stock:#a3becb:#98a098:0.61'
const iron = 'metal:#40494b',
  h = 7.4,
  ridge = 12

// Scattered red and grey faces in the mixed courses. The stock UVs run
// six stretcher/header pairs per 2 m, starting on source row 25.
function millBricks(k: Kit, width: number, openings: Opening[]) {
  const random = rng(143469256)
  const pairs = Math.ceil((width * 3) / 2)
  for (let row = 1; row < 13 * (h - 0.2); row++) {
    const y = (row + 0.5) / 13
    if (courses.some(([low, high]) => y > low && y < high)) continue
    for (let i = -pairs; i <= pairs; i++) {
      const pick = random()
      if (pick > 0.09) continue
      const header = random() < 0.5
      const w = header ? 1 / 9 : 2 / 9
      const x = i / 3 - (row % 2 ? 0 : 1 / 6) + (header ? 5 / 18 : 1 / 9)
      if (Math.abs(x) + w / 2 > width / 2 - 0.03) continue
      if (
        openings.some((o) => Math.abs(x - o.x) < (w + o.w) / 2 + 0.15 && y > o.y - 0.17 && y < o.y + o.h + 0.26)
      )
        continue
      panel(k, x, y, 0.012, w, 1 / 13, pick < 0.05 ? red : grey)
    }
  }
}

// Bidwells, Newnham Mill (September 2025), pp. 1–2. The vertical
// board is over the first ground-floor window, well clear of the door.
function nameboard(k: Kit, x: number) {
  const { map, onBeforeRender } = paintedSheet(108, 648, (ctx) => {
    ctx.fillStyle = '#30343a'
    ctx.fillRect(0, 0, 108, 648)
    ctx.font = 'bold 55px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    for (const [i, letter] of [...'MILLWORKS'].entries()) {
      ctx.fillStyle = '#14191c'
      ctx.fillText(letter, 57, i * 71 + 48)
      ctx.fillStyle = '#cc9364'
      ctx.fillText(letter, 52, i * 71 + 43)
    }
  })
  const material = new MeshStandardMaterial({ map, roughness: 0.69 })
  material.onBeforeRender = onBeforeRender
  const board = new Mesh(new PlaneGeometry(0.728, 4.36), material)
  board.position.set(x, 4.483, 0.174)
  k.box(x, 4.483, 0.094, 0.741, 4.38, 0.149, iron)
  k.mountSign(board)
}

function menu(k: Kit, x: number) {
  k.box(x, 1.119, 0.055, 0.52, 0.793, 0.097, 'board:#7c3f32')
  panel(k, x, 1.119, 0.11, 0.427, 0.681, '#e6decf')
  for (const s of [-1, 1])
    for (let i = 0; i < 8; i++)
      panel(k, x + 0.095 * s, 1.333 - 0.061 * i, 0.114, i % 4 ? 0.146 : 0.11, i % 4 ? 0.009 : 0.026, '#786650')
}

function serviceDoor(k: Kit, w: number, height: number) {
  const wood = 'board:#5e6062'
  k.box(0, height / 2, 0, w, height, 0.08, wood)
  for (let i = -2; i <= 2; i++)
    k.box((i * w) / 5, height / 2, 0.045, w / 5 - 0.014, height - 0.093, 0.014, 'board:#6e7172')
  panel(k, 0, 1.01, 0.057, 0.34, 0.105, '#aaa9a0')
  k.rod(0.388, 0.894, 0.074, 0.388, 1.204, 0.074, 0.016, iron, 6)
}

function vent(k: Kit, x: number, y: number, width: number, height: number) {
  k.box(x, y, 0.044, width, height, 0.08, 'metal:#88847b')
  panel(k, x, y, 0.087, width - 0.055, height - 0.055, iron)
  const rows = Math.floor(height / 0.079)
  for (let i = 1; i < rows; i++)
    panel(k, x, y + height * (i / rows - 0.5), 0.096, width - 0.056, 0.026, 'metal:#c2bfb5')
}

// One shallow segment over each opening. The old mill has nearly
// flat soffits, so keep a rectangular operating sash inside the arch.
function heads(k: Kit, cuts: Opening[]) {
  k.at(0, 0, 0.014, 0, () => {
    for (const { x, y, w, h, deep = 0.155 } of cuts) {
      const cap = { x, w: w + 0.077, low: y, top: y + h + 0.077, deep }
      archBricks(k, cap, 0.074, { tint: millStock, gain: 1, scale: 1 }, 0.161, '#85837a')
    }
  })
}

function pitFace(k: Kit, w: number, entry: number, service: number) {
  const a = -w / 2
  const cuts = millWindows(k, w, true, entry)
  cuts.push(
    opening(a + 13.06, service, 1.062, 1.91 - service, serviceDoor, 0.19, grey),
    sash(k, a + 14.42, 0.397, 1.093, 1.433, false, 3, grey)
  )
  for (const x of [5.76, 8.68, 11.48]) {
    cuts.push(sash(k, a + x, 3.13, 1.129, 1.47, false, 3, grey))
    cuts.push(sash(k, a + x, 5.694, 1.129, 1.334, false, 3, grey))
  }
  nameboard(k, a + 2.66)
  menu(k, a + 7.104)
  k.rod(a + 8.68, 2.151, 0.011, a + 8.68, 2.151, 0.249, 0.023, iron, 6)
  k.box(a + 8.68, 2.105, 0.231, 0.138, 0.082, 0.111, 'light:#ffd686')
  k.box(a + 8.68, 2.15, 0.231, 0.184, 0.044, 0.172, iron)
  downpipe(k, a + 12.271, service - 0.068, h - 0.15, iron)
  k.rod(a + 15.62, h, -0.185, a + 15.62, h + 0.74, -0.185, 0.122, iron, 9)
  k.rod(a + 15.62, h + 0.72, -0.185, a + 15.62, h + 0.79, -0.185, 0.209, iron, 9)
  return cuts
}

// The east gable has a pair of high sashes. The larger paired ground
// sash looks into the dining room beside the waterwheel.
function eastFace(k: Kit, w: number) {
  const cuts = millWindows(k, w, false, 0)
  for (const station of [7.74, 10.56]) cuts.push(sash(k, station - w / 2, 3.188, 1.165, 1.466, false, 3, grey))
  menu(k, 11.427 - w / 2)
  for (let i = 1; i <= 24; i++) {
    const fraction = i / 25
    panel(k, 0, h + (ridge - h) * fraction, 0.019, w * (1 - fraction), 0.018, 'matte:#b2b2af')
  }
  return cuts
}

function westFace(k: Kit, w: number) {
  const x = 2.513 - w / 2
  vent(k, x, 4.995, 1.116, 0.484)
  vent(k, 0.825 - w / 2, 4.105, 0.343, 0.397)
  vent(k, 0.864 - w / 2, 0.17, 0.508, 0.72)
  vent(k, x, 0.253, 0.896, 0.813)
  return [sash(k, x, 3.052, 1.036, 1.475, false, 3, grey), sash(k, x, 5.693, 1.036, 1.33, false, 3, grey)]
}

const model: BuildingDetail = {
  id: 'w143469256',
  name: 'Millworks',
  aliases: ['Newnham Mill', 'The Watermill'],
  view: [-241.8, 527.5, -232.4, 535.9, 4.1],
  eaves: h,
  roofRise: ridge - h,
  wall: gault,
  roof: slate,
  mass(k, site) {
    const p = site.points
    const back: Vec2 = [-240, 547]
    deck(k, p, h - 0.02, slate)
    hip(k, [p[10], p[11], back, p[9]], h, ridge, slate, 0, 0, chalk)
    hip(k, [p[3], [-238.3, 559.5], p[7], p[8]], h, 10.5, slate, 0, 0, gault)
    // The plan ends with a shorter return at the wheel side.
    hip(k, [p[4], p[5], p[6], [-238.3, 559.5]], h, 8.85, slate, 0, 0, gault)
    const from = mix(p[11], back, 0.5),
      to = mix(p[10], p[9], 0.5)
    k.at(from[0], 0, from[1], -Math.atan2(to[1] - from[1], to[0] - from[0]), () => {
      k.box(8.23, 11.98, 0, 12.9, 0.77, 1.02, iron)
      for (const s of [-1, 1])
        for (let j = 0; j < 3; j++)
          k.box(8.23, 12.02 + j * 0.122, s * 0.535, 13.03, 0.054, 0.084, 'metal:#85898a')
      k.box(8.23, 12.4, 0, 13.34, 0.11, 1.34, slate)
      // Cantilevered weatherboard housing, including the hatch underneath.
      k.box(-0.44, 8.77, 0, 2.56, 3.08, 2.36, chalk)
      k.box(-0.79, 7.202, 0, 1.74, 0.072, 1.82, 'matte:#433b32')
      for (const s of [-1, 1]) {
        for (let j = 1; j < 18; j++) panel(k, -0.45, 7.23 + j * 0.17, s * 1.185, 2.55, 0.022, 'matte:#b9bab6')
        k.rod(-0.12, 6.12, s * 0.94, -1.44, 7.22, s * 0.94, 0.072, iron, 5)
      }
      k.at(-1.727, 0, 0, -Math.PI / 2, () => {
        for (let j = 1; j < 18; j++) panel(k, 0, 7.23 + j * 0.17, 0, 2.35, 0.022, 'matte:#b9bab6')
        k.box(0, 8.73, 0.026, 1.45, 2.04, 0.065, iron)
        for (let j = 0; j < 8; j++) panel(k, (j - 3.5) * 0.174, 8.75, 0.063, 0.158, 1.94, chalk)
        for (const s of [-1, 1]) k.box(0, 8.74 + s * 0.68, 0.079, 1.51, 0.09, 0.05, iron)
      })
      hip(
        k,
        [
          [-1.88, 1.32],
          [0.86, 1.32],
          [0.86, -1.32],
          [-1.88, -1.32],
        ],
        10.31,
        11.52,
        slate,
        0,
        0,
        chalk
      )
    })
    const bays = [0, 1, 0, 4, 2, 0, 1, 4, 2, 0, 0, 0, 0, 0]
    walls(k, site, h, (face, base, i) => {
      const { w } = face,
        n = bays[i],
        cuts: Opening[] = []
      if (i === 9) cuts.push(...eastFace(k, w))
      if (i === 10) {
        const foot = (station: number) => threshold(k, site, face, station - w / 2) + 0.027
        cuts.push(...pitFace(k, w, foot(8.68), foot(13.06)))
      }
      if (i === 11) cuts.push(...westFace(k, w))
      for (let j = 0; j < n; j++) {
        const x = (w / n) * (j + 0.5 - n / 2)
        for (let floor = 0; floor < 3; floor++) {
          if (!floor && i === 1) {
            vent(k, x, 1.714, 1.885, 0.468)
          } else if (!floor && i === 3 && j === 0) {
            const foot = threshold(k, site, face, x) + 0.027
            cuts.push(opening(x, foot, 2.11, 2.36 - foot, sliders(2, 0, true), 0.34, iron))
            for (const side of [-1, 1]) k.box(x + side * 0.118, 1.1, -0.25, 0.031, 0.73, 0.06, 'metal:#c5ab79')
          } else if (!floor && (i === 3 || i === 7 || i === 4)) {
            cuts.push(opening(x, 0.31, 2.14, 1.92, sliders(3, 0, true), 0.185, iron))
          } else {
            cuts.push(
              sash(k, x, [0.65, 3.12, 5.75][floor], 1.1, [1.55, 1.54, 1.22][floor], false, i === 1 ? 3 : 1)
            )
          }
        }
      }
      if (i === 9 || i === 10) heads(k, cuts)
      if (i === 10) {
        pierced(k, [-w / 2, w / 2], [base, h], millStock, cuts, courses)
        millBricks(k, w, cuts)
      } else pierced(k, [-w / 2, w / 2], [base, h], i === 9 || i === 11 ? millStock : gault, cuts)
      if (w > 2.4) {
        k.box(0, h - 0.084, 0.069, w, 0.151, 0.174, iron)
        if (w > 7 && i !== 9 && i !== 10) k.box(w / 2 - 0.18, h / 2, 0.077, 0.106, h, 0.125, iron)
      }
    })
    millRoom(k, p)
    return true
  },
}
export default model
