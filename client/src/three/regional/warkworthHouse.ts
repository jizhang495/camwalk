import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { stack } from './parkerParts'
import { plate } from './magdaleneRiver'
import { outline } from './quaysideParts'
import { archRing } from './jesusLaneHouses'
import { along } from './wallFrame'
import { yawOf } from '../streetPlan'
import {
  block,
  box,
  crest,
  darkGlass,
  doors,
  eachWall,
  gutter,
  scanOf,
  slopes,
  tinted,
  walling,
  type Light,
} from './tramYardParts'
import { downpipe } from './quaysideParts'
import { guest, guestWalls } from './warkworthPlan'

// Warkworth House, a guest house of the 1880s at the corner of Warkworth Terrace: pale gault with
// red courses, stone bays through both floors and a round-headed door at the head of stone steps.
// http://www.warkworthhouse.co.uk/ (two undated pictures of one front, read 25 December 2026).
// That this front is the one to Warkworth Terrace follows from the address. The other walls, their
// windows and the part which each roof covers are estimates within the 2022 height survey.
// Its near twin across the road shows the brackets and courses round the corner:
// https://www.geograph.org.uk/photo/7360488 (22 August 2018).
export const guestBrick = 'gault:#cdbd92'
export const guestEaves = 7.6
const stone = 'stone:#cdbcaa',
  red = 'clay:#a4553e',
  slate = 'slates:#73767b',
  white = '#f0eee7',
  dark = 'matte:#2d2927',
  pitch = 0.511,
  over = 0.42,
  low = guestEaves - over * pitch
const flowers = ['foliage:#4f7037', 'enamel:#c23a63', 'enamel:#c9352f', 'foliage:#5e8042', 'enamel:#a23c86']

const sash = (x: number, sill: number, h: number, w = 1): Light => ({
  x,
  sill,
  w,
  h,
  rails: [0.5],
  paint: white,
  deep: 0.13,
  rim: 0.07,
  ledge: 'stone:#cbbba8',
  head: guestBrick,
})
const cellar = (x: number, w = 0.9): Light => ({ x, sill: 0.16, w, h: 0.62, leaves: 2, paint: white, deep: 0.1, ledge: false })

function entrance(k: Kit, o: Light) {
  const { x, sill, w, h, arch = 0 } = o,
    spring = sill + h - arch
  doors(k, { x, sill, w, h: h - arch, deep: 0.24 }, { paint: 'enamel:#20262a', glass: 0.52, rows: 1 })
  plate(k, outline({ x, sill: spring, w, h: arch, arch }), [], darkGlass, -0.2)
  k.box(x, spring + 0.02, -0.16, w, 0.09, 0.08, white)
  tinted(k, red, (tint) => archRing(k, x, spring, w / 2, w / 2, 0.27, 0.016, tint))
  // Lantern on its bracket over the arch.
  k.box(x, spring + 1.28, 0.16, 0.03, 0.03, 0.32, dark)
  k.cyl(x, spring + 1.08, 0.3, 0.13, 0.08, 0.3, '#dcd9c4', 6)
  k.cyl(x, spring + 1.28, 0.3, 0.02, 0.17, 0.12, dark, 6)
}

/** Hanging basket or trough of flowers in a few loose balls. */
function posy(k: Kit, x: number, y: number, z: number, wide: number, high: number) {
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4,
      r = Math.sqrt((i + 0.5) / 9)
    k.ball(
      x + (Math.cos(a) * r * wide) / 2,
      y + (Math.sin(a) * r * high) / 2,
      z + 0.05 * (i % 3),
      0.16 + 0.03 * (i % 2),
      0.15,
      0.16,
      flowers[(i * 3) % flowers.length]
    )
  }
}

export function warkworthHouse(k: Kit, site: Feature) {
  if (site.points.length !== 6) return false
  const { f, front, middle, from, to, bays, bay, floor } = guest
  const ring = guestWalls.map((p) => f.map(p))
  const holes: Record<number, Light[]> = {
    0: [2, 5.3].flatMap((x) => [sash(x, 1.95, 1.5), sash(x, 5.16, 1.7), cellar(x)]),
    2: [
      { x: middle - from, sill: floor, w: 1.16, h: 2.56, arch: 0.57, deep: 0.24, fill: entrance },
      { ...sash(middle - from, 5.16, 1.72, 0.92), head: undefined },
    ],
    3: [2.2, 6.2, 10.2, 13.2].flatMap((x) => [sash(x, 1.95, 1.5), sash(x, 5.16, 1.7), cellar(x)]),
    5: [3.4].flatMap((x) => [sash(x, 1.95, 1.5), sash(x, 5.16, 1.7)]),
    6: [2, 6.6, 11.6].flatMap((x) => [sash(x, 1.95, 1.5), sash(x, 5.16, 1.7)]),
    7: [sash(3.9, 5.16, 1.7, 0.8)],
  }
  eachWall(k, site, ring, (w, i, base) => {
    walling(k, box(0, base, w, guestEaves), guestBrick, holes[i])
    if (i === 4) return
    // Red courses. The two lower ones meet the arch over the door.
    const cut = i === 2 ? [middle - from - 0.86, middle - from + 0.86] : undefined
    for (const [y, open] of [
      [3.62, cut],
      [3.93, cut && [cut[0] + 0.3, cut[1] - 0.3]],
      [5.06, undefined],
    ] as [number, Vec2 | undefined][])
      for (const [l, r] of open ? [[0, open[0]], [open[1], w]] : [[0, w]])
        block(k, (l + r) / 2, y, 0.004, r - l, 0.15, 0.03, red)
    if (i === 1) return
    gutter(k, w, low - 0.01, over, dark)
    for (let x = 0.3; x < w; x += 0.62) k.box(x, low - 0.17, 0.17, 0.11, 0.24, 0.32, dark)
    k.box(w / 2, low - 0.31, 0.03, w, 0.07, 0.07, 'stone:#bfae98')
    if (i === 0 || i === 3 || i === 6) downpipe(k, w - 0.3, 0, low - 0.1, dark)
    if (i === 2) {
      for (const s of [-1, 1]) {
        const x = middle - from + s * 1.02
        k.rod(x, 3.75, 0, x, 3.72, 0.34, 0.014, dark, 4)
        k.rod(x, 3.72, 0.34, x, 3.4, 0.34, 0.008, dark, 4)
        posy(k, x, 3.15, 0.34, 0.62, 0.62)
        posy(k, middle - from + s * 1.35, 2.2, 0.26, 0.6, 0.6)
      }
      k.sign(1.05, 4.5, 0.03, 0.62, 0.26, 'Warkworth House', '#8a6b43', '#2a221a', 0, { border: true })
    }
  })

  // Stone bays from the basement to the eaves, with plain sashes.
  for (const [n, c] of bays.entries()) {
    const line: Vec2[] = [
      [c - bay.half, front],
      [c - bay.front, front - bay.out],
      [c + bay.front, front - bay.out],
      [c + bay.half, front],
    ]
    for (let i = 0; i < 3; i++)
      along(k, f.map(line[i]), f.map(line[i + 1]), (w) => {
        const wide = i === 1 ? 1.2 : 0.56
        walling(k, box(0, -0.4, w, guestEaves), stone, [
          { ...sash(w / 2, 1.88, 1.92, wide), ledge: false, head: undefined },
          { ...sash(w / 2, 5.12, 1.82, wide), ledge: false, head: undefined },
          { ...cellar(w / 2, wide * 0.86), leaves: 1 },
        ])
        for (const [y, h, d] of [
          [1.78, 0.14, 0.12],
          [4.02, 0.1, 0.08],
          [5.02, 0.14, 0.12],
          [7.06, 0.09, 0.08],
        ])
          k.box(w / 2, y, d / 2 - 0.01, w + d * 0.8, h, d, 'stone:#d5c6b4')
        gutter(k, w, low - 0.01, 0.3, dark, 0.14)
        for (const x of i === 1 ? [0.2, 0.8, 1.4] : [0.45]) k.box(x, low - 0.16, 0.13, 0.1, 0.22, 0.24, dark)
        if (i === 1) posy(k, w / 2, 1.7, 0.2, 1.15, n ? 0.62 : 0.42)
      })
    // Its slates rise from the bracketed eaves into the main slope.
    const d = front - bay.out - 0.32,
      e = front - over + 0.02,
      ridge = front + 1.2
    const rim: [number, number, number][] = [
      [c - bay.half - 0.34, e, low],
      [c - bay.front - 0.18, d, low],
      [c + bay.front + 0.18, d, low],
      [c + bay.half + 0.34, e, low],
    ]
    const top: [number, number, number] = [c, ridge, guestEaves + (ridge - front) * pitch + 0.02]
    slopes(
      k,
      f,
      rim.slice(1).map((p, i) => [rim[i], p, top]),
      slate
    )
  }

  // Three hipped roofs: the front, the lower south part and the wing towards the terrace.
  const [l, r, near, far] = [from - over, to + over, front - over, guest.deep + over],
    half = (far - near) / 2,
    top = low + half * pitch,
    mid = near + half
  const ends: [number, number, number][] = [
    [l + half, mid, top],
    [r - half, mid, top],
  ]
  const sNear = guest.side - over,
    sFar = 9 + over,
    sHalf = (sFar - sNear) / 2,
    sTop = low + sHalf * pitch,
    sMid = sNear + sHalf,
    meet = l + sHalf
  slopes(
    k,
    f,
    [
      [[l, near, low], [r, near, low], ends[1], ends[0]],
      [[r, near, low], [r, far, low], ends[1]],
      [[r, far, low], [l, far, low], ends[0], ends[1]],
      [[l, far, low], [l, near, low], ends[0]],
      [[-over, sNear, low], [meet, sNear, low], [meet, sMid, sTop], [sHalf - over, sMid, sTop]],
      [[meet, sFar, low], [-over, sFar, low], [sHalf - over, sMid, sTop], [meet, sMid, sTop]],
      [[-over, sFar, low], [-over, sNear, low], [sHalf - over, sMid, sTop]],
      [[21.25, 8.6, low], [20.72, 15.62, low], [16.5, 15.55, 9.5], [17.4, 5.8, 9.5]],
      [[12.28, 15.4, low], [13.5, 8.6, low], [17.4, 5.8, 9.5], [16.5, 15.55, 9.5]],
    ],
    slate
  )
  crest(k, f, ends[0], ends[1])
  for (const [p, q] of [
    [[l, near, low], ends[0]],
    [[r, near, low], ends[1]],
    [[r, far, low], ends[1]],
    [[-over, sNear, low], [sHalf - over, sMid, sTop]],
    [[-over, sFar, low], [sHalf - over, sMid, sTop]],
    [[sHalf - over, sMid, sTop], [meet, sMid, sTop]],
    [[17.4, 5.8, 9.5], [16.5, 15.55, 9.5]],
  ] as [[number, number, number], [number, number, number]][])
    crest(k, f, p, q)
  const yaw = yawOf(f.map([0, 0]), f.map([1, 0]))
  for (const [s, d, y] of [
    [9.4, 6.4, 11.5],
    [18.4, 6.4, 11.5],
    [0.9, 5.4, 10.9],
  ]) {
    const [x, z] = f.map([s, d])
    k.at(x, 0, z, yaw, () =>
      stack(k, [0, 0], [1.35, 0.72], 8, y, scanOf('gault:#b5a47c'), ['matte:#b5573d', 'matte:#d6c08e', 'matte:#b5573d', 'matte:#b5573d'], 0.5)
    )
  }

  // Stone steps between low walls, up from the pavement.
  const [x, z] = f.map([middle, front])
  k.at(x, 0, z, yaw, () => {
    k.box(0, floor / 2 - 0.1, 0.3, 2, floor + 0.2 - 0.02, 0.62, 'stone:#bdb1a0')
    for (let i = 1; i < 6; i++) {
      const y = floor - i * 0.185
      k.box(0, y / 2 - 0.15, 0.6 + i * 0.26 - 0.13, 1.72, y + 0.3, 0.27, 'stone:#c6baa8')
      k.box(0, y - 0.02, 0.6 + i * 0.26 - 0.11, 1.74, 0.05, 0.29, 'stone:#d0c5b4')
    }
    for (const s of [-1, 1]) {
      for (let i = 0; i < 4; i++)
        k.box(s * 0.98, 0.52 - i * 0.12 + 0.1, 0.25 + i * 0.36, 0.22, 1.5 - i * 0.24, 0.37, 'stone:#b8aa97')
      k.box(s * 1.05, 0.5, 1.7, 0.36, 1.5, 0.36, 'stone:#bcae9b')
      k.box(s * 1.05, 1.28, 1.7, 0.44, 0.1, 0.44, 'stone:#c9bcaa')
      posy(k, s * 0.72, 1.38, 0.55, 0.55, 0.4)
    }
  })
  return true
}
