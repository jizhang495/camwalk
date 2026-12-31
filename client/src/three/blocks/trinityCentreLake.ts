import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck, opening } from '../regional/accordiaParts'
import { beam } from '../regional/conduitShell'
import { panel, shelf, wall } from '../regional/eddingtonElevations'
import { door, light, pierced, type Opening } from '../regional/ironworksParts'
import { rail, stair } from '../regional/places/plans/trinityCentre'
import { bistro, disc } from '../regional/shopProps'
import { windowGlass } from '../wallPanel'
import { glazedEntrance } from './shopDisplays'
import { along, buff, coping, frame, glazing, guard, letters, plinth } from './trinityCentreParts'

// https://thetrinitycentre.uk.com/assets/front1-B71Ff1fs.jpg
// The golden brick bays follow the turns of the mapped lake edge. The
// staircase, window proportions and room depths are estimates.
const top = 7.98,
  upper = 4.02
const bronze = 'metal:#656962'

// The estate's May 2026 listing shows paired doors under a transom,
// bright chairs, dark leather seating and strips in the pale ceiling.
// https://cambridgesciencepark.co.uk/amenities/trinity-centre/
function room(k: Kit, w: number, h: number) {
  const l = -w / 2,
    r = w / 2
  k.at(l, 0, 0, 0, () => glazing(k, w, h, 6, undefined, bronze))
  // The adjoining windows turn through 29 degrees. Taper each room
  // behind its glass so the linings stay inside both brick returns.
  const inset = 0.938
  const floor: Vec2[] = [
    [l, 0],
    [r, 0],
    [r - inset, -4.73],
    [l + inset, -4.73],
  ]
  deck(k, floor, -0.005, '#76614b')
  deck(k, floor, h, '#9d988a', true)
  for (let i = 0; i < 16; i++) {
    const d = 0.505 + i * 0.212
    shelf(k, 0, h - 0.009, w - (2 * inset * d) / 4.73, -d + 0.028, -d, '#625e52')
  }
  wall(k, l, 0, l + inset, -4.73, 0, h, '#807b7c')
  wall(k, r - inset, -4.73, r, 0, 0, h, '#807b7c')
  panel(k, 0, h / 2, -4.73, w - 2 * inset, h, '#675c57')
  k.box(0, 2.194, 0.027, w, 0.072, 0.068, bronze)
  const large = w > 6
  if (large) {
    // The name sits on both glazed leaves inside the restaurant.
    k.at(0, 0, -4.686, 0, () => glazedEntrance(k, 1.98, 2.247, frame, true))
  }
  for (const side of [-1, 1]) {
    k.box(side * 0.106, 1.19, 0.086, 0.032, 0.584, 0.04, frame)
    const seat = large ? (side < 0 ? '#327567' : '#315890') : side < 0 ? '#824576' : '#a87336'
    k.at(side * w * 0.239, 0, -1.438, side * 0.337, () => bistro(k, '#a47c4a', seat))
    k.cyl(side * w * 0.245, h - 0.022, -1.54, 0.093, 0.093, 0.03, '#dad2b2', 8)
    const x = side * (w - 1.48) * 0.286
    k.box(x, 0.274, -3.16, (w - 1.48) * 0.36, 0.55, 0.737, '#29383c')
    k.box(x, 0.696, -3.466, (w - 1.48) * 0.371, 0.4, 0.261, '#243239')
    if (large) k.sign(side * 0.49, 1.481, -4.555, 0.685, 0.153, 'Trinity Baristas', 'transparent', '#eceadf')
    else {
      panel(k, x, 1.694, -4.673, 0.585, 0.83, '#b7b0a5')
      panel(k, x, 1.568, -4.659, 0.549, 0.475, '#476242')
      disc(k, x, 1.58, -4.65, 0.155, '#c2a16f')
    }
  }
}

// Narrow cover strips on the fixed lights and a higher transom over
// the double doors. Keep the glazing flush at the back of the reveal.
const ribbon = (x: number, y: number, width: number, n: number, balcony = false) =>
  opening(x, y, width, balcony ? 2.511 : 2.071, (k, w, h) => {
    const pitch = w / n,
      t = balcony ? 2.016 : 0.707
    const panes = ['glass:#30413f', 'glass:#3a514c', 'glass:#2b4040', 'glass:#43524c']
    for (let j = 0; j < n; j++) {
      const u = (j + 0.5) * pitch - w / 2
      windowGlass(k, u, h / 2, 0, pitch, h, j + 2, false, panes[(j + n) % panes.length])
    }
    for (let j = 0; j <= n; j++) k.box(j * pitch - w / 2, h / 2, 0.029, 0.056, h, 0.072, frame)
    for (const level of [0.035, t, h - 0.035]) k.box(0, level, 0.035, w, 0.064, 0.069, frame)
    if (balcony) {
      for (const s of [-1, 1]) k.box(s * 0.101, 1.123, 0.089, 0.026, 0.418, 0.042, frame)
    }
  })

function lakeBay(k: Kit, w: number, edge: number) {
  const holes: Opening[] = [],
    x = w / 2
  if (edge === 2) {
    holes.push(opening(x - 0.91, upper, 1.14, 2.14, door('metal:#e9e6d9')))
    holes.push(opening(w - 1.23, 0.061, 1.55, 2.526, door('#69867c')))
  }
  if (edge === 3 || edge === 4) {
    holes.push(opening(x, 0.044, w - 0.946, 2.881, room))
    holes.push(ribbon(x, upper + 0.025, w - 1.12, edge === 4 ? 6 : 4, true))
    for (const y of [2.458, 6.102]) {
      k.cyl(w - 0.213, y, 0.054, 0.148, 0.148, 0.11, frame, 10, Math.PI / 2)
      k.cyl(w - 0.213, y, 0.114, 0.118, 0.118, 0.064, '#e6e4d4', 10, Math.PI / 2)
      k.box(w - 0.213, y, 0.153, 0.264, 0.035, 0.019, frame)
    }
    if (edge === 4) letters(k, x, 7.079, 7.307, 0.778)
  }
  if (edge === 5 || edge === 6 || edge === 7) {
    holes.push(ribbon(x, 0.714, w - 0.742, 4), ribbon(x, 4.774, w - 0.76, 4))
  }
  if (edge === 8) holes.push(ribbon(x, 4.766, w - 0.85, 12))
  if (edge === 18) {
    for (let i = 0; i < 4; i++) holes.push(opening(((i + 0.5) * w) / 4, 4.864, 3.47, 1.773, light({ cols: 3 })))
    holes.push(opening(x, 0.076, 1.142, 2.253, door('#5e6261')))
  }
  pierced(k, [0, w], [-0.82, top], buff, holes, [[-0.82, -0.014, plinth]])
  k.box(x, top, -0.063, w + 0.037, 0.065, 0.176, coping)
}

// One full turn from the lower deck to the far end of the upper balcony.
function escapeStair(k: Kit) {
  k.at(stair[0], 0, stair[1], 0, () => {
    const count = 22,
      rise = upper / count
    const edge = (i: number): Vec2 => {
      const a = Math.PI * ((2 * i) / count + 0.5)
      return [1.038 * Math.cos(a), 1.038 * Math.sin(a)]
    }
    k.cyl(0, 2.466, 0, 0.087, 0.087, 5.347, frame, 8)
    for (let i = 0; i < count; i++) {
      const [x, z] = edge(i),
        [u, v] = edge(i + 1),
        y = rise * (i + 1)
      k.tri([0, y, 0], [u, y, v], [x, y, z], frame)
      wall(k, u, v, x, z, y - 0.056, y, frame)
      if (i % 2 === 0) k.box(x, y + 0.426, z, 0.041, 0.97, 0.041, frame)
      for (const h of [0.466, 1.047]) beam(k, [x, y - rise + h, z], [u, y + h, v], 0.041, 0.041, frame)
    }
  })
}

function balcony(k: Kit, ring: Vec2[]) {
  // Set back from the planted edge of the lower terrace, with an open
  // return to the helical flight. Keep w1320103050 open on its left.
  const outside: Vec2[] = [
    [-33.64, -17.72],
    [-34.46, -14.96],
    [-35.66, -9.87],
    [-35.22, -5.89],
    [-34.42, -1.09],
    ring[5],
  ]
  const slab = [...outside, ring[4], ring[3], [-31.27, -17.62]] satisfies Vec2[]
  deck(k, slab, upper, 'flags:#ada38e')
  deck(k, slab, upper - 0.242, '#8a7f70', true)
  outside.slice(1).forEach(([x, z], i) => {
    wall(k, ...outside[i], x, z, upper - 0.242, upper, buff)
  })
  guard(k, outside, upper)
  k.box(-32.05, upper - 0.097, -17.876, 2.72, 0.191, 1.019, frame)
  escapeStair(k)
  // The deck on the map has a paving layer. Give it a brick nosing
  // and short concrete supports down to the water below.
  rail.slice(1).forEach((b, i) =>
    along(k, rail[i], b, (w) => {
      wall(k, 0, 0, w, 0, -0.754, -0.19, buff)
      for (let j = 0; j < 3; j++) k.box(((j + 0.5) * w) / 3, -0.853, -0.33, 0.3, 0.964, 0.346, '#696655')
    })
  )
}

export function lakeWing(k: Kit, p: Vec2[]) {
  const shoulder: Vec2 = [-6.11, -3.57]
  const ring = [...p.slice(2, 9), shoulder, p[18], p[19]]
  deck(k, ring, top - 0.012, 'matte:#8f8981')
  ring.forEach((a, i) =>
    along(k, a, ring[(i + 1) % ring.length], (w) => lakeBay(k, w, [2, 3, 4, 5, 6, 7, 8, 9, 18, 19][i]))
  )
  // Low screened plant above the two-storey wing on the TL4560 composite.
  for (const [x, z, w, d, h] of [
    [-21.18, -17.05, 12.94, 7.41, 1.775],
    [-11.34, -11.91, 6.89, 6.66, 1.814],
    [-13.01, -6.56, 8.44, 3.67, 1.065],
  ]) {
    k.box(x, top + h / 2 - 0.065, z, w, h, d, 'ribbedMetal:#a4a4a0')
    k.box(x, top + h - 0.052, z, w + 0.072, 0.062, d + 0.07, coping)
  }
  balcony(k, p)
  // Small lower service enclosure behind the spiral.
  const tail = [p[19], ...p.slice(20), p[0], p[1], p[2]]
  deck(k, tail, 3.754, 'matte:#83817b')
  tail.slice(1).forEach((b, i) =>
    along(k, tail[i], b, (w) => {
      pierced(
        k,
        [0, w],
        [-0.49, 3.79],
        buff,
        i === 3 ? [opening(w / 2, 0.052, 1.15, 2.22, door('#697172'))] : []
      )
      k.box(w / 2, 3.799, -0.056, w, 0.069, 0.18, coping)
    })
  )
}
