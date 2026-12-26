import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { cap, lights } from '../glenalmondParts'
import { pierced, type Opening } from '../ironworksParts'
import { walls, threshold } from '../placeParts'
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

function unex(k: Kit, site: Feature) {
  const top = 15.1
  cap(k, site, top)
  const brick = 'stock:#c9b38a'
  walls(k, site, top, ({ w }, base, i) => {
    grille(k, w, base, 6.7)
    const count = Math.round(w / 4.3)
    const pitch = w / count
    const holes: Opening[] = []
    for (let j = 0; j < count; j++) {
      const x = (j + (1 - count) / 2) * pitch
      const wide = pitch * 0.71
      if ([1, 3, 5, 7].includes(i)) {
        const opening = { x, y: 11.02, w: wide, h: 3.27, head: 'round' as const }
        arched(k, opening, 0.018, 'glass:#56636b')
        voussoirs(k, opening, [0.21, 'stock:#ded0ac'])
        for (const s of [-1, 1]) panel(k, x + (s * wide) / 6, 12.57, 0.04, 0.07, 3.05, bronze)
        panel(k, x, 12.72, 0.044, wide, 0.09, bronze)
        k.box(x, 10.96, 0.035, wide + 0.23, 0.12, 0.21, 'stone:#d6c5a3')
      } else holes.push({ x, y: 11.42, w: wide, h: 2.36, fill: lights(3) })
      holes.push({ x, y: 7.52, w: wide, h: 2.4, fill: lights(3) })
    }
    pierced(k, [-w / 2, w / 2], [6.7, top], brick, holes)
    for (const y of [6.87, 10.4, 14.83]) k.box(0, y, 0, w, 0.14, 0.2, 'stone:#d8c5a0')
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
