import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { cap, lights } from '../glenalmondParts'
import { pierced, type Opening } from '../ironworksParts'
import { sheet, walls, threshold, type P3 } from '../placeParts'
import type { Place } from '../placePainters'
import { panel as arched, voussoirs } from '../stationVillaParts'

// Three offices in order south from Brooklands Avenue, on the west of
// Hills Road. Planning Committee, 6 April 2011, 10/1181/FUL, §§1–2, 8.8–11.
// https://democracy.cambridge.gov.uk/documents/g367/Public%20reports%20pack%2006th-Apr-2011%2009.30%20Planning.pdf?T=10#page=17
// Red brick at City House, buff brick above parking at Unex, tile and
// glazed upper floor at Academy. The arched windows on the road side:
// https://www.bidwells.co.uk/properties/unex-house-132-134-hills-road/346102/
// EA 11 Dec 2019 fits except City House, where the height is inferred
// from four mapped levels. Aperture spacing, stair heads, deck finish,
// grilles and terrace depth are estimates. No tenant attribution.

const grey = 'metal:#707a7c'
const bronze = 'metal:#5c5046'

function city(k: Kit, site: Feature) {
  const top = 15.6
  cap(k, site, top)
  for (const ring of [site.points, ...(site.holes ?? [])]) {
    const inner = ring !== site.points
    walls(
      k,
      site,
      top,
      (face, base, i) => {
        const { w } = face
        const n = w < 4 ? 0 : Math.round(w / (inner ? 4.6 : 3.65))
        const q = w / (n || 1)
        const doors = !inner && [12, 23].includes(i)
        const holes: Opening[] = []
        for (let f = 0; f < 4; f++) {
          for (let j = 0; j < n; j++) {
            const x = (j + (1 - n) / 2) * q
            const lobby = doors && f === 0
            const y = lobby ? threshold(k, site, face, x) + 0.035 : 3.8 * f + 0.91
            const h = 3.8 * f + 3.08 - y
            if (h > 0.25)
              holes.push({
                x,
                y,
                w: q * 0.73,
                h,
                deep: lobby ? 0.54 : 0.21,
                fill: lights(lobby ? 2 : 3, lobby, (j + 2 * f + i) % 7 === 1),
              })
          }
          panel(k, 0, 3.8 * f + 3.53, 0.013, w, 0.11, 'stone:#d7c1a9')
        }
        pierced(k, [-w / 2, w / 2], [base, top], 'brick:#ac6451', holes)
        if (doors) k.box(0, 3.39, 0.66, w, 0.15, 1.45, bronze)
        panel(k, 0, top - 0.15, 0.016, w, 0.3, bronze)
      },
      ring
    )
  }
  // Two light wells flank the core at the narrow waist.
  k.box(1102, 16.33, 1371.9, 13.2, 1.53, 5.8, grey, 0, 0.16)
}

function grille(k: Kit, w: number, base: number, top: number) {
  panel(k, 0, (base + top) / 2, 0, w, top - base, 'metal:#41474a')
  for (let y = base + 0.1; y < top; y += 0.3) panel(k, 0, y, 0.024, w, 0.063, grey)
  const n = Math.max(1, Math.round(w / 5))
  for (let j = 0; j < n; j++)
    k.box((j / n - 0.5) * w + 0.14, (base + top) / 2, 0.04, 0.28, top - base, 0.17, 'stone:#b0aaa3')
}

function unexArch(k: Kit, x: number, wide: number, h: number) {
  const opening = { x, y: 11.02, w: wide, h, head: 'round' as const }
  arched(k, opening, 0.018, 'glass:#56636b')
  voussoirs(k, opening, [0.21, 'stock:#ded0ac'])
  const bar = h - 0.22
  for (const s of [-1, 1]) panel(k, x + (s * wide) / 6, 11.045 + bar / 2, 0.04, 0.07, bar, bronze)
  const rail = h * 0.52
  const rise = Math.max(0, rail - (h - wide / 2))
  panel(k, x, 11.02 + rail, 0.044, Math.sqrt(wide ** 2 - 4 * rise ** 2), 0.09, bronze)
  k.box(x, 10.96, 0.035, wide + 0.23, 0.12, 0.21, 'stone:#d6c5a3')
}

// A parking deck behind a deep brick reveal. Keep the guard and the
// shadow at the back inside the footprint, clear of the driveway.
function deckSlot(w: number, y: number): Opening {
  return {
    x: 0,
    y,
    w,
    h: 1.35,
    deep: 0.62,
    fill(k, w, h, deep) {
      panel(k, 0, h / 2, 0, w, h, '#292627')
      k.box(0, 0.34, deep - 0.12, w, 0.065, 0.065, bronze)
      k.box(0, 0.17, deep - 0.12, 0.06, 0.34, 0.06, bronze)
    },
  }
}

function unex(k: Kit, site: Feature) {
  const eaves = 13.8
  const brick = 'stock:#fff1cd:#c6b48e:0.72'
  const slate = 'slate:#949da3'
  // Only one height was recovered. Fit the photographed cross-gables
  // under it and close the three north slopes back onto the unseen deck.
  function northRoof(w: number, gables: boolean) {
    const ridge = gables ? 15.1 : 14.85
    const depth = gables ? 2.3 : 1.6
    const centre = gables ? w * 0.31 : w / 2 - 1.5
    const verge = gables ? 1.84 : 0
    const front = (x: number): P3 => [x, eaves, 0]
    const peak = (s: number): P3 => [s * centre, ridge, -depth]
    const back = (s: number): P3 => [s * (w / 2 - 0.1), eaves, -2 * depth]
    const gap = gables ? centre - verge : w / 2
    sheet(k, [front(-gap), front(gap), peak(1), peak(-1)], slate)
    sheet(k, [back(1), back(-1), peak(-1), peak(1)], slate)
    for (const s of [-1, 1]) {
      const corner = front((s * w) / 2)
      sheet(k, s > 0 ? [corner, back(s), peak(s)] : [back(s), corner, peak(s)], slate)
      if (!gables) continue
      const x = s * centre
      const tip: P3 = [x, ridge, 0]
      const outside = front(x + s * verge)
      sheet(k, s > 0 ? [outside, corner, peak(s)] : [corner, outside, peak(s)], slate)
      // Each valley meets the main ridge directly behind an arch.
      sheet(k, [tip, peak(s), front(x - verge)], slate)
      sheet(k, [peak(s), tip, front(x + verge)], slate)
      const inner = verge * (1 - 0.16 / (ridge - eaves))
      const head: P3 = [x, ridge - 0.16, 0]
      k.tri(front(x - inner), front(x + inner), head, brick)
      sheet(k, [front(x - verge), front(x - inner), head, tip], grey)
      sheet(k, [front(x + inner), front(x + verge), tip, head], grey)
      unexArch(k, x, 1.58, 3.27)
    }
  }
  cap(k, site, eaves)
  walls(k, site, eaves, (face, base, i) => {
    const { w } = face
    // N Chadwick, 5 Oct 2013, Geograph 3776173. From Hills Road the
    // projecting wall (8) has just one low slot between two broad piers.
    // The two levels of slots to its right belong to the recessed wing (10).
    if ([4, 6, 8, 10].includes(i)) {
      if (i !== 4) northRoof(w, i === 8)
      const wide = i === 8 ? 3.24 : w - 0.74
      const holes: Opening[] = [{ x: 0, y: 11.42, w: wide, h: 2.02, fill: lights(Math.round(wide / 0.8)) }]
      if (i === 8) {
        holes.push(deckSlot(wide, 1.84))
      } else if (i === 6) {
        const y = threshold(k, site, face, 0) + 0.12
        holes.push({ x: 0, y, w: wide, h: 2.75, deep: 0.32, fill: lights(4) }, deckSlot(wide, 5.14))
      } else {
        holes.push(deckSlot(wide, 1.84), deckSlot(wide, 5.14))
      }
      pierced(k, [-w / 2, w / 2], [base, eaves], brick, holes, [[10.74, 10.9, 'brick:#a9614b']])
      return
    }
    if (i === 7 || i === 9) pierced(k, [-w / 2, w / 2], [base, 6.7], brick)
    else grille(k, w, base, 6.7)
    const count = Math.round(w / 4.3)
    const pitch = w / count
    const holes: Opening[] = []
    for (let j = 0; j < count; j++) {
      const x = (j + (1 - count) / 2) * pitch
      const wide = pitch * 0.71
      if ([1, 3, 5, 7].includes(i)) unexArch(k, x, wide, 2.31)
      else holes.push({ x, y: 11.42, w: wide, h: 2.02, fill: lights(3) })
      holes.push({ x, y: 7.52, w: wide, h: 2.4, fill: lights(3) })
    }
    pierced(k, [-w / 2, w / 2], [6.7, eaves], brick, holes)
    for (const y of [6.87, 10.4, eaves - 0.07]) k.box(0, y, 0, w, 0.14, 0.2, 'stone:#d8c5a0')
  })
}

function academy(k: Kit, site: Feature) {
  const top = 20.4
  cap(k, site, top)
  walls(
    k,
    site,
    top,
    ({ w }, base, i) => {
      grille(k, w, base, 4.16)
      // A high glazed stair faces the bridge. Keep the upper floor visually
      // separate from the terracotta piers and rails on the busway elevation.
      const step = 4.04
      const n = Math.max(1, Math.round(w / 4.6))
      const pitch = w / n
      const holes: Opening[] = []
      for (let f = 0; f < 4; f++) {
        const y = 4.16 + step * f
        const glass = f === 3 || i === 2
        const back = f === 3 && [0, 1, 4].includes(i)
        for (let j = 0; j < n; j++) {
          holes.push({
            x: (j + (1 - n) / 2) * pitch,
            y: y + (glass ? 0.1 : 0.77),
            w: pitch * (glass ? 0.95 : 0.74),
            h: glass ? 3.8 : 2.62,
            plain: true,
            deep: back ? 1.11 : 0.22,
            lining: grey,
            fill: lights(3, i === 2 && !f && j === 0),
          })
        }
        if (!glass) {
          panel(k, 0, y + 0.38, 0.018, w, 0.025, bronze)
          for (let j = 1; j < n; j++) panel(k, (j - n / 2) * pitch, y + step / 2, 0.018, 0.022, step, bronze)
        }
      }
      pierced(k, [-w / 2, w / 2], [4.16, top], i === 2 ? grey : 'plaster:#ba7552', holes)
      k.box(0, 16.27, 0, w, 0.16, 0.34, grey)
      k.box(0, 20.36, 0, w, 0.16, 0.52, grey)
    },
    site.points
  )
  k.box(1162.2, 21.35, 1496.2, 5.4, 2.1, 7.6, grey, 0, 0.14)
}

export default { homes: { r1860558: city, w47621585: unex, w331111614: academy } } satisfies Place
