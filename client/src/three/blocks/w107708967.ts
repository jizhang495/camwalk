import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { block, deck, glazing, onSide, rect } from '../regional/judgeParts'
import { mix, polygon, prism, step } from '../regional/leysParts'
import { concrete, fenLights, gault, lead, screenedBay } from './peterhouseFen'
import { near } from './regionalDetails'
import type { BuildingDetail } from './types'

// Historic England, list entry 1350395 (2003), describes the T, end curve,
// Crittalls and glass lantern. The 2012 second-floor drawing shows the terraces
// over the west end and the last part of the link. Both stay below the roughcast.
// https://historicengland.org.uk/listing/the-list/list-entry/1350395
// https://www.pet.cam.ac.uk/sites/default/files/inline-files/newsletter%202012.pdf#page=9
const parapet = 6.454,
  top = 9.12
const pier = 'brick:#784f49',
  cast = 'plaster:#e1dcca',
  frame = 'enamel:#e2e1d4'

// Low screen in the first bay of the walk. The real entrance sits back under
// the centre line of the wing, inside a solid footprint in this layer.
function portal(k: Kit, x: number, y: number) {
  block(k, [x - 1.11, x + 1.11], [y, y + 2.74], [-0.19, 0.018], 'portland:#dcd2ba')
  block(k, [x - 1.15, x + 1.15], [y + 2.24, y + 2.74], [0.018, 0.092], 'portland:#efe8d9')
  for (const s of [-1, 1]) {
    const c = x + s * 0.437
    rect(k, c - 0.43, c + 0.43, y, y + 2.24, 0.035, 'matte:#543d2e')
    glazing(k, [c - 0.34, c + 0.34], [y + 0.64, y + 2.12], 0.045, '#724e33', 'glass:#313c44', {
      rails: [0.38, 0.77],
    })
    k.box(x + s * 0.087, y + 1.08, 0.106, 0.039, 0.34, 0.053, 'metal:#a08955')
  }
  k.box(x, y - 0.055, 0.041, 2.24, 0.11, 0.32, concrete)
}

function undercroft(k: Kit, w: number, east: boolean) {
  const span = w / 4
  for (let i = 0; i < 4; i++) {
    const l = i * span,
      r = l + span,
      c = (l + r) / 2
    if (i === 0) block(k, [l, l + 0.22], [-0.52, 2.88], [-0.228, 0.02], pier, 'fr')
    if (i === 3) block(k, [r - 0.22, r], [-0.52, 2.88], [-0.228, 0.02], pier, 'fl')
    else block(k, [r - 0.22, r + 0.22], [-0.52, 2.88], [-0.228, 0.02], pier, 'flr')
    screenedBay(k, [l + 0.22, r - 0.22], [-0.53, 2.88], pier)
    if (east && i === 3) portal(k, c, 0.23)
  }
  block(k, [0, w], [2.88, 3.244], [-0.24, 0.024], concrete, 'fu')
}

// A glazed stair light breaks the long rear passage wall.
function passage(k: Kit, w: number) {
  const a = 9.43,
    b = 13.95
  for (const [l, r, xs] of [
    [0, a, [2.51, 6.89]],
    [b, w, [16.4, 20.17, 24.03, 27.79, 31.48, 34.57]],
  ] as const) {
    rect(k, l, r, -1.92, 1.46, 0, gault)
    fenLights(k, [l, r], 1.46, 1.02, [...xs], 2.36, 4, gault)
    rect(k, l, r, 2.48, 4.37, 0, gault)
    fenLights(k, [l, r], 4.37, 0.96, [...xs], 2.36, 4, gault)
    rect(k, l, r, 5.33, parapet, 0, gault)
  }
  rect(k, a, b, -0.44, 0.68, 0, gault)
  block(k, [a, b], [0.68, 5.89], [-0.137, 0], gault, 'lrtu')
  glazing(k, [a, b], [0.68, 5.89], -0.137, '#b1beb9', 'glass:#809798', {
    posts: Array.from({ length: 16 }, (_, i) => (i + 1) / 17),
    rails: Array.from({ length: 19 }, (_, i) => (i + 1) / 20),
    bar: 0.024,
  })
  rect(k, a, b, 5.89, parapet, 0, gault)
}

function lower(k: Kit, p: Vec2[]) {
  // A shallow arc over the chamfer. Its maximum departure from the mapped
  // chord is 18 cm at the middle, including the projecting sills.
  const rounded = Array.from({ length: 3 }, (_, i): Vec2 => {
    const t = (i + 1) / 4,
      [x, z] = mix(p[0], p[1], t),
      bulge = 0.56 * t * (1 - t)
    return [x - 0.217 * bulge, z + 0.976 * bulge]
  })
  const ring = [p[0], ...rounded, ...p.slice(1)]
  deck(k, ring, parapet, 'metal:#858681')
  ring.forEach((a, j) => {
    const i = Math.max(0, j - 3)
    onSide(k, a, ring[(j + 1) % ring.length], (w) => {
      if (i === 7) passage(k, w)
      else if (i === 3) rect(k, 0, w, -0.5, parapet, -0.045, gault)
      else {
        const bridge = i === 2 || i === 4
        const arc = i === 0,
          end = i === 6 || i === 8,
          bands = i <= 2
        const width = arc ? w - 0.064 : end ? 1.56 : 2.56
        // Look west from the lawn. Five openings follow the one on the curve.
        const xs =
          arc || end
            ? [w / 2]
            : i === 1
              ? [1.99, 5.92, 9.84, 13.77, 17.7]
              : bridge
                ? [1.91, 5.66, 9.4, 13.17]
                : [2.19, 6.82]
        if (bridge) undercroft(k, w, i === 4)
        else {
          const base = i <= 1 || i === 8 ? -1.92 : -0.5
          const sill = end ? 1.76 : 0.76,
            head = end ? 2.34 : 2.55
          rect(k, 0, w, base, sill, 0, gault)
          fenLights(k, [0, w], sill, head - sill, xs, end ? 3.17 : width, arc ? 1 : end ? 6 : 4, gault, bands)
          rect(k, 0, w, head, 3.244, 0, gault)
          if (i === 1 || i === 8) block(k, [0, w], [-1.91, -0.24], [0, 0.032], pier, 'ft')
        }
        fenLights(k, [0, w], 3.244, 1.94, xs, width, arc ? 1 : end ? 2 : 4, gault, bands)
        rect(k, 0, w, 5.184, parapet, 0, gault)
      }
      block(k, [0, w], [parapet - 0.093, parapet], [0, 0.057], concrete, 'ftu')
    })
  })
}

function upper(k: Kit, p: Vec2[]) {
  const wing = [
    step(p[1], p[2], 5.45),
    p[2],
    step(p[2], p[3], 8.07),
    step(p[5], p[4], 8.07),
    p[5],
    p[6],
    p[7],
    step(p[8], p[7], 7.6),
  ]
  deck(k, wing, top, 'metal:#8d908d')
  const bays = [
    [2.02, 6.57, 11.46],
    [2.1, 5.95],
    [2.8],
    [2.16, 6.25],
    [2.19, 6.82],
    [2.83],
    [2.83, 7.24, 16.83, 21.8, 26.5],
    [2.83],
  ]
  wing.forEach((a, i) =>
    onSide(k, a, wing[(i + 1) % wing.length], (w) => {
      rect(k, 0, w, parapet, 6.686, 0, cast)
      fenLights(k, [0, w], 6.686, 1.64, bays[i], i === 2 ? 2.7 : 1.58, i === 2 ? 4 : 2, cast)
      rect(k, 0, w, 8.326, top, 0, cast)
      block(k, [0, w], [top - 0.12, top], [-0.04, 0.16], concrete, 'ftu')
    })
  )
  // Roof lantern on the centre line, framed round its circumference.
  onSide(k, p[7], p[8], () => {
    const x = 11.72,
      z = -2.88
    k.box(x, 9.98, z, 2.65, 1.72, 3.15, 'plaster:#d1c6ac')
    const base = 10.84,
      cap = 14.32,
      ring = polygon(x, z, 0.77, 12)
    prism(k, ring, [base, cap], 'glass:#76909a', lead)
    for (const [u, v] of ring) k.box(u, (base + cap) / 2, v, 0.06, cap - base, 0.06, frame)
    for (const y of [base, 12.06, 13.21, cap]) k.cyl(x, y, z, 0.8, 0.8, 0.084, lead, 12)
    // Long glazed rooflight over the back corridor.
    k.box(x, top + 0.11, -1.02, 11.55, 0.22, 1.43, 'glass:#74848a')
    for (let i = -6; i <= 6; i++) k.box(x + i * 0.91, top + 0.239, -1.02, 0.06, 0.062, 1.45, frame)
  })
}

export default {
  id: 'w107708967',
  name: 'Fen Court, Peterhouse',
  partOf: 'w157556168',
  view: [-23.455, 383.875, -30.123, 367.695, 3.465],
  wall: gault,
  roof: lead,
  eaves: parapet,
  roofRise: top - parapet,
  mass(k, site) {
    const p = site.points
    if (p.length !== 9 || !near(p[0], -41.9, 370.9) || !near(p[6], -7.5, 358.5)) return false
    lower(k, p)
    upper(k, p)
    return true
  },
} satisfies BuildingDetail
