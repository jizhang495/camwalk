import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { mallPiers } from './mallShops'
import { mallFar, mallNear } from './plan'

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
const deck = 5.12,
  upper = 10.08,
  depth = 2.8

// Small high details, especially the pickets, need just two triangles.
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
    if (i % 10) panel(k, x, 0.018, 0.021, deckY + 0.12, deckY + 1.08, bronze)
    else {
      k.box(x, deckY + 0.343, 0.053, 0.077, 1.479, 0.131, bronze)
      if (lit) k.box(x, deckY + 0.736, 0.121, 0.036, 0.49, 0.013, lamp)
    }
  }
}

function crossDeck(k: Kit, a: number, b: number, y: number) {
  const span: Vec2[] = [
    [a, -mallNear(a)],
    [b, -mallNear(b)],
    [b, -mallFar(b)],
    [a, -mallFar(a)],
  ]
  const below = y - 0.57
  k.convexGround(span, below + 0.024, soffit)
  k.convexGround(span, y, '#dfc092')
  for (const edge of [-1, 1]) {
    // Keep the far guard inside the stone reveal at Lion Yard.
    const x = edge < 0 ? a : Math.min(b, 71.65),
      width = mallFar(x) - mallNear(x)
    k.at(x - edge * 0.129, 0, -mallNear(x) - width / 2, (edge * Math.PI) / 2, () => {
      k.box(0, below + 0.096, 0.065, width, 0.154, 0.128, soffit)
      galleryRail(k, width, y, true)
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

// Warm flashes of the recessed first-floor shop windows through the rails.
function shop(k: Kit, w: number, index: number, cinema: boolean) {
  const colour = cinema ? '#66312f' : ['#637783', '#dcbd89', '#afa29b', '#4e515d'][index % 4]
  panel(k, 0, 0, w, deck, 8.68, colour, 0.55, 1.24)
  const count = Math.round(w / 1.55),
    pitch = w / count
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5) * pitch - w / 2
    const inset = cinema ? '#351f24' : i % 2 ? '#847060' : '#a9a59e'
    panel(k, x, 0.026, pitch - 0.048, deck, 7.92, inset, 0.37, 0.91)
    if (cinema) {
      // Brass-edged poster cases against the dark red cinema foyer.
      panel(k, x, 0.066, 1.09, 5.68, 7.34, '#c99965')
      panel(k, x, 0.079, 1.024, 5.72, 7.3, i % 2 ? '#80413c' : '#366269')
      panel(k, x, 0.086, 0.68, 7.06, 7.16, '#ffefca')
    }
    panel(k, x, 0.094, 0.21, 8.23, 8.27, lamp)
  }
  k.box(0, 7.92, 0.081, w, 0.058, 0.063, bronze)
  k.box(0, 6.52, 0.124, w - 0.18, 2.77, 0.012, 'plateGlass:#dce9ee')
  for (const side of [-1, 1]) k.box(side * (w / 2 - 0.078), 6.9, 0.136, 0.156, 3.56, 0.34, buff)
}

// On the right, tall blue-grey windows with slotted oak reveals. On the
// Everyman side groups of three projecting lights sit on deep stone piers.
// https://www.greatercambridgeplanning.org/media/1v1i0wsz/lion-yard-and-the-grand-arcade.pdf#page=1
function lights(k: Kit, w: number, far: boolean, glass: string) {
  k.box(0, 8.88, -0.18, w, 0.4, 0.4, far ? shadow : casing)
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

function colonnade(k: Kit, far: boolean, glass: string) {
  const edge = far ? mallFar : mallNear,
    side = far ? 1 : -1,
    yaw = Math.atan2(edge(72) - edge(12), 60) + (far ? 0 : Math.PI)
  function wall(a: number, b: number, offset: number, draw: (w: number) => void) {
    const x = (a + b) / 2
    k.at(x, 0, -edge(x) - side * offset, yaw, () => draw(Math.hypot(b - a, edge(b) - edge(a))))
  }
  function slab(a: number, b: number, y: number) {
    const s = edge(a),
      t = edge(b)
    k.convexGround(
      [
        [a, -s],
        [b, -t],
        [b, -t - side * depth],
        [a, -s - side * depth],
      ],
      y,
      soffit
    )
  }

  slab(12, 72, deck)
  slab(12, 15.5, upper - 0.546)
  slab(12, 15.5, upper)
  slab(15.5, 72, 8.68)
  wall(12.11, 71.89, 0, (w) => {
    k.box(0, 4.48, -0.144, w, 0.48, 0.35, soffit)
    k.box(0, 12.93, -0.194, w, 1.14, 0.412, buff)
    k.box(0, 13.423, -0.015, w, 0.154, 0.25, buff)
  })
  wall(15.37, 68.13, 0, (w) => galleryRail(k, w, deck))
  wall(12, 72, depth, (w) => {
    panel(k, 0, 0, w, 4.72, deck, shadow)
    panel(k, 0, 0, w, 8.68, 13.5, shadow)
  })
  for (const x of [12, 72]) {
    // At Sunglass Hut the next gallery turns behind this pier. A full
    // depth return would cut through its railings above the shop.
    const back = x === 12 && !far ? 1.07 : depth
    k.box(
      x === 12 ? 12.112 : 71.888,
      8.87,
      -edge(x) - (side * (back - 0.144)) / 2,
      0.224,
      9.26,
      back + 0.144,
      buff
    )
  }
  k.box(15.5, 10.52, -edge(15.5) - side * 1.36, 0.202, 3.68, 2.74, buff)

  // Follow the physical piers beneath the gallery. The large first-floor
  // cinema spans three bays. Unverified and changing tenants stay unmarked.
  const stops = far ? [...mallPiers.far, 71.74] : mallPiers.near
  const signs = far
    ? ['', 'PHASE EIGHT', 'RIGBY & PELLER', 'EVERYMAN', 'EVERYMAN', 'EVERYMAN']
    : ['', '', 'TOWNHOUSE', 'THÉRAPIE CLINIC', 'ELEM HAIR', 'FACEGYM', 'RASPBERRY PI', 'POLARN O. PYRET']
  for (const [i, x] of stops.entries()) {
    const name = signs[i]
    wall(x, x, 0, () => {
      const end = !i || i === stops.length - 1
      if (far || end) {
        k.box(0, 8.34, -0.154, end ? 0.314 : 0.5, 8.2, 0.554, buff)
        if (!name) {
          k.box(0, 7.85, 0.178, 0.198, 0.462, 0.14, bronze)
          k.box(0, 7.616, 0.192, 0.134, 0.016, 0.079, lamp)
        }
      } else k.box(0, 10.57, -0.152, 0.5, 3.78, 0.427, buff)
      if (name) blade(k, name)
    })
    if (i === stops.length - 1) continue
    const next = stops[i + 1]
    wall(i ? x : 12.12, i === stops.length - 2 ? 71.88 : next, depth, (w) => shop(k, w, i, name === 'EVERYMAN'))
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
  crossDeck(k, 12, 15.5, deck)
  crossDeck(k, 12, 15.5, upper)
  crossDeck(k, 68, 72, deck)
  const centre = (mallNear(12) + mallFar(15.5)) / 2
  k.box(13.75, 12.94, -centre, 3.5, 1.12, mallFar(15.5) - mallNear(12), buff)
  endWall(k, glass)
}
