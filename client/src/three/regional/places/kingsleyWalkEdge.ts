import type { Vec2 } from '../../../geo'
import { absolute, rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { alongRun, wallRun } from '../bandedWall'
import { blockPlans, type Wall } from '../homeBlockPlan'
import { coat, panel } from '../homeFinish'
import { balustrade } from '../homeModern'
import { block, face, onSide, rect } from '../judgeParts'
import type { Place } from '../placePainters'
import { gardenWall, hedge, pave, type P3 } from '../placeParts'

// Hugh Venables, 14 June 2014. Looking west between the two corner bays.
// https://www.geograph.org.uk/photo/4040280
// The slope is gentler here than in the photograph. Fit the grille between
// the measured ground and the lowest windows, keeping both floor datums.
const darkBrick = coat('brick:#65727d:#8a8d90:0.5'),
  timber = coat('plank:#dbceb9'),
  iron = '#60757b'

function plinth(k: Kit, from: number, to: number, vent?: number) {
  const brick = (l: number, r: number, bottom = -1.55, top = 0.01) =>
    panel(k, l, r, bottom, top, 0.062, darkBrick, 0, 0.76, 1)
  if (vent === undefined) return brick(from, to)
  const l = vent - 0.84,
    r = vent + 0.84,
    bottom = -0.85,
    top = -0.16
  brick(from, l)
  brick(r, to)
  brick(l, r, -1.55, bottom)
  brick(l, r, top, 0.01)
  block(k, [l, r], [bottom, top], [0.01, 0.062], darkBrick.tint, 'tulr')
  rect(k, l, r, bottom, top, 0.012, '#161b20')
  // The lower grille has an extra picket between each pair of full bars.
  for (let i = 1; i < 32; i++) {
    const x = l + ((r - l) * i) / 32,
      half = i % 2 ? 0.008 : 0.012
    rect(k, x - half, x + half, bottom, i % 2 ? -0.455 : top, 0.045, '#879093')
  }
  rect(k, l, r, -0.54, -0.51, 0.049, iron)
}

// Weathered vertical boards. The photograph shows about eight across
// each narrow infill. Vary their tones slightly and darken their feet.
function boards(k: Kit, l: number, r: number, low: number, high: number, origin = l) {
  // Keep joints aligned above and below each opening.
  const pitch = 0.135
  rect(k, l, r, low, high, 0.015, '#95897b')
  for (let i = Math.floor((l - origin) / pitch); origin + i * pitch < r; i++) {
    const x = origin + i * pitch,
      a = Math.max(l, x + 0.006),
      b = Math.min(r, x + pitch - 0.006),
      shade = 1 + 0.08 * Math.sin(37.6 * x)
    if (b - a > 0.003) panel(k, a, b, low, high, 0.025, timber, 0, 0.9 * shade, 1.03 * shade)
  }
}

/** Vertical boards turn the corner without covering the recessed window frames. */
function boardedBay(k: Kit, wall: Wall, end: boolean) {
  const bays = wall.bays,
    centre = end ? bays.at(-1)! : 0,
    left = end ? bays.at(-2)! : -0.025,
    right = end ? centre + 0.025 : bays[1]
  const windows = wall.openings.filter((o) => o.x > left && o.x < right && o.floor < 3)
  if (!windows.length) return
  let base = 0.01
  for (const o of windows) {
    boards(k, left, right, base, o.low)
    boards(k, left, o.x - o.w / 2, o.low, o.top)
    boards(k, o.x + o.w / 2, right, o.low, o.top, left)
    base = o.top
    if (end) k.box(o.x, o.low + 1.09, 0.1, 2.23, 0.035, 0.065, 'metal:#bdc9cb')
  }
  for (const o of wall.openings) {
    if (o.letter !== 'n' || o.floor >= 3) continue
    const l = o.x - o.w / 2,
      r = o.x + o.w / 2,
      transom = o.low + 0.94
    block(k, [l, r], [transom - 0.042, transom + 0.042], [-o.deep, -0.01], iron, 'ftu')
    if (o.floor !== 1) {
      rect(k, l + 0.055, r - 0.055, o.low + 0.055, transom - 0.32, -0.081, 'glass:#81989c')
      rect(k, l + 0.055, r - 0.055, transom - 0.32, transom - 0.042, -0.054, iron)
    }
    if (!end) continue
    const a = o.floor === 1 ? r : l - 1.14,
      b = o.floor === 1 ? r + 1.14 : l
    boards(k, a, b, o.low, o.top)
    block(k, [a, b], [o.low - 0.055, o.low], [0, 0.049], iron, 'ftu')
  }
  if (!end) return
  const ground = windows.find((o) => !o.floor)
  if (ground) balustrade(k, ground.x - 1.07, ground.x + 1.07, 0.02, 0.1, iron)
}

// The boards behind the Keynes railings run horizontally. Their upper
// edges sit in shadow below the lip of the next board.
function keynesBoards(k: Kit, wall: Wall) {
  const finish = coat('plank:#b29f86')
  for (const o of wall.openings) {
    if (o.letter !== 's') continue
    const left = o.x - o.w / 2,
      right = o.x + o.w / 2,
      end = o.cell[1] + 0.7,
      pitch = (o.top - o.low) / 16
    for (let i = 0; i < 16; i++) {
      const y = o.low + i * pitch
      panel(k, 0, left, y, y + pitch, 0.025, finish, 0, 1, 0.62)
      panel(k, right, end, y, y + pitch, 0.025, finish, 0, 1, 0.62)
    }
  }
}

/** Two deck wings meet on the actual mitre of the splayed Keynes House corner. */
function balcony(k: Kit, ring: Vec2[], y: number, depth: number) {
  // Trim to the deck before offsetting. Only the shared corner is
  // mitred, so both returns meet the wall squarely over the end ribs.
  const wall = wallRun(ring),
    turn = wall.starts[1],
    inner = [alongRun(wall, turn - 4.65), ring[1], alongRun(wall, turn + 5.86)],
    run = wallRun(inner),
    outer = run.starts.map((s) => alongRun(run, s, depth)),
    edge = [inner[0], ...outer, inner[2]],
    finish = 'enamel:#5a6b73'
  for (const j of [0, 1]) {
    const wing = [inner[j], inner[j + 1], outer[j + 1], outer[j]]
    face(
      k,
      wing.map(([x, z]): P3 => [x, y - 0.207, z]),
      finish
    )
    face(k, wing.map(([x, z]): P3 => [x, y, z]).reverse(), finish)
    if (depth > 0.2)
      onSide(k, inner[j], inner[j + 1], (w) => {
        for (let x = 0.38; x < w; x += 0.74)
          k.box(x, y - 0.239, depth / 2, 0.061, 0.068, depth - 0.04, 'enamel:#5e6766')
      })
  }
  for (let j = 1; j < edge.length; j++) {
    onSide(k, edge[j - 1], edge[j], (w) => {
      rect(k, 0, w, y - 0.207, y, 0, finish)
      balustrade(k, 0, w, y, 0, iron)
      const bays = Math.ceil(w / 1.66)
      for (let n = 0; n < bays; n++) k.box((n * w) / bays, y + 0.55, 0, 0.048, 1.1, 0.048, iron)
      k.box(w / 2, y + 1.13, 0, w, 0.025, 0.06, 'metal:#c5d1d2')
    })
  }
}

// Low planting beside the two facades. Stop short of the stair branch,
// door paths and the vent, leaving the paved walk free on both sides.
function planting(k: Kit, a: Vec2, b: Vec2, frontage?: Wall) {
  const run = wallRun([a, b])
  absolute(k, () => {
    for (let i = 0; i < 8; i++) {
      const s = 0.9 + i * 1.22,
        along = frontage ? run.length - s : s,
        [x, z] = alongRun(run, along, 0.94 + 0.12 * Math.cos(4.2 * s)),
        belowWindow = frontage?.openings.some((o) => !o.floor && Math.abs(o.x - along) < o.w / 2),
        height = belowWindow ? 0.29 : frontage ? 0.6 + 0.095 * Math.sin(3 * s) : 0.51 + 0.2 * Math.cos(2 * s)
      leafyShrub(
        k,
        [x, k.ground(x, z) - 0.075, z],
        belowWindow ? 1.32 : 1.68,
        height,
        foliage(frontage ? '#536d3c' : '#586f4c'),
        {
          seed: s,
          size: belowWindow ? 0.24 : 0.38,
          cards: belowWindow ? 22 : 37,
        }
      )
    }
  })
}

// Metres west from the Elizabeth Way cycle track along w1177569469, then
// south towards the grille. Leave the 1.64 m walking ribbon and cycle track
// on top of the draped margins. The steps w1501339349 meet it at 22.8 m.
const approach = wallRun([
  [1329.1, -625.2],
  [1236, -603],
])
const at = (s: number, south: number) => alongRun(approach, s, -south)

function* forecourt(k: Kit) {
  const patch = (a: number, b: number, l: number, r: number, finish: string, y = -0.034) =>
    pave(k, [at(a, l), at(b, l), at(b, r), at(a, r)], y, finish)
  const edge = (line: Vec2[], rise: number) => gardenWall(k, line, rise, darkBrick.tint, 'stone:#858680', 0.13)

  // Narrow paved margins and the grey flag apron by the cycle stands.
  for (const side of [-1, 1]) {
    patch(1.3, 20.1, side * 0.8, side * 1.18, 'pavement:#b7baba')
    edge([at(2.1, side * 1.18), at(10, side * 1.18), at(20.1, side * 1.18)], 0.045)
  }
  patch(1.3, 7.25, -5.85, -1.18, 'flags:#b7bcc0')
  yield

  // The pale block-paved spur turns towards the south building. Two
  // flush inspection covers are visible between the low brick borders.
  const bend = (radius: number) =>
    Array.from({ length: 8 }, (_, i) => {
      const a = (Math.PI * i) / 14
      return at(4.25 + radius * Math.sin(a), 4.88 - radius * Math.cos(a))
    })
  const outer = bend(3.7),
    inner = bend(2.1)
  pave(k, [at(1.3, 1.18), ...outer, ...inner.slice().reverse(), at(1.3, 2.78)], -0.034, 'pavers:#d3d6cd')
  edge(outer, 0.015)
  edge([at(1.92, 2.78), ...inner], 0.015)
  for (const s of [2.63, 4.51]) patch(s - 0.23, s + 0.23, 1.74, 2.2, 'grate:#757670', -0.02)
  yield

  // Lower ground cover in front of the vent, fuller mounds inside the
  // turn and up the bank. Keep the far end open towards the steps.
  const soil = 'aggregate:#686144'
  pave(k, [at(1.64, 2.78), ...inner, at(6.35, 10.64), at(1.64, 10.64)], -0.046, soil)
  pave(k, [...outer, at(8.13, 4.88), at(8.13, 4.28), at(19.86, 4.7), at(19.86, 1.18)], -0.046, soil)
  patch(7.25, 19.85, -3.22, -1.32, soil, -0.046)
  const bed = (s: number, d: number, w: number, h: number) => {
    const [x, z] = at(s, d)
    leafyShrub(k, [x, k.ground(x, z) - 0.09, z], w, h, foliage('#66804e'), {
      seed: x + z,
      size: 0.29,
      cards: 25,
    })
  }
  absolute(k, () => {
    for (let i = 0; i < 7; i++) {
      const d = 3.73 + 1.07 * i
      bed(2.64 + 0.12 * Math.cos(i), d, 1.58, 0.45 + 0.09 * Math.sin(i))
      bed(4.1 + 0.18 * Math.sin(i), d + 0.12, 1.67, 0.53 + 0.14 * Math.cos(i))
    }
  })
  yield
  absolute(k, () => {
    for (let i = 0; i < 11; i++)
      bed(8.22 + i * 1.09, 2.31 + 0.14 * Math.sin(i * 2.1), 1.72, 0.66 + 0.15 * Math.cos(i * 2.3))
  })
  // The north bank has a clipped outline, set back from the walking strip.
  hedge(k, [at(7.68, -3.13), at(7.68, -1.79), at(19.8, -1.79)], 0.49, 0.72, '#526b40')
}

export default {
  *paint(k) {
    const south = blockPlans.get('w583379802')!,
      p = south.site.points,
      walls = south.volumes[0].walls
    rigid(k, south.datum, () => {
      onSide(k, p[5], p[6], (w) => {
        // This facing disappears into the rising ground along Elizabeth Way.
        plinth(k, w - 38, w + 0.062, w - 4.45)
        boardedBay(k, walls.find((v) => v.source.includes(5))!, true)
      })
      onSide(k, p[6], p[7], (w) => {
        plinth(k, -0.062, w)
        boardedBay(k, walls.find((v) => v.source.includes(6))!, false)
      })
    })
    yield
    const north = blockPlans.get('w204519909')!,
      floors = north.volumes[0].floors
    rigid(k, north.datum, () =>
      onSide(k, north.site.points[1], north.site.points[2], () =>
        keynesBoards(k, north.volumes[0].walls.find((v) => v.source.includes(1))!)
      )
    )
    planting(k, p[6], p[7])
    yield
    planting(
      k,
      north.site.points[0],
      north.site.points[1],
      north.volumes[0].walls.find((v) => v.source.includes(0))
    )
    yield
    yield* forecourt(k)
    yield
    // Only close guarding on the lowest level. A full deck there would
    // give about 1.36 m headroom over the game's raised ground.
    for (let i = 1; i < floors.length - 1; i++) {
      rigid(k, north.datum, () => balcony(k, north.site.points.slice(0, 3), floors[i], i === 1 ? 0.135 : 1.52))
      yield
    }
  },
} satisfies Place
