import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { cream } from './floor'
import { first, second, type Slab } from './levels'
import { mallFar, mallNear } from './plan'
import {
  bridgeSpan,
  crossingHead,
  galleryDepth,
  galleryHead,
  galleryStrip,
  libraryOpening,
  mallPiers,
  northReturn,
} from './upperGalleries'

// First-floor colonnades and bridges w1539977595/96. The upper crossing
// w1541037816 ends at the John Lewis court. Only one deck meets Lion Yard.
// https://www.geograph.org.uk/photo/6922894
// https://commons.wikimedia.org/wiki/File:Cambridge_Grand_Arcade.jpg
const buff = 'portland:#f6d8ac',
  shadow = 'portland:#dbb990',
  bronze = 'metal:#333943',
  casing = '#333943',
  soffit = '#fff4de',
  lamp = '!#fff1ce'

function horizontal(k: Kit, points: Slab['points'], y: number, colour: string) {
  k.convexGround(
    points.map(([x, s]) => [x, -s]),
    y,
    colour
  )
}

// Work from the actual slab corners, so that stone courses end on their
// seams even where a crossing meets the two converging galleries.
export function galleryPaving(k: Kit, points: Slab['points'], y: number) {
  const [a, b, c, d] = points
  const length = (p: Vec2, q: Vec2) => Math.hypot(p[0] - q[0], p[1] - q[1])
  const w = (length(a, b) + length(c, d)) / 2,
    h = (length(b, c) + length(a, d)) / 2
  const columns = Math.max(1, Math.round(w / (w > h ? 1.04 : 0.68))),
    rows = Math.max(1, Math.round(h / (w > h ? 0.68 : 1.04)))
  const next = rng(Math.floor(a[0] * 7919 + a[1] * 997 + y * 1069))
  function at(u: number, v: number): [number, number, number] {
    const x = a[0] + (b[0] - a[0]) * u,
      s = a[1] + (b[1] - a[1]) * u
    return [x + (d[0] + (c[0] - d[0]) * u - x) * v, y, -s - (d[1] + (c[1] - d[1]) * u - s) * v]
  }
  horizontal(k, points, y - 0.006, '#967d69')
  const shade = (t: number) => 0.74 + 0.4 * Math.sin(Math.PI * t)
  for (let i = 0; i < columns; i++) {
    const l = i / columns + 0.0015 / w,
      r = (i + 1) / columns - 0.0015 / w
    for (let j = 0; j < rows; j++) {
      const lo = j / rows + 0.0015 / h,
        hi = (j + 1) / rows - 0.0015 / h
      const tint = 'enamel:' + cream[Math.floor(next(cream.length))]
      const p = at(l, lo),
        q = at(r, hi)
      k.tri(p, at(r, lo), q, tint, undefined, [shade(lo), shade(lo), shade(hi)])
      k.tri(p, q, at(l, hi), tint, undefined, [shade(lo), shade(hi), shade(hi)])
    }
  }
}

// Two triangles carry the shading across a sheet of glazing or screen.
function panel(
  k: Kit,
  x: number,
  z: number,
  w: number,
  low: number,
  high: number,
  colour: string,
  bottom = 1,
  top = 1
) {
  const l = x - w / 2,
    r = x + w / 2
  k.tri([l, low, z], [r, low, z], [r, high, z], colour, undefined, [bottom, bottom, top])
  k.tri([l, low, z], [r, high, z], [l, high, z], colour, undefined, [bottom, top, top])
}

// In a centred wall frame, +Z points out from the gallery towards the void.
export function galleryRail(k: Kit, width: number, deckY: number, lit = false) {
  const count = Math.round(width / 1.37) * 10
  k.box(0, deckY - 0.175, 0, width, 0.45, 0.15, casing)
  k.box(0, deckY + 0.096, 0.018, width, 0.067, 0.072, bronze)
  k.box(0, deckY + 1.1, 0.018, width, 0.058, 0.092, '#b67945')
  for (let i = 1; i < count; i++) {
    const x = width * (i / count - 0.5)
    if (i % 10) {
      // A pair of crossed strips keeps the pickets visible end-on from
      // the handrail without paying for a solid box for every upright.
      const low = deckY + 0.12,
        high = deckY + 1.08
      panel(k, x, 0.018, 0.021, low, high, bronze)
      k.tri([x, low, 0.006], [x, low, 0.03], [x, high, 0.03], bronze)
      k.tri([x, low, 0.006], [x, high, 0.03], [x, high, 0.006], bronze)
    } else {
      k.box(x, deckY + 0.343, 0.053, 0.077, 1.479, 0.131, bronze)
      if (lit) k.box(x, deckY + 0.736, 0.121, 0.036, 0.49, 0.013, lamp)
    }
  }
}

function crossDeck(k: Kit, a: number, b: number, y: number) {
  const span = bridgeSpan(a, b)
  const below = y - 0.57
  horizontal(k, span, below + 0.024, soffit)
  galleryPaving(k, span, y)
  for (const edge of [-1, 1]) {
    // Keep the far guard inside the stone reveal at Lion Yard.
    const x = edge < 0 ? a : Math.min(b, 71.65),
      width = mallFar(x) - mallNear(x)
    k.at(x - edge * 0.129, 0, -mallNear(x) - width / 2, (edge * Math.PI) / 2, () => {
      k.box(0, below + 0.096, 0.065, width, 0.154, 0.128, soffit)
      const start = x === 71.65 ? mallNear(72) - mallNear(x) : 0,
        end = x === 71.65 ? mallFar(x) - libraryOpening : 0
      k.at((start - end) / 2, 0, 0, 0, () => galleryRail(k, width - start - end, y, true))
    })
  }
  // Short groups of acoustic panels, two rows either side of the downlights.
  const x = (a + b) / 2,
    s = (mallNear(x) + mallFar(x)) / 2,
    groups = Math.floor((mallFar(x) - mallNear(x)) / 1.89)
  for (let i = 0; i < groups; i++) {
    const mid = -s + 1.89 * (i - (groups - 1) / 2)
    k.cyl(x, below + 0.014, mid, 0.084, 0.084, 0.028, lamp, 8)
    for (const step of [-3, -1, 1, 3]) {
      const z = mid + step * 0.194
      for (const offset of [-1.08, -0.69, 0.69, 1.08]) {
        const u = x + offset
        k.convexGround(
          [
            [u - 0.157, z - 0.157],
            [u + 0.157, z - 0.157],
            [u + 0.157, z + 0.157],
            [u - 0.157, z + 0.157],
          ],
          below + 0.013,
          'perforated:#fff6e5'
        )
      }
    }
  }
}

// The blade signs hang on double brackets under perforated light trays.
// Use the dated letting plan for their order rather than the older photos.
// https://www.visitcambridge.org/a-z-of-cambridge-shopping-areas/
// https://www.novaloca.com/propertydocuments/34_191A3U00_e9fc649e-1a96-42a2-8766-664a7a75cea5.pdf#page=2
// https://www.grandarcade.co.uk/stores/
function blade(k: Kit, name: string) {
  k.box(0, 6.66, 0.582, 0.1, 3.76, 0.78, '#202126')
  k.box(0, 5.12, 0.104, 0.191, 1.73, 0.188, bronze)
  k.box(0, 9.12, 0.426, 0.47, 0.054, 0.925, 'perforated:#dddcd6')
  for (const side of [-1, 1]) {
    k.box(side * 0.053, 8.71, 0.216, 0.026, 0.427, 0.028, bronze)
    k.box(side * 0.053, 8.984, 0.516, 0.026, 0.029, 0.664, bronze, -0.285)
    k.sign(side * 0.058, 6.66, 0.584, 3.02, 0.32, name, 'transparent', '#fff9ee', (side * Math.PI) / 2, {
      vertical: true,
      font: 'Arial,sans-serif',
      tracking: 0.055,
      weight: 400,
      height: 0.88,
    })
  }
}

// On the right, tall blue-grey windows with slotted oak reveals. On the
// Everyman side groups of three projecting lights sit on deep stone piers.
// https://www.greatercambridgeplanning.org/media/1v1i0wsz/lion-yard-and-the-grand-arcade.pdf#page=1
function lights(k: Kit, w: number, far: boolean, glass: string) {
  k.box(0, 8.874, -0.18, w, 0.412, 0.4, far ? shadow : casing)
  if (far) {
    k.box(0, 10.72, -0.27, w, 3.28, 0.214, shadow)
    const pitch = (w - 0.47) / 3
    for (const i of [-1, 0, 1]) {
      const x = i * pitch
      panel(k, x, -0.129, pitch - 0.32, 9.23, 12.16, glass, 1.32, 0.72)
      // Thin silver louvres in each set of three lights.
      for (let y = 9.42; y < 12.15; y += 0.19)
        panel(k, x, -0.105, pitch - 0.328, y, y + 0.067, 'metal:#d3d1c9', 0.8, 1.22)
      for (const side of [-1, 1]) k.box(x + side * (pitch / 2 - 0.087), 10.72, -0.051, 0.174, 3.28, 0.349, buff)
      k.box(x, 9.174, 0.007, pitch - 0.29, 0.188, 0.37, '#b9784c')
      k.box(x, 12.25, -0.044, pitch - 0.26, 0.22, 0.277, buff)
    }
  } else {
    const opening = w * 0.656
    panel(k, 0, -0.26, opening, 9.08, 12.36, glass, 0.86, 1.48)
    k.box(0, 10.72, -0.221, 0.048, 3.28, 0.089, bronze)
    for (const y of [10.84, 11.25]) k.box(0, y, -0.203, opening, 0.039, 0.129, bronze)
    for (const side of [-1, 1]) {
      const x = (side * opening) / 2
      panel(k, (side * (w + opening)) / 4, -0.122, (w - opening) / 2, 9.08, 12.36, 'perforated:#ffd090')
      k.box(x, 10.72, -0.142, 0.11, 3.28, 0.302, '#b57945')
    }
    k.box(0, 12.136, -0.173, opening, 0.448, 0.268, 'perforated:#ffca88')
  }
}

// The downlights are recessed flush with the plaster, in pairs opposite
// the shop windows. Reserve the acoustic panels for the crossing bridges.
// https://s3-eu-west-1.amazonaws.com/agents-society-assets-files/912eb9002c357e108ed2bac70214850a-letting33570.pdf#page=10
export function galleryLights(k: Kit, x: number, y: number, s: number) {
  for (const u of [x - 0.23, x + 0.23]) {
    for (const [radius, height, tint] of [
      [0.068, y - 0.006, casing],
      [0.051, y - 0.009, lamp],
    ] as const) {
      k.convexGround(
        [
          [u - radius, -s - radius],
          [u + radius, -s - radius],
          [u + radius, -s + radius],
          [u - radius, -s + radius],
        ],
        height,
        tint
      )
    }
  }
}

// The turns at the ends of the gallery expose the backs of two bays.
// Continue the limestone and inset a timber grille under the soffit.
function returnWall(k: Kit, x: number, s: number, deck: number, head: number) {
  k.at(x, 0, -s - galleryDepth / 2, -Math.PI / 2, () => {
    k.box(0, deck + 0.117, 0.017, galleryDepth, 0.234, 0.035, 'stone:#8e7869')
    const y = head - 0.71
    panel(k, 0, 0.007, 2.18, y, y + 0.462, casing)
    for (let i = 0; i < 7; i++)
      panel(k, 0, 0.019, 2.14, y + 0.021 + i * 0.062, y + 0.062 + i * 0.062, '#bd8550', 0.72, 1.24)
    for (const side of [-1, 1]) k.box(side * 1.098, y + 0.231, 0.018, 0.056, 0.462, 0.048, '#a16e45')
  })
}

// The screen over Starbucks and Hobbs turns into the crossing gallery.
// Work from floor level, with the public side on +Z.
export function galleryScreen(k: Kit, w: number, height: number) {
  k.box(0, height / 2 - 0.28, -0.04, w, height + 0.58, 0.08, buff)
  k.box(0, 0.24, 0.014, w, 0.48, 0.043, 'stone:#8e7869')
  const count = Math.ceil(w / 1.42),
    pitch = w / count
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5) * pitch - w / 2
    panel(k, x, 0.019, pitch - 0.068, 0.52, height - 0.13, 'perforated:#aab7c2', 0.84, 1.48)
    k.box(x - pitch / 2, height / 2 + 0.16, 0.028, 0.062, height - 0.32, 0.059, '#b98455')
  }
}

function colonnade(k: Kit, far: boolean, glass: string) {
  const edge = far ? mallFar : mallNear,
    side = far ? 1 : -1,
    yaw = Math.atan2(edge(72) - edge(12), 60) + (far ? 0 : Math.PI)
  function wall(a: number, b: number, offset: number, draw: (w: number) => void) {
    const x = (a + b) / 2
    k.at(x, 0, -edge(x) - side * offset, yaw, () => draw(Math.hypot(b - a, edge(b) - edge(a))))
  }
  // The near landing through x=24 belongs to the escalator lobby.
  const start = far ? 12 : 24,
    ceiling = far ? 15.5 : start
  galleryPaving(k, galleryStrip(start, 72, far), first)
  horizontal(k, galleryStrip(ceiling, 72, far), galleryHead, soffit)
  const pairs = Math.round((72 - ceiling) / 2.76)
  for (let i = 0; i < pairs; i++) {
    const x = ceiling + ((72 - ceiling) * (i + 0.5)) / pairs
    galleryLights(k, x, galleryHead, edge(x) + side * 1.48)
  }
  if (far) {
    const landing = galleryStrip(12, 15.5, true)
    horizontal(k, landing, second - 0.546, soffit)
    galleryPaving(k, landing, second)
    horizontal(k, landing, crossingHead, soffit)
    galleryLights(k, 13.75, crossingHead, edge(13.75) + 1.4)
    k.box(
      15.5,
      (crossingHead + galleryHead) / 2,
      -edge(15.5) - 1.395,
      0.2,
      crossingHead - galleryHead,
      2.81,
      buff
    )
    k.box((northReturn + 72) / 2, 6.9, -edge(72) - galleryDepth / 2, 72 - northReturn, 3.56, galleryDepth, buff)
    returnWall(k, 15.4, edge(15.5), second, crossingHead)
    returnWall(k, northReturn, edge(72), first, galleryHead)
    wall(12, 15.4, galleryDepth, (w) => {
      panel(k, 0, 0, w, galleryHead, second - 0.57, shadow)
      k.at(0, second, 0, 0, () => galleryScreen(k, w, crossingHead - second))
    })
  }
  wall(12.11, 71.89, 0, (w) => {
    k.box(0, 4.48, -0.144, w, 0.48, 0.35, soffit)
  })
  wall(15.5, 71.89, 0, (w) => {
    k.box(0, 12.93, -0.194, w, 1.14, 0.412, buff)
    k.box(0, 13.423, -0.015, w, 0.154, 0.25, buff)
  })
  wall(15.37, 68.13, 0, (w) => galleryRail(k, w, first))
  wall(start, 72, galleryDepth, (w) => panel(k, 0, 0, w, 4.72, first, shadow))
  wall(far ? 15.4 : start, 72, galleryDepth, (w) => panel(k, 0, 0, w, galleryHead, 13.5, shadow))
  for (const x of [12, 72]) {
    // Keep both passages into Lion Yard and both atrium joins open.
    k.box(x === 12 ? 12.112 : 71.888, 4.68, -edge(x) - side * 0.127, 0.224, 0.86, 0.54, buff)
    if (x === 72) k.box(71.848, 11.082, -edge(x) - side * 0.127, 0.304, 4.836, 0.54, buff)
  }

  // Follow the physical piers beneath the gallery. The large first-floor
  // cinema spans three bays. Unverified and changing tenants stay unmarked.
  const stops = far ? [...mallPiers.far, 71.74] : mallPiers.near
  const signs = far
    ? ['', 'PHASE EIGHT', 'RIGBY & PELLER', 'EVERYMAN', 'EVERYMAN', 'EVERYMAN']
    : ['', '', 'TOWNHOUSE', 'THÉRAPIE CLINIC', 'ELEM HAIR', 'FACEGYM', '', 'POLARN O. PYRET']
  for (const [i, x] of stops.entries()) {
    const name = signs[i]
    wall(x, x, 0, () => {
      const end = !i || i === stops.length - 1
      if (end) return
      if (far) {
        k.box(0, 8.34, -0.154, 0.5, 8.2, 0.554, buff)
        if (!name) {
          k.box(0, 7.85, 0.178, 0.198, 0.462, 0.14, bronze)
          k.box(0, 7.616, 0.192, 0.134, 0.016, 0.079, lamp)
        }
      } else k.box(0, 10.57, -0.152, 0.5, 3.78, 0.427, buff)
      if (name) blade(k, name)
    })
    if (i === stops.length - 1) continue
    const next = stops[i + 1]
    wall(Math.max(x, 15.5), next, 0, (w) => lights(k, w, far, glass))
  }
}

// Three deep-set rectangular lights in the limestone wall towards Lion Yard.
function endWall(k: Kit, glass: string) {
  const span = mallFar(72) - mallNear(72)
  k.at(71.62, 0, -(mallNear(72) + span / 2), -Math.PI / 2, () => {
    k.box(0, 11.07, -0.316, span, 4.86, 0.128, shadow)
    k.box(0, 9.18, -0.134, span, 1.08, 0.268, buff)
    k.box(0, 12.665, -0.134, span, 1.67, 0.268, buff)
    const pitch = span / 3.8
    for (const i of [-1, 0, 1]) {
      const x = i * pitch
      panel(k, x, -0.213, 1.68, 9.72, 11.83, glass, 0.41, 1.06)
      // Reflected ceiling strips above the darker room behind the glass.
      panel(k, x, -0.171, 1.62, 9.8, 11.28, i ? '#57574d' : '#49525a', 0.36, 1.23)
      panel(k, x, -0.153, 1.28, 11.083, 11.116, '!#fbe2be')
      k.box(x, 10.54, -0.128, 1.64, 1.48, 0.014, 'plateGlass:#a7cad9')
      k.box(x, 11.32, -0.184, 1.68, 0.061, 0.092, bronze)
      k.box(x, 11.6, -0.152, 1.68, 0.384, 0.128, 'perforated:#ad987c')
      k.box(x, 9.744, -0.084, 1.74, 0.064, 0.32, shadow)
    }
    for (const side of [-1, 1]) {
      const outside = span / 2 - pitch - 0.84
      k.box((side * pitch) / 2, 10.775, -0.134, pitch - 1.68, 2.11, 0.268, buff)
      k.box((side * (span - outside)) / 2, 10.775, -0.134, outside, 2.11, 0.268, buff)
    }
  })
}

export function mallGallery(k: Kit, night = false, rain = false) {
  const glass = night ? 'glass:#4b5065' : rain ? 'glass:#8493a2' : 'glass:#89acc3'
  for (const far of [false, true]) k.later(() => colonnade(k, far, glass))
  crossDeck(k, 12, 15.5, first)
  crossDeck(k, 12, 15.5, second)
  crossDeck(k, 68, 72, first)
  const centre = (mallNear(12) + mallFar(15.5)) / 2
  k.box(13.75, (13.5 + crossingHead) / 2, -centre, 3.5, 13.5 - crossingHead, mallFar(15.5) - mallNear(12), buff)
  // Keep the deep stone transoms above the rails. The ceiling steps up
  // between them, giving the upper crossing full walking headroom.
  for (const x of [12.08, 15.42]) {
    const lo = mallNear(x),
      hi = mallFar(x)
    k.box(x, (crossingHead + 12.36) / 2, -(hi + lo) / 2, 0.172, crossingHead - 12.36, hi - lo, buff)
  }
  for (let i = -2; i <= 2; i++) galleryLights(k, 13.75, crossingHead, centre + i * 2.94)
  endWall(k, glass)
}
