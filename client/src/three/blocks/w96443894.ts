import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { coat, flat, panel, sheet } from '../regional/homeFinish'
import { black, buff, felt, glassOf, ribbon, tower, type Span } from '../regional/carlyleParts'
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
// The height survey has no value here. The heights and where the parts meet are
// measured in that photograph to about half a metre, and fitted to the
// mapped outline. The rear range, the workshop roof, the ramp in front and all sides which
// the photograph hides are estimates.
const white = 'matte:#e4e4de',
  navy = 'matte:#2b3448',
  sage = 'matte:#808e82',
  endBrick = coat('brick:#a68d6c:#ac9d87:0.68')

// U from the west corner of the front, V into the block.
const wall = (k: Kit, [u, v]: Vec2, [U, V]: Vec2, paint: (w: number) => void) =>
  k.at(u, 0, -v, Math.atan2(V - v, U - u), () => paint(Math.hypot(U - u, V - v)))
const roof = (k: Kit, [u, U]: Span, [v, V]: Span, y: number, tint = felt) => {
  k.tri([u, y, -v], [U, y, -v], [U, y, -V], tint)
  k.tri([u, y, -v], [U, y, -V], [u, y, -V], tint)
}
const main = 12.9,
  side = 10.5,
  rear = 7.2
/** Floors of the front block and of the wing, from the ground. */
const storeys = [-1.05, 2.45, 5.95, 9.45],
  low = [-0.85, 2.95, 6.75]

// Nine freestanding white posts between the brick returns. Each of the
// ten intervals has three lights below a row of short opening lights.
const bays = 10
const officeGlass = ['glass:#606c6e', 'glass:#414e53', 'glass:#727e7c', 'glass:#505b60']
const paleGlass = ['glass:#b6cccc', 'glass:#c4d6d1', 'glass:#b1c7c7']
const balconyGlass = ['glass:#8e9e9a', 'glass:#a3b1ac', 'glass:#88969a']

function officeBand(k: Kit, w: number, floor: number, sill: number, head: number, z: number) {
  const panes = bays * 3,
    width = (w - 0.5) / panes,
    bar = head - 0.455
  // The second-floor band is pale across the entire elevation in the
  // winter view. Keep the glass response on the lighter panes too.
  const colours = floor === 3 ? balconyGlass : floor === 2 ? paleGlass : officeGlass
  sheet(k, 0.25, w - 0.25, sill, head, z, white)
  for (let i = 0; i < panes; i++) {
    const left = 0.25 + i * width + 0.033,
      right = left + width - 0.066,
      n = i * 5 + (i >> 2) + floor * 3
    // The top lights sit in the shadow of the projecting roof. Keep the
    // lower strip of reflected sky visible through the open rail.
    const shade = floor === 3 ? 0.42 : 0.83
    panel(k, left, right, sill + 0.048, bar - 0.024, z + 0.014, flat(colours[n % colours.length]), 0, 1, shade)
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
      shade * 0.8
    )
  }
  for (const y of [sill, bar, head]) k.box(w / 2, y, z + 0.035, w - 0.5, 0.052, 0.067, white)
}

function front(k: Kit) {
  const [u, U, V] = [9.6, 40.6, 12.5],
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
      panel(k, 0.25, w - 0.25, bottom, sill, 0.008, flat(f ? sage : '#b9b6ad'), 0, 1, 0.77)
    }
    // The projecting slab carries an open metal guard. At this height a
    // single face is enough for each narrow upright between the rails.
    k.box(w / 2, y - 0.26, -0.7, w - 0.5, 0.52, 1.62, 'castConcrete:#bfbaa9')
    sheet(k, 0.25, w - 0.25, y, y + 0.55, -back, sage)
    officeBand(k, w, 3, y + 0.55, main - 0.42, -back)
    const rail = 'enamel:#a3a79e'
    for (const h of [0.13, 0.86, 1.05]) k.box(w / 2, y + h, 0.018, w - 0.5, 0.047, 0.055, rail)
    for (let i = 0; i < bays; i++)
      for (let j = 1; j < 13; j++) {
        const x = 0.25 + (i + j / 13) * each
        sheet(k, x - 0.014, x + 0.014, y + 0.13, y + 1.05, 0.016, rail)
      }
    // A thin bright cap above the much duller exposed concrete fascia.
    k.box(w / 2, main - 0.21, -0.7, w - 0.5, 0.42, 1.7, 'castConcrete:#797258')
    k.box(w / 2, main - 0.43, -0.7, w - 0.5, 0.035, 1.7, '#605c50')
    k.box(w / 2, main, 0.05, w - 0.5, 0.05, 0.22, '#cabfa8')
    for (let i = 1; i < bays; i++)
      k.box(0.25 + i * each, (main - 0.42 + foot) / 2, 0.104, 0.148, main - 0.42 - foot, 0.19, white)
  })
  for (const [a, b, n] of [
    [[u, V], [u, 0], 0],
    [[U, 0], [U, V], 1],
  ] as [Vec2, Vec2, number][])
    wall(k, a, b, (w) => {
      panel(k, 0, w, foot, main, 0, endBrick)
      for (const [i, y] of storeys.entries()) {
        // The exposed top of the east return is continuous brick.
        if (n && i === 3) continue
        ribbon(k, n ? [3, 4.2] : [w - 4.2, w - 3], [y + 1, y + 2.3], { panes: 1, n: n + 3 })
      }
      k.box(w / 2, main + 0.02, -0.1, w, 0.1, 0.3, '#cfcdc4')
    })
  wall(k, [U, V], [u, V], (w) => {
    panel(k, 0, w, foot, main, 0, buff)
    for (const y of [storeys[2] + 2, storeys[3]])
      ribbon(k, [1.2, w - 9], [y + 0.95, y + 2.5], { panes: 14, n: 2 })
  })
  roof(k, [u, U], [0, V], main - 0.05)
  // Stair and lift tower behind the link. The aerials on it are left out.
  tower(k, u + 2.4, -V + 2.6, 4.6, 5, [main - 0.1, main + 2.1], buff, white)
  k.box(27, main + 0.625, -7.4, 7, 1.45, 3, 'metal:#a3a6a7')
}

function link(k: Kit) {
  const v = 6.4,
    [u, U] = [-2.2, 9.6],
    foot = -1.7
  wall(k, [u, v], [U, v], (w) => {
    panel(k, 0, 4.9, foot, side, 0, buff)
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
    k.box(w / 2 - 0.006, side - 0.22, -0.06, w - 0.012, 0.46, 0.22, white)
  })
  roof(k, [u, U], [v, 59], side - 0.1)
  // The lobby below fills the mapped corner in front of the link.
  const [x, X, y] = [0, 9.5, 2.1]
  wall(k, [x, 0], [X, 0], (w) => {
    ribbon(k, [0.5, w - 0.4], [foot + 0.5, y - 0.25], { panes: 7, transom: 0.22, n: 4 })
    sheet(k, 0, w, foot, y, 0, black)
    for (const at of [0.2, 3.2, 6.3, w - 0.2]) k.cyl(at, (y + foot) / 2, 1.1, 0.07, 0.07, y - foot, white, 8)
    k.box(w / 2, y + 0.16, 0.35, w + 0.8, 0.34, 2, 'matte:#6b4a35')
  })
  wall(k, [x, v], [x, 0], (w) => {
    sheet(k, 0, w, foot, y, 0, black)
    ribbon(k, [0.4, w - 0.4], [foot + 0.5, y - 0.25], { panes: 4, transom: 0.22, n: 1 })
  })
  k.box((x + X) / 2, y + 0.12, -v / 2, X - x, 0.24, v, 'matte:#6b4a35')
}

function wing(k: Kit) {
  // Window bands along Carlyle Road, brick between them.
  wall(k, [-2.2, 59], [-2.2, 6.4], (w) => {
    panel(k, 0, w, -1.7, side, 0, buff)
    low.forEach((y, f) => {
      ribbon(k, [1, w - 3.6], [y + 1, y + 2.9], { panes: 32, n: f * 3 })
      k.box((w - 2.6) / 2, y + 3.08, 0.05, w - 4.6, 0.26, 0.12, white)
    })
    k.box(w / 2, side - 0.2, -0.06, w, 0.42, 0.22, white)
  })
  const rest: [Vec2, Vec2, number][] = [
    [[9.6, 59], [-2.2, 59], side],
    [[8.5, 60.9], [8.5, 59], rear],
    [[18.9, 58.9], [18.9, 60.9], rear],
    [[18.9, 60.9], [8.5, 60.9], rear],
    [[25, 58.9], [18.9, 58.9], rear],
    [[25, 81], [25, 58.9], rear],
    [[38.4, 81], [25, 81], rear],
    [[38.4, 22.9], [38.4, 81], rear],
    [[40.6, 12.5], [40.6, 22.9], rear],
    [[40.6, 22.9], [38.4, 22.9], rear],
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
  roof(k, [8.4, 40.6], [12.5, 23], rear - 0.1)
  roof(k, [8.4, 38.4], [23, 60.9], rear - 0.1)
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

/** Ramp with white railings in front of the offices, where the outline stands forward. */
function ramp(k: Kit) {
  const [u, U, out] = [21.4, 34.7, 1.75]
  k.box((u + U) / 2, -1.2, out / 2, U - u, 1.1, out, '#b9b6ad')
  for (let i = 0; i <= 9; i++)
    k.box(u + 0.05 + (i / 9) * (U - u - 0.1), -0.15, out - 0.06, 0.05, 1.05, 0.05, white)
  for (const y of [0.35, 0, -0.3]) k.box((u + U) / 2, y, out - 0.06, U - u, 0.05, 0.05, white)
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
