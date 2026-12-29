import type { Feature, Vec2 } from '../../geo'
import type { Elevation } from '../blocks/types'
import type { Kit } from '../kit'
import { length } from '../streetPlan'
import { panel, windowGlass } from '../wallPanel'
import { frame, rect, wall } from './magdaleneRiver'
import { sheet, threshold } from './placeParts'
import { pierced, type Hole } from './quaysideParts'

// The Marque, looking across Hills Road. Mr Ignavy, 17 April 2022.
// https://www.geograph.org.uk/photo/7171019
// The long street screen steps in behind the ground-floor fascia.
// The balconies sit between it and an inset brick wall. Sizes of doors,
// the gallery and soffits are estimates from the floor spacing.
export const rise = 2.97,
  ground = 3.86
const level = (floor: number) => ground + (floor - 1) * rise
export const terrace = 4.55,
  recess = 1.62,
  setback = 0.64,
  foldDepth = 0.94
export const silver = 'enamel:#d5e3f4',
  pale = 'matte:#929ba5'
const metal = 'enamel:#393e45',
  rail = 'metal:#777e83',
  stock = 'stock:#fff1c7:#c7af8e:0.68',
  trim = 'metal:#b2afa6',
  soffit = 'render:#dfdfe2',
  board = 'enamel:#16162d',
  gold = '#ffba87'

// Glass guards stand clear of the steel edge. The upper cantilevered
// decks have long open slots between their planks, visible from below.
function deck(k: Kit, x: number, y: number, wide: number, depth: number, projecting = false) {
  const n = Math.max(2, Math.round(wide / 1.27))
  const left = x - wide / 2
  k.box(x, y - 0.05, depth - 0.04, wide, 0.15, 0.1, rail)
  k.box(x, y + 1.04, depth - 0.04, wide, 0.036, 0.05, rail)
  panel(k, x, y + 0.52, depth - 0.05, wide, 0.99, 'plateGlass:#c5d6df')
  for (let i = 0; i <= n; i++) {
    const u = left + (i * wide) / n
    k.box(u, y + 0.51, depth - 0.03, 0.028, 1.04, 0.034, rail)
    panel(k, u, y + 0.88, depth - 0.009, 0.089, 0.04, trim)
    if (depth > 0.1) k.box(u, y - 0.1, depth / 2, 0.07, 0.14, depth, metal)
  }
  if (depth < 0.1) return
  if (!projecting) {
    k.box(x, y - 0.04, depth / 2, wide, 0.1, depth, 'metal:#737575')
    if (wide > 8)
      for (let i = 0; i < n; i++)
        k.box(left + ((i + 0.5) * wide) / n, y - 0.11, depth / 2, 0.047, 0.127, depth, rail)
    return
  }
  for (const s of [-1, 1]) {
    k.at(x + (s * wide) / 2, y, depth / 2, (s * Math.PI) / 2, () => {
      panel(k, 0, 0.53, 0, depth, 0.98, 'plateGlass:#acbec5')
      k.box(0, 1.04, 0, depth, 0.04, 0.05, metal)
    })
  }
  for (let i = 0; i < 8; i++) k.box(x, y, ((i + 0.5) * depth) / 8, wide, 0.046, depth / 10, metal)
}

// Full-height dark frames. A narrow fan of folded curtains or an opening
// light breaks up a few of the panes without changing the room divisions.
function apartments(k: Kit, span: Vec2, floor: number, lights: [number, number][]) {
  const y = level(floor)
  const holes: Hole[] = lights.map(([x, w]) => ({
    x,
    w,
    sill: y + (w > 1.14 ? 0.11 : 0.58),
    h: w > 1.14 ? 2.27 : 1.72,
  }))
  pierced(k, rect(span[0], y, span[1], y + rise), holes, stock, 0.11, metal)
  for (const [i, { x, w, sill, h }] of holes.entries()) {
    const mid = sill + h / 2
    const seed = i * 3 + floor * 5
    panel(k, x, mid, -0.107, w, h, metal)
    windowGlass(k, x, mid, -0.09, w - 0.12, h - 0.13, seed, false, 'glass:#a5bacb')
    if (w > 1.14) {
      const split = i % 2 ? -0.14 : 0.12
      panel(k, x + split * w, mid, -0.052, 0.067, h, metal)
      const rose = seed === 15 && lights.length > 1
      if (i % 3 === 2 || rose) {
        const cloth = rose ? '#d3a9c1' : '#d1d1cb'
        const center = x - w * 0.176
        panel(k, center, mid, -0.071, w * 0.54, h - 0.14, cloth)
        for (let j = -2; j <= 2; j++) panel(k, center + w * 0.088 * j, mid, -0.066, 0.021, h - 0.14, '#949699')
      }
    }
    panel(k, x, sill + h - 0.008, 0.009, w + 0.09, 0.052, metal)
    k.box(x, sill - 0.02, 0, w + 0.08, 0.048, 0.25, metal)
  }
}

function wallLight(k: Kit, x: number, y: number) {
  k.cyl(x, y, 0.045, 0.11, 0.12, 0.11, rail, 8, Math.PI / 2)
  panel(k, x, y - 0.018, 0.105, 0.167, 0.069, '#dbdbd5')
}

// Long sheet-metal blades. Offset their vertical joints one row at a time.
function blade(k: Kit, x: number, end: number, low: number, high: number) {
  const wide = end - x,
    mid = (low + high) / 2
  k.box(x + wide / 2, mid, 0.01, wide, high - low, 0.16, silver)
  if (wide > 1.6 && high - low > 0.4) panel(k, x + wide / 2, mid, 0.096, 0.016, high - low, pale)
  if (high - low > 0.4) panel(k, x + wide / 2, high - 0.008, 0.097, wide, 0.016, pale)
}

// The three central openings in the low front sit over the double-height
// terrace. The next few have an extra residential storey beneath them.
export function hillsScreen(k: Kit, w: number, first: number, end: number) {
  const depth = recess - setback
  const ribs = [
    [0, 1.68],
    [4.05, 5.2],
    [7.51, 9.8],
    [13.43, 15.81],
    [18.32, 20.6],
  ]
  k.at(-w / 2, 0, -setback, 0, () => {
    for (let floor = first; floor < end; floor++) {
      const y = level(floor)
      const left = floor === 2 ? 9.6 : 0
      const lights: [number, number][] =
        floor === 3
          ? [
              [3.97, 1.57],
              [7.94, 0.94],
              [9.75, 1.7],
              [14.08, 1.06],
              [18.72, 1.66],
              [20.82, 1.38],
            ]
          : [
              [12.21, 1.7],
              [15.41, 1.03],
              [17.51, 1.66],
              [20.42, 1.4],
            ]
      if (floor >= 4) lights.unshift([2.93, 1.64], [floor === 4 ? 6.38 : 6.79, floor === 4 ? 1.59 : 0.94])
      k.at(0, 0, -depth, 0, () => {
        apartments(k, [left, w], floor, lights)
        // Stop the first guard and floor joist against the return wall.
        const start = left + (floor === 2 ? 0.18 : 0.12)
        deck(k, (start + w - 0.12) / 2, y, w - 0.12 - start, depth - 0.08)
        if (floor >= 4) {
          wallLight(k, 4.08, y + 1.92)
          wallLight(k, 7.49, y + 1.92)
        }
        wallLight(k, floor === 3 ? 14.89 : 13.38, y + 1.92)
      })
      const blades =
        floor === 2
          ? [
              [9.6, 10.94],
              [13.19, 15.99],
              [18.26, 20.6],
            ]
          : floor === 3
            ? [
                [0, 2.86],
                [5.19, 7.42],
                [10.89, 13.32],
                [15.6, 18.37],
                [19.63, 20.64],
              ]
            : ribs
      // The top tie crosses the guard, revealing the joists of the
      // upper balcony. At the other levels the tie follows the sill.
      const tie = floor === 5 ? y + 0.79 : y
      for (const [a, b] of [...blades, [w - 0.48, w]]) {
        if (floor === 5) blade(k, a, b, y - 0.13, tie - 0.13)
        blade(k, a, b, tie + 0.13, y + rise - 0.13)
      }
      blade(k, left, w, tie - 0.13, tie + 0.13)
    }
    if (end === 6) {
      const roof = level(6)
      k.at(0, 0, -depth, 0, () => deck(k, w / 2, roof, w, 0.09))
      for (const [a, b] of [...ribs, [w - 0.48, w]]) {
        blade(k, a, b, roof - 0.13, roof + 0.76)
        k.box((a + b) / 2, roof + 0.22, -depth / 2, 0.11, 0.11, depth, metal)
      }
      blade(k, 0, w, roof + 0.76, roof + 0.97)
    }
    // End cheeks close the inset without blocking the windows.
    const stop = level(end)
    for (const x of [0.04, w - 0.04]) {
      const start = level(Math.max(first, x < 1 ? 3 : 2))
      k.box(x, (start + stop) / 2, -depth / 2, 0.1, stop - start, depth, silver)
    }
  })
}

// Seven recessed balconies face the junction. Their first slab carries
// across the open corner rather than resting on a shop window.
export function foldedScreen(k: Kit, w: number, first: number, end: number) {
  const top = level(end),
    low = level(first)
  for (let floor = first; floor < end; floor++) {
    const y = level(floor)
    k.at(0, 0, -foldDepth, 0, () => {
      apartments(k, [-w / 2, w / 2], floor, [[0.13, 1.84]])
      wallLight(k, -1.19, y + 1.88)
      deck(k, 0, y, w - 0.35, foldDepth - 0.08)
    })
    if (floor > 3) blade(k, 0.52 - w / 2, w / 2 - 0.52, y - 0.12, y + 0.83)
    for (const s of [-1, 1]) blade(k, s * (w / 2 - 0.26) - 0.26, s * (w / 2 - 0.26) + 0.26, y, y + rise)
  }
  for (const s of [-1, 1])
    k.box(s * (w / 2 - 0.05), (top + low) / 2, -foldDepth / 2, 0.1, top - low, foldDepth, pale)
  if (end === 10) {
    for (const dx of [-1, 0, 1]) k.box(dx * 1.35, top + 0.11, -foldDepth / 2, 0.105, 0.22, foldDepth, metal)
    for (let i = 0; i < 4; i++) k.box(0, top + 0.25, (-foldDepth * (i + 0.5)) / 4, w, 0.07, 0.098, rail)
    blade(k, -w / 2, w / 2, top, top + 0.4)
  }
}

// The two upper decks on the buff return are long and staggered. One
// narrow light is visible beside the top deck, above the side-street turn.
export function towerReturn(k: Kit, w: number) {
  k.at(-w / 2, 0, 0, 0, () => {
    for (let floor = 6; floor < 10; floor++) {
      const offset = floor % 2 ? 0 : 1.55
      const lights: [number, number][] = [
        [5.35 + offset, 1.57],
        [8.77 + offset, 1.49],
      ]
      if (!offset) lights.push([w - 0.96, 0.94])
      apartments(k, [0, w], floor, lights)
      deck(k, 7.77 + offset, level(floor), 6.65, 1.52, true)
    }
    k.box(0.95, (level(6) + level(10) + 0.59) / 2, 0.03, 1.9, 4 * rise + 0.59, 0.15, silver)
    const top = level(10)
    panel(k, w / 2, top + 0.43, 0, w, 0.86, stock)
    k.box(w / 2, top + 0.86, -0.05, w, 0.05, 0.28, trim)
  })
}

// Property sheets hung on paired cables behind the glass, drawn only
// as frames, coloured thumbnails and rules. No adverts or contact details.
function listings(k: Kit, x: number, bottom: number, w: number) {
  const n = Math.max(3, Math.floor(w / 0.51))
  const card = Math.min(w / n - 0.055, 0.43)
  for (let i = 0; i < n; i++) {
    const u = x + ((i + 0.5) / n - 0.5) * w
    for (const s of [-1, 1]) panel(k, u + s * card * 0.52, bottom + 1.48, -0.19, 0.012, 2.3, trim)
    for (let j = 0; j < 3; j++) {
      const y = bottom + 0.93 + j * 0.39 + (i % 2) * 0.08
      const ink = ['#626c6d', '#7a7064', '#353957', '#84979d'][(i * 3 + j) % 4]
      panel(k, u, y, -0.18, card, 0.32, '#e3e4da')
      panel(k, u, y + 0.03, -0.17, card - 0.045, 0.19, ink)
      panel(k, u - 0.026, y - 0.104, -0.169, card * 0.68, 0.031, board)
    }
  }
}

function display(k: Kit, a: number, b: number, sill: number, entry = false) {
  const x = (a + b) / 2,
    w = b - a,
    h = 3.54 - sill,
    mid = sill + h / 2
  k.box(x, mid, -0.63, w, h, 0.14, '#393f40')
  if (entry) {
    for (const s of [-1, 1]) k.box(x + s * 0.14, sill + 1.12, 0.081, 0.03, 0.64, 0.07, trim)
  } else {
    k.box(x, sill + 0.29, -0.4, w - 0.15, 0.58, 0.24, '#827c70')
    listings(k, x, sill, w - 0.21)
  }
  panel(k, x, 3.15, -0.12, w, 0.78, '#c9d3cd')
  panel(k, x, mid, -0.025, w, h, 'plateGlass:#99b2bb')
  const panes = entry ? 2 : 3
  for (let i = 0; i <= panes; i++) k.box(a + (i * w) / panes, mid, -0.017, 0.052, h, 0.116, metal)
  for (const y of [sill + 0.062, 2.76, 3.5]) k.box(x, y, -0.03, w, 0.078, 0.13, metal)
  k.box(x, sill - 0.07, -0.31, w, 0.15, 0.7, metal)
}

export function estateFront(k: Kit, site: Feature, face: Elevation, base: number, edge: number) {
  const main = edge === 9
  const w = face.w,
    fasciaEnd = main ? 9.62 : w
  const sill = (x: number) => threshold(k, site, face, x - w / 2) + 0.06
  k.at(-w / 2, 0, 0, 0, () => {
    function pier(a: number, b: number, top: number, finish: string) {
      k.box((a + b) / 2, (base + top) / 2, -0.365, b - a, top - base, 0.77, finish)
    }
    if (main) {
      pier(0, 1.62, 3.55, stock)
      display(k, 1.62, 5.16, sill(3.4))
      pier(5.16, 5.96, 3.55, stock)
      display(k, 5.96, fasciaEnd, sill(7.8))
      pier(fasciaEnd, 12.68, terrace, silver)
      display(k, 12.68, 15.51, sill(14))
      pier(15.51, 16.12, 3.55, stock)
      pier(16.12, 18.44, terrace, silver)
      display(k, 18.44, 20.6, sill(19.5), true)
      pier(20.6, w, terrace, silver)
      for (const [a, b] of [
        [12.68, 16.12],
        [18.44, 20.6],
      ])
        blade(k, a, b, 3.54, terrace)
      for (const u of [10.7, 11.8, 17.28, 21.2]) panel(k, u, 2.3, 0.027, 0.017, 4.51, pale)
      for (const [a, b] of [
        [9.6, 10.94],
        [13.19, 15.99],
        [18.26, 20.6],
        [w - 0.48, w],
      ])
        k.at(0, 0, -setback, 0, () => blade(k, a, b, terrace, level(2) - 0.13))
    } else if (edge === 7) {
      pier(0, 0.84, 3.55, stock)
      display(k, 0.84, w - 0.22, sill(w / 2), true)
      pier(w - 0.22, w, 3.55, stock)
    } else {
      pier(0, w, 3.55, metal)
      panel(k, w / 2, 1.75, 0.035, w - 0.25, 3.38, 'glass:#5a7172')
      k.box(w / 2, 1.75, 0.055, 0.052, 3.42, 0.07, metal)
    }
    k.box(fasciaEnd / 2, (3.54 + terrace) / 2, -0.04, fasciaEnd, terrace - 3.54, 0.36, board)
    for (const y of [3.55, terrace - 0.016])
      k.box(fasciaEnd / 2, y, 0.15, fasciaEnd, 0.036, 0.038, 'metal:#bb9367')
    if (edge !== 8)
      k.sign(main ? fasciaEnd - 1.46 : w / 2, 4.03, 0.16, 2.13, 0.5, 'Carter Jonas', 'transparent', gold, 0, {
        border: false,
        font: 'Arial,sans-serif',
        weight: 500,
        height: 0.77,
      })
    if (main) {
      k.box(5.58, 4.03, 0.4, 0.08, 0.78, 0.55, board)
      k.box(5.58, 4.03, 0.69, 0.085, 0.78, 0.034, gold)
    }
  })
}

// The soffit above the shop is two floors high at the junction. The
// gallery continues under a single storey on the south side. Leave the
// opening on Cherry Hinton Road clear behind the first two brick posts.
export function openDeck(k: Kit, p: Vec2[]) {
  const axis = frame(p[8], p[0]),
    w = length(p[8], p[0])
  const point = (u: number, v: number) => axis.world([u - w / 2, -v])
  const cut: Vec2 = [(2 * p[5][0] + p[6][0]) / 3, (2 * p[5][1] + p[6][1]) / 3]
  const rear = [cut, point(5.1, 14.6), point(6.3, 10.8), point(9.6, 6.2)]
  const rim = [cut, p[6], p[7], p[8], point(9.6, 0)]
  const outline = [...rim, ...rear.slice(1).reverse()]
  const ceiling = [...outline]
  ceiling[3] = point(0.1, 1.36)
  ceiling[4] = point(9.6, 1.36)
  const [x, z] = point(3.5, 6.5)
  const high = level(3) - 0.18,
    low = level(2) - 0.18
  for (const [i, a] of outline.entries()) {
    const b = outline[(i + 1) % outline.length]
    k.tri([x, ground, z], [a[0], ground, a[1]], [b[0], ground, b[1]], '#968e81')
    const c = ceiling[i],
      d = ceiling[(i + 1) % ceiling.length]
    k.tri([x, high, z], [d[0], high, d[1]], [c[0], high, c[1]], soffit)
  }
  for (let i = 1; i < rim.length; i++) {
    wall(k, rim[i - 1], rim[i], (wide) => {
      k.at(0, 0, -0.35, 0, () => deck(k, 0, ground, wide, 0.08))
    })
    wall(k, ceiling[i - 1], ceiling[i], (wide) => {
      k.box(0, high + 0.09, -0.064, wide, 0.18, 0.12, metal)
    })
  }
  for (let i = 1; i < rear.length; i++) {
    wall(k, rear[i - 1], rear[i], (wide) => {
      panel(k, 0, (high + ground) / 2, 0, wide, high - ground, 'render:#c2b5a4')
      k.box(0, low, 0.13, wide, 0.19, 0.33, trim)
      // Suggest perforated panels without copying the artwork.
      for (let j = -4; j <= 4; j++) {
        const angle = j * 0.22
        const u = Math.sin(angle),
          v = Math.cos(angle)
        sheet(
          k,
          [
            [0.46 * u - 0.03, low + 0.43 + 0.46 * v, 0.025],
            [0.46 * u + 0.03, low + 0.43 + 0.46 * v, 0.025],
            [1.84 * u + 0.07, low + 0.43 + 1.84 * v, 0.025],
            [1.84 * u - 0.07, low + 0.43 + 1.84 * v, 0.025],
          ],
          '#665e59'
        )
      }
    })
  }
  const [originX, originZ] = p[8]
  k.at(originX, 0, originZ, axis.yaw, () => {
    const right = (w + 9.6) / 2
    k.box(right, ground - 0.09, -3.1, w - 9.6, 0.18, 6.2, soffit)
    k.box(right, terrace - 0.04, -0.36, w - 9.6, 0.08, 0.72, silver)
    // Stop inside each cheek to keep the slab ends off the visible faces.
    k.box(right, low + 0.09, -3.78, w - 9.6 - 0.16, 0.18, 4.84, soffit)
    panel(k, right, (low + ground) / 2, -6.2, w - 9.6, low - ground, stock)
    const centre = -(6.2 + setback) / 2
    k.box(9.68, (high + low) / 2, centre, 0.16, high - low, 6.2 - setback, 'render:#c2b5a4')
    k.box(w - 0.08, (low + ground) / 2, centre, 0.16, low - ground, 6.2 - setback, silver)
    k.at(0, 0, -setback - 0.24, 0, () => deck(k, right, ground, w - 9.6, 0.08))
    for (const [u, v, top] of [
      [1.28, 1.78, high],
      [5.56, 1.78, high],
      [5.5, 5.45, high],
      [-1.85, 6.45, high],
      [10.27, 3.72, low],
      [15.85, 1.83, low],
      [20.94, 1.83, low],
    ]) {
      k.box(u, (top + ground) / 2, -v, 0.77, top - ground, 0.84, stock)
    }
    for (const [u, v] of [
      [2, 2.4],
      [5, 2.4],
      [8, 2.4],
      [1.4, 6.9],
      [4.4, 6.9],
      [7.4, 6.9],
      [2.6, 10],
      [4.6, 10],
    ])
      k.box(u, high - 0.014, -v, 0.126, 0.03, 0.126, metal)
  })
}
