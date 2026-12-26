import type { Kit } from '../kit'
import {
  downpipe,
  eaves,
  gutter,
  ridge,
  roofFaces,
  roundDoor,
  sashWindow,
  stack,
  streetPlate,
  pavedFoot,
} from '../regional/emmanuelRoadParts'
import { flatArch } from '../regional/jesusLaneHouses'
import { elevation, masonry, opening, panel, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 19 Emmanuel Road, the cream half of a Victorian house at the corner of Elm
// Street. It was split from No. 18 in the 1970s and shares its hipped roof.
// https://www.geograph.org.uk/photo/5337103 (27 October 2016, both fronts)
// https://www.geograph.org.uk/photo/6671310 (24 September 2019, west front)
// https://www.geograph.org.uk/photo/4390186 (17 February 2015, west front)
const cream = 'paintedStock:#e6dcc8',
  pale = 'paintedStock:#f1ede2',
  band = 'paintedStock:#cdbda2',
  black = 'paintedStock:#3b3936'
export const top = 5.8,
  crest = 7.1,
  out = 0.32,
  inset = 2.4
/** Depth of the west range up to its yard side, and of the wing on Elm Street. */
const range = 5.6,
  wing = 4.8,
  main = 11.7

const windows = { columns: 2, rows: 1, sill: '#eeeae0' }
/** White flat arch, painted on the brick. */
const lintel = (k: Kit, o: { x: number; w: number; sill: number; head: number; depth: number }) =>
  flatArch(k, o, 0.27, 0.16, pale, 0.012)

function elmStreet(k: Kit, w: number, base: number, grade: (x: number) => number) {
  const at = (s: number) => s - w / 2,
    join = w - main
  // The lower part at the back has one window and a bin store by the door.
  k.at(at(join / 2), 0, 0, 0, () => {
    const o = opening(2.25 - join / 2, 0.85, 3.45, 4.85, 0.1)
    masonry(k, join, base, 5.1, cream, [o], cream)
    sashWindow(k, o, windows)
  })
  const upper = [6.45, 9.7, 12.95].map((s) => opening(at(s), 0.95, 3.88, 5.5, 0.1)),
    lower = [6.45, 12.95].map((s) => opening(at(s), 1.02, 0.8, 2.6, 0.1)),
    door = opening(at(9.7), 1, base, 2.6, 0.22)
  k.at(at(join + main / 2), 0, 0, 0, () => {
    const shift = at(join + main / 2)
    masonry(
      k,
      main,
      base,
      top,
      cream,
      [...upper, ...lower, door].map((o) => ({ ...o, x: o.x - shift })),
      cream
    )
  })
  for (const o of upper) {
    sashWindow(k, o, windows)
    // White margins run up to the eaves.
    k.box(o.x, (5.5 + top) / 2 - 0.03, 0.012, 1.2, 0.24, 0.03, '#eeeae0')
    for (const s of [-1, 1]) k.box(o.x + s * 0.535, 4.69, 0.01, 0.1, 1.64, 0.03, '#eeeae0')
  }
  for (const o of lower) {
    sashWindow(k, o, windows)
    lintel(k, o)
  }
  roundDoor(k, door.x, grade(door.x) + 0.12, {
    a: 0.5,
    spring: 2.1,
    depth: 0.22,
    wall: cream,
    ring: pale,
    wide: 0.26,
    relief: 0.025,
    impost: pale,
    tint: 'enamel:#33221f',
    ribs: 5,
  })
  // Chimney breast that breaks through the gutter.
  k.box(at(8.29), (top + 0.55 + base) / 2, 0.09, 0.84, top + 0.55 - base, 0.22, cream)
  k.box(at(8.29), top + 0.58, 0.06, 0.92, 0.09, 0.3, 'stone:#a69c8a')
  for (const [l, r] of [
    [join, 7.87],
    [8.71, w],
  ])
    k.box(at((l + r) / 2), 3.7, 0.025, r - l, 0.09, 0.08, band)
  k.box(at(8.29), 3.7, 0.22, 0.88, 0.09, 0.06, band)
  for (const [l, r] of [
    [0, 9.14],
    [10.26, w],
  ])
    k.box(at((l + r) / 2), (0.24 + base) / 2, 0.02, r - l, 0.24 - base, 0.07, black)
  streetPlate(k, at(12.95), 0.52, 0.92, 'Elm Street')
  k.box(at(10.62), 1.72, 0.02, 0.15, 0.15, 0.03, '#2e2d2b')
  downpipe(k, at(join), 5.7, base)
  eaves(k, at(join) - 0.2, at(7.87), top, out)
  eaves(k, at(8.71), w / 2 + out, top, out)
  eaves(k, -w / 2 - 0.15, at(join), 5.05, 0.2)
}

function west(k: Kit, w: number, base: number) {
  const at = (s: number) => s - w / 2
  const upper = [1.85, 4.25].map((s) => opening(at(s), 0.9, 3.88, 5.5, 0.1)),
    lower = [1.85, 4.25].map((s) => opening(at(s), 0.92, 0.8, 2.6, 0.1))
  masonry(k, w, base, top, cream, [...upper, ...lower], cream)
  for (const o of [...upper, ...lower]) sashWindow(k, o, windows)
  for (const o of lower) lintel(k, o)
  for (const o of upper) {
    k.box(o.x, (5.5 + top) / 2 - 0.03, 0.012, 1.14, 0.24, 0.03, '#eeeae0')
    for (const s of [-1, 1]) k.box(o.x + s * 0.51, 4.69, 0.01, 0.1, 1.64, 0.03, '#eeeae0')
  }
  k.box(0, 3.7, 0.025, w + 0.05, 0.09, 0.08, band)
  k.box(0, (0.24 + base) / 2, 0.02, w + 0.05, 0.24 - base, 0.07, black)
  streetPlate(k, at(0.72), 4.22, 1.16, 'Emmanuel Road')
  downpipe(k, at(6.35), top, base)
  eaves(k, -w / 2 - out, w / 2, top, out)
}

/** U-shaped hipped roof with its valley over the yard. In the frame of the
 * Elm Street wall, u runs back from the west front and v from the street. */
function roof(k: Kit, w: number, depth: number) {
  const y = top + 0.05
  const at = (u: number, v: number, h: number): Point => [w / 2 - u, h, -v]
  const s = inset + out,
    e = main + 0.2,
    yard = range + out,
    v = wing + out
  const corner = at(inset, inset, crest),
    end = at(e - s, inset, crest)
  roofFaces(k, [
    [at(-out, -out, y), at(-out, depth, y), at(inset, depth, crest), corner],
    [at(-out, -out, y), at(e, -out, y), end, corner],
    [at(e, -out, y), at(e, v, y), end],
    [at(e, v, y), at(yard, v, y), corner, end],
    [at(yard, v, y), at(yard, depth, y), at(inset, depth, crest), corner],
  ])
  ridge(k, corner, at(inset, depth, crest))
  ridge(k, corner, end)
  ridge(k, corner, at(-out, -out, y))
  ridge(k, end, at(e, -out, y))
  ridge(k, end, at(e, v, y))
  // Lower roof at the back, hipped to the east.
  const low = 5.1,
    peak = 6.2,
    far = w + 0.18,
    tip = at(far - 2.5, inset, peak),
    into = at(main - 0.7, inset, peak)
  roofFaces(k, [
    [at(main - 0.1, -0.2, low), at(far, -0.2, low), tip, into],
    [at(far, -0.2, low), at(far, wing + 0.2, low), tip],
    [at(far, wing + 0.2, low), at(main - 0.1, wing + 0.2, low), into, tip],
  ])
  ridge(k, tip, into)
  for (const q of [at(far, -0.2, low), at(far, wing + 0.2, low)]) ridge(k, q, tip)
  const brick = 'stock:#8f8267'
  stack(k, w / 2 - 10.9, -inset, [1.25, 0.7], 6.3, 8.2, brick, [['#7b4636', 3]])
  stack(k, w / 2 - inset, -6.3, [0.96, 0.9], 6.5, 8.2, brick, [['#5d5043', 3, 0.68]])
  stack(k, w / 2 - 14.55, -inset, [0.62, 0.9], 5.5, 7.3, brick, [['#5b4a3f', 2, 0.5]])
  // Tall aerial by the front stack.
  k.rod(w / 2 - inset + 0.1, 8.2, -6.0, w / 2 - inset + 0.1, 11, -6.0, 0.02, 'metal:#5e6263', 5)
  for (const [a, b] of [
    [0.32, 0.4],
    [-0.32, 0.4],
    [0, -0.45],
  ])
    k.rod(w / 2 - inset + 0.1, 10.55, -6, w / 2 - inset + 0.1 + a, 10.15, -6 + b, 0.008, 'metal:#5e6263', 4)
}

/** The back of the wing, the yard side of the range and a lean-to. Estimates. */
function yard(k: Kit, w: number, base: number, depth: number) {
  const lean = w - range,
    back = 6.4
  k.at(w / 2 - (range + main) / 2, 0, -wing, Math.PI, () => {
    const o = opening(0, 0.9, 3.9, 5.3, 0.1)
    masonry(k, main - range, base, top, cream, [o], cream)
    sashWindow(k, o, windows)
    eaves(k, -(main - range) / 2, (main - range) / 2, top, out)
  })
  k.at(w / 2 - (main + w) / 2, 0, -wing, Math.PI, () => {
    masonry(k, w - main, base, 5.05, cream)
    eaves(k, -(w - main) / 2, (w - main) / 2 + 0.1, 5.05, 0.2)
  })
  k.at(w / 2 - main, 0, -wing / 2, -Math.PI / 2, () => {
    panel(k, 0, 5.4, 0, wing, 0.86, cream)
    eaves(k, -wing / 2, wing / 2, top, 0.22)
  })
  k.at(w / 2 - range, 0, -(wing + depth) / 2, -Math.PI / 2, () => {
    masonry(k, depth - wing, base, top, cream)
    eaves(k, -(depth - wing) / 2, (depth - wing) / 2, top, out)
  })
  // Lean-to against the wing, up to the mapped yard wall.
  const x = w / 2 - (range + w) / 2,
    l = x - lean / 2,
    r = x + lean / 2
  roofFaces(k, [
    [
      [l - 0.08, 2.75, -back - 0.12],
      [r, 2.75, -back - 0.12],
      [r, 3.4, -wing],
      [l - 0.08, 3.4, -wing],
    ],
  ])
  k.at(l, 0, -(wing + back) / 2, -Math.PI / 2, () => {
    const half = (back - wing) / 2
    k.tri([-half, 2.72, 0], [half, 2.72, 0], [half, 3.38, 0], cream)
    panel(k, 0, (2.72 + base) / 2, 0, 2 * half, 2.72 - base, cream)
  })
}

const model: BuildingDetail = {
  id: 'w171463869',
  name: '19 Emmanuel Road',
  view: [629, -248, 637.3, -242, 3.4],
  mass(k, site) {
    const p = site.points
    elevation(k, site, p[3], p[4], (w, base, grade) => {
      elmStreet(k, w, base, grade)
      roof(k, w, 7.47)
      yard(k, w, base, 7.47)
    })
    elevation(k, site, p[4], p[5], (w, base) => west(k, w, base))
    elevation(k, site, p[1], p[2], (w, base) => {
      const o = opening(-1.5, 1, 1, 2.1, 0.1),
        door = opening(1.6, 0.9, base, 2.1, 0.12)
      masonry(k, w, base, 2.72, cream, [o, door], cream)
      sashWindow(k, o, windows)
      k.box(door.x, (2.05 + base) / 2, -0.08, 0.86, 2.05 - base, 0.06, 'enamel:#33221f')
      k.box(0, 2.72, 0.13, w + 0.1, 0.1, 0.11, gutter)
    })
    elevation(k, site, p[2], p[3], (w, base) => {
      // East end of the lower part. The lean-to closes the rest of this side.
      k.at((w - wing) / 2, 0, 0, 0, () => {
        masonry(k, wing, base, 5.05, cream)
        eaves(k, -wing / 2, wing / 2 + 0.2, 5.05, 0.2)
      })
    })
    pavedFoot(k, p[3], p[4], [0, 1])
    pavedFoot(k, p[4], p[5], [4, 0])
    return true
  },
}
export default model
