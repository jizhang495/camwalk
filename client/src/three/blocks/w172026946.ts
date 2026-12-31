import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { arched, bar, flat, onSite, opening, plate, rect, sides, type Opening } from '../regional/hillsVillas'
import { coat, type Coat } from '../regional/homeFinish'
import { sheetSign } from '../regional/kingStreetEast'
import { foot, hood, roundLight, row, slate } from '../regional/pantonSouthParts'
import { pitched } from '../regional/placeParts'
import { block, cut, sheet } from '../regional/romseyLandmarkParts'
import { length } from '../streetPlan'
import { radialStock } from './radialStock'
import type { BuildingDetail } from './types'

// First Church of Christ, Scientist. It was built as a Primitive Methodist
// chapel and opened on 14 May 1866.
// Front, October 2025, with the history of the chapel:
// https://www.myprimitivemethodists.org.uk/content/chapels/cambridgeshire/a-g-cambridgeshire/cambridge-panton-street-primitive-methodist-chapel
// East front and glazed porch, Smb1001, 12 March 2022:
// https://commons.wikimedia.org/wiki/File:Christian_Science_Church,_Panton_Street,_Cambridge.jpg
// Slopes and ridge: Environment Agency 1 m lidar, December 2019. The front
// opening sizes are scaled from the photograph. The north side windows and the
// rear wall are estimated.
const eaves = 6.9,
  ridge = 11.15,
  shoulder = 8.2,
  apex = 11.45,
  half = 3.55
const gault = coat('gault:#c8bfa9:#877d6f:0.72'),
  porchBrick = coat('gault:#dcd5ba:#7b7263:0.49'),
  rubbed = coat('gault:#c5b69a:#62594f:0.56'),
  stone = 'honedStone:#e3d7be',
  course = 'honedStone:#c1b7a2',
  dark = 'enamel:#1e2528'

function stockWall(k: Kit, outline: Vec2[], brick: Coat, holes: Opening[]) {
  cut(
    k,
    outline,
    holes.map((o) => o.ring),
    brick
  )
  for (const hole of holes) opening(k, hole, brick.tint)
}

/** End a shared pair of arches at the centre of its stone mullion. */
function arc(x: number, y: number, r: number, side = 0, segments = 12) {
  const crop = side && r > 0.36 ? Math.acos(0.36 / r) : 0
  return Array.from({ length: segments + 1 }, (_, i): Vec2 => {
    const t = (side === 1 ? crop : 0) + (i / segments) * (Math.PI - crop)
    return [x - Math.cos(t) * r, y + r * Math.sin(t)]
  })
}

// The outer radius of the paired lights crosses the mullion. Trim each
// soldier along its own ray, keeping the brick joints radial.
function pairHead(k: Kit, x: number, y: number, side: number) {
  const outer = arc(x, y, 0.51).map(([u, v]): Vec2 => {
    const scale = Math.max(1, (side * (x - u)) / 0.36)
    return [x + (u - x) / scale, y + (v - y) / scale]
  })
  radialStock(k, arc(x, y, 0.28), outer, rubbed.tint, { front: 0.054, back: 0, rim: 0, gain: rubbed.gain })
}

/** Stepped rings with a narrow recessed joint, including the much wider
 * three-course entrance. */
function rings(k: Kit, x: number, y: number, r: number, brick: Coat, side = 0, count = 2) {
  const head = (radius: number) => arc(x, y, radius, side, count === 3 ? 24 : 12)
  for (let i = 0; i < count; i++) {
    const inner = r + i * 0.11
    radialStock(k, head(inner), head(inner + 0.101), brick.tint, {
      // Step the side lights behind the centre ring where their crowns meet.
      front: (side ? 0.015 : 0.021) + i * 0.012,
      back: 0,
      rim: 0,
      gain: brick.gain,
    })
  }
}

function lights(k: Kit) {
  const holes: Opening[] = []
  for (const x of [-3.06, 3.06])
    for (const y of [1.63, 5.06]) {
      const spring = y + 1.73
      for (const s of [-1, 1]) {
        const u = x + s * 0.36
        holes.push({
          ring: arched(u, y, 0.56, 2.01, 0.28, 12),
          rows: [0.46],
          bar: 0.038,
          rim: 0.043,
          glass: y > 2 ? 'glass:#657e98' : 'glass:#444349',
        })
        pairHead(k, u, spring, s)
        const jamb = x + s * 0.755
        block(k, [jamb - 0.114, jamb + 0.114], [y, spring - 0.14], [0, 0.052], gault)
        k.box(u, y + 0.065, -0.062, 0.52, 0.11, 0.04, 'enamel:#ecece5')
        k.box(x + s * 0.77, spring - 0.073, 0.042, 0.27, 0.146, 0.115, stone)
      }
      plate(
        k,
        [
          [x - 0.08, y],
          [x + 0.08, y],
          [x + 0.08, spring + 0.26],
          [x, spring + 0.36],
          [x - 0.08, spring + 0.26],
        ],
        [],
        0.059,
        stone
      )
      k.box(x, y - 0.065, 0.055, 1.98, 0.13, 0.22, course)
    }

  // One rail aligns across all three lights. Only the tall centre
  // sash has a second rail.
  for (const side of [-1, 0, 1]) {
    const x = side * 0.72,
      h = side ? 1.9 : 2.4
    holes.push({
      ring: arched(x, 6.4, 0.56, h, 0.28, 12),
      rim: 0.044,
      rows: side ? [0.8 / h] : [0.8 / h, 1.56 / h],
      glass: 'glass:#436387',
    })
    if (side) flat(k, x / 2 - 0.08, x / 2 + 0.08, 6.4, 8.52, 0.035, stone)
    hood(k, x, 6.4, 0.56, h, 0.115, stone)
    k.box(x, 6.455, -0.062, 0.52, 0.1, 0.04, 'enamel:#ecece5')
    if (side) k.box(side * 1.13, 8.055, 0.035, 0.255, 0.105, 0.112, stone)
    rings(k, x, 6.4 + h - 0.28, 0.395, gault, side)
  }
  return holes
}

/** Projecting brick teeth under the coping of the slopes and shoulders. */
function pediment(k: Kit, [x, y]: Vec2, [u, v]: Vec2) {
  const angle = Math.atan2(v - y, u - x),
    run = Math.hypot(u - x, v - y)
  const courseAt = (t: number, drop: number, z: number, w: number, h: number, d: number, tint: string) =>
    k.box(
      x + t * (u - x) + Math.sin(angle) * drop,
      y + t * (v - y) - Math.cos(angle) * drop,
      z,
      w,
      h,
      d,
      tint,
      0,
      0,
      angle
    )
  courseAt(0.5, 0, -0.11, run + 0.07, 0.075, 0.52, course)
  courseAt(0.5, 0.126, 0.01, run, 0.18, 0.09, 'stock:#908982')
  courseAt(0.5, 0.23, 0.04, run, 0.055, 0.12, gault.tint)
  const n = Math.round(run / 0.106)
  for (let i = 0; i < n; i++) courseAt((i + 0.5) / n, 0.12, 0.077, 0.058, 0.16, 0.085, rubbed.tint)
}

// Lettering and bevels from Hassocks5489's 10 October 2025 detail, CC0.
// https://commons.wikimedia.org/?curid=177141323
function tablet(k: Kit) {
  k.box(0, 6.32, 0.06, 2.68, 0.14, 0.25, course)
  k.box(0, 5.83, 0.02, 2.56, 0.68, 0.095, stone)
  for (const s of [-1, 1]) {
    k.box(s * 1.287, 5.83, 0.048, 0.054, 0.74, 0.12, stone)
    k.box(0, 5.83 + 0.353 * s, 0.045, 2.54, 0.051, 0.117, stone)
    k.sign(s, 5.71, 0.079, 0.32, 0.18, s < 0 ? '18' : '66', 'transparent', '#755e46', 0, {
      height: 0.9,
      weight: 500,
      border: false,
      raised: true,
    })
  }
  const style = { height: 0.8, border: false, weight: 500, raised: true, pixelsPerMetre: 400 }
  k.sign(0, 5.94, 0.079, 2.25, 0.134, 'FIRST CHURCH OF CHRIST, SCIENTIST', '#928171', '#f4e8d2', 0, style)
  k.sign(0, 5.71, 0.079, 0.88, 0.132, 'CAMBRIDGE', '#928171', '#f4e8d2', 0, { ...style, tracking: 0.12 })
}

function front(k: Kit, w: number, base: number) {
  const e = w / 2,
    outline: Vec2[] = [
      [-e, base],
      [e, base],
      [e, shoulder],
      [half, shoulder],
      [0, apex],
      [-half, shoulder],
      [-e, shoulder],
    ]
  const ring = (r: number): Vec2[] =>
    Array.from({ length: 25 }, (_, i) => {
      const a = (i / 12) * Math.PI
      return [r * Math.cos(a), 9.97 - r * Math.sin(a)]
    })
  stockWall(k, outline, gault, [
    ...lights(k),
    { ring: ring(0.24).slice(1).reverse(), deep: 0.12, frame: dark, rim: 0.025 },
  ])
  radialStock(k, ring(0.24), ring(0.43), rubbed.tint, { front: 0.026, back: 0, rim: 0, gain: rubbed.gain })
  for (let i = 0; i < 4; i++) k.box(0, 9.97, -0.081, 0.435, 0.014, 0.022, dark, 0, 0, (i * Math.PI) / 4)
  tablet(k)
  for (const s of [-1, 1]) {
    // Set the shoulder back clear of the upper pair's arch.
    const x = s * (e - 0.21)
    block(k, [x - 0.21, x + 0.21], [base, 7.83], [0, 0.09], gault)
    k.box((s * (e + half)) / 2, 7.5, -0.25, e - half, 1.4, 0.23, gault.tint)
    const mid = (s * (e + 1.02)) / 2
    k.box(mid, 7.87, 0.042, e - 1.02, 0.117, 0.19, gault.tint)
    k.box(mid, 7.966, 0.053, e - 1, 0.073, 0.23, course)
    k.box(mid, 7.77, 0.028, e - 1.02, 0.075, 0.135, rubbed.tint)
  }
  pediment(k, [-e, shoulder + 0.09], [-half, shoulder + 0.09])
  pediment(k, [-half, shoulder + 0.09], [0, apex + 0.09])
  pediment(k, [0, apex + 0.09], [half, shoulder + 0.09])
  pediment(k, [half, shoulder + 0.09], [e, shoulder + 0.09])
  porch(k, base)
  // Dark green utility cabinet under the inner north light, October 2025.
  k.box(2.13, 0.762, 0.176, 0.66, 1.39, 0.35, 'enamel:#263c39')
  k.box(2.13, 1.466, 0.183, 0.69, 0.055, 0.384, 'enamel:#344542')
  for (let i = 0; i < 4; i++) k.box(2.13, 0.8 + i * 0.086, 0.358, 0.364, 0.043, 0.027, dark)
}

const floor = 0.6,
  spring = 2.72

/** The glazing is fixed in the game. Keep the lettering on a single sheet
 * and set a shallow, plaster-lined vestibule behind the door and fanlight. */
function entrance(k: Kit) {
  const frame = 'enamel:#27303c'
  const plaster = 'render:#777564'
  flat(k, -0.85, 0.85, floor, 3.6, -1.065, plaster)
  for (const s of [-1, 1]) k.box(s * 0.85, 2.1, -0.71, 0.04, 3, 0.71, plaster)
  k.box(0, 3.58, -0.71, 1.67, 0.04, 0.71, plaster)
  k.box(0, floor - 0.02, -0.71, 1.67, 0.04, 0.71, course)
  flat(k, -0.83, -0.44, floor, 3.55, -1.056, '#252825')
  flat(k, -0.08, 0.77, floor, 3.08, -1.052, '#a8a490')
  flat(k, -0.02, 0.71, floor, 3.02, -1.04, '#292f30')
  k.sign(-0.682, 2.04, -0.308, 0.192, 0.164, '58', 'transparent', '#887d65', 0, {
    border: false,
    height: 0.8,
    weight: 500,
  })
  k.box(-0.682, 1.82, -0.314, 0.155, 0.059, 0.017, 'metal:#ad9b78')
  k.box(0, spring, -0.3, 1.67, 0.078, 0.11, frame)
  for (const s of [-1, 1]) k.box(0.536 * s, (spring + floor) / 2, -0.302, 0.084, spring - floor, 0.1, frame)
  for (const h of [floor + 0.045, spring - 0.09]) k.box(0, h, -0.301, 1.06, 0.09, 0.088, frame)
  k.box(0, floor + 0.187, -0.237, 0.38, 0.096, 0.045, 'metal:#ad9062')
  k.box(0, floor + 0.19, -0.209, 0.308, 0.045, 0.015, dark)
  sheetSign(
    k,
    [0, 1.69, -0.27],
    0.96,
    1.85,
    312,
    (ctx, w, h) => {
      ctx.fillStyle = '#786e58'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      const lines = ['FIRST CHURCH', 'OF CHRIST', 'SCIENTIST', 'CAMBRIDGE']
      ctx.font = '400 ' + h / 12 + 'px Georgia,serif'
      for (let i = 0; i < 16; i++) ctx.fillText(lines[i % 4], w / 2, (h * (i + 0.5)) / 16, w)
    },
    { clear: true }
  )
}

/** Brick porch with three gauged rings, stone imposts and iron handrails. */
function porch(k: Kit, base: number) {
  const [w, d, h] = [3.08, 1.1, 4.41]
  k.at(0, 0, d, 0, () => {
    stockWall(k, rect(0, base, w, h - base), porchBrick, [
      {
        ring: arched(0, floor, 1.66, spring - floor + 0.83, 0.83, 24),
        deep: 0.355,
        glass: 'plateGlass:#839a9b',
        frame: dark,
        rim: 0.045,
      },
    ])
    rings(k, 0, spring, 0.83, porchBrick, 0, 3)
    entrance(k)
    for (const s of [-1, 1]) {
      k.box(s * 1.052, spring - 0.07, 0.042, 0.43, 0.14, 0.145, stone)
      k.box(s * 1.35, spring - 0.076, 0.036, 0.044, 0.09, 0.077, dark)
      k.cyl(s * 1.35, spring - 0.076, 0.115, 0.038, 0.038, 0.172, 'metal:#727474', 8)
      const x = s * 1.183
      k.box(x, 1.122, 0.089, 0.63, 0.032, 0.047, dark)
      k.box(x, 1.61, 0.089, 0.63, 0.036, 0.047, dark)
      for (let i = 0; i < 7; i++) bar(k, x + (i - 3) * 0.1, 0, 1.604, 0.089, dark)
      const u = s * 0.883
      k.rod(u, 1.61, 0.089, u, 1.127, 0.874, 0.026, 'metal:#93918b', 6)
      k.box(u, 0.6, 0.874, 0.05, 1.056, 0.05, dark)
    }
    for (let i = 0; i < 4; i++) {
      const top = floor - i * 0.15
      k.box(0, (top + base) / 2, 0.1125 + i * 0.225, 1.86, top - base, 0.225, course)
      k.box(0, top - 0.018, 0.206 + i * 0.225, 1.88, 0.037, 0.065, stone)
    }
  })
  for (const s of [-1, 1])
    k.at((s * w) / 2, 0, d / 2, (s * Math.PI) / 2, () => sheet(k, [-d / 2, d / 2], [base, h], 0, porchBrick))
  k.box(0, h + 0.05, d / 2, w + 0.156, 0.105, d + 0.144, gault.tint)
  k.box(0, h + 0.149, d / 2, w + 0.336, 0.091, d + 0.315, course)
  k.box(0, h + 0.208, d / 2, w + 0.369, 0.04, d + 0.344, 'metal:#716a67')
}

const model: BuildingDetail = {
  id: 'w172026946',
  name: 'First Church of Christ, Scientist',
  view: [516.6, 918.6, 501.9, 919.9, 4],
  wall: gault.tint,
  roof: slate,
  eaves,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    if (p.length !== 4) return false
    const w = length(p[1], p[2]),
      d = length(p[2], p[3]),
      base = foot(k)
    onSite(k, p[1], p[2], () =>
      k.at(w / 2, 0, 0, 0, () => {
        front(k, w, base)
        sides(k, [-w / 2, w / 2], [-d, 0], (s, which) => {
          if (which === 'front') return
          k.at(-s / 2, 0, 0, 0, () =>
            stockWall(
              k,
              rect(s / 2, base, s, eaves - base),
              gault,
              which === 'right'
                ? [1.5, 4.5].flatMap((y) => row(s, 5, 0.8, (x) => roundLight(x, y, 0.8, 1.9)))
                : []
            )
          )
        })
        k.at(0, 0, -d / 2 - 0.15, Math.PI / 2, () =>
          pitched(k, {
            w: d / 2 - 0.15,
            d: w / 2,
            eaves,
            ridge,
            finish: slate,
            wall: gault.tint,
            over: 0.2,
            verge: 0.06,
            trim: course,
          })
        )
      })
    )
    return true
  },
}
export default model
