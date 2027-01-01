import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { coat, flat, panel, sheet } from '../regional/homeFinish'
import { black, buff, felt, glassOf, plane, ribbon, tower, type Span } from '../regional/carlyleParts'
import type { BuildingDetail } from './types'

// Henry Giles House, by Edward D. Mills and Partners for the Cambridge Scientific
// Instrument Company, 1957 to 1961, with a later wing along Carlyle Road.
// Government offices, still in office use in the draft local plan of 2026.
// https://consultations.greatercambridgeplanning.org/index.php/proposed-submission-greater-cambridge-local-plan/site-allocations/cambridge-urban-area/policy-schgh
//
// The fronts follow a photograph of 4 March 2000: four storeys behind white
// columns with the top one set back, brown brick ends with small windows, a
// glazed link of three storeys with a dark panel, a canopy before the door and
// white window bands along Carlyle Road.
// https://www.cambridge2000.com/cambridge2000/html/0003/P3040235.html
// Hugh Venables, 20 February 2015, shows the narrower lights on Chesterton
// Road, the open rail in front of the recessed top floor and the east end.
// https://www.geograph.org.uk/photo/4368648
// The appraisal of June 2012 adds the steel frame, the flat roof and white
// railings at the ramps.
// https://www.greatercambridgeplanning.org/media/1616/castle-and-victoria-road-conservation-area-appraisal-2012_with-addendum-2013.pdf
//
// David Howard, 5 October 2017, shows the entrance over the ramp and the
// grey-green spandrels. The tenant sign is specific to that date.
// https://www.geograph.org.uk/photo/5562446
// The EA 1 m composite puts the main slab at about 24 m ODN, from U 7 to
// 38. Its east end stands back from the service lane (see drawnWalls).
// The rear range, workshop, lobby fittings and ramp rise are estimates.
const white = 'matte:#e4e4de',
  navy = 'matte:#2b3448',
  sage = 'castConcrete:#687573',
  wingBrick = coat('brick:#765337:#846c53:0.92'),
  endBrick = coat('brick:#987461:#a59080:0.68')

// U from the west corner of the front, V into the block.
const wall = (k: Kit, [u, v]: Vec2, [U, V]: Vec2, paint: (w: number) => void) =>
  k.at(u, 0, -v, Math.atan2(V - v, U - u), () => paint(Math.hypot(U - u, V - v)))
const roof = (k: Kit, [u, U]: Span, [v, V]: Span, y: number, tint = felt) => {
  k.tri([u, y, -v], [U, y, -v], [U, y, -V], tint)
  k.tri([u, y, -v], [U, y, -V], [u, y, -V], tint)
}
const main = 13.45,
  side = 10.5,
  rear = 7.2,
  west = 7,
  east = 38,
  landing = -0.4
/** Floors of the front block and of the wing, from the ground. */
const storeys = [landing - 0.56, 2.68, 6.22, 9.72],
  low = [-0.85, 2.95, 6.75]

// Nine freestanding white posts between the brick returns. Each of the
// ten intervals has three lights below a row of short opening lights.
const bays = 10
const officeGlass = ['glass:#58677a', 'glass:#384756', 'glass:#758393', 'glass:#455368']
const paleGlass = ['glass:#9eb8c9', 'glass:#b8c9cf', 'glass:#a3bbcd']
const balconyGlass = ['glass:#8e9e9a', 'glass:#a3b1ac', 'glass:#88969a']

/** A closed glazed door, fanlight and frosted sidelight in the penultimate bay. */
function entrance(k: Kit, x: number, width: number, height: number) {
  k.at(x, landing, 0, 0, () => {
    // The dark opening has some depth behind the glass. Keep the vestibule
    // enclosed on all sides and leave the offices beyond it unseen.
    const mid = 0.79,
      frame = 'enamel:#c7cecd'
    k.box(mid, height / 2, -1.62, 1.64, height, 0.1, '#46474a')
    for (const u of [0.02, 1.56]) k.box(u, height / 2, -0.77, 0.1, height, 1.64, '#827c70')
    for (const y of [-0.04, height + 0.04]) k.box(mid, y, -0.78, 1.6, 0.08, 1.62, '#847f71')
    k.box(mid, 0.012, -0.6, 1.18, 0.02, 0.86, '#262830')
    k.box(mid, 1.03, -1.51, 1.1, 2.06, 0.11, '#54463f')
    sheet(k, 0.38, 1.2, 0.94, 1.89, -1.445, 'glass:#2d3540')
    k.box(mid, 0.91, -1.4, 0.9, 0.045, 0.09, 'metal:#9c9c95')
    sheet(k, 0.08, 1.5, 0.02, 2.01, -0.048, 'plateGlass:#91a5ae')
    sheet(k, 0.06, 1.52, 2.01, height, -0.04, 'glass:#2d3540')
    sheet(k, 1.52, width, 0, height, 0.015, 'glass:#8f9b9f')
    for (const u of [0.12, 0.27, 1.31, 1.5]) k.box(u, 1, 0.014, 0.062, 2, 0.13, frame)
    for (const y of [0.04, height - 0.04]) k.box(mid, y, 0.028, 1.49, 0.08, 0.13, frame)
    k.box(mid, 0.12, 0.018, 1.02, 0.16, 0.06, 'metal:#798083')
    k.box(0.39, 1.11, 0.112, 0.036, 0.47, 0.036, 'metal:#c1bbb0')
    for (const y of [0.9, 1.32]) k.box(0.39, y, 0.036, 0.036, 0.036, 0.16, 'metal:#989796')
    k.box(0.18, 1.31, 0.091, 0.115, 0.21, 0.07, '#343943')
    k.box(0.18, 1.29, 0.133, 0.067, 0.067, 0.024, 'metal:#adaeac')
    // Use the building name on the white panel in place of an old tenant.
    const board = width * 1.5
    k.box(board, 2.99, 0.091, 2.82, 0.92, 0.12, '#dededb')
    k.sign(board, 3.1, 0.161, 2.55, 0.42, 'Henry Giles House', 'transparent', '#253750', 0, {
      weight: 600,
      border: false,
    })
    sheet(k, board - 1.12, board + 1.12, 2.737, 2.78, 0.163, navy)
  })
}

function officeBand(k: Kit, w: number, floor: number, sill: number, head: number, z: number) {
  const bay = (w - 0.5) / bays,
    width = bay / 3,
    bar = head - 0.43
  // The second-floor band is pale across the entire elevation in the
  // winter view. Keep the glass response on the lighter panes too.
  const colours = floor === 3 ? balconyGlass : floor === 2 ? paleGlass : officeGlass
  for (let i = 0; i < bays; i++) {
    const x = 0.25 + i * bay
    if (!floor && i === 8) {
      entrance(k, x, bay, head - sill)
      continue
    }
    sheet(k, x, x + bay, sill, head, z, white)
    for (let j = 0; j < 3; j++) {
      const left = x + j * width + 0.032,
        right = left + width - 0.064,
        n = i * 5 + j + floor * 3,
        shade = floor === 3 ? 0.26 : floor === 2 ? 1 : 0.87,
        low = floor === 2 ? 0.52 : floor === 3 ? 0.76 : 0.94
      const pane =
          !floor && i === 7
            ? 'glass:#93a6ac'
            : floor === 1 && i === 9
              ? 'glass:#8a97a3'
              : colours[n % colours.length],
        darkBase = floor === 2 && i > 5
      panel(k, left, right, sill + (darkBase ? 0.46 : 0.048), bar - 0.024, z + 0.014, flat(pane), 0, low, shade)
      panel(
        k,
        left,
        right,
        bar + 0.024,
        head - 0.045,
        z + 0.014,
        flat(colours[(n + 1) % colours.length]),
        0,
        shade,
        shade * 0.76
      )
      if (darkBase)
        panel(k, left, right, sill + 0.048, sill + 0.46, z + 0.014, flat(officeGlass[n % officeGlass.length]))
    }
    if (floor !== 3) sheet(k, x, x + bay, sill + 0.435, sill + 0.482, z + 0.036, white)
  }
  for (const y of [sill, bar, head]) k.box(w / 2, y, z + 0.035, w - 0.5, 0.052, 0.067, white)
}

/** The facing has small square panels. Let the darker joints show between them. */
function spandrel(k: Kit, w: number, bottom: number, top: number) {
  const width = (w - 0.5) / (bays * 5),
    height = (top - bottom) / 2
  sheet(k, 0.25, w - 0.25, bottom, top, 0, '#485553')
  for (let row = 0; row < 2; row++) {
    const y = bottom + row * height
    for (let i = 0; i < bays * 5; i++) {
      const x = 0.25 + i * width,
        gain = 0.87 + (((i * 7 + row * 13) % 11) / 10) * 0.13
      panel(
        k,
        x + 0.004,
        x + width - 0.004,
        y + 0.004,
        y + height - 0.004,
        0.012,
        flat(sage),
        0,
        gain,
        gain - 0.1
      )
    }
  }
}

function front(k: Kit) {
  const [u, U, V] = [west, east, 12.5],
    foot = -1.7
  const each = (U - u - 0.5) / bays
  wall(k, [u, 0], [U, 0], (w) => {
    const y = storeys[3],
      back = 1.5
    // Return the brick all the way to the glazing behind the balcony.
    for (const x of [0, w - 0.25]) panel(k, x, x + 0.25, foot, main, 0, endBrick)
    for (const s of [-1, 1])
      k.at(s < 0 ? w - 0.25 : 0.25, 0, 0, (s * Math.PI) / 2, () =>
        panel(k, Math.min(0, s * back), Math.max(0, s * back), y, main, 0, endBrick)
      )
    for (let f = 0; f < 3; f++) {
      const sill = storeys[f] + 0.56,
        head = storeys[f] + 2.98,
        bottom = f ? storeys[f - 1] + 2.98 : foot
      officeBand(k, w, f, sill, head, 0)
      if (f) spandrel(k, w, bottom, sill)
      else panel(k, 0.25, w - 0.25, bottom, sill, 0.008, flat('castConcrete:#767d7d'), 0, 0.7, 1)
    }
    // The projecting slab carries an open metal guard. At this height a
    // single face is enough for each narrow upright between the rails.
    k.box(w / 2, y - 0.26, -0.7, w - 0.5, 0.52, 1.62, 'castConcrete:#99968e')
    sheet(k, 0.25, w - 0.25, y, y + 0.55, -back, sage)
    officeBand(k, w, 3, y + 0.55, main - 0.42, -back)
    const rail = 'enamel:#5d6466'
    for (const h of [0.13, 1.05]) k.box(w / 2, y + h, 0.018, w - 0.5, 0.047, 0.055, 'enamel:#454849')
    for (let i = 0; i < bays; i++)
      for (let j = 1; j < 13; j++) {
        const x = 0.25 + (i + j / 13) * each
        sheet(k, x - 0.014, x + 0.014, y + 0.13, y + 1.05, 0.016, rail)
      }
    // A thin bright cap above the much duller exposed concrete fascia.
    k.box(w / 2, main - 0.21, -0.7, w - 0.5, 0.42, 1.7, 'castConcrete:#555555')
    k.box(w / 2, main - 0.43, -0.7, w - 0.5, 0.035, 1.7, '#46443f')
    k.box(w / 2, main, 0.05, w - 0.5, 0.05, 0.22, 'metal:#a7a49e')
    for (let i = 1; i < bays; i++) {
      const x = 0.25 + i * each
      k.box(x, (main - 0.42 + foot) / 2, 0.104, 0.148, main - 0.42 - foot, 0.19, white)
      if (i >= 5 && i <= 7) {
        k.cyl(x, 2.22, 0.22, 0.124, 0.124, 0.11, '#767974', 10, Math.PI / 2)
        k.cyl(x, 2.22, 0.287, 0.088, 0.088, 0.03, '#ded9be', 10, Math.PI / 2)
      }
    }
    k.box(18.5, 2.17, 0.121, 7.6, 0.032, 0.043, 'metal:#81817a')
    k.box(w - 1.5, -0.37, 0.062, 0.26, 0.37, 0.18, '#323435')
  })
  for (const [a, b, n] of [
    [[u, V], [u, 0], 0],
    [[U, 0], [U, V], 1],
  ] as [Vec2, Vec2, number][])
    wall(k, a, b, (w) => {
      panel(k, 0, w, foot, main, 0, endBrick)
      // The east return is continuous brick down to the lane.
      if (!n) for (const y of storeys) ribbon(k, [w - 4.2, w - 3], [y + 1, y + 2.3], { panes: 1, n: 3 })
      k.box(w / 2, main + 0.02, -0.1, w, 0.1, 0.3, '#cfcdc4')
    })
  wall(k, [U, V], [u, V], (w) => {
    panel(k, 0, w, foot, main, 0, buff)
    for (const y of [storeys[2] + 1.7, storeys[3]])
      ribbon(k, [1.2, w - 9], [y + 0.95, y + 2.5], { panes: 14, n: 2 })
  })
  roof(k, [u, U], [0, V], main - 0.05)
  // The 26.3 m ODN returns for the lift tower straddle the rear roof edge.
  tower(k, 10, -13.25, 4.4, 4.4, [rear - 0.1, main + 2.3], buff, white)
  k.box(27, main + 0.625, -7.4, 7, 1.45, 3, 'metal:#a3a6a7')
  k.cyl(32.8, main + 0.82, -1.4, 0.018, 0.025, 1.94, 'metal:#7a7974', 6)
}

function link(k: Kit) {
  const v = 6.4,
    [u, U] = [-2.2, west],
    foot = -1.7
  wall(k, [u, v], [U, v], (w) => {
    panel(k, 0, 4.9, foot, side, 0, wingBrick)
    // Curtain of glass: white casements on top, a dark band, then tinted glass to the canopy.
    const [l, r] = [4.9, w],
      each = (r - l) / 5
    sheet(k, l, r, foot, side - 0.5, 0.01, white)
    for (let i = 0; i < 5; i++) {
      const [x, X] = [l + i * each + 0.05, l + (i + 1) * each - 0.05]
      sheet(k, x, X, 7.45, 9.85, 0.025, glassOf(i))
      if (i % 2 === 0) k.box((x + X) / 2, 9, 0.05, X - x, 0.09, 0.05, white)
      sheet(k, x, X, 6, 7.35, 0.025, navy)
      sheet(k, x, X, 1.9, 5.92, 0.025, 'glass:#4a545b')
      sheet(k, x, X, foot + 0.2, 1.8, 0.025, 'glass:#2f3a49')
    }
    k.box((l + r) / 2, side - 0.22, -0.06, r - l, 0.46, 0.22, white)
    k.box(w / 2, side, -0.06, w, 0.08, 0.22, '#382e29')
  })
  roof(k, [u, 9.6], [v, 59], side - 0.1)
  // The lobby below fills the mapped corner in front of the link.
  const [x, X, y] = [0, west, 2.1]
  wall(k, [x, 0], [X, 0], (w) => {
    ribbon(k, [0.5, w - 0.4], [foot + 0.5, y - 0.25], { panes: 5, transom: 0.22, n: 4 })
    sheet(k, 0, w, foot, y, 0, black)
    for (const at of [0.2, w / 2, w - 0.2]) k.cyl(at, (y + foot) / 2, 1.1, 0.07, 0.07, y - foot, white, 8)
    k.box(w / 2, y + 0.16, 0.35, w + 0.8, 0.34, 2, 'matte:#6b4a35')
  })
  wall(k, [x, v], [x, 0], (w) => {
    sheet(k, 0, w, foot, y, 0, black)
    ribbon(k, [0.4, w - 0.4], [foot + 0.5, y - 0.25], { panes: 4, transom: 0.22, n: 1 })
  })
  k.box((x + X) / 2, y + 0.12, -v / 2, X - x, 0.24, v, 'matte:#6b4a35')
}

// Stephen Craven, 27 April 2024, https://www.geograph.org.uk/photo/7785754.
// Two pale window bands over covered parking and a brick stair at the
// Chesterton end. The white gates and low boundary wall are in places/carlyle.
function carlyle(k: Kit, w: number) {
  const end = w - 6.1,
    bay = (end - 0.3) / 10,
    frame = '#36312e'
  panel(k, 0, end, 2.25, side, 0, wingBrick)
  panel(k, end, w, -1.7, side, 0, wingBrick)
  k.box(w / 2, side, -0.06, w, 0.08, 0.22, frame)
  for (const y of [2.52, 6.22]) k.box(end / 2, y, 0.034, end + 0.18, 0.54, 0.16, 'render:#e6e1d6')
  k.box(end / 2, 10.08, 0.034, end + 0.18, 0.76, 0.16, 'render:#e6e1d6')
  for (let i = 0; i <= 10; i++) {
    const x = 0.3 + i * bay
    k.box(x, 6.36, 0.047, 0.205, 7.28, 0.1, 'render:#dfdbce')
    if (!i) continue
    // Four lights between each pair of uprights. The opening lights
    // have a low horizontal rail on alternate panes.
    for (const y of [3.92, 7.68]) {
      const pane = (bay - 0.21) / 4
      sheet(k, x - bay + 0.1, x - 0.1, y, y + 2.03, 0.019, frame)
      for (let j = 0; j < 4; j++) {
        const l = x - bay + 0.105 + j * pane
        const tint = i < 4 ? balconyGlass : paleGlass
        panel(k, l + 0.025, l + pane - 0.025, y + 0.04, y + 1.98, 0.03, flat(tint[(i + j) % 3]), 0, 1, 0.86)
        if (j % 2) sheet(k, l, l + pane, y + 0.85, y + 0.89, 0.045, frame)
      }
      k.box(x - bay / 2, y, 0.063, bay - 0.16, 0.043, 0.13, frame)
    }
  }
  // Keep the parking behind its closed fence. The depth and rear partitions
  // are estimates from the shadows and the visible white concrete columns.
  const start = 0.3 + 4 * bay,
    stop = end - 2.25,
    middle = (start + stop) / 2
  panel(k, 0, start, -1.7, 2.25, 0, wingBrick)
  panel(k, stop, end, -1.7, 2.25, 0, wingBrick)
  ribbon(k, [1, start - 1], [0.15, 2.05], { panes: 12 })
  sheet(k, start, stop, -1.7, 2.25, -3.8, '#29282a')
  k.box(middle, 2.17, -1.88, stop - start, 0.21, 3.91, '#5e5b55')
  k.box(middle, 2.03, 0.013, stop - start, 0.45, 0.1, 'render:#d2cebd')
  for (const x of [start, stop]) k.box(x, 0.29, -1.91, 0.13, 3.89, 3.82, '#504f4b')
  for (let i = 4; i < 10; i++) {
    const x = 0.3 + i * bay
    k.box(x, 0.51, -0.3, 0.3, 3.34, 0.55, 'castConcrete:#afa99a')
    k.box(x, 0.51, -2.95, 0.31, 3.34, 0.34, 'castConcrete:#817c72')
  }
  // Single stair lights, a white exit door and the conduit beside it.
  const door = end + 1.2
  for (const y of [3.78, 7.58]) {
    k.box(door, y + 0.98, 0.023, 1.12, 1.96, 0.11, frame)
    panel(k, door - 0.49, door + 0.49, y + 0.07, y + 1.89, 0.084, flat('glass:#8e9a99'), 0, 1, 0.68)
  }
  k.box(door, 0.68, 0.018, 1.12, 3, 0.1, frame)
  sheet(k, door - 0.49, door + 0.49, -0.8, 2.06, 0.082, white)
  for (const [a, b] of [
    [-0.67, 0.06],
    [0.16, 1.32],
    [1.43, 2],
  ])
    panel(k, door - 0.425, door + 0.425, a, b, 0.094, flat('glass:#525959'), 0, 0.52, 1)
  k.box(door + 0.32, 0.44, 0.15, 0.032, 0.36, 0.035, 'metal:#777166')
  for (const h of [0.28, 0.6]) k.box(door + 0.32, h, 0.122, 0.032, 0.032, 0.08, 'metal:#777166')
  k.box(door, -1.15, 0.73, 1.13, 0.41, 1.5, 'castConcrete:#655845', 0.17)
  k.box(door, 2.42, 0.093, 0.1, 0.3, 0.14, '#ece4cd')
  k.box(door - 1.94, 1.65, 0.046, 2.86, 0.039, 0.045, frame)
  k.box(door - 0.83, 1.9, 0.046, 0.039, 0.54, 0.045, frame)
  k.box(door - 0.42, 2.16, 0.046, 0.87, 0.039, 0.045, frame)
  k.box(w - 2.43, 4.69, 0.042, 0.039, 11.61, 0.045, 'metal:#d0c6ad')
  k.box(w - 2.43, 0.43, 0.06, 0.065, 3.22, 0.083, 'metal:#726e61')
}

function wing(k: Kit) {
  wall(k, [-2.2, 59], [-2.2, 6.4], (w) => carlyle(k, w))
  const rest: [Vec2, Vec2, number][] = [
    [[9.6, 59], [-2.2, 59], side],
    [[8.5, 60.9], [8.5, 59], rear],
    [[18.9, 58.9], [18.9, 60.9], rear],
    [[18.9, 60.9], [8.5, 60.9], rear],
    [[25, 58.9], [18.9, 58.9], rear],
    [[25, 81], [25, 58.9], rear],
    [[38.4, 81], [25, 81], rear],
    [[38.4, 22.9], [38.4, 81], rear],
    [[east, 12.5], [east, 22.9], rear],
    [[east, 22.9], [38.4, 22.9], rear],
  ] // prettier-ignore
  for (const [a, b, top] of rest)
    wall(k, a, b, (w) => {
      panel(k, 0, w, -0.9, top, 0, buff)
      k.box(w / 2, top - 0.02, -0.08, w + 0.02, 0.3, 0.26, white)
      const n = Math.round((w - 2) / 1.7)
      if (w < 5) return
      for (const y of top > 8 ? low : [1, 4.3])
        ribbon(k, [1, w - 1], [y + 0.9, y + 2.2], { panes: Math.max(2, n), n: 5 })
    })
  // Upper parts of the wing over the workshops.
  wall(k, [9.6, 12.5], [9.6, 59], (w) => {
    panel(k, 0, w, rear - 0.2, side, 0, buff)
    ribbon(k, [2, w - 1], [rear + 1.1, side - 0.7], { panes: 26, n: 1 })
  })
  roof(k, [8.4, east], [12.5, 22.9], rear - 0.1)
  roof(k, [8.4, 38.4], [22.9, 60.9], rear - 0.1)
  roof(k, [25, 38.4], [60.9, 81], rear - 0.1)
  // Pale roof of the workshops, in two slopes with a glazed strip along the top.
  const [l, r, f, b] = [11, 36, 25, 57]
  const mid = (l + r) / 2
  for (const [x, X, y, Y] of [
    [l, mid, rear, rear + 2.4],
    [mid, r, rear + 2.4, rear],
  ]) {
    k.tri([x, y, -f], [X, Y, -f], [X, Y, -b], '#a4a8a6')
    k.tri([x, y, -f], [X, Y, -b], [x, y, -b], '#a4a8a6')
  }
  k.tri([l, rear, -f], [r, rear, -f], [mid, rear + 2.4, -f], white)
  k.tri([r, rear, -b], [l, rear, -b], [mid, rear + 2.4, -b], white)
  k.box(mid, rear + 2.46, -(f + b) / 2, 1.6, 0.2, b - f, 'glass:#4a545b')
}

/** The mapped projection carries a ramp up to a level landing at the east door. */
function ramp(k: Kit) {
  const out = 1.63,
    top = 31.16,
    end = 34.56,
    brick = coat('brick:#96755c:#9d8e79:0.68')
  for (const [a, b, y, count] of [
    [21.36, top, -0.99, 7],
    [top, end, landing, 3],
  ]) {
    const rise = landing - y,
      angle = Math.atan2(rise, b - a),
      long = Math.hypot(b - a, rise)
    // One continuous sloping cheek with level brick courses below the deck.
    plane(k, [[a, -1.35, out], [b, -1.35, out], [b, landing - 0.04, out], [a, y - 0.04, out]], brick) // prettier-ignore
    k.box(
      (a + b) / 2,
      y + rise / 2 - 0.05,
      out / 2,
      long,
      0.1,
      out + 0.046,
      'castConcrete:#98938a',
      0,
      0,
      angle
    )
    for (const h of [0.49, 0.95])
      k.box((a + b) / 2, y + rise / 2 + h, out - 0.067, long, 0.045, 0.048, white, 0, 0, angle)
    for (let i = 0; i < count; i++)
      k.box(a + ((b - a) * i) / count, y + (rise * i) / count + 0.45, out - 0.067, 0.05, 1, 0.05, white)
  }
  k.at(end, 0, out, Math.PI / 2, () => {
    panel(k, 0, out, -1.35, landing - 0.05, 0, brick)
    for (const x of [0.067, out - 0.2]) k.box(x, landing + 0.45, 0, 0.05, 1, 0.05, white)
    for (const h of [0.49, 0.95]) k.box(out / 2, landing + h, 0, out - 0.1, 0.045, 0.048, white)
  })
}

const model: BuildingDetail = {
  id: 'w96443894',
  name: 'Henry Giles House',
  view: [232.4, -1024.6, 226.6, -1048.2, 5.5],
  wall: 'brick:#c49a78',
  eaves: main,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    if (p.length !== 19) return false
    // The parts above are in metres over the ground at 4.48 m, the level of the survey.
    const [a, b] = [p[2], p[3]]
    k.at(a[0], 4.48 - foundationLevel(site), a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      front(k)
      link(k)
      wing(k)
      ramp(k)
    })
    return true
  },
}
export default model
