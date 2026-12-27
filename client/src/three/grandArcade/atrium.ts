import type { Vec2 } from '../../geo'
import { bridgeStart, hallEnd, hallHalf } from '../arcadePlan'
import { mannequin } from '../blocks/shopDisplays'
import type { Kit } from '../kit'
import { escalator } from './courtFixtures'
import { escalatorBank } from './courtFurniture'
import { jlEntrance } from './jlApproach'
import { first, second } from './levels'
import { mallDisplay } from './mallDisplays'
import { galleryLights, galleryPaving, galleryRail, galleryScreen } from './mallGallery'
import { shopWindow } from './mallShops'
import { court, south } from './plan'
import { castleEscalator, courtDeck, courtSides } from './upperCourt'
import { andrewsHead, crossingHead, galleryHead } from './upperGalleries'

// The court is a skewed four-sided vault. Its support lines follow the
// ground-floor shop edges of w375384960 and the two open gallery levels
// w1539977595/96 and w1541037816. Heights and display depths are estimates.
// https://www.love-cambridge.com/down-your-street-grand-arcade/
// https://www.geograph.org.uk/photo/6499387
const buff = 'portland:#f6d8ac',
  foot = 'stone:#8e7869',
  rail = 'metal:#333943',
  silver = 'metal:#d4d0c6',
  lamp = '!#fff1ce',
  soffit = '#fff4de',
  pane = 'plateGlass:#bad6df'
const eaves = 16.32
type Point = [number, number, number]

// The mid-point is on the shop glass. Local +Z faces the shoppers.
function edge(k: Kit, [x, s]: Vec2, [u, t]: Vec2, paint: (width: number) => void) {
  k.at((x + u) / 2, 0, -(s + t) / 2, Math.atan2(t - s, u - x), () => paint(Math.hypot(u - x, t - s)))
}

function panel(k: Kit, x: number, y: number, z: number, w: number, h: number, tint: string, low = 1, high = 1) {
  const a = x - w / 2,
    b = x + w / 2
  k.tri([a, y, z], [b, y, z], [b, y + h, z], tint, undefined, [low, low, high])
  k.tri([a, y, z], [b, y + h, z], [a, y + h, z], tint, undefined, [low, high, high])
}

// Interpolate the actual four edges. Bends coincide with glazing nodes, so
// the lattice reaches both arms and the John Lewis curtain wall exactly.
// https://www.geograph.org.uk/photo/6660579
function* vault(k: Kit, glass: string) {
  const [, a, b, c, d, e, f, g, , h, i] = court
  const mix = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  function at(col: number, row: number): Point {
    const u = col / 16,
      v = row / 18
    const near = col <= 7 ? mix(a, i, col / 7) : mix(i, h, (col - 7) / 9)
    const far = col <= 6 ? mix(c, d, col / 6) : col <= 11 ? mix(d, e, (col - 6) / 5) : mix(e, f, (col - 11) / 5)
    const left = row <= 7 ? mix(a, b, row / 7) : mix(b, c, (row - 7) / 11)
    const right = row <= 9 ? mix(h, g, row / 9) : mix(g, f, (row - 9) / 9)
    const along = mix(near, far, v),
      across = mix(left, right, u)
    const base = mix(mix(a, h, u), mix(c, f, u), v)
    return [
      along[0] + across[0] - base[0],
      eaves + 1.39 * 16 * u * (1 - u) * v * (1 - v),
      base[1] - along[1] - across[1],
    ]
  }
  const shade = ([x, y, z]: Point) => 1.1 - 0.19 * (y - eaves) + 0.13 * Math.cos(x * 0.48 + z * 0.37)
  const nodes = Array.from({ length: 19 }, (_, row) => Array.from({ length: 17 }, (_, col) => at(col, row)))
  for (let row = 0; row < 18; row++) {
    for (let col = 0; col < 16; col++) {
      const flip = (col + row) % 2
      const p = nodes[row + flip][col],
        q = nodes[row + 1 - flip][col + 1]
      const r = nodes[row + flip][col + 1],
        s = nodes[row + 1 - flip][col]
      k.tri(p, q, r, glass, undefined, [shade(p), shade(q), shade(r)])
      k.tri(p, s, q, glass, undefined, [shade(p), shade(s), shade(q)])
      const dx = q[0] - p[0],
        dy = q[1] - p[1],
        dz = q[2] - p[2]
      k.box(
        (p[0] + q[0]) / 2,
        (p[1] + q[1]) / 2 - 0.087,
        (p[2] + q[2]) / 2,
        0.108,
        0.14,
        Math.hypot(dx, dy, dz) + 0.038,
        '#e2eaec',
        -Math.atan2(dy, dz),
        Math.atan2(dx, Math.hypot(dy, dz))
      )
      // The fine wires run between opposite nodes of each diamond.
      if (!flip) {
        panelWire(k, p, r)
        panelWire(k, s, q)
      }
    }
    if (row % 6 === 5) yield
  }
}

function panelWire(k: Kit, a: Point, b: Point) {
  const p: Point = [a[0], a[1] - 0.06, a[2]],
    q: Point = [b[0], b[1] - 0.06, b[2]]
  const r: Point = [p[0], p[1], p[2] + 0.019],
    s: Point = [q[0], q[1], q[2] + 0.019]
  k.tri(p, q, r, 'metal:#a6aeb7')
  k.tri(q, s, r, 'metal:#a6aeb7')
}

// Solid blue-grey parapet above the department store, horizontal blades
// along the other three edges. Both openings remain clear to 12.6 metres.
function cornice(k: Kit, w: number, solid: boolean, base: number) {
  k.box(0, (base + 14.5) / 2, 0, w + 0.025, 14.5 - base, 0.12, buff)
  k.box(0, 14.48, 0.077, w, 0.117, 0.213, 'portland:#e6bf8b')
  k.box(0, (14.5 + eaves) / 2, -0.029, w + 0.025, eaves - 14.45, 0.11, solid ? '#8295ab' : rail)
  if (!solid) for (let j = 1; j < 9; j++) k.box(0, 14.5 + j * 0.2, 0.083, w, 0.043, 0.154, '#95a0ac', 0.27)
  const n = Math.ceil(w / 2.25)
  for (let i = 0; i <= n; i++)
    k.box(w * (i / n - 0.5), 15.4, 0.137, solid ? 0.101 : 0.24, 1.77, 0.125, '#758598')
  k.box(0, eaves - 0.081, 0.085, w + 0.08, 0.182, 0.29, rail)
}

function pier(k: Kit, x: number, width: number, gallery = false) {
  k.box(x, 0.42, -0.301, width, 0.84, 0.739, foot)
  if (gallery) {
    k.box(x, 2.7, -0.302, width, 3.72, 0.724, buff)
    k.box(x, 8.95, 0, width, 8.94, 0.204, buff)
    k.box(x, first + 0.309, 0, width + 0.019, 0.618, 0.228, foot)
  } else k.box(x, 6.755, -0.302, width, 11.83, 0.724, buff)
  if (width < 0.5) return
  for (const y of [3.69, 8.57]) {
    k.box(x, y, 0.094, 0.171, 0.462, 0.077, rail)
    k.box(x, y - 0.229, 0.099, 0.142, 0.014, 0.056, lamp)
  }
}

function blade(k: Kit, name: string, width: number) {
  k.box(0, 6.91, 0.112, width, 5.386, 0.132, '#242731')
  k.sign(0, 6.91, 0.196, 4.77, width * 0.68, name, 'transparent', '#fff9ee', 0, {
    font: 'Arial',
    weight: 500,
    vertical: true,
    tracking: 0.059,
  })
}

// Pale slab edges, lit stock and the reflected diamond grid all sit behind
// a single glazed skin. The side unit is shallower than the entrance bay.
// https://www.novaloca.com/propertydocuments/34_191A3U00_5c8e7b6f-c8bb-4243-bff6-ddfa1d23fbe7.pdf#page=2
function johnLewis(k: Kit, width: number, entrance: boolean, night: boolean) {
  const w = width - 0.78,
    panes = entrance ? 5 : 4,
    pitch = w / panes
  const ivory = '#fff4dc',
    graphite = 'metal:#30393a'
  for (const side of [-1, 1]) {
    // The first jamb backs onto the two upper John Lewis landings.
    pier(k, (side * (width - 0.39)) / 2, 0.39, !entrance && side < 0)
    k.box((side * w) / 2, 6.31, -0.51, 0.11, 12.62, 1.04, buff)
    k.box(side * (w / 2 + 0.09), 6.31, -0.011, 0.081, 12.62, 0.184, 'portland:#dfb57f')
  }
  // The lobby begins at the glass line. Keep the full width between
  // the illuminated jambs clear, including the strip of floor below.
  const portal = 3 * pitch,
    [a, b] = jlEntrance,
    clear = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (entrance) {
    const cheek = (w - clear) / 2
    panel(k, 0, 3.18, -1.02, w, 9.47, '#ceb991', 0.98, 1.52)
    k.box(0, 3.21, -0.51, clear, 0.06, 1.02, ivory)
    for (const side of [-1, 1]) {
      const x = (side * (clear + cheek)) / 2
      panel(k, x, 0, -1.02, cheek, 3.18, '#ceb991')
      k.box(x, 0.012, -0.51, cheek, 0.024, 1.02, ivory)
    }
  } else {
    panel(k, 0, 0, -1.02, w, 12.65, '#ceb991', 0.76, 1.52)
    k.box(0, 0.012, -0.51, w, 0.024, 1.02, ivory)
  }
  k.box(0, 12.59, -0.51, w, 0.079, 1.04, buff)
  for (const y of [4.94, 9.77, 12.55]) {
    k.box(0, y - 0.19, -0.66, w, 0.38, 0.76, ivory)
    k.box(0, y - 0.416, -0.64, w - 0.14, 0.037, 0.065, lamp)
  }
  for (let j = 0; j < panes; j++) {
    const x = (j + 0.5 - panes / 2) * pitch
    const display = !entrance || j === 0 || j === panes - 1
    if (display) {
      const tint = ['#4e4844', '#825648', '#bd9271', '#505767'][j % 4]
      panel(k, x, 0.04, -0.972, pitch - 0.11, 3.78, tint, 0.57, 1.51)
      k.box(x, 0.204, -0.52, pitch - 0.22, 0.37, 0.71, '#e7ceab')
      k.box(x, 2.79, -0.43, pitch - 0.36, 0.047, 0.059, lamp)
      if (j % 2 || (!j && entrance)) {
        const fabric = j === 3 ? '#dcb96c' : j ? '#b3534c' : '#32626f'
        k.at(x, 0, -0.726, 0, () => mannequin(k, 0, fabric, j === 1, 0.389))
        for (const side of [-1, 1]) k.box(x + side * 0.721, 1.48, -0.911, 0.035, 2.19, 0.027, lamp)
      } else {
        // Backlit shelves on the approach from St Andrew's Street.
        for (let n = 0; n < 3; n++) {
          const y = 0.62 + 0.581 * n
          k.box(x, y, -0.61, 1.41, 0.05, 0.45, ivory)
          const finishes = ['#c28d52', '#f6debf', '#966050', '#6f9695', '#39576d']
          for (let i = -1; i <= 1; i++) {
            const h = 0.257 + ((i + 1 + n + j) % 3) * 0.052
            const mid = x + i * 0.415
            k.box(mid, y + h / 2 + 0.025, -0.55, 0.303, h, 0.21, finishes[(i + 1 + n + j) % finishes.length])
            k.box(mid, y + h + 0.025, -0.55, 0.316, 0.034, 0.227, ivory)
          }
        }
      }
    }
    panel(k, x, 4.94, -0.973, pitch - 0.089, 3.73, j % 3 ? '#796250' : '#53555d', 0.65, 1.82)
    k.box(x, 7.29, -0.648, pitch - 0.371, 0.059, 0.053, lamp)
    const fabrics = ['#9a543a', '#533d41', '#f6e5c1', '#c99258', '#40564d']
    for (let i = -2; i <= 2; i++) {
      const u = x + i * 0.319
      const h = 0.97 + 0.08 * ((i + j + 2) % 4)
      const tint = fabrics[(i + j + 2) % fabrics.length]
      panel(k, u, 6.37 - h, -0.801, 0.292, h, tint, 0.83, 1.14)
      k.tri([u - 0.146, 6.37, -0.801], [u + 0.146, 6.37, -0.801], [u, 6.5, -0.729], tint)
    }
    k.box(x, 5.883, -0.235, pitch, 0.046, 0.031, graphite)
    const start = entrance && (j === 2 || j === 3) ? 4.62 : 0
    if (j) k.box(x - pitch / 2, (12.64 + start) / 2, -0.021, 0.076, 12.64 - start, 0.129, graphite)
    if (display) k.box(x, 1.59, -0.014, pitch - 0.022, 3.18, 0.011, pane)
  }
  const sky = night ? 'glass:#37465c' : 'glass:#a4b8b7'
  panel(k, 0, 9.65, -0.187, w, 2.96, sky, 0.84, 1.24)
  for (let j = 0; j < panes; j++) {
    for (const side of [-1, 1]) {
      const x = (j + 0.5 - panes / 2) * pitch
      const a = x - (side * pitch) / 2,
        b = x + (side * pitch) / 2
      k.tri([a, 9.66, -0.15], [b, 12.54, -0.15], [a, 9.72, -0.15], '#637881')
      k.tri([b, 12.54, -0.15], [b, 12.6, -0.15], [a, 9.72, -0.15], '#637881')
    }
  }
  k.box(0, 7.89, -0.012, w, 9.42, 0.012, pane)
  for (const y of [3.18, 4.64, 6.68, 8.72, 10.76, 12.58]) k.box(0, y, 0.016, w, 0.041, 0.071, graphite)
  if (!entrance) return
  // The illuminated portal is framed by a pair of white cheeks.
  const jamb = (portal - clear) / 2
  for (const side of [-1, 1]) {
    k.box((side * (clear + jamb)) / 2, 1.59, 0.011, jamb, 3.18, 0.094, '!#fff8ec')
    k.box(side * (clear / 2 + 0.037), 1.59, -0.521, 0.074, 3.18, 1.04, silver)
  }
  k.box(0, 3.89, 0.018, portal, 1.39, 0.12, '!#fff8ec')
  k.sign(0, 4.028, 0.094, 5.95, 0.582, 'JOHN LEWIS', 'transparent', '#22232a', 0, {
    font: 'Arial',
    weight: 600,
    tracking: 0.248,
    height: 0.88,
  })
  k.sign(0, 3.557, 0.094, 3.14, 0.33, '& PARTNERS', 'transparent', '#22232a', 0, {
    font: 'Arial',
    weight: 600,
    tracking: 0.224,
    height: 0.94,
  })
  k.box(pitch, 7.71, -0.153, pitch - 0.179, 1.81, 0.085, ivory)
  for (let j = 0; j < 3; j++) k.box(0.57 + 0.197 * j, 7.71, -0.153, 0.08, 1.81, 0.074, ivory)
  for (const [y, text] of [
    [7.99, 'JOHN'],
    [7.44, 'LEWIS'],
  ] as const)
    k.sign(pitch, y, -0.093, 2.15, 0.54, text, 'transparent', '#413f3a', 0, {
      font: 'Arial',
      tracking: 0.157,
      weight: 600,
    })
}

// The rounded jewellery windows turn back into the doorway. The recent
// turquoise fascia replaces the brown one in earlier views of the court.
// https://www.novaloca.com/propertydocuments/34_191A3U00_5c8e7b6f-c8bb-4243-bff6-ddfa1d23fbe7.pdf#page=4
function shop(k: Kit, width: number, kind: 'fraser' | 'martens') {
  const w = width - 0.72,
    jewellery = kind === 'fraser'
  const tint = jewellery ? '#fff1d9' : '#302f34',
    door = jewellery ? 1.14 : 1.17
  panel(k, 0, 0, -1, w, 4.31, tint, jewellery ? 0.94 : 0.65, jewellery ? 2.1 : 1.68)
  k.box(0, 0.01, -0.5, w, 0.02, 1, jewellery ? '#f2e8cf' : '#bd9162')
  k.box(0, 4.244, -0.5, w, 0.114, 1, tint)
  k.box(0, 3.16, -0.5, w, 0.033, 0.052, lamp)
  k.at(0, 0.02, 0, 0, () => mallDisplay(k, kind, w, door))
  const radius = jewellery ? 0.188 : 0
  for (const side of [-1, 1]) {
    pier(k, side * (width / 2 - 0.18), 0.36, true)
    k.box((side * w) / 2, 2.136, -0.5, 0.072, 4.272, 1, tint)
    const span = w / 2 - door - radius
    const mid = (side * (w - span)) / 2
    k.box(mid, 1.6, 0, span, 3.2, 0.012, pane)
    k.box(mid, 0.07, 0, span, 0.14, 0.071, jewellery ? foot : rail)
    if (jewellery) {
      const cabinet = w / 2 - door - 0.148
      k.box(side * (door + cabinet / 2), 0.973, -0.236, cabinet, 0.023, 0.017, lamp)
      k.box(mid, 3.141, -0.32, span, 0.039, 0.41, '#f6eee3')
      for (let i = -2; i <= 2; i++)
        k.cyl(mid + (i * span) / 5, 3.119, -0.267, 0.071, 0.071, 0.019, '!#fff9ed', 6)
      for (let j = 0; j < 4; j++) {
        const a = ((j + 0.5) * Math.PI) / 8
        const x = side * (door + radius * (1 - Math.sin(a))),
          z = radius * (Math.cos(a) - 1)
        k.box(x, 1.6, z, 0.076, 3.2, 0.012, pane, 0, -side * a)
        k.box(x, 0.07, z, 0.076, 0.14, 0.071, foot, 0, -side * a)
      }
    }
    k.box(side * door, 1.58, -radius, 0.041, 3.16, 0.074, silver)
    k.box(side * 0.09, 1.18, 0.046 - radius, 0.031, 0.71, 0.035, silver)
  }
  k.box(0, 1.58, -radius, 2 * door, 3.16, 0.013, pane)
  k.box(0, 1.58, -radius, 0.019, 3.16, 0.037, silver)
  if (jewellery) {
    k.box(0, 3.74, -0.099, w, 1.08, 0.26, '#dcb684')
    panel(k, 0, 3.246, 0.037, w - 0.08, 0.985, 'perforated:#42a7b2')
    k.sign(0.88, 3.74, 0.064, 4.26, 0.541, 'FRASER HART', 'transparent', '#fff9ef', 0, {
      font: 'Arial',
      weight: 700,
      height: 0.93,
      tracking: 0.035,
      raised: true,
    })
  } else {
    k.box(0, 3.73, -0.116, w, 1.08, 0.12, 'glass:#46535c')
    k.box(0, 3.71, 0, 2.94, 0.98, 0.096, '#121317')
    k.sign(0, 3.71, 0.071, 2.75, 0.57, 'Dr. Martens', 'transparent', '#ffda31', 0, {
      weight: 900,
      height: 0.94,
      tracking: -0.025,
    })
  }
}

function rear(k: Kit) {
  const [, , , left, lifts, boots, right] = court
  for (const [a, b] of [
    [left, south[0]],
    [south[3], lifts],
  ]) {
    edge(k, a, b, (w) => {
      panel(k, 0, 0.841, 0, w, 3.475, buff)
      panel(k, 0, 0, 0, w, 0.841, foot)
      if (a === south[3]) {
        // Wayfinding on the stone return beside Fraser Hart.
        const x = w / 2 - 1.07
        k.box(x, 1.89, 0.027, 0.89, 1.58, 0.049, rail)
        k.box(x, 1.89, 0.055, 0.72, 0.013, 0.008, silver)
        for (const [height, text] of [
          [2.22, '← South Lifts'],
          [1.56, 'Lion Yard →'],
        ] as const)
          k.sign(x, height, 0.064, 0.84, 0.153, text, 'transparent', '#fffaf1', 0, {
            font: 'Arial',
            height: 0.92,
          })
      }
    })
  }
  edge(k, left, lifts, (w) => {
    for (const s of [-1, 1]) pier(k, s * (w / 2 - 0.18), 0.36, true)
  })
  edge(k, lifts, boots, (w) => {
    shop(k, w, 'fraser')
  })
  edge(k, boots, right, (w) => {
    shop(k, w, 'martens')
  })
}

function turn(k: Kit) {
  const [, , , , , , , near, corner, back, door] = court
  edge(k, near, corner, (w) => pier(k, 0, w, true))
  edge(k, corner, back, (w) => {
    const start = -w / 2
    pier(k, start + 0.6, 1.2, true)
    k.at(start + 5.26, 0, 0, 0, () => shopWindow(k, 'sunglass', 8.12))
    pier(k, start + 9.54, 0.44, true)
    k.box(start + 5.26, 4.286, -0.046, 8.12, 0.096, 0.124, buff)
    k.box(start + 12.11, 2.28, -0.11, 4.83, 4.56, 0.13, buff)
  })
  edge(k, back, door, (w) => {
    k.box(0, 2.28, -0.123, w, 4.56, 0.264, buff)
    k.box(0, 0.42, -0.065, w, 0.84, 0.185, foot)
  })
  k.at(escalator.x, 0, -escalator.s, escalator.yaw, () => {
    k.box(-5.08, 0.42, 3.73, 0.78, 0.84, 0.78, foot)
    k.box(-5.08, 7.13, 3.73, 0.78, 12.58, 0.78, buff)
    k.at(-5.08, 0, 3.34, Math.PI, () => blade(k, 'THE WHITE COMPANY', 0.672))
  })
}

// The White Company and Hobbs have very bright, nearly frameless
// windows. The other three units reuse the same shallow glazed case.
// https://s3-eu-west-1.amazonaws.com/agents-society-assets-files/912eb9002c357e108ed2bac70214850a-letting33570.pdf#page=10
// https://www.novaloca.com/propertydocuments/34_191A3U00_e9fc649e-1a96-42a2-8766-664a7a75cea5.pdf#page=2
type Unit = 'THE WHITE COMPANY' | 'SØSTRENE GRENE' | 'HOBBS' | 'STARBUCKS COFFEE' | 'CASTLE FINE ART'
function upperWindow(k: Kit, w: number, height: number, name: Unit) {
  const art = name === 'CASTLE FINE ART',
    coffee = name === 'STARBUCKS COFFEE',
    home = name === 'SØSTRENE GRENE',
    white = name === 'THE WHITE COMPANY'
  const dark = coffee || home || art
  const finish = coffee ? '#164331' : home ? '#453126' : art ? '#1c2228' : '#fffaef'
  const y = art ? 2.66 : 3.15
  k.box(0, -0.27, -0.521, w, 0.576, 1.041, '#ddc6ac')
  k.box(0, y + 0.009, -0.516, w, 0.052, 1.061, soffit)
  k.box(0, (y + height) / 2, -0.09, w, height - y + 0.03, 0.208, finish)
  panel(k, 0, 0, -1.031, w, y, coffee ? '#654932' : art ? '#e9e0cf' : '#eac5a1', 0.67, 1.94)
  for (const side of [-1, 1]) {
    k.box(side * (w / 2 - 0.073), y / 2, -0.493, 0.146, y, 1.084, finish)
    k.box(side * 1.08, y / 2, 0, 0.048, y, 0.083, silver)
    k.box(side * 0.087, 1.19, 0.052, 0.026, 0.716, 0.043, rail)
    k.box((side * w) / 4, y - 0.11, -0.54, w / 2 - 0.46, 0.024, 0.056, lamp)
  }
  k.box(0, y / 2, -0.01, w - 0.23, y, 0.011, pane)
  k.box(0, 0.044, -0.018, w - 0.222, 0.088, 0.077, silver)
  k.box(0, 1.21, 0, 0.019, 2.42, 0.054, silver)
  k.box(0, 2.42, 0, 2.14, 0.037, 0.057, silver)
  k.sign(
    0,
    y + (art ? 0.34 : white ? 0.71 : 0.536),
    0.037,
    Math.min(w - 0.78, name.length * 0.343),
    art ? 0.352 : 0.481,
    name,
    'transparent',
    dark ? '#fffaeb' : '#2c2626',
    0,
    {
      font: home || name === 'HOBBS' ? 'Georgia,serif' : 'Arial,sans-serif',
      weight: coffee ? 800 : 500,
      tracking: art ? 0.19 : 0.086,
      height: 0.86,
    }
  )
  if (white)
    k.sign(0, y + 0.344, 0.038, 1.29, 0.157, 'LONDON', 'transparent', '#2c2626', 0, {
      font: 'Arial,sans-serif',
      tracking: 0.173,
    })
  if (art) {
    // Original abstract landscapes in slim gold-edged mounts.
    for (let j = -4; j <= 4; j++) {
      const x = j * 1.749
      const y = 0.847 + (j % 2) * 0.105
      k.box(x, y + 0.57, -0.967, 1.417, 1.36, 0.112, '#ab7747')
      panel(k, x, y - 0.071, -0.897, 1.36, 1.283, '#fff6de')
      panel(k, x, y, -0.878, 1.214, 1.133, ['#c5b4ae', '#96bcc4', '#f2b367'][(j + 4) % 3])
      k.tri([x - 0.605, y, -0.857], [x + 0.605, y, -0.857], [x + 0.128 * j, y + 0.746, -0.857], '#536b75')
      k.tri(
        [x - 0.605, y, -0.846],
        [x + 0.605, y, -0.846],
        [x - 0.117 * j, y + 0.39, -0.846],
        j % 2 ? '#ae4931' : '#233345'
      )
      if (j % 2) k.box(x, 1.28, -0.024, 0.036, 2.56, 0.041, rail)
    }
  } else if (coffee) {
    // A slatted counter with the backlit menu panels behind.
    k.box(0, 0.55, -0.578, w - 0.46, 1.08, 0.537, '#76482e')
    k.box(0, 1.102, -0.547, w - 0.398, 0.069, 0.667, '#272a2c')
    for (let j = -12; j <= 12; j++) panel(k, (j * (w - 0.737)) / 24, 0.093, -0.297, 0.14, 0.947, '#ad744d')
    for (const i of [-1, 0, 1]) {
      const x = 1.546 * i
      panel(k, x, 1.84, -0.983, 1.483, 0.892, '#1f2826')
      for (let j = 0; j < 6; j++)
        panel(k, x, 1.987 + j * 0.111, -0.961, j % 2 ? 1.087 : 1.209, 0.029, '#ddd3ae')
      k.box(x, 1.34, -0.606, 0.78, 0.43, 0.39, i ? silver : '#372d26')
    }
    k.at(-w / 2 + 0.773, 2.438, -0.124, 0, () => {
      k.cyl(0, 0, 0, 0.578, 0.578, 0.094, '#007155', 18, Math.PI / 2)
      const milk = '!#fffaed'
      k.tri([-0.21, -0.265, 0.064], [0.21, -0.265, 0.064], [-0.272, 0.089, 0.064], milk)
      k.tri([0.272, 0.089, 0.064], [0.21, -0.265, 0.064], [-0.272, 0.089, 0.064], milk)
      panel(k, 0, -0.342, 0.064, 0.646, 0.041, milk)
      for (const x of [-0.126, 0, 0.126])
        k.tri([x - 0.044, 0.158, 0.064], [x + 0.029, 0.158, 0.064], [x - 0.057, 0.358, 0.064], milk)
    })
  } else {
    // Stacked homewares or a single garment stand at each end.
    const colours = ['#ece0c9', '#80523f', '#b57451', '#8fa5a6', '#ceb380']
    for (const side of [-1, 1]) {
      const x = side * (w / 4 + 0.51)
      const width = w / 2 - 1.49
      if (!home) {
        const fabric = white ? (side < 0 ? '#f3e9d5' : '#b2a99f') : side < 0 ? '#a32d45' : '#243b59'
        k.box(x, 0.137, -0.526, width - 0.12, 0.248, 0.76, '#f6e8cd')
        k.at(x, 0, -0.698, 0, () => mannequin(k, side * 0.266, fabric, !white || side > 0, 0.258))
      }
      if (!white && !home) {
        // Box pleats on a brass rail behind the Hobbs mannequins.
        const dresses = ['#775255', '#344870', '#ebcd9e', '#604738', '#918f89', '#73252b']
        k.box(x, 2.07, -0.887, width, 0.028, 0.031, 'metal:#c79c60')
        for (const [i, tint] of dresses.entries()) {
          const u = x + width * ((i + 0.5) / dresses.length - 0.5)
          const bottom = i % 3 === 2 ? 0.896 : 0.511 + (i % 2) * 0.116
          panel(k, u, bottom, -0.84, 0.265, 1.88 - bottom, tint, 0.82, 1.11)
          k.tri([u - 0.152, 1.876, -0.84], [u + 0.152, 1.876, -0.84], [u, 2.071, -0.885], tint)
          k.tri(
            [u - 0.13, bottom, -0.84],
            [u + 0.06, bottom, -0.795],
            [u - 0.038, 1.45, -0.84],
            tint,
            undefined,
            [0.73, 1.38, 1.04]
          )
        }
        continue
      }
      for (let j = 0; j < 4; j++) {
        const y = 0.51 + 0.482 * j
        k.box(x, y, -0.827, width, 0.052, 0.287, '#e6c393')
        for (let i = -2; i <= 2; i++) {
          const u = x + (i * width) / 5
          const h = 0.183 + ((i + 2 + j) % 3) * 0.063
          const tint = white ? (i % 2 ? '#e7e0d5' : '#bdb3a8') : colours[(i + j + 3 + side) % 5]
          panel(k, u, y + 0.026, -0.701, width / 5 - 0.067, h, tint)
          panel(k, u, y + h + 0.025, -0.692, width / 5 - 0.042, 0.046, '#faf1e4')
        }
      }
    }
    if (home) {
      k.box(0, 0.783, -0.536, 1.81, 0.084, 0.61, '#b3855d')
      for (const side of [-1, 1]) k.box(side * 0.773, 0.379, -0.532, 0.051, 0.755, 0.484, rail)
      for (const i of [-2, -1, 0, 1, 2]) {
        const h = 0.273 + 0.097 * (i % 3)
        k.cyl(i * 0.326, 0.825 + h / 2, -0.447, 0.144, 0.092, h, colours[i + 2], 7)
        k.cyl(i * 0.326, 0.825 + h, -0.447, 0.117, 0.117, 0.012, '#605549', 7)
      }
    }
  }
}

// Finished gallery surfaces and soffits use the same quads as the
// walkable slabs. Thin stone fascia panels close the exposed edges.
function* galleries(k: Kit) {
  for (const [i, slab] of courtDeck.slabs.entries()) {
    if (typeof slab.y !== 'number') continue
    if (!slab.ceiling) galleryPaving(k, slab.points, slab.y)
    const y = slab.ceiling ? slab.y : slab.y - 0.57
    k.convexGround(
      slab.points.map(([x, s]) => [x, -s]),
      y,
      soffit
    )
    if (y > first) {
      const x = slab.points.reduce((x, p) => x + p[0] / 4, 0)
      const s = slab.points.reduce((s, p) => s + p[1] / 4, 0)
      galleryLights(k, x, y, s)
    }
    if (i % 9 === 8) yield
  }

  for (const [i, side] of courtSides.entries()) {
    if (side.kind === 'mall') continue
    if (side.kind === 'corner') {
      // The edge above Sunglass Hut cuts the corner of the ground plan.
      const y = side.base === first ? first - 0.57 : crossingHead
      k.tri([court[8][0], y, -court[8][1]], [side.a[0], y, -side.a[1]], [side.b[0], y, -side.b[1]], soffit)
    }
    edge(k, side.a, side.b, (w) => {
      if (side.guard) {
        k.box(0, side.base - 0.483, 0, w, 0.174, 0.119, soffit)
        galleryRail(k, w, side.base)
      } else k.at(0, side.base, 0, 0, () => upperWall(k, w, side))
    })
    if (i % 4 === 3) yield
  }
  // The St Andrew's bridge ceiling rises above the side gallery.
  k.box(
    hallHalf,
    (andrewsHead + crossingHead) / 2,
    -(bridgeStart + hallEnd) / 2,
    0.14,
    andrewsHead - crossingHead + 0.024,
    hallEnd - bridgeStart + 0.02,
    buff
  )
  // The bridge handrail is set in from the slab edge. Carry the court
  // piers a little further round the two corners to receive its ends.
  for (const [x, s] of [court[6], court[7]]) {
    k.box(x + 0.085, 8.95, -s, 0.206, 8.94, 0.226, buff)
    k.box(x + 0.085, first + 0.309, -s, 0.216, 0.618, 0.242, foot)
  }
  const { x, s, yaw, depth, width } = castleEscalator
  k.at(x, second - 0.57, -s, yaw, () => {
    const z = -depth / 2
    k.box(0, -0.427, z, width, 0.739, 0.092, rail)
    k.box(0, -0.799, z, width, 0.021, 0.082, lamp)
    k.sign(
      0,
      -0.427,
      z - 0.061,
      width - 0.24,
      0.328,
      '2    Castle Fine Art  ·  WCs',
      'transparent',
      '#fff8eb',
      Math.PI,
      {
        font: 'Arial,sans-serif',
        weight: 500,
        height: 0.85,
      }
    )
  })
}

function upperWall(k: Kit, w: number, side: (typeof courtSides)[number]) {
  const height = side.top - side.base
  const firstFloor = side.base === first
  if (side.kind === 'window') {
    if (firstFloor) {
      const white = 7.7
      k.at(-white / 2, 0, 0, 0, () => upperWindow(k, w - white, height, 'SØSTRENE GRENE'))
      k.at((w - white) / 2, 0, 0, 0, () => upperWindow(k, white, height, 'THE WHITE COMPANY'))
    } else upperWindow(k, w, height, 'CASTLE FINE ART')
    return
  }
  if (firstFloor && side.kind === 'hobbs') {
    upperWindow(k, w, height, 'HOBBS')
    return
  }
  if (firstFloor && side.kind === 'coffee') {
    // Set back the first window from the South Lifts stair landing.
    const reveal = 0.56
    k.box((reveal - w) / 2, height / 2 - 0.28, -0.04, reveal, height + 0.58, 0.08, buff)
    k.at(reveal / 2, 0, 0, 0, () => upperWindow(k, w - reveal, height, 'STARBUCKS COFFEE'))
    return
  }
  if (side.kind === 'coffee' || side.kind === 'hobbs') {
    galleryScreen(k, w, height)
    return
  }
  if (side.kind === 'timber') {
    // The escalator photographs show broad amber boards with fine
    // horizontal reveals. Keep the lining just outside the moving belt.
    // https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/grand-arcade
    const h = height + 0.57
    const count = Math.ceil(h / 0.59)
    k.box(0, height - h / 2, -0.048, w, h, 0.096, '#623e29')
    for (let i = 0; i < count; i++) {
      const y = height - h + (i * h) / count
      const tint = ['matte:#c18453', 'matte:#ca8857', 'matte:#b97a4b'][i % 3]
      panel(k, 0, y, 0.004, w, h / count - 0.012, tint, 0.84, 1.13)
      if (firstFloor && side.a[1] < side.b[1]) panel(k, 0, y, -0.108, w, h / count - 0.012, tint, 0.86, 1.07)
    }
    return
  }
  // Over Townhouse the gallery aligns with the lower shop ceiling.
  const depth = side.kind === 'wc' || side.kind === 'return' ? second - galleryHead : 0.57
  k.box(0, (height - depth) / 2, -0.04, w, height + depth + 0.01, 0.08, buff)
  k.box(0, 0.24, 0.014, w, 0.48, 0.043, foot)
  const count = Math.ceil(w / 1.42)
  for (let j = 0; j < count; j++) {
    const x = w * ((j + 0.5) / count - 0.5)
    panel(k, x, 0.53, 0.015, w / count - 0.023, height - 0.77, 'portland:#f8ddb8', 0.87, 1.15)
  }
  if (side.kind === 'south') {
    k.box(0, 1.738, 0.041, 3.17, 0.699, 0.049, rail)
    k.sign(0, 1.738, 0.079, 2.7, 0.343, 'South Lifts →', 'transparent', '#fff4e5', 0, { weight: 500 })
  }
  if (side.kind === 'wc') {
    k.box(0, 2.76, 0.049, w, 0.637, 0.062, rail)
    k.sign(0, 2.76, 0.093, 3.142, 0.357, 'Customer WCs', 'transparent', '#fff4e5')
    for (const x of [-2.46, 0, 2.46]) {
      panel(k, x, 0, 0.052, 1.28, 2.35, rail)
      panel(k, x, 0, 0.061, 1.173, 2.297, '#7a5c48', 0.88, 1.26)
      k.box(x + 0.416, 1.039, 0.092, 0.132, 0.063, 0.071, silver)
      k.box(x, 1.644, 0.086, 0.172, 0.261, 0.021, silver)
    }
  }
}

export function atrium(k: Kit, night = false, rain = false) {
  k.later(() => vault(k, night ? '!#263753' : rain ? '!#b9cbd5' : '!#b3d6f6'))
  for (let i = 0; i < court.length; i++) {
    edge(k, court[i], court[(i + 1) % court.length], (w) => {
      cornice(k, w, i <= 2, i <= 2 ? 12.6 : i === 10 ? andrewsHead : crossingHead)
      if ((i >= 3 && i <= 5) || i === 8) k.box(0, 4.426, -0.081, w, 0.252, 0.24, soffit)
    })
  }
  edge(k, court[0], court[1], (w) => {
    pier(k, 0, w, true)
    blade(k, 'JOHN LEWIS', w - 0.06)
  })
  for (const i of [1, 2]) edge(k, court[i], court[i + 1], (w) => k.later(() => johnLewis(k, w, i === 2, night)))
  k.later(() => rear(k))
  k.later(() => turn(k))
  k.later(() => galleries(k))
  k.later(() => escalatorBank(k, castleEscalator))
}
