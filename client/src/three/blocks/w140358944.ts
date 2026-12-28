import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { windowGlass } from '../wallPanel'
import { elevation, masonry, opening, panel, type Opening, type Point } from './botolphMasonry'
import { foundressDial } from './foundressDial'
import { cap, casement, parryStone as ashlar } from './pembrokeParry'
import type { BuildingDetail } from './types'

// Eric Parry, 1997. Three courses of tall paired lights facing the court,
// narrow recessed openings to the east overlooking Tennis Court Road.
// https://ericparryarchitects.co.uk/projects/pembroke-college-cambridge/
// https://www.greatercambridgeplanning.org/media/tgnpsg3y/tennis-court-road.pdf#page=5
// The sundial end and the blind panels round the corner, 12 August 2019.
// https://www.geograph.org.uk/photo/6236289
const limestone = 'portland:#e8eadc'
const frame = 'enamel:#514e48'
const lip = 'metal:#434747'

function roofEdge(k: Kit, w: number, h: number) {
  k.box(0, h - 0.036, 0.015, w + 0.044, 0.086, 0.18, lip)
  k.box(0, h + 0.014, 0.024, w + 0.067, 0.024, 0.19, cap)
}

// The Kit's shell at the original outline backs the blind panels. The
// lime-coloured stone frame projects past it by the depth of the reveals.
function surround(k: Kit, w: number, h: number, holes: Opening[]) {
  masonry(k, w, -0.24, h, limestone, holes, '#d0c9b9')
  for (const side of [-1, 1]) k.box(side * (w / 2 - 0.02), h / 2 - 0.12, -0.13, 0.04, h + 0.24, 0.23, limestone)
  for (const { x, w, sill, head, depth } of holes) {
    const y = (sill + head) / 2
    panel(k, x, y, -depth, w, head - sill, sill < 0 ? '#353636' : limestone, 0.95, 0.68)
    if (sill > 0) k.box(x, sill, -0.047, w + 0.018, 0.052, 0.234, lip)
  }
  roofEdge(k, w, h)
}

function light(k: Kit, o: Opening, x: number, w: number, seed: number, tint?: string) {
  const height = o.head - o.sill
  const y = (o.head + o.sill) / 2
  const z = -o.depth + 0.014
  panel(k, x, y, z, w, height, frame)
  windowGlass(k, x, y, z + 0.014, w - 0.13, height - 0.17, seed, false, tint)
}

function dialEnd(k: Kit, site: Feature, h: number) {
  const p = site.points
  // The dial extends west over the lower return. Treat the three short
  // survey edges from 0 to 3 as one continuous upper panel.
  elevation(k, site, p[0], p[3], (w) => {
    const overlap = 1.15
    k.at(-overlap / 2, 0, 0.205, 0, () => {
      const left = opening(-1.25, 2.42, 2.85, 6.08)
      const right = opening(1.64, 2.42, 2.85, 6.08)
      const door = opening(2.39, 1.02, -0.08, 2.39)
      surround(k, w + overlap, h, [left, right, door])
      for (const [o, s] of [
        [left, 1],
        [right, -1],
      ] as const) {
        const x = o.x + s * 0.575
        // Reflected sky beside a partly drawn dark curtain on the left.
        // The other room has a wider, pale pleated curtain behind the bar.
        light(k, o, x, 1.27, s + 3, s > 0 ? 'glass:#84aabd' : 'glass:#788e90')
        if (s > 0) panel(k, x - 0.41, 4.77, -0.111, 0.28, 2.37, '#24282a')
        else {
          for (let i = 0; i < 11; i++)
            panel(k, x + 0.51 - 0.07 * i, 4.77, -0.111, 0.07, 2.37, i % 2 ? '#778581' : '#95a09b')
        }
        k.box(x, 5.94, -0.095, 1.13, 0.053, 0.04, frame)
        panel(k, x, 3.23, -0.101, 1.14, 0.58, 'glass:#96a3a3')
        k.box(x, 3.56, -0.085, 1.22, 0.064, 0.084, frame)
      }
      panel(k, door.x, 1.157, -0.13, 0.91, 2.32, 'enamel:#292e2d')
      k.box(door.x + 0.33, 1.05, -0.088, 0.041, 0.353, 0.073, cap)
      const l = door.x + door.w / 2
      const r = (w + overlap) / 2
      panel(k, (l + r) / 2, 1.09, 0.013, r - l, 2.6, 'render:#cbd1d1', 0.69, 1)
      k.at(1.0, h - 0.47, 0, 0, () => foundressDial(k))
    })
  })
}

// Three bays face Tennis Court Road. Most of the upper openings are
// filled with recessed slabs, with glass towards the dial end only.
function serviceBays(k: Kit, w: number, h: number) {
  const pitch = (w - 0.36) / 3
  const bays = [-pitch, 0, pitch].map((x) => [
    opening(x, pitch - 0.39, -0.06, 2.39),
    opening(x, pitch - 0.39, 2.85, 6.08),
    opening(x, pitch - 0.39, 6.45, h - 0.62),
  ])
  surround(k, w, h, bays.flat())
  const upper = bays[0][2]
  light(k, upper, upper.x - upper.w / 2 + 0.69, 1.38, 3, 'glass:#96a9af')
  panel(k, upper.x - upper.w / 2 + 0.69, upper.sill + 0.28, -0.111, 1.24, 0.39, 'glass:#9da8a9')
  k.box(upper.x - upper.w / 2 + 0.69, upper.sill + 0.52, -0.092, 1.38, 0.078, 0.077, frame)
  // Grey gated service recesses. Keep the entrances closed to walkers.
  for (const [i, [door]] of bays.entries()) {
    // The near recess is lined in a lighter grey. The paired metal
    // leaves and outside rail are clearest in the middle bay.
    const gate = i === 1 ? 'enamel:#a9b3b6' : 'render:#c5cbca'
    panel(k, door.x, 1.08, -0.143, door.w - 0.07, 2.17, gate, 1, 0.71)
    if (i === 1) {
      k.box(door.x, 1.09, -0.083, 0.075, 2.18, 0.074, cap)
      k.box(door.x - 0.11, 1.04, -0.045, 0.035, 0.32, 0.043, cap)
    }
    for (const side of [-1, 1])
      k.box(door.x + side * (door.w / 2 - 0.065), 1.09, -0.086, 0.067, 2.18, 0.069, cap)
    for (const y of [0.076, 2.12]) k.box(door.x, y, -0.1, door.w - 0.095, 0.058, 0.069, cap)
  }
}

// The lower return screens the bottom left of the sundial photograph.
// 6.17 m is estimated from the roofline and the adjoining return on
// Tennis Court Terrace. The survey grid bottoms out at the main eaves.
function terraceWing(k: Kit, site: Feature, upper: number) {
  const h = 6.17
  const points = [...site.points.slice(14), site.points[0]]
  for (let i = 0; i + 1 < points.length; i++) {
    elevation(k, site, points[i], points[i + 1], (w, base) => {
      k.box(0, (h + base) / 2, -0.1, w + 0.02, h - base, 0.2, limestone)
      roofEdge(k, w, h)
      // Blank limestone above the wall on Tennis Court Terrace. Keep
      // the two rows of paired lights on the unphotographed inner sides.
      if (i >= 3) return
      const n = Math.max(1, Math.round(w / 3.69))
      for (let j = 0; j < n; j++)
        for (const y of [1.62, 4.71]) casement(k, w * ((j + 0.5) / n - 0.5), y, 1.91, 2.21, true)
    })
  }
  const [a, b, c, d, e, f] = points.map(([x, z]): Point => [x, h, z])
  k.tri(f, a, b, cap)
  k.tri(f, b, e, cap)
  k.tri(b, c, d, cap)
  k.tri(b, d, e, cap)
  elevation(k, site, points[0], points[5], (w) => {
    k.at(-0.575, 0, 0.205, 0, () => roofEdge(k, w - 1.15, upper))
    for (const x of [-w / 2 + 2, w / 2 - 1.9]) casement(k, x, 7.99, 1.24, 1.85)
  })
}

export default {
  id: 'w140358944',
  name: 'Foundress Court, Pembroke College',
  view: [250.35, 232.72, 246.56, 232.8, 4.59],
  wall: ashlar,
  roof: 'metal:#828785',
  shell(site) {
    // Keep the original surveyed main roof. The low wing is drawn
    // separately on its original corners, leaving collision unchanged.
    return { ...site, points: site.points.slice(0, 15) }
  },
  extra(k, site, h) {
    terraceWing(k, site, h)
    dialEnd(k, site, h)
  },
  facade(k, { x, z, w, h }) {
    if (z > 270.4 && x > 238) return true
    if (x > 252) {
      k.at(0, 0, 0.205, 0, () => serviceBays(k, w + 0.41, h))
      return true
    }
    const street = x > 245 && z < 245
    const end = x > 243 && x < 245 && z > 245 && z < 246
    if (street || end) {
      const n = street ? Math.round(w / 2.71) : 1
      const lights: Opening[] = []
      for (let i = 0; i < n; i++) {
        const u = street ? w * ((i + 0.5) / n - 0.5) : w / 2 - 1.83
        for (const y of [4.66, 7.85]) lights.push(opening(u, street ? 0.54 : 1.21, y - 0.96, y + 0.96))
      }
      k.at(0, 0, 0.197, 0, () => {
        surround(k, w, h, lights)
        lights.forEach((o, i) => light(k, o, o.x, o.w, i + 2, end ? 'glass:#adc8cc' : undefined))
        if (end) {
          const top = lights[1]
          panel(k, top.x, top.sill + 0.33, -0.103, top.w - 0.14, 0.48, 'glass:#a2aba6')
          k.box(top.x, top.sill + 0.59, -0.089, top.w - 0.1, 0.045, 0.067, frame)
          k.cyl(w / 2 - 0.73, 4.28, 0.068, 0.068, 0.068, 8.65, 'metal:#9c9d94', 7)
          k.box(w / 2 - 0.73, 8.65, 0.063, 0.41, 0.25, 0.21, cap)
        }
      })
      return true
    }
    const n = Math.max(1, Math.round(w / 3.69))
    for (const y of [0.18, h / 3, (2 * h) / 3, h - 0.19]) {
      k.box(0, y, 0.039, w, 0.216, 0.144, ashlar)
      k.box(0, y - 0.12, 0.051, w, 0.021, 0.055, '#877e68')
    }
    for (let i = 0; i < n; i++) {
      const u = w * ((i + 0.5) / n - 0.5)
      const width = Math.min(1.99, w / n - 0.455)
      for (let j = 0; j < 3; j++) {
        const y = ((j + 0.51) * h) / 3
        k.box(u, y, 0.038, width + 0.129, 2.318, 0.069, '#635e51')
        k.box(u, y, 0.078, width, 2.21, 0.044, 'glass:#61717d')
        for (const s of [-1, 1]) k.box(u + s * (width / 2 + 0.095), y, 0.112, 0.145, 2.376, 0.241, ashlar)
        k.box(u, y - 1.162, 0.132, width + 0.293, 0.093, 0.282, '#d4c7ad')
        k.box(u, y, 0.12, 0.069, 2.266, 0.064, '#d5cdbb')
      }
    }
    return true
  },
} satisfies BuildingDetail
