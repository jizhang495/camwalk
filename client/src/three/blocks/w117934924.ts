import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { foundationLevel, wallFooting } from '../foundations'
import { downpipe } from '../regional/downingWest'
import { coat, flat, panel, soldiers } from '../regional/homeFinish'
import { bar, segment } from '../regional/homeFronts'
import { along } from '../regional/wallFrame'
import { glazed } from '../regional/placeParts'
import { courtWall } from '../regional/streets/w3997803'

// Historic England 1422000, 2015. The 1890 court is the long west side,
// the earlier court behind it runs at right angles. All windows below
// are on faces left blind in the study of Burrell's Walk.
const trim = 'brick:#ffe1c7:#c6aa90:0.9'
const pier = 0.38
const red = coat('gault:#b36543:#a9876f:0.73')
const terracotta = coat('gault:#cf7e54:#b69479:0.73')
const course = 2 / 26

// N Chadwick, 26 Oct 2018. https://www.geograph.org.uk/photo/6437838
// The red diaper is laid level in the buff wall, including at the gables.
// Pick whole headers and stretchers from the same stock bond as the backing.
function diaper(k: Kit, left: number, right: number) {
  const run = (l: number, r: number, row: number, phase = 0) =>
    panel(k, l, r, row * course, (row + 1) * course, 0.014, row <= 28 ? terracotta : red, phase)
  const brick = (x: number, row: number, long = false) => {
    const half = long ? 1 / 9 : 1 / 18
    // Six pairs per 2 m repeat. UV rows run up from the last source row.
    const u = Math.floor(x * 3) / 3 - (row % 2 ? 0 : 1 / 6) + (long ? 0 : 2 / 9)
    run(x - half, x + half, row, u - (x - half))
  }

  // Three complete lozenges and two halves meet the piers. The central
  // crosses, steps and little teeth share the two single-course borders.
  const span = (right - left) / 4
  run(left, right, 8)
  run(left, right, 28)
  for (let i = 0; i < 4; i++) {
    const x = left + (i + 0.5) * span
    brick(x, 18, true)
    for (const up of [-1, 1]) {
      brick(x, 18 + up * 9, true)
      brick(x, 18 + up * 8)
      for (let j = 1; j < 10; j++) {
        const dx = (j * span) / 20
        brick(x - dx, 18 + up * j)
        brick(x + dx, 18 + up * j)
      }
    }
    if (i > 0) {
      const centre = x - span / 2
      brick(centre, 17)
      brick(centre, 18, true)
      brick(centre, 19)
    }
  }

  // A row of small stepped triangles over the lights, then one larger
  // diamond with a small open centre on each gable.
  run(left, right, 110)
  run(left, right, 117)
  for (let i = 0; i < 10; i++) {
    const x = left + ((i + 0.5) * (right - left)) / 10
    brick(x, 113)
    for (const side of [-1, 1]) {
      brick(x + side * 0.075, 112)
      brick(x + side * 0.15, 111)
    }
  }
  const centre = (left + right) / 2
  for (const radius of [2, 7]) {
    for (let i = -radius; i <= radius; i++) {
      const dx = (radius - Math.abs(i)) * 0.07
      brick(centre - dx, 133 + i)
      if (dx) brick(centre + dx, 133 + i)
    }
  }
}

// Two faint discoloured courses repeat below the high windows in the 2018
// photograph. Feather the stain over the actual wall bond, keeping the
// lower course less continuous than the upper one.
function weathering(k: Kit, left: number, right: number, phase: number) {
  const wall = coat(courtWall)
  for (const [row, shade] of [
    [50, 0.85 + 0.07 * Math.sin(left * 0.7)],
    [55, 0.78 + 0.035 * Math.sin(left * 1.2)],
  ]) {
    const y = row * course,
      spread = 1.7 * course
    panel(k, left, right, y - spread, y, 0.012, wall, phase, 1, shade)
    panel(k, left, right, y, y + spread, 0.012, wall, phase, shade, 1)
  }
}

// The heads rise over a straight timber rail. A short dark soffit separates
// the brown infill from the radial brick courses, still below the frieze.
function camberedHead(k: Kit, x: number, spring: number) {
  const inside = segment(x, 1.58, spring + 0.135, 0.135, 0)
  const outside = segment(x, 1.58, spring + 0.135, 0.135, 0.17)
  for (let i = 1; i < inside.length; i++) {
    const [a, b] = [inside[i - 1], inside[i]]
    k.tri([x, spring, 0.027], [...b, 0.027], [...a, 0.027], '#765348')
    k.tri([...b, 0.082], [...a, 0.082], [...a, 0.027], '#452e26')
    k.tri([...b, 0.082], [...a, 0.027], [...b, 0.027], '#452e26')
    soldiers(
      k,
      [
        [...a, 0.082],
        [...b, 0.082],
        [...outside[i], 0.082],
        [...outside[i - 1], 0.082],
      ],
      red,
      0.17,
      a[0],
      b[0]
    )
  }
}

// Geograph 6437838. Four panes across, two rows over a heavy rail and four below.
// Alternate headers and stretchers return from the reveals into the buff wall.
function courtLight(k: Kit, x: number) {
  const low = 74 * course,
    top = 105 * course,
    h = top - low
  const frame = '#805d50'
  // The pale panes read cooler than the warm stock around them.
  panel(k, x - 0.76, x + 0.76, low, top, 0.019, flat('glass:#d6ebf4'), 0, 1.06, 1.36)
  for (const s of [-1, 1]) {
    const edge = x + s * 0.78
    for (let row = 74; row < 105; row++) {
      const length = row % 2 ? 1 / 9 : 2 / 9
      const left = s < 0 ? edge - length : edge
      const u = Math.floor(left * 3) / 3 + (row % 2 ? 2 / 9 : -1 / 6)
      panel(k, left, left + length, row * course, (row + 1) * course, 0.014, red, u - left)
    }
    bar(k, x + s * 0.75, low + h / 2, 0.051, 0.067, h, 0.084, frame)
    bar(k, x, low + h / 2 + s * (h / 2 - 0.032), 0.054, 1.44, 0.064, 0.081, frame)
  }
  for (let i = -1; i <= 1; i++) bar(k, x + i * 0.36, low + h / 2, 0.042, 0.022, h - 0.128, 0.036, frame)
  for (let i = 1; i < 6; i++)
    bar(
      k,
      x,
      low + 0.064 + ((h - 0.128) * i) / 6,
      0.05,
      1.44,
      i === 4 ? 0.112 : 0.022,
      i === 4 ? 0.078 : 0.032,
      frame
    )
  k.box(x, low - 0.04, 0.05, 1.68, 0.08, 0.14, 'stone:#d8c7ac')
  camberedHead(k, x, top)
}

export default {
  id: 'w117934924',
  name: 'Cambridge University Real Tennis Club',
  view: [-802.3, -134.8, -787.25, -136, 5.9],
  extra(k, site) {
    const p = site.points
    const foot = k.scope === 'building' ? -0.12 : wallFooting(p[16], p[17], foundationLevel(site), -0.12)
    along(k, p[16], p[17], (w) => {
      const pitch = w / 6
      // Same texture origin as the main wall in homeBlockPaint.
      const [x0, z0] = p[16],
        [x1, z1] = p[17]
      const phase = (x0 * (x1 - x0) + z0 * (z1 - z0)) / w
      for (let i = 0; i <= 6; i++) {
        const x = i * pitch
        k.box(x, (9.47 + foot) / 2, 0.044, pier, 9.47 - foot, 0.175, trim)
        k.box(x, 9.31, 0.075, 0.56, 0.43, 0.23, trim)
        k.box(x, 9.5, 0.08, 0.61, 0.064, 0.27, '#756457')
        // The five valley pipes stand proud of the piers. Iron straps hold the
        // pipe against the brick beneath the deep square hopper at the eaves.
        if (i > 0 && i < 6) downpipe(k, x, 0.184, [foot, 8.75], 'enamel:#33383a', true)
        if (i === 6) break
        const middle = x + pitch / 2
        for (const offset of i === 0 || i === 5 ? [0] : [-1.04, 1.04]) courtLight(k, middle + offset)
        diaper(k, x + pier / 2, x + pitch - pier / 2)
        weathering(k, x + pier / 2, x + pitch - pier / 2, phase)
      }
    })
    // The high wall turns back beside the roof of the lower rooms at the north end.
    along(k, [-780.1, -154.66], [-779.43, -157.12], (w) =>
      k.box(w / 2, 7.74, -0.05, w, 3.28, 0.1, 'stock:#fcffe7')
    )
    // Long clerestory over the unbroken wall of the 1866 court.
    for (const i of [3, 10, 12])
      along(k, p[i], p[i + 1], (w) => {
        const count = i === 3 ? 7 : i === 10 ? 13 : 11
        for (let j = 0; j < count; j++)
          glazed(k, ((j + 0.5) * w) / count, 6.54, w / count - 0.19, 1.94, {
            lights: 2,
            transom: 0.57,
            frame: '#d4ccba',
          })
        k.box(w / 2, 6.31, 0.045, w, 0.18, 0.15, 'stock:#ead9bd')
      })
  },
} satisfies BuildingDetail
