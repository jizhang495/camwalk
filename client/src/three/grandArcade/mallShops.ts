import { ShapeUtils, Vector2 } from 'three'
import type { Kit } from '../kit'
import { apple } from './apple'
import { first } from './levels'
import { mallDisplay, splitDisplay, type MallStock } from './mallDisplays'
import { link, mallFar, mallNear } from './plan'
import { libraryOpening, mallPiers } from './upperGalleries'

export { mallPiers }

// Ground floor, walking towards Lion Yard. Project the unit boundaries
// of w1539098580–85 and w1539104500–08 onto the two splayed shop lines.
// SU13 was vacant on the July 2026 survey. Keep the hoarding unlettered.
// https://www.novaloca.com/propertydocuments/34_191A3U00_e9fc649e-1a96-42a2-8766-664a7a75cea5.pdf
type Shop = MallStock | 'apple' | 'empty'
const left: Shop[] = ['office', 'oliver', 'apple', 'empty', 'mango', 'jd']
const right: Shop[] = [
  'sunglass',
  'swarovski',
  'vodafone',
  'tag',
  'beaverbrooks',
  'tyrwhitt',
  'skechers',
  'levis',
  'three',
]

const buff = 'portland:#f6d8ac',
  silver = 'metal:#d0d4d3',
  black = '#212127',
  white = '#fffcf5',
  red = '!#ce1233',
  warm = '!#fff3d7'
// Front elevations from centre photographs. Depths and colours estimated.
// https://www.grandarcade.co.uk/stores/
// https://www.novaloca.com/propertydocuments/34_191A3U00_5c8e7b6f-c8bb-4243-bff6-ddfa1d23fbe7.pdf#page=4
type Front = [name: string, width: number, height: number, board: string, ink: string, room: string]
const fronts: Record<MallStock, Front> = {
  office: ['OFFICE', 2.8, 0.65, white, black, '#f3eadc'],
  oliver: ['OLIVER BONAS', 4.15, 0.54, '#e5c399', white, '#f5e1cc'],
  mango: ['MANGO', 3.16, 0.83, '#f9f5e2', black, '#e8dfcb'],
  jd: ['JD', 1.13, 0.73, black, white, '#343740'],
  sunglass: ['sunglass hut', 2.56, 0.61, black, white, '#9e714d'],
  swarovski: ['SWAROVSKI', 2.34, 0.39, '#ffd3c9', white, '#fac5c3'],
  vodafone: ['vodafone', 2.28, 0.61, red, white, '#ffede4'],
  tag: ['TAG Heuer', 2.75, 0.61, black, white, '#ae8561'],
  beaverbrooks: ['Beaverbrooks', 4.47, 0.72, '#151f2f', white, '#f6f4ed'],
  tyrwhitt: ['CHARLES TYRWHITT', 4.59, 0.39, '#151e32', white, '#946745'],
  skechers: ['SKECHERS', 3.69, 0.49, black, white, '#384355'],
  levis: ['Levi’s', 1.23, 0.46, black, '#ffffff', '#c18c5e'],
  three: ['Three.', 1.57, 0.53, '!#f9fbff', black, '#fff3d7'],
}

// The luminous lettering is seen nearly edge-on when leaving Lion Yard.
// Return each channel to the glass, sharing the other light and trim draws.
// https://greenstreetnews.com/article/uss-signs-trio-of-retailers-for-cambridges-grand-arcade/
function relief(k: Kit, rim: Vector2[], hole: Vector2[], denim = false) {
  const face = denim ? 0.067 : 0.091
  const side = denim ? '#94251b' : '#acb9c8'
  const p = ({ x, y }: Vector2, z = face): [number, number, number] => [x, y, z]
  const outline = rim.concat(hole)
  for (const [a, b, c] of ShapeUtils.triangulateShape(rim, hole.length ? [hole] : []))
    k.tri(p(outline[a]), p(outline[b]), p(outline[c]), denim ? '!#f51c17' : '!#fcfeff')
  for (const loop of [rim, hole])
    for (const [i, a] of loop.entries()) {
      const b = loop[(i + 1) % loop.length]
      k.tri(p(a, 0.009), p(b, 0.009), p(b), side)
      k.tri(p(a, 0.009), p(b), p(a), side)
    }
}

// Outlines in x,y pairs on a 10 × 12 grid. Shear before extrusion to
// retain the flat tops and square ends of the thick sloping capitals.
const letters: Record<string, number[]> = {
  S: [
    0, 0, 8, 0, 9, 1, 9, 6, 8, 7, 3, 7, 3, 9.5, 9, 9.5, 9, 12, 1, 12, 0, 11, 0, 6, 1, 5, 6, 5, 6, 2.5, 0, 2.5,
  ],
  K: [0, 0, 3, 0, 3, 4.6, 6, 0, 9.4, 0, 5.4, 6.2, 9.3, 12, 6, 12, 3, 7.5, 3, 12, 0, 12],
  E: [0, 0, 9, 0, 9, 2.5, 3, 2.5, 3, 4.9, 8, 4.9, 8, 7.2, 3, 7.2, 3, 9.5, 9, 9.5, 9, 12, 0, 12],
  C: [1, 0, 9, 0, 9, 2.5, 3, 2.5, 3, 9.5, 9, 9.5, 9, 12, 1, 12, 0, 11, 0, 1],
  H: [0, 0, 3, 0, 3, 5, 6, 5, 6, 0, 9, 0, 9, 12, 6, 12, 6, 7.5, 3, 7.5, 3, 12, 0, 12],
  R: [0, 0, 3, 0, 3, 4.6, 4.7, 4.6, 6.5, 0, 9.4, 0, 7.5, 4.9, 9, 6.3, 9, 10.5, 7.5, 12, 0, 12],
  J: [0, 0, 4, 0, 6.5, 0.6, 8.3, 2.2, 9, 4.4, 9, 12, 5.5, 12, 5.5, 4.8, 5, 3.6, 4, 2.8, 0, 2.8],
  D: [0, 0, 4.5, 0, 7, 0.9, 8.6, 3, 9.3, 6, 8.6, 9, 7, 11, 4.5, 12, 0, 12],
}
function channels(k: Kit, text: string, width: number, height: number, y: number) {
  const pitch = width / text.length
  for (let i = 0; i < text.length; i++) {
    const draw = (path: number[]) => {
      const points = []
      for (let j = 0; j < path.length; j += 2) {
        const rise = (path[j + 1] / 12 - 0.5) * height
        points.push(new Vector2((i + path[j] / 10 + 0.05) * pitch - width / 2 + rise * 0.2, y + rise))
      }
      return points
    }
    const hole =
      text[i] === 'R'
        ? [3, 7, 3, 9.5, 6, 9.5, 6, 7]
        : text[i] === 'D'
          ? [3, 2.8, 3, 9.2, 4.5, 9.2, 5.7, 8, 6.2, 6, 5.7, 4, 4.5, 2.8]
          : []
    relief(k, draw(letters[text[i]]), draw(hole))
  }
}

function sports(k: Kit, shop: 'jd' | 'skechers', w: number) {
  const [name, width, height] = fronts[shop]
  if (shop === 'skechers') {
    k.box(0, 3.68, -0.123, w, 1.04, 0.133, '#18202d')
    for (const i of [-2, -1, 1, 2]) k.box((i * w) / 5, 3.68, -0.036, 0.027, 1.04, 0.047, black)
    channels(k, name, width, height, 3.48)
    return
  }
  // A separate campaign window beside the wide yellow-framed entry.
  pier(k, 1.72)
  for (const [l, r] of [
    [-w / 2 + 0.04, 1.45],
    [1.99, w / 2 - 0.04],
  ]) {
    const mid = (l + r) / 2
    k.box(mid, 3.94, -0.093, r - l, 0.52, 0.211, black)
    k.box(mid, 3.64, -0.038, r - l, 0.142, 0.151, '!#ffec36')
    for (const s of [-1, 1]) k.box(mid + s * (r - l) * 0.347, 3.64, 0.04, 0.016, 0.14, 0.011, black)
    for (const x of [l + 0.104, r - 0.104]) {
      k.box(x, 1.785, -0.022, 0.205, 3.57, 0.145, '!#ffdc1a')
      for (const y of [1.18, 2.39]) k.box(x, y, 0.054, 0.204, 0.017, 0.014, black)
    }
    if (l < 0) k.at(mid, 0, 0, 0, () => channels(k, name, width, height, 3.37))
    else {
      k.box(mid, 3.551, 0.035, 2.54, 0.298, 0.064, black)
      k.sign(mid, 3.551, 0.082, 2.46, 0.33, 'JDSPORTS.CO.UK', 'transparent', white, 0, {
        font: 'Arial,sans-serif',
        weight: 900,
        height: 0.95,
        raised: true,
        border: false,
      })
    }
  }
}

function fascia(k: Kit, shop: MallStock, w: number) {
  if (shop === 'jd' || shop === 'skechers') return sports(k, shop, w)
  const [name, width, height, board, ink] = fronts[shop]
  const serif = shop === 'sunglass' || shop === 'beaverbrooks' || shop === 'swarovski'
  const span = shop === 'three' ? 2.29 : shop === 'vodafone' ? 3.61 : w
  const shift = shop === 'sunglass' || shop === 'vodafone' || shop === 'tag' ? 0.28 : 0
  if (shop === 'levis') {
    // Batwing lightbox in the recessed black panel above the sliding doors.
    k.box(0, 3.566, -0.172, 2.15, 1.285, 0.367, '#242220')
    const rim = [new Vector2(-0.804, 3.825)]
    for (let i = -6; i <= 6; i++)
      rim.push(new Vector2(i * 0.108, 3.164 + 0.084 * Math.sin((Math.abs(i) * Math.PI) / 6)))
    rim.push(new Vector2(0.804, 3.825))
    relief(k, rim, [], true)
    k.sign(0, 3.512, 0.087, width, height, name, 'transparent', ink, 0, {
      font: 'Arial Black,Arial,sans-serif',
      weight: 900,
      tracking: -0.011,
      height: 0.98,
      border: false,
    })
    return
  } else if (shop === 'swarovski') {
    // Suspended prism chandelier behind the glass letters.
    for (let i = -12; i <= 12; i++) {
      const h = 1.39 - i * i * 0.0048 - ((i + 12) % 3) * 0.099
      k.box(i * 0.12, 4.13 - h / 2, -0.44 - (i % 2) * 0.12, 0.089, h, 0.092, i % 3 ? silver : '#696575')
    }
    k.box(0, 3.65, 0.021, 2.5, 0.385, 0.047, 'metal:#50505a')
  } else if (shop === 'oliver') {
    // Full-height steel shop windows, with a finely divided transom.
    k.box(0, 3.51, -0.297, w, 0.76, 0.038, '#76513d')
    for (let i = -5; i <= 5; i++) {
      const low = Math.abs(i) < 2 ? 3.13 : 0
      k.box((i * w) / 12, (4.2 + low) / 2, 0.018, 0.033, 4.2 - low, 0.044, black)
    }
    for (const y of [3.13, 3.89]) k.box(0, y, 0.027, w, 0.038, 0.05, black)
  } else {
    k.box(0, 3.7, -0.13, span, 1, 0.34, board)
    k.box(0, 3.196, -0.125, span * 0.91, 0.015, 0.047, warm)
  }
  if (shop === 'sunglass' || shop === 'vodafone') {
    const x = -width / 2 - 0.095
    k.cyl(x, 3.65, 0.057, 0.204, 0.204, 0.023, warm, 12, Math.PI / 2)
    if (shop === 'vodafone') k.cyl(x - 0.01, 3.63, 0.075, 0.119, 0.119, 0.015, red, 12, Math.PI / 2)
  } else if (shop === 'tag') {
    k.box(-1.47, 3.75, 0.055, 0.459, 0.218, 0.018, '#16815e')
    k.tri([-1.7, 3.633, 0.064], [-1.47, 3.41, 0.064], [-1.24, 3.633, 0.064], red)
  }
  k.sign(shift, shop === 'oliver' ? 3.51 : 3.65, 0.087, width, height, name, 'transparent', ink, 0, {
    font: serif ? 'Georgia,serif' : 'Arial,sans-serif',
    weight: serif || shop === 'oliver' || shop === 'mango' ? 400 : 800,
    smallCaps: shop === 'beaverbrooks',
    tracking: shop === 'tyrwhitt' || shop === 'oliver' ? 0.17 : 0.023,
    height: 0.91,
    raised: true,
    border: false,
  })
}

// Suspended spotlight track above the denim rails. The sports shops
// instead have rows of cool linear lights beneath dark ceilings.
function lighting(k: Kit, w: number, shop: MallStock) {
  if (shop === 'jd' || shop === 'skechers') {
    const h = shop === 'jd' ? 3.31 : 3.069
    k.box(0, h, -0.731, w, 0.093, 1.311, black)
    for (const z of [-0.43, -1.103]) {
      for (let i = -3; i <= 3; i++)
        k.box((i * w) / 7, h - 0.057, z, w * (shop === 'jd' ? 0.073 : 0.041), 0.029, 0.084, '!#fcfeff')
    }
    return
  }
  k.box(0, 4.106, -0.92, w * 0.95, 0.052, 0.06, warm)
  if (shop !== 'levis') return
  k.box(0, 3.136, -0.487, w, 0.067, 0.123, black)
  for (const s of [-1, 1]) {
    for (const x of [1.249, 2.577]) k.box(s * x, 3.635, -0.487, 0.024, 1.017, 0.024, black)
    for (const x of [1.367, 1.65, 2.375]) {
      k.cyl(s * x, 3.033, -0.456, 0.077, 0.077, 0.185, black, 6, -0.4)
      k.cyl(s * x, 2.944, -0.418, 0.064, 0.064, 0.018, warm, 6, -0.4)
    }
    for (let i = 0; i < 4; i++)
      k.box(s * (w / 2 - 0.063), 2.08, -0.234 - i * 0.324, 0.019, 4.12, 0.313, i % 2 ? '#a77450' : '#c6915b')
  }
}

// Shallow cases in the space behind the mapped shop line. The door
// recess, side windows and stock are in a common local frame, +Z out.
export function shopWindow(k: Kit, shop: MallStock, w: number) {
  const [, , , board, , back] = fronts[shop]
  const frame = shop === 'oliver' || shop === 'levis' ? black : board
  const door = Math.min(1.45, Math.max(1.03, w * 0.18))
  const side = w / 2 - door
  const slim = shop === 'swarovski' || shop === 'three' || shop === 'mango' || shop === 'jd'
  const head = shop === 'levis' ? 2.92 : shop === 'skechers' ? 3.04 : shop === 'jd' ? 3.51 : 3.15
  const pane = 'plateGlass:#b9d6dc'
  const top = 4.24
  const r = w / 2
  const peak = shop === 'levis' ? 2.85 : 1.64
  k.tri([-r, 0, -1.4], [r, 0, -1.4], [r, top, -1.4], back, undefined, [0.69, 0.69, peak])
  k.tri([-r, 0, -1.4], [r, top, -1.4], [-r, top, -1.4], back, undefined, [0.69, peak, peak])
  k.box(0, 0.01, -0.7, w, 0.02, 1.4, slim ? '#ece9dc' : '#be966d')
  k.box(0, 4.19, -0.7, w, 0.1, 1.4, frame)
  lighting(k, w, shop)
  k.at(0, 0.02, 0, 0, () => mallDisplay(k, shop, w, door))
  if (splitDisplay(shop)) k.later(glazing)
  else glazing()
  function glazing() {
    k.box(0, head / 2, -0.064, door * 2, head, 0.009, pane)
    k.box(0, (4.15 + head) / 2, 0, 2 * door, 4.15 - head, 0.009, pane)
    k.box(0, head / 2, -0.047, 0.014, head, 0.027, silver)
    k.box(0, 0.026, -0.034, 2 * door, 0.052, 0.131, silver)
    k.box(0, head, -0.034, 2 * door, 0.052, 0.131, head === 3.15 ? silver : black)
    for (const s of [-1, 1]) {
      const mid = s * (door + side / 2)
      k.box(mid, 2.08, 0, side, 4.16, 0.009, pane)
      k.box(mid, 0.059, 0.01, side, 0.118, 0.054, shop === 'skechers' ? silver : frame)
      k.box(s * (r - 0.028), top / 2, -0.7, 0.056, top, 1.4, back)
      if (shop === 'skechers') {
        k.box(s * (r - 0.116), top / 2, -0.138, 0.232, top, 0.339, black)
        k.box(s * (door + 0.125), 2.08, -0.107, 0.199, 4.13, 0.187, black)
      } else k.box(s * (r - 0.055), top / 2, -0.011, 0.11, top, 0.078, frame)
      k.box(s * door, head / 2, -0.036, slim ? 0.018 : 0.045, head, 0.111, slim ? silver : frame)
      k.box(s * 0.101, 1.18, 0.019, 0.037, slim ? 0.48 : 1.08, 0.038, silver)
      for (const d of [-1, 1])
        k.box(s * 0.101, 1.18 + d * (slim ? 0.18 : 0.45), -0.023, 0.03, 0.04, 0.085, silver)
    }
    fascia(k, shop, w)
  }
}

function hoarding(k: Kit, w: number) {
  k.box(0, 2.12, -0.054, w, 4.24, 0.1, '#234947')
  for (let i = 0; i < 8; i++) {
    const l = w * (i / 8 - 0.5),
      r = l + w / 8
    k.tri([l, 0, 0.006], [r, 0, 0.006], [r, 3.12 + (i % 3) * 0.4, 0.006], i % 2 ? '#c28b77' : '#44716c')
    k.box(l + 0.01, 2.12, 0.016, 0.02, 4.24, 0.02, '#d3b282')
  }
}

function pier(k: Kit, x: number) {
  k.box(x, 2.54, -0.085, 0.5, 3.4, 0.25, buff)
  k.box(x, 0.42, -0.085, 0.5, 0.84, 0.25, 'stone:#8e7869')
  k.box(x, 0.38, 0.053, 0.225, 0.119, 0.025, 'grate:#47484a')
  k.box(x, 3.81, 0.065, 0.142, 0.619, 0.047, black)
  k.box(x, 3.505, 0.069, 0.093, 0.017, 0.05, warm)
}

function wayfinding(k: Kit, name: string, length: number) {
  k.box(0, 0, 0, length, 0.456, 0.033, '#33343d')
  k.sign(0, 0, 0.033, length - 0.26, 0.36, name, 'transparent', white, 0, {
    font: 'Arial,sans-serif',
    weight: 500,
    tracking: 0.14,
    border: false,
  })
}

// Returns either side of the 6 m link. The first bridge lands here with
// its own railing just ahead of the three upper lights. Their fit and the
// wayfinding plates are estimates, following the stonework in the arcade.
function lionEnd(k: Kit) {
  const [[x, near], [, far]] = link
  const width = mallFar(x) - mallNear(x)
  const opening = far - near
  const upperWidth = libraryOpening - mallNear(x)
  const offset = (near + far - libraryOpening - mallNear(x)) / 2
  k.at(x, 0, -(near + far) / 2, -Math.PI / 2, () => {
    // Leave the ends of the first-floor bridge open to both galleries.
    k.box(0, (3.7 + first) / 2, 0.09, width, first - 3.7, 0.18, buff)
    k.box(offset, (first + 8.64) / 2, 0.09, upperWidth, 8.64 - first, 0.18, buff)
    for (const s of [-1, 1]) {
      const jamb = s < 0 ? mallFar(x - 0.18) - far : near - mallNear(x - 0.18)
      const centre = (s * (opening + jamb)) / 2
      k.box(centre, 0.42, 0.09, jamb, 0.84, 0.18, 'stone:#8e7869')
      k.box(centre, 2.27, 0.09, jamb, 2.86, 0.18, buff)
      k.box(s * (opening / 2 + 0.068), 1.85, 0.181, 0.133, 3.7, 0.083, 'metal:#64584b')
      k.box(centre, 2.88, 0.209, 0.157, 0.714, 0.051, black)
      k.box(centre, 2.52, 0.217, 0.118, 0.021, 0.049, warm)
    }
    // Mitre the exposed end to the splayed opening for Fisher Square.
    const l = -width / 2,
      r = l + mallFar(x) - mallFar(x - 0.18)
    k.tri([l, 0, 0], [r, 0, 0.18], [r, 3.7, 0.18], buff)
    k.tri([l, 0, 0], [r, 3.7, 0.18], [l, 3.7, 0], buff)
    k.box(0, 3.768, 0.181, opening + 0.269, 0.133, 0.083, 'metal:#64584b')
    k.at(0, 4.154, 0.216, 0, () => wayfinding(k, 'LION YARD', 2.79))
    for (const i of [-1, 0, 1]) {
      const centre = offset + i * 2.98
      k.box(centre, 6.89, 0.183, 2.78, 2.976, 0.039, '#465459')
      k.box(centre, 6.89, 0.209, 2.66, 2.856, 0.022, '#96a3a4')
      k.box(centre, 8.19, 0.23, 2.46, 0.045, 0.025, warm)
      k.box(centre, 6.89, 0.253, 2.66, 2.856, 0.009, 'plateGlass:#92afb8')
      for (const s of [-1, 1]) k.box(centre + s * 0.443, 6.89, 0.254, 0.035, 2.858, 0.054, black)
    }
  })
}

export function mallShops(k: Kit, night = false) {
  function row(wall: (x: number) => number, facing: number, piers: number[], shops: Shop[]) {
    const angle = Math.atan(wall(13) - wall(12))
    const along = (x: number) => (x - 12) / Math.cos(angle)
    // Pause between complete bays so the piers and end glazing keep the
    // same draw order whether the row is streamed or painted at once.
    k.at(12, 0, -wall(12), facing > 0 ? angle : angle + Math.PI, () => k.later(bays))
    function* bays() {
      let start = along(piers[0])
      pier(k, facing * start)
      for (const [i, kind] of shops.entries()) {
        const end = along(piers[i + 1])
        const w = end - start - 0.5
        k.at((facing * (start + end)) / 2, 0, 0, 0, () => {
          if (kind === 'apple') apple(k, w, night)
          else if (kind === 'empty') hoarding(k, w)
          else shopWindow(k, kind, w)
        })
        yield
        pier(k, facing * end)
        start = end
      }
      // Keep the full four metres below this head clear for Fisher Square.
      if (facing > 0) {
        k.box(along(70), 3.97, -0.083, along(72) - along(68) + 0.04, 0.54, 0.202, buff)
        k.at(along(70), 3.97, 0.044, 0, () => wayfinding(k, 'FISHER SQUARE', 3.11))
      }
    }
  }
  row(mallFar, 1, mallPiers.far, left)
  row(mallNear, -1, mallPiers.near, right)
  k.later(() => lionEnd(k))
}
