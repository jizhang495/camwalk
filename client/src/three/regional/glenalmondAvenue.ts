import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { panel, windowGlass } from '../wallPanel'
import { beam } from './conduitShell'
import { shelf, wall } from './eddingtonElevations'
import { lights, type ApartmentFace } from './glenalmondParts'
import { pierced, type Opening } from './ironworksParts'

// Fitzwilliam Road, looking south and east along the same development.
// Hugh Venables, 5 August 2024, https://www.geograph.org.uk/photo/7841783
// Mr Ignavy, 14 March 2026, https://www.geograph.org.uk/photo/8271503
// The weatherboard surrounds on Magenta and the taller rendered ones on
// Orchid have the same half-width solid aprons and three bars over glass.
const ivory = 'render:#f4f1e7'
const stock = 'stock:#fff4d2:#dfc39f:0.52'
const zinc = 'metal:#888c8a'
const iron = 'metal:#505456'
const clear = 'plateGlass:#97aaa4'
const boards = 'weatheredOak:#93847f'

function casement(x: number, y: number, w = 1.3, h = 1.68): Opening {
  const seed = Math.round(x * 7 + y)
  return {
    x,
    y,
    w,
    h,
    plain: true,
    deep: 0.14,
    lining: iron,
    fill(k, w, h) {
      panel(k, 0, h / 2, 0, w, h, iron)
      const curtain = seed % 3 === 0 ? 'glass:#b5b4a6' : 'glass:#72828c'
      windowGlass(k, 0, h / 2, 0.025, w - 0.12, h - 0.12, seed, false, curtain)
      k.box(0, 0.36, 0.067, w, 0.065, 0.068, iron)
      k.box(-w * 0.17, h / 2 + 0.18, 0.067, 0.068, h - 0.36, 0.068, iron)
      k.box(0, -0.02, 0.095, w + 0.06, 0.04, 0.25, zinc)
    },
  }
}

function rail(k: Kit, x: number, y: number, w: number, z: number) {
  panel(k, x, y + 0.54, z, w, 1.05, clear)
  for (const dy of [0.12, 0.82, 0.96, 1.1]) k.box(x, y + dy, z + 0.03, w, 0.048, 0.064, iron)
  for (const u of [x - w / 2, x, x + w / 2]) k.box(u, y + 0.54, z, 0.065, 1.1, 0.067, zinc)
}

// Continuous vertical boards with alternating grain on the deep returns.
function boarding(k: Kit, x: number, y: number, w: number, h: number, z: number) {
  const n = Math.round(w / 0.145)
  const pitch = w / n
  const finishes = [boards, 'weatheredOak:#827979', 'weatheredOak:#a39a92']
  for (let i = 0; i < n; i++) {
    const l = x - w / 2 + pitch * i
    wall(k, l, z, l + pitch, z, y, y + h, finishes[(i * 7 + Math.floor(i / 3)) % 3], l)
  }
}

// Positions are measured along each front from its left end.
function stack(k: Kit, holes: Opening[], x: number, w: number, floors: number[], top: number, finish: string) {
  const depth = 1.68,
    highest = floors.at(-1)!
  const timber = finish === boards
  const tall = top - highest > 4
  for (const [i, y] of floors.entries()) {
    const side = (i % 2 ? 1 : -1) * (tall ? -1 : 1)
    holes.push({
      x: x + 0.1,
      y: y + 0.03,
      w: w - 1.1,
      h: 2.21,
      plain: true,
      deep: 0.17,
      lining: iron,
      fill: lights(3),
    })
    k.box(x, y - 0.1, depth / 2, w, 0.2, depth, ivory)
    rail(k, x, y, w - 0.24, depth - 0.12)
    if (!timber || y === highest) {
      const apron = x + (side * w) / 4
      k.box(apron, y + 0.32, depth - 0.036, w / 2, 1.01, 0.14, finish)
      if (timber) boarding(k, apron, y - 0.18, w / 2, 1, depth + 0.043)
    }
    for (const dir of [-1, 1]) {
      const u = x + (dir * (w - 0.16)) / 2
      if (dir === side && y === highest) {
        const width = tall ? 0.92 : 0.16
        k.box(x + (dir * (w - width)) / 2, (top + y) / 2, depth / 2, width, top - y, depth, finish)
      } else {
        const head = y === highest ? top - 0.4 : floors[i + 1]
        k.box(u, (head + y) / 2, depth - 0.09, 0.116, head - y, 0.116, zinc)
        const start = dir < 0 ? 0 : depth - 0.08
        wall(k, u, start, u, depth - 0.08 - start, y, y + 1, clear)
        k.box(u, y + 1.08, depth / 2, 0.064, 0.068, depth, iron)
      }
    }
  }
  k.box(x, top - 0.23, depth / 2, w, 0.46, depth, ivory)
  if (timber) {
    boarding(k, x, top - 0.49, w, 0.5, depth + 0.024)
    // Stand the boards proud of the slab edge at the intermediate landing.
    k.box(x - w / 2 + 0.07, top - 2.56, depth / 2, 0.18, 5.12, depth, boards)
    wall(k, x - w / 2 - 0.03, 0, x - w / 2 - 0.03, depth, top - 5.12, top, boards)
  }
}

// The lifted entrance gallery reaches the actual garden void. The paved
// ramp behind its glazed guard stays private, inside the mapped outline.
const terrace = 1.82,
  soffit = 8.34
function gallery(k: Kit) {
  k.box(20.1, soffit + 0.29, 0.8, 21.15, 0.58, 1.6, ivory)
  boarding(k, 20.1, soffit, 21.15, 0.6, 1.62)
  for (const u of [11.2, 16.45, 21.7, 25.32]) {
    k.box(u, (terrace + soffit) / 2, -0.25, 0.28, soffit - terrace, 0.28, 'castConcrete:#bdb4a4')
  }
  for (const dir of [-1, 1]) beam(k, [17.3, terrace, -4.7], [17.3 + dir * 6.5, soffit, -4.7], 0.23, 0.23, iron)
  // Short upper gallery on the garden side of the right pier.
  k.box(23.55, 4.65, -6.98, 4.15, 0.25, 1.34, ivory)
  k.box(23.55, 5.81, -6.34, 4.15, 0.09, 0.1, iron)
  for (let i = 0; i <= 22; i++) k.box(21.52 + i * 0.185, 5.28, -6.34, 0.068, 1.04, 0.075, iron)
  k.box(21.56, 3.15, -6.89, 0.14, 2.72, 0.14, zinc)
  shelf(k, 17.65, terrace - 0.01, 16, -9, -6.3, 'flags:#cac3b1')
  k.box(20.5, terrace / 2 - 0.1, 1.75, 23.7, terrace + 0.2, 3.5, 'castConcrete:#b9b5ac')
  boarding(k, 20.5, 0.62, 23.7, terrace - 0.62, 3.52)
  // The glass guard returns at the head of the ramp, leaving a landing
  // onto the terrace in front of the glazed stair.
  panel(k, 19.3, terrace + 0.5, 3.4, 21.2, 1, clear)
  for (let j = 0; j <= 14; j++) k.box(8.7 + j * (21.2 / 14), terrace + 0.52, 3.4, 0.056, 1.06, 0.056, zinc)
  k.box(19.3, terrace + 1.05, 3.4, 21.25, 0.056, 0.056, zinc)
  k.box(31.1, terrace - 0.1, 4.11, 2.4, 0.2, 1.24, 'stone:#c2bba7')
  rail(k, 31.1, terrace, 2.4, 4.65)
  wall(k, 32.3, 4.65, 32.3, 0, terrace, terrace + 1, clear)
  k.box(32.3, terrace + 1.05, 2.33, 0.056, 0.056, 4.66, zinc)
  const start = 8.25,
    run = 29.9 - start,
    foot = 0.75
  beam(k, [start, foot - 0.1, 4.12], [start + run, terrace - 0.1, 4.12], 0.2, 1.23, 'stone:#c2bba7')
  beam(k, [start, foot + 0.94, 4.65], [start + run, terrace + 0.94, 4.65], 0.048, 0.058, zinc)
  for (let j = 0; j <= 11; j++)
    k.box(start + (j * run) / 11, foot + 0.48 + (j * (terrace - foot)) / 11, 4.65, 0.05, 0.93, 0.05, zinc)
  for (const x of [14.5, 22.8])
    leafyShrub(k, [x, terrace, -7.75], 2.42, 3.6, foliage('#678046'), { seed: x, cards: 96 })
}

export const magentaFront: ApartmentFace = (k, { w, h }, base) => {
  k.at(-w / 2, 0, 0, 0, () => {
    const holes: Opening[] = [
      { x: 17.8, y: terrace, w: 15.6, h: soffit - terrace, plain: true, deep: 6.38, lining: 'render:#d8d1c5' },
    ]
    const full = [3.04, 6.04, 9.04, 12.04]
    for (const x of [2.11, 41.02]) stack(k, holes, x, 4.04, full, 15.24, ivory)
    for (const x of [11.52, 26.12]) stack(k, holes, x, 4.05, full.slice(2), 15.24, boards)
    for (const y of full) {
      for (const x of [5.48, 7.78, 33.54, 36.72]) holes.push(casement(x, y + 0.39))
      if (y > 9) for (const x of [15.15, 17.66, 20.83, 23.12]) holes.push(casement(x, y + 0.39))
    }
    for (const x of [5.48, 7.78, 33.54, 36.72]) holes.push(casement(x, 1.12, 1.3, 1.54))
    for (const y of [terrace, 4.39, 6.96, 9.53, 12.1]) {
      holes.push({
        x: 29.95,
        y,
        w: 3.18,
        h: 2.46,
        plain: true,
        deep: 0.25,
        lining: iron,
        fill: lights(3, y === terrace),
      })
    }
    pierced(k, [0, w], [base, h], ivory, holes, [
      [base, 1.87, stock],
      [h - 0.08, h, zinc],
    ])
    gallery(k)
  })
}

export const magentaCourt: ApartmentFace = (k, { w, h }, base) => {
  const holes: Opening[] = []
  for (const y of [9.45, 12.45]) for (let j = -2; j <= 2; j++) holes.push(casement(j * 3.15, y))
  pierced(k, [-w / 2, w / 2], [soffit, h], ivory, holes)
  panel(k, 0, (base + terrace) / 2, 0, w, terrace - base, stock)
}

// Orchid's west return faces the end of Fitzwilliam Road. The projecting
// hood goes higher than the main roof, which stays at its surveyed level.
export const orchidWest: ApartmentFace = (k, { w, h }, base) => {
  k.at(-w / 2, 0, 0, 0, () => {
    const holes: Opening[] = []
    stack(k, holes, 2.22, 3.62, [3.06, 6.05, 9.04], 12.5, ivory)
    stack(k, holes, 16.37, 4.34, [3.06, 6.05, 9.04], 14.45, ivory)
    holes.push({ x: 2.22, y: -0.12, w: 2.61, h: 2.44, plain: true, deep: 0.24, lining: iron, fill: lights(3) })
    rail(k, 2.22, -0.12, 3.26, 0.24)
    for (const x of [5.34, 7.71, 10.44, 12.84]) {
      for (const y of [3.39, 6.38, 9.37]) holes.push(casement(x, y, 1.3, 1.74))
      if (x < 8) holes.push(casement(x, 0.65, 1.3, 1.28))
    }
    holes.push({
      x: 10.76,
      y: 0.06,
      w: 2.08,
      h: 2.33,
      plain: true,
      deep: 0.31,
      lining: iron,
      fill: lights(3, true),
    })
    pierced(k, [0, w], [base, h], ivory, holes, [
      [base, 3.38, stock],
      [h - 0.08, h, zinc],
    ])
    // Deep stock back to the taller hood and a dark canopy below it.
    panel(k, 16.37, 13.09, 0, 4.34, 1.98, stock)
    for (const [x, width] of [
      [14.47, 0.54],
      [18.21, 0.64],
    ])
      panel(k, x, 7.88, 0.022, width, 8.78, stock)
    panel(k, 16.37, 11.68, 0.025, 3.19, 0.81, stock)
    k.box(14.01, 2.58, 0.78, 8.75, 0.18, 1.62, iron)
    for (const x of [9.84, 13.55, 17.98]) k.box(x, 1.25, 1.53, 0.075, 2.5, 0.075, zinc)
    for (let j = 0; j < 6; j++) k.box(12.25 + j * 1.04, 1.28, 0.25, 0.06, 2.54, 0.08, zinc)
    panel(k, 15.14, 1.26, 0.026, 6.31, 2.52, 'render:#ddd9cb')
  })
}

// The west face of the tall return. The coloured panels alternate behind
// deep white aprons. Keep the closed lower gallery behind its columns.
export const orchidTower: ApartmentFace = (k, { w, h }, base) => {
  const l = -w / 2,
    r = w / 2
  const holes: Opening[] = [
    {
      x: 0,
      y: base,
      w: w - 1.04,
      h: 9.06 - base,
      plain: true,
      deep: 4.85,
      lining: 'render:#d8d4c6',
      fill(k, width, rise) {
        const rear: Opening[] = [casement(-3.35, 3.45, 1.47, 1.58)]
        for (const x of [-3.85, -1.89, 0.07]) rear.push(casement(x, 0.4, 1.64, 2.03))
        rear.push({
          x: -3.82,
          y: 6.09,
          w: 3.8,
          h: 2.16,
          plain: true,
          deep: 0.31,
          lining: iron,
          fill: lights(4),
        })
        pierced(k, [-width / 2, width / 2], [0, rise], stock, rear, [[6, rise, ivory]])
      },
    },
  ]
  const colours = ['#79c278', '#4293bf', '#de783b']
  for (let i = 0; i < 5; i++) {
    const y = 9.11 + i * 2.98
    for (let j = 0; j < 4; j++) {
      const x = (j - 1.5) * 3.05
      holes.push(casement(x, y + 0.15, 1.81, 2.12))
      if ((j + i) % 3 !== 2)
        panel(k, x + 1.21, y + 1.21, 0.02, 0.61, 2.12, 'render:' + colours[(i + 2 * j) % 3])
    }
  }
  pierced(k, [l, r], [base, h], ivory, holes, [[h - 0.16, h, zinc]])
  for (const x of [l + 0.34, r - 0.34]) k.box(x, (9.07 + base) / 2, 0.69, 0.43, 9.07 - base, 1.39, stock)
  for (const x of [l + 1.32, r - 1.32]) k.box(x, (8.98 + base) / 2, 1.3, 0.24, 8.98 - base, 0.24, zinc)
  for (let j = -3; j <= 3; j++) k.box(j * 1.86, 0.43, 0.03, 0.13, 0.98, 0.13, zinc)
  for (const [y, a, b] of [
    [9.07, l, r],
    [12.04, l, 0.56],
    [15.02, l, r],
    [18, 0.56, r],
  ]) {
    k.box((a + b) / 2, y - 0.09, 0.78, b - a, 0.18, 1.56, ivory)
    k.box((a + b) / 2, y + 0.46, 1.5, b - a, 1.06, 0.14, ivory)
  }
  for (const x of [l + 0.11, r - 0.11]) k.box(x, 14.95, 0.77, 0.22, 12.04, 1.56, ivory)
  k.box(0, 20.84, 0.78, w, 0.26, 1.56, ivory)
  k.box(0, h - 0.24, 0.36, w, 0.32, 0.74, ivory)
}
