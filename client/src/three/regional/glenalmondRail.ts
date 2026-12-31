import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { panel, windowGlass } from '../wallPanel'
import { shelf, wall } from './eddingtonElevations'
import { cap, lights, type ApartmentFace } from './glenalmondParts'
import { pierced, type Opening } from './ironworksParts'
import { sheet, walls } from './placeParts'
import { cyanDeck, indigoDeck, indigoStep } from './places/plans/glenalmond'

// Looking across the busway from Hills Road. Mr Ignavy, 17 April 2022,
// https://www.geograph.org.uk/photo/7171006. EA TL4555, 2022 1 m composite.
// The two decks are at 16.9 and 18.4 m ODN, the flat roofs at 32.2 and
// 30.7 m and the set-back floors at 35.1 and 33.6 m. All draws below
// use heights over the local foundation. Recesses and glazing are estimates.
const buff = 'stock:#fff2c6:#dbb997:0.44'
const render = 'render:#efeee0'
const sideFinish = 'render:#cdcdbf'
const trim = 'metal:#b5b8b4'
const white = 'enamel:#f0efe6'
const shadow = 'metal:#353c3b'
const stairWidth = 6.8

// Separate the surround from the glass to avoid flicker across the tracks.
function surround(k: Kit, x: number, w: number, h: number, edge: number, z: number) {
  for (const dir of [-1, 1]) {
    panel(k, x + (dir * (w - edge)) / 2, h / 2, z, edge, h, white)
    panel(k, x, h / 2 + (dir * (h - edge)) / 2, z, w - 2 * edge, edge, white)
  }
}

// A pair of offset lights and the flush ivory panel between them.
function ribbon(k: Kit, l: number, r: number, bottom: number, top: number, rows: number, margin = 0) {
  const count = Math.round((r - l - margin) / 9.6)
  const bay = (r - l - margin) / count
  const holes: Opening[] = []
  for (let j = 0; j < count; j++) {
    for (let f = 0; f < rows; f++) {
      const stagger = f % 2 ? 0.65 : -0.65
      const offset = (l > 0 ? -stagger : stagger) + l + (j + 0.5) * bay
      const span = bay * 0.64
      const y = bottom + 0.64 + f * 3.04
      const w = 1.49,
        h = 1.36
      holes.push({
        x: offset,
        y,
        w: span + w,
        h,
        plain: true,
        deep: 0.17,
        lining: shadow,
        fill(k, _, h, deep) {
          const p = (span - w) / 2
          panel(k, 0, h / 2, deep, 2 * p, h, render)
          wall(k, -p, 0, -p, deep, 0, h, shadow)
          wall(k, p, deep, p, 0, 0, h, shadow)
          for (const side of [-1, 1]) {
            const x = (side * span) / 2
            const seed = j * 11 + f * 5 + side + Math.round(l * 3)
            surround(k, x, w, h, 0.06, 0)
            windowGlass(k, x, h / 2, 0, w - 0.12, h - 0.12, seed)
            k.box(x + side * 0.27, h / 2, 0.036, 0.07, h, 0.06, white)
            k.box(x, -0.016, deep / 2, w, 0.04, deep + 0.11, trim)
          }
        },
      })
    }
  }
  pierced(k, [l, r], [bottom, top], buff, holes, [[top - 0.096, top, trim]])
}

// Bottom, top and any contrasting corner lights, from the podium upwards.
type Landing = [string, string, string?]
const turquoise: Landing[] = [
  ['#243e33', '#375345'],
  ['#356842', '#498965'],
  ['#276b52', '#338f68'],
  ['#408674', '#4ebbad'],
  ['#589f9e', '#83cfcb'],
  ['#a5bbb9', '#bfcac9'],
]
const emerald: Landing[] = [
  ['#a76a06', '#976103'],
  ['#75420c', '#643e00'],
  ['#784a05', '#6b4606'],
  ['#087c1a', '#0c8e2b'],
  ['#509657', '#8eae7c', '#ae4c67'],
]
const neutral: Landing[] = [
  ['#526061', '#667375'],
  ['#838c86', '#9ca297'],
  ['#59635b', '#616b5b'],
  ['#6a7373', '#767e78'],
  ['#889590', '#a0a49f'],
]

// Each landing has six narrow lights divided just above the handrail.
function stair(k: Kit, w: number, base: number, first: number, h: number, colours: Landing[]) {
  const step = (h - first - 0.26) / colours.length
  const openings = colours.map(
    ([low, high, corner], floor): Opening => ({
      x: 0,
      y: first + floor * step,
      w: Math.min(w - 0.9, 6.55),
      h: step - 0.52,
      plain: true,
      deep: 0.16,
      lining: shadow,
      fill(k, w, h) {
        const pitch = (w - 0.16) / 6
        surround(k, 0, w, h, 0.08, 0.014)
        for (let j = 0; j < 6; j++) {
          const x = (j - 2.5) * pitch
          const upper = corner && j >= 3 ? corner : high
          panel(k, x, h * 0.27 + 0.04, 0.014, pitch, h * 0.54 - 0.08, 'glass:' + low)
          panel(k, x, h * 0.77 - 0.04, 0.014, pitch, h * 0.46 - 0.08, 'glass:' + upper)
          if (j > 0) k.box(x - pitch / 2, h / 2, 0.049, 0.08, h, 0.085, white)
        }
        k.box(0, 0.54 * h, 0.05, w, 0.08, 0.06, white)
      },
    })
  )
  pierced(k, [-w / 2, w / 2], [base, h], render, openings, [[h - 0.09, h, trim]])
}

// The wider roof rooms stand behind the stair heads. Keep the flat roofs
// in the gaps between Cyan's three ranges, visible from both ends.
function upperFloor(k: Kit, w: number, depth: number, bottom: number, top: number) {
  const floor = (width: number) => {
    const n = Math.round(width / 4.7)
    const holes = Array.from(
      { length: n },
      (_, j): Opening => ({
        x: ((j + 0.5) / n - 0.5) * width,
        y: bottom + 0.22,
        w: 2.38,
        h: 1.91,
        plain: true,
        deep: 0.13,
        lining: shadow,
        fill: lights(2),
      })
    )
    pierced(k, [-width / 2, width / 2], [bottom, top], 'render:#d1d1c9', holes, [[top - 0.11, top, trim]])
  }
  floor(w)
  k.at(0, 0, -depth, Math.PI, () => floor(w))
  for (const s of [-1, 1]) k.at((s * w) / 2, 0, -depth / 2, (s * Math.PI) / 2, () => floor(depth))
  shelf(k, 0, top, w, -depth, 0, 'matte:#8a8884')
}

// The mapped projections of Cyan end at the stair fronts. On the other
// two buildings the survey picks up the projections outside the outline.
function projectedStair(k: Kit, x: number, depth: number, bottom: number, roof: number, colours: Landing[]) {
  const w = stairWidth,
    h = 18.65
  k.at(x, 0, depth, 0, () => {
    stair(k, w, bottom, bottom + 0.04, h, colours)
    wall(k, -w / 2, -depth, -w / 2, 0, bottom, h, sideFinish)
    wall(k, w / 2, 0, w / 2, -depth, bottom, h, sideFinish)
    wall(k, w / 2, -depth, -w / 2, -depth, roof, h, render)
    shelf(k, 0, h, w, -depth, 0, render)
    k.box(2.2, h + 0.52, 0.83 - depth, 2.12, 1.08, 1.53, 'metal:#aaaaa6')
  })
}

function guard(k: Kit, w: number, y: number) {
  k.box(0, y + 0.97, -0.21, w, 0.06, 0.06, trim)
  wall(k, -w / 2, -0.21, w / 2, -0.21, y + 0.04, y + 0.94, 'plateGlass:#98b1a2')
  const posts = Math.ceil(w / 2.45)
  for (let j = 0; j <= posts; j++) k.box(w * (j / posts - 0.5), y + 0.48, -0.21, 0.054, 0.98, 0.054, trim)
}

function planter(k: Kit, x: number, y: number, z: number, h: number) {
  k.box(x, y + 0.23, z, 1.42, 0.48, 0.78, 'matte:#635846')
  leafyShrub(k, [x, y + 0.44, z], 1.41, h, foliage('#708444'), { seed: x, cards: 38 })
}

// Open slots with the parking level in shadow and a slim guard on top.
function podium(k: Kit, site: Feature, [name, ring, h]: typeof cyanDeck) {
  sheet(
    k,
    ring.map(([x, z]) => [x, h, z]),
    'grass:#899357'
  )
  walls(
    k,
    site,
    h,
    ({ w }, base, i) => {
      const l = -w / 2,
        r = w / 2
      if (name === 'indigo-step' && i === 1) return
      if (name === 'indigo-deck' && i === 3) base = indigoStep[2]
      const holes: Opening[] = []
      if (i === 0 || i === 1) {
        const n = Math.round(w / 4.55)
        const pitch = w / n
        for (let j = 0; j < n; j++) {
          holes.push({
            x: l + (j + 0.5) * pitch,
            y: 0.27,
            w: pitch - 0.44,
            h: h - 0.81,
            plain: true,
            deep: 0.32,
            lining: 'stock:#c7ac91',
            fill(k, w, h) {
              panel(k, 0, h / 2, 0, w, h, 'matte:#162326')
              for (let j = -3; j <= 3; j++) panel(k, (w * j) / 7, h / 2, 0.13, 0.06, h, 'metal:#62675d')
              for (const y of [0.18, h * 0.85]) k.box(0, y, 0.27, w, 0.064, 0.052, 'metal:#757971')
            },
          })
        }
      }
      if (i !== 2) guard(k, w, h)
      if (i === 0 && name === 'indigo-deck') {
        planter(k, -4.35, h, -2.38, 2.48)
        planter(k, 8.31, h, -1.82, 1.74)
      }
      if (i === 0 && name === 'cyan-deck') {
        planter(k, -6.41, h, -0.91, 0.72)
        planter(k, 17.25, h, -1.6, 0.85)
      }
      pierced(k, [l, r], [base, h], buff, holes, [[h - 0.104, h, 'stone:#bfb6a7']])
    },
    ring
  )
}

const cyanHead = 21.54
export const cyanFront: ApartmentFace = (k, { w, h }, base) => {
  const deck = cyanDeck[2]
  panel(k, 0, (base + deck) / 2, 0, w, deck - base, buff)
  ribbon(k, -w / 2, w / 2, deck, h, 5)
  guard(k, w, h)
}

export const cyanStair: ApartmentFace = (k, { w, h }, base) => {
  stair(k, w, base, 3.03, cyanHead, turquoise)
  k.at(0, 0, -6.5, 0, () => upperFloor(k, 18.65, 8.12, h, 21.08))
  k.box(0.76, 22.06, -1.85, 2.2, 1.1, 2.17, 'metal:#b4b4ac')
}

export const cyanSide: ApartmentFace = (k, { w }, base) => {
  panel(k, 0, (base + cyanHead) / 2, 0, w, cyanHead - base, sideFinish)
}

export const cyanEnd: ApartmentFace = (k, { w, h }, base) => {
  const holes = Array.from(
    { length: 3 },
    (_, j): Opening => ({
      x: 1.78,
      y: 9.75 + j * 3.04,
      w: 0.97,
      h: 1.09,
      plain: true,
      deep: 0.17,
      fill: lights(1),
    })
  )
  pierced(k, [-w / 2, w / 2], [base, h], sideFinish, holes, [[base, 8.78, 'ribbedMetal:#362f26']])
  guard(k, w, h)
  planter(k, -4.36, h, -1.03, 0.44)
  for (let j = 0; j < 3; j++) {
    for (const x of [-4.8, -2.1]) panel(k, x, 10.89 + j * 3.04, 0.03, 0.32, 0.23, 'metal:#a6a39d')
  }
  for (const y of [2.99, 5.84, 8.78]) panel(k, 0, y, 0.025, w, 0.088, shadow)
  for (let x = -w / 2 + 0.2; x < w / 2; x += 0.38) panel(k, x, 5.86, 0.016, 0.067, 5.76, 'metal:#716b5c')
}

export function cyanRoofs(k: Kit, site: Feature, eaves: number) {
  for (const i of [2, 6, 10]) {
    const points = site.points.slice(i - 1, i + 3)
    cap(k, { ...site, points }, cyanHead)
    wall(k, ...points[3], ...points[0], eaves, cyanHead, render)
  }
  podium(k, site, cyanDeck)
}

export const indigoFront: ApartmentFace = (k, { w, h }, base) => {
  const l = -w / 2,
    r = w / 2,
    b = indigoDeck[2]
  panel(k, 0, (base + b) / 2, 0, w, b - base, buff)
  // The south end overhangs the lower terrace by about 2.7 m.
  const end = l - 2.7
  wall(k, end, -8.5, end, 0, b, h, render)
  wall(k, l + 0.1, -8.5, end, -8.5, b, h, render)
  shelf(k, l - 1.35, b, 2.7, 0, -8.5, render)
  shelf(k, l - 1.35, h, 2.7, -8.5, 0, render)
  const core = -0.47,
    right = core + stairWidth / 2
  ribbon(k, end, core - stairWidth / 2, b, h, 4, 3.4)
  ribbon(k, right, r, b, h, 4)
  projectedStair(k, core, 3.6, b, h, emerald)
  k.at((right + r) / 2, 0, 0, 0, () => guard(k, r - right, h))
  planter(k, 10.4, h, -1.26, 1.32)
  planter(k, 11.94, h, -1.28, 1.16)
  k.at(-2.5, 0, -1.65, 0, () => upperFloor(k, 11.35, 7.3, h, 18.52))
}

export const indigoEnd: ApartmentFace = (k, { w, h }, base) => {
  panel(k, 0, (base + h) / 2, 0, w, h - base, render)
  guard(k, w, h)
  for (const x of [-1.11, -0.51, 0.09]) panel(k, x, 15.08, 0.035, 0.21, 0.19, 'metal:#797872')
}

export function indigoParking(k: Kit, site: Feature) {
  podium(k, site, indigoStep)
  podium(k, site, indigoDeck)
}

export const firebrickFront: ApartmentFace = (k, { w, h }, base) => {
  const core = -0.57,
    depth = 2.28
  ribbon(k, -w / 2, core - stairWidth / 2, base, h, 4)
  ribbon(k, core + stairWidth / 2, w / 2, base, h, 4)
  projectedStair(k, core, depth, base, h, neutral)
  shelf(k, core, base, stairWidth, depth, 0, render)
}
