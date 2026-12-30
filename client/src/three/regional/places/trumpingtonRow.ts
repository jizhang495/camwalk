import type { Feature, Vec2 } from '../../../geo'
import { panel, sheet, type Opening } from '../../blocks/botolphMasonry'
import { counter, shelves } from '../../blocks/displayJoinery'
import { spray } from '../../blocks/planting'
import { rigid, terrain, type Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import { plane } from '../conduitShell'
import { at as spots, bearing, laid } from '../groveJudgeParts'
import type { Place } from '../placePainters'
import { shrub, type P3 } from '../placeParts'
import {
  arc,
  archway,
  band,
  bayHalf,
  black,
  chimney,
  deck,
  dormer,
  downpipe,
  dressedBay,
  face,
  flush,
  fronted,
  head,
  hipped,
  lead,
  leaf,
  navy,
  pilaster,
  pipe,
  railing,
  sash,
  slates,
  strip,
  wall,
  white,
} from '../trumpingtonRowParts'

// Nos 25 to 30, 35 and 36 Trumpington Street, with Nos 1, 2 and 25 Fitzwilliam
// Street behind the corners. Plan: OpenStreetMap. Heights: Environment Agency 1 m
// lidar. Photographs: Nos 25 to 29, Geograph 1259386 (12 April 2009), 594060
// (25 August 2007) and 3235846 (23 November 2012), and Mihai Olaru, 11 January
// 2019. The two corners, Smb1001, 19 March 2022, and Geograph 5824437 (2017) and
// 6714545 (28 July 2020). Nos 35 and 36, Verbcatcher, 29 September 2016.
// The map divides the pair 28 and 29 inside one bay window. No 29A draws the
// whole pair on its own ground, 0.28 m below that of the houses to the south.
// Estimated: window sizes, all rears, the railing in front of Nos 28 and 29, the
// plants, the flags behind the core pavement and the yard shelter in Peterhouse.
// Leave unconfirmed shop boards blank. The chemist's shield on the corner is historic.
const buff = '#c9b184',
  clay = '#a5503b',
  stone = 'stone:#d9cdb4',
  ochre = 'stone:#d2b88f',
  cream = 'stone:#dccfb0',
  paint = 'matte:#ebe8df'
const hole = (x: number, w: number, sill: number, high: number, depth = 0.12): Opening => ({
  x,
  w,
  sill,
  head: high,
  depth,
})
const mid = ([a, b]: Vec2, [c, d]: Vec2, t = 0.5): Vec2 => [a + (c - a) * t, b + (d - b) * t]

/** Sashes under flat brick arches. */
function windows(k: Kit, holes: Opening[], arch: string, look: Parameters<typeof sash>[2] = {}, tall = 0.28) {
  for (const [i, o] of holes.entries()) {
    sash(k, o, { blind: i % 4 === 1 ? 0.45 : 0, ...look })
    head(k, o, tall, arch)
  }
}

// The shop boards, angled door and paired pilasters follow Christopher Hilton,
// 30 April 2017, https://www.geograph.org.uk/photo/5824437. The name matches
// the NHS listing at https://www.nhs.uk/services/pharmacy/fitzwilliam-pharmacy/FJQ86.
function pharmacyBoard(k: Kit, x: number, w: number) {
  k.box(x, 2.8, 0.03, w, 0.43, 0.07, paint)
  k.sign(x, 2.8, 0.072, w - 0.12, 0.31, 'Fitzwilliam Pharmacy', 'transparent', '#211d1c', 0, {
    font: '"Century Gothic", Arial, sans-serif',
    weight: 600,
    height: 0.85,
    border: false,
    raised: true,
  })
}

// Pale and blue display cards behind a single pane. Sizes and product shapes
// are estimates. The temporary advertising is left unlettered.
function pharmacyWindow(k: Kit, { x, w, sill, head }: Opening) {
  const y = (sill + head) / 2
  // Warm tall cosmetics board on the left. The smaller promotion hangs
  // in front, leaving the corner of the display free for a few loose bottles.
  const cream = '#f0e5cc',
    berry = '#a74659',
    teal = '#307983'
  k.box(x - 0.64, sill + 0.694, -0.265, 0.78, 1.388, 0.022, '#f5ede0')
  panel(k, x - 0.65, sill + 1.265, -0.247, 0.56, 0.032, '#7a6b52')
  panel(k, x - 0.65, sill + 1.204, -0.247, 0.44, 0.022, '#9a8567')
  k.tri([x - 1.017, sill, -0.243], [x - 0.252, sill, -0.243], [x - 0.252, sill + 1.14, -0.243], '#c28678')
  k.tri([x - 0.72, sill, -0.237], [x - 0.252, sill, -0.237], [x - 0.252, sill + 0.84, -0.237], berry)
  k.cyl(x - 0.801, sill + 0.476, -0.172, 0.08, 0.096, 0.928, cream, 8)
  k.cyl(x - 0.801, sill + 0.077, -0.172, 0.098, 0.102, 0.154, '#a97843', 8)
  k.box(x - 1.13, sill + 1.705, -0.107, 0.008, 0.39, 0.008, '#7e7773')
  k.box(x - 1.13, sill + 1.22, -0.107, 0.354, 0.58, 0.014, '#dfebe9')
  panel(k, x - 1.13, sill + 1.232, -0.094, 0.257, 0.043, berry)
  for (let j = 0; j < 5; j++) {
    const u = x - 1.24 + 0.054 * j,
      tint = [teal, berry, '#875337', '#e8b634', '#9e6953'][j]
    for (const v of [1.047, 1.395]) panel(k, u, sill + v, -0.094, 0.035, 0.117, tint)
    k.cyl(u, sill + 0.073, -0.118, 0.027, 0.027, 0.146, tint, 8)
    k.cyl(u, sill + 0.167, -0.118, 0.016, 0.016, 0.042, cream, 8)
  }
  // Smaller cards on the right pane, above dark counter stock.
  for (const [offset, ink, accent] of [
    [0.72, '#184e78', '#96ccce'],
    [1.126, '#762b53', '#e6ba7b'],
  ] as const) {
    const u = x + offset
    k.box(u, sill + 1.695, -0.143, 0.008, 0.41, 0.008, '#7e7773')
    k.box(u, sill + 1.12, -0.143, 0.372, 0.74, 0.012, ink)
    panel(k, u, sill + 1.385, -0.131, 0.335, 0.158, cream)
    panel(k, u, sill + 1.41, -0.126, 0.236, 0.032, ink)
    panel(k, u, sill + 1.355, -0.126, 0.15, 0.021, ink)
    k.tri(
      [u - 0.17, sill + 0.781, -0.131],
      [u + 0.17, sill + 0.781, -0.131],
      [u + 0.17, sill + 1.27, -0.131],
      accent
    )
    k.box(u, sill + 0.109, -0.16, 0.179, 0.218, 0.11, ink)
    k.box(u, sill + 0.18, -0.16, 0.183, 0.036, 0.117, accent)
  }
  k.box(x + 0.734, sill + 0.568, -0.147, 0.014, 0.369, 0.014, '#7e7773')
  panel(k, x + 0.734, sill + 0.55, -0.136, 0.269, 0.333, cream)
  panel(k, x + 0.734, sill + 0.59, -0.13, 0.185, 0.064, '#bc8443')
  panel(k, x, y, -0.05, w, head - sill, 'plateGlass:#b1c1bf')
  for (const [at, wide] of [
    [x - 1.41, 0.09],
    [x, 0.42],
    [x + 1.41, 0.09],
  ])
    k.box(at, y, -0.04, wide, head - sill, 0.1, paint)
  band(k, [x - 1.5, x + 1.5], [sill - 0.07, sill], 0.07, paint)
  band(k, [x - 1.5, x + 1.5], [sill - 0.02, sill], 0.09, '#706552')
}

// A single large glazed panel above the letter plate and two short fields.
function pharmacyDoor(k: Kit, x: number) {
  panel(k, x, 1.49, -0.21, 0.98, 2.86, 'plateGlass:#b1c1bf')
  for (const s of [-1, 1]) k.box(x + s * 0.449, 1.19, -0.154, 0.084, 2.14, 0.1, paint)
  k.box(x, 2.29, -0.14, 0.98, 0.12, 0.13, paint)
  k.box(x, 2.34, -0.09, 0.98, 0.035, 0.075, white)
  k.box(x, 0.56, -0.16, 0.82, 0.88, 0.1, paint)
  for (const s of [-1, 1]) {
    const u = x + s * 0.196
    panel(k, u, 0.51, -0.105, 0.327, 0.433, '#918779')
    k.box(u, 0.51, -0.097, 0.306, 0.411, 0.015, paint)
  }
  k.box(x, 0.16, -0.096, 0.97, 0.16, 0.032, 'metal:#60452f')
  k.box(x, 0.872, -0.091, 0.27, 0.089, 0.036, 'metal:#725943')
  panel(k, x, 0.872, -0.068, 0.227, 0.051, '#241d18')
  // Small notices along the inside bottom edge of the glass.
  panel(k, x + 0.21, 1.223, -0.2, 0.215, 0.36, '#d9d9c8')
  panel(k, x - 0.24, 1.132, -0.2, 0.189, 0.182, '#437699')
  panel(k, x + 0.21, 1.158, -0.195, 0.18, 0.085, '#628579')
  panel(k, x - 0.018, 1.21, -0.2, 0.18, 0.181, '#c7beb1')
  panel(k, x - 0.04, 1.263, -0.194, 0.106, 0.04, '#994c43')
  panel(k, x + 0.204, 1.314, -0.194, 0.14, 0.042, '#536f79')
  k.box(x, -0.02, 0.05, 1.05, 0.2, 0.44, 'stone:#bdb29c')
}

// The two lower windows have dark ledges, gathered curtains and upright
// red rubbers. Each brick follows the radius of the shallow segmental head.
function pharmacyLight(k: Kit, o: Opening) {
  const { x, w, sill, depth, head: top } = o,
    rise = 0.087
  sash(k, o, { rise, glass: 'glass:#242523', sill: 'stone:#776b58' })
  const bottom = arc(x, top - rise, w / 2, rise, 0, 17),
    upper = arc(x, top - rise, w / 2, rise, 0.32, 17)
  strip(k, arc(x, top - rise - 0.032, w / 2, rise, 0, 17), bottom, 0.008, '#46291c')
  for (let i = 1; i < bottom.length; i++) {
    const rub = ['#92451f', '#a24c24', '#8f411f', '#944727', '#ae562c'][i % 5]
    sheet(
      k,
      [...bottom[i - 1], 0.022],
      [...bottom[i], 0.022],
      [...upper[i], 0.022],
      [...upper[i - 1], 0.022],
      rub,
      0.86
    )
  }
  // Only the two first-floor sashes show fabric. It fans out towards the
  // bottom of the leftmost panes, behind both halves of the glazing bars.
  if (sill > 7) return
  const edge = x - w / 2 + 0.066,
    hem = x < 3 ? 0.276 : 0.311,
    fold = (t: number, high: boolean): P3 => [
      edge + t * hem * (high ? 0.7 : 1),
      high ? top - 0.135 : sill + 0.088,
      0.028 - depth,
    ]
  const pleats = [0, 0.26, 0.37, 0.61, 0.76, 1]
  for (let i = 1; i < pleats.length; i++) {
    const a = pleats[i - 1],
      b = pleats[i]
    sheet(
      k,
      fold(a, false),
      fold(b, false),
      fold(b, true),
      fold(a, true),
      i % 2 ? '#bbb0a4' : '#96877d',
      0.76,
      0.21
    )
  }
}

// One dispensary around the chamfer, visible from both streets.
// https://www.mobility2you.com/pages/fitzwilliam-pharmacy-cambridge
function dispensary(k: Kit, plan: Vec2[]) {
  plane(
    k,
    plan.map(([x, z]): P3 => [x, 0, z]),
    'flags:#dadbd2'
  )
  plane(
    k,
    plan.map(([x, z]): P3 => [x, 2.9, z]),
    white,
    true
  )
  const teal = '#367377'
  const packs = ['#4f7f8c', '#e3e4dc', '#ad5946', '#7c9554', '#dbc066', '#f1e7d1']
  k.box(0.18, 1.45, -2.375, 0.08, 2.9, 4.71, '#d3e3de')
  k.box(3.108, 1.45, -4.69, 5.776, 2.9, 0.08, '#d3e3de')
  for (const x of [1.531, 4.369]) {
    k.at(x, 0, -4.463, 0, () => shelves(k, 2.59, white, packs, 5))
    k.box(x, 2.86, -2.56, 0.177, 0.08, 3.254, 'light:#f5f9f2')
  }
  k.box(2.897, 2.426, -4.606, 0.581, 0.175, 0.088, teal)
  k.box(2.897, 2.426, -4.602, 0.175, 0.581, 0.096, teal)
  k.at(2.816, 0, -3.126, 0, () => counter(k, 3.471, teal, white))
  k.at(0.42, 0, -1.673, Math.PI / 2, () => shelves(k, 2.265, '#c9b892', packs))
  // Walking frame with rubber handgrips and paired front wheels.
  for (const s of [-1, 1]) {
    const x = 5.312 + 0.269 * s
    for (const t of [-1, 1])
      k.rod(
        x,
        t > 0 ? 0.081 : 0.012,
        -2.416 + t * 0.296,
        x,
        0.916,
        -2.416 + t * 0.173,
        0.018,
        'metal:#b0b5b7',
        6
      )
    k.box(x, 0.914, -2.416, 0.049, 0.047, 0.38, black)
    k.cyl(x, 0.081, -2.122, 0.081, 0.081, 0.043, black, 8, 0, 0, Math.PI / 2)
  }
  k.box(5.312, 0.694, -2.207, 0.572, 0.037, 0.046, teal)
  k.box(5.312, 0.531, -2.424, 0.543, 0.067, 0.476, '#3e4e5f')
}

/** The corner shop, No 30, and its flank to Fitzwilliam Street. */
function pharmacy(k: Kit, site: Feature) {
  const red = 'brick:#ba815b:#995935:0.77',
    brown = 'stock:#895d44:#855337:0.85',
    side = 'stock:#7e6042:#775537:0.91',
    fascia = '#1d1e20'
  fronted(k, site, 3, (ring) => {
    const corner = ring[0],
      back = ring[1],
      w = corner[0],
      from = (d: number) => mid(corner, back, d / 4.88)
    const [cut, notch] = [0.9, 0.45]
    const shop: [Vec2, Vec2][] = [
      [
        [0, 0],
        [w - cut, 0],
      ],
      [[w - cut, 0], from(cut)],
      [from(cut), back],
    ]
    k.at(0, 0.12, 0, 0, () => dispensary(k, [[0.14, 0], shop[1][0], shop[1][1], from(4.73), [0.14, -4.73]]))
    shop.forEach(([p, q], i) =>
      face(k, p, q, (n) => {
        // Mouldings run on to meet each other at the two blunt corners.
        const run = (out: number): Vec2 => [i ? -0.41 * out : 0, i < 2 ? n + 0.41 * out : n]
        band(k, run(0.05), [3.05, 3.4], 0.05, fascia)
        band(k, run(0.11), [3.064, 3.111], 0.11, '#131619')
        band(k, run(0.2), [3.34, 3.42], 0.2, fascia)
        band(k, run(0.25), [3.42, 3.49], 0.25, paint)
        band(k, run(0.29), [3.49, 3.555], 0.29, white)
        band(k, run(0.3), [3.555, 3.6], 0.3, 'metal:#867c6e')
        if (i !== 1) {
          // The pier feet share one rough plinth all the way to the footway.
          band(k, [0, n], [-0.2, 0.56], 0.118, 'render:#d6cbbb')
          panel(k, n / 2, 0.18, 0.122, n, 0.76, 'render:#dcd6ca', 0.48, 1)
          for (const x of i === 0 ? [0.865, 3.843] : [0.903, 2.345])
            panel(k, x, 0.18, 0.127, 0.012, 0.76, '#b1a897')
          band(k, [0, n], [0.56, 0.615], 0.13, paint)
          for (const x of i === 0 ? [0.245, 0.685, 4.075, 4.75] : [0.32, 2.82, 3.5]) {
            pilaster(k, x, 0.31, [0.155, 3.04], 0.078, paint)
            band(k, [x - 0.195, x + 0.195], [0.54, 0.615], 0.14, white)
            band(k, [x - 0.185, x + 0.185], [2.844, 2.897], 0.115, paint)
            band(k, [x - 0.214, x + 0.214], [2.99, 3.051], 0.16, white)
          }
        }
        if (i === 0) {
          const o = hole(2.35, 2.9, 0.68, 2.58, 0.34)
          wall(k, [0, n], [-0.25, 3.1], paint, [o], white)
          pharmacyWindow(k, o)
          pharmacyBoard(k, o.x, o.w)
          // Small areas of exposed render below the display, above the flags.
          for (const [x, w, h] of [
            [1.42, 0.22, 0.15],
            [2.16, 0.29, 0.075],
            [2.68, 0.105, 0.1],
          ]) {
            k.tri([x, 0.02, 0.128], [x + w, 0.052, 0.128], [x + w * 0.34, h, 0.128], 'render:#b5a693')
            k.tri(
              [x - 0.049, h * 0.52, 0.128],
              [x, h * 0.54, 0.128],
              [x - 0.032, h * 0.87, 0.128],
              'render:#988e7e'
            )
          }
        } else if (i === 1) {
          const o = hole(n / 2, 0.98, 0.06, 2.92, 0.21)
          wall(k, [0, n], [-0.25, 3.1], paint, [o], white)
          pharmacyDoor(k, o.x)
        } else {
          const o = hole(1.62, 1.35, 0.68, 2.58, 0.08)
          wall(k, [0, n], [-0.25, 3.1], paint, [o], white)
          panel(k, o.x, 1.63, -0.06, o.w, 1.9, 'plateGlass:#b1c1bf')
          panel(k, o.x, 2.362, -0.071, o.w, 0.436, '#dfdcd2')
          for (const s of [-1, 1]) k.box(o.x + s * 0.644, 1.63, -0.039, 0.062, 1.9, 0.054, paint)
          band(k, [0.9, 2.34], [0.61, 0.68], 0.07, paint)
          pharmacyBoard(k, o.x, o.w)
        }
      })
    )
    // Above the shield the white chamfer curves out to meet the square
    // corner. Keep the painted faces joined as it narrows.
    deck(k, [[w - cut, 0], from(cut), from(notch), [w - notch, 0]], 3.6, lead)
    const front = (d: number, y: number): P3 => [w - d + 0.012, y, 0.012]
    const flank = (d: number, y: number): P3 => {
      const [x, z] = from(d)
      return [x + 0.012, y, z + 0.012]
    }
    const corbel: Vec2[] = [
      [3.6, notch],
      [4.02, notch],
      [4.26, 0.406],
      [4.46, 0.302],
      [4.62, 0.189],
      [4.82, 0.11],
      [4.95, 0.02],
    ]
    for (let i = 1; i < corbel.length; i++) {
      const [lo, a] = corbel[i - 1],
        [hi, b] = corbel[i]
      sheet(k, front(1, lo), front(a, lo), front(b, hi), front(1, hi), paint)
      sheet(k, front(a, lo), flank(a, lo), flank(b, hi), front(b, hi), paint)
      sheet(k, flank(a, lo), flank(1, lo), flank(1, hi), flank(b, hi), paint)
    }
    face(k, [w - cut, 0], from(cut), (n) => k.at(n / 2, 3.78, 0.51, 0, () => shield(k)))

    // Rubbed red dressings on the street front, plainer brick on the return.
    const bays = [1.75, 4.25],
      joints = [0, bays[0] - bayHalf, bays[0] + bayHalf, bays[1] - bayHalf, bays[1] + bayHalf, w - notch]
    for (const i of [0, 2, 4]) wall(k, [joints[i], joints[i + 1]], [3.6, 9.36], brown)
    wall(k, [w - notch, w], [4.95, 9.36], brown)
    for (const x of bays) {
      const lights = [hole(x, 1.15, 4.35, 6.35), hole(x, 1.15, 7.5, 9.1)]
      dressedBay(k, x, [3.6, 9.36], lights, { red, brown }, (o) => pharmacyLight(k, o))
    }
    wall(k, [0, w], [9.36, 10.2], red)
    band(k, [0, w], [9.44, 9.52], 0.05, red)
    band(k, [0, w], [9.94, 10.04], 0.08, red)
    for (const x of bays) {
      band(k, [x - 1, x + 1], [9.56, 9.72], 0.12, red)
      band(k, [x - 1.06, x + 1.06], [9.72, 9.95], 0.22, red)
      band(k, [x - 1.08, x + 1.08], [9.95, 9.98], 0.25, lead)
    }
    face(k, corner, back, (n) => {
      const holes = [hole(2.3, 0.95, 4.35, 6.25), hole(2.3, 0.95, 7.55, 9.05)]
      wall(k, [notch, n], [3.6, 10.2], side, holes, '#a08a72')
      wall(k, [0, notch], [4.95, 10.2], side)
      windows(k, holes, 'brick:#d2a98c', { sill: 'stone:#8d8371' })
      band(k, [0, n], [9.62, 9.7], 0.05, side)
      band(k, [0, n], [9.94, 10.06], 0.09, side)
      band(k, [-0.12, n], [10.1, 10.2], 0.24, pipe)
      downpipe(k, n - 0.1, [-0.1, 10.1])
    })
    band(k, [0, w + 0.2], [10.1, 10.2], 0.24, pipe)
    const [a, b, c, d]: Vec2[] = [
      [0, -4.88],
      [0, 0.22],
      [w + 0.22, 0.22],
      [w + 0.16, -4.88],
    ]
    hipped(
      k,
      [a, b, c, d],
      [
        [1.6, -2.4],
        [w - 2.2, -2.4],
      ],
      [10.18, 11.75],
      'slate:#8a5f4c'
    )
  })
}

/** The dispensing chemist's green shield, with its mortar and swags of bronze. */
function shield(k: Kit) {
  const green = '#15221e',
    rim = 'metal:#30433a',
    bronze = 'metal:#538773'
  const half: Vec2[] = [
    [0, -0.61],
    [0.085, -0.535],
    [0.256, -0.458],
    [0.35, -0.356],
    [0.395, -0.21],
    [0.39, 0.044],
    [0.453, 0.318],
    [0.362, 0.416],
    [0.17, 0.471],
    [0, 0.531],
  ]
  const edge = [
    ...half,
    ...half
      .slice(1, -1)
      .reverse()
      .map(([x, y]): Vec2 => [-x, y]),
  ]
  const inside = ([x, y]: Vec2): P3 => [x * 0.95, y * 0.95, 0.024]
  for (let i = 0; i < edge.length; i++) {
    const a = edge[i],
      b = edge[(i + 1) % edge.length]
    k.tri([0, 0, 0.024], inside(a), inside(b), green)
    sheet(k, [...a, 0], [...b, 0], inside(b), inside(a), rim)
    sheet(k, [...a, 0], [...a, -0.065], [...b, -0.065], [...b, 0], rim)
    k.tri([0, 0, -0.065], [...b, -0.065], [...a, -0.065], green)
  }
  const line = (y: number, w: number, h: number, text: string) =>
    k.sign(0, y, 0.034, w, h, text, 'transparent', '#b5904d', 0, { border: false, height: 0.88, weight: 400 })
  line(0.303, 0.6, 0.166, 'G. PECK')
  line(0.128, 0.52, 0.152, '& SON LTD')
  line(-0.04, 0.68, 0.116, 'DISPENSING')
  line(-0.18, 0.54, 0.115, 'CHEMISTS')
  line(-0.33, 0.34, 0.095, 'EST 1851')
  k.cyl(0, 0.51, 0, 0.11, 0.13, 0.06, rim, 10)
  k.cyl(0, 0.61, 0, 0.15, 0.08, 0.16, bronze, 10)
  k.cyl(0, 0.702, 0, 0.17, 0.17, 0.036, bronze, 10)
  k.rod(0, 0.66, 0, 0.16, 0.815, 0.02, 0.022, bronze, 6)
  for (const s of [-1, 1]) {
    k.box(s * 0.25, 0, -0.26, 0.05, 0.08, 0.4, pipe)
    const scroll: Vec2[] = [
      [0.11, 0.59],
      [0.25, 0.5],
      [0.394, 0.46],
      [0.485, 0.376],
      [0.458, 0.283],
      [0.398, 0.298],
      [0.411, 0.35],
    ]
    for (let i = 1; i < scroll.length; i++) {
      const [x, y] = scroll[i - 1],
        [u, v] = scroll[i]
      k.rod(s * x, y, 0.04, s * u, v, 0.04, 0.033, bronze, 6)
    }
  }
}

const plain = 'stock:#c5c0ae',
  gauged = 'stock:#e4d9bd'
/** Half of No 25 Fitzwilliam Street, one plain range over two outlines. */
function range25(k: Kit, w: number, holes: Opening[], doorway?: number) {
  const all = doorway === undefined ? holes : [...holes, hole(doorway, 2, -0.02, 2.98, 0.14)]
  wall(k, [0, w], [-0.3, 10.4], plain, all, '#cfc6b0')
  for (const o of holes)
    sash(k, o, {
      across: o.w < 0.9 ? 3 : 2,
      up: 1,
      sill: o.sill < 2 ? '#e6e2d8' : 'stone:#857c6a',
      blind: o.sill < 2 ? 0.35 : 0,
    })
  for (const o of holes) if (o.w > 0.9) head(k, o, 0.26, gauged)
  band(k, [0, w], [9.72, 9.8], 0.04, plain)
  band(k, [0, w], [10.08, 10.2], 0.07, plain)
  band(k, [0, w], [10.2, 10.38], 0.14, plain)
  band(k, [0, w], [10.38, 10.48], 0.26, pipe)
}
const three = (x: number) => [hole(x, 0.95, 1.1, 3.05), hole(x, 0.95, 4.3, 6.15), hole(x, 0.95, 7.55, 8.95)]
/** Roof with its ridge 3.2 m behind the street, over the given ends. */
function range25Roof(k: Kit, [a, b]: Vec2, [c, d]: [Vec2, Vec2]) {
  const ridge = (x: number): P3 => [x, 11.55, -3.2]
  plane(k, [[a, 10.42, 0.2], [b, 10.42, 0.2], ridge(b), ridge(a)], slates)
  plane(k, [ridge(b), ridge(a), [c[0], 9.9, c[1]], [d[0], 9.9, d[1]]], slates)
  k.rod(...ridge(a), ...ridge(b), 0.08, slates, 6)
}

function fitz25West(k: Kit, site: Feature) {
  fronted(k, site, 2, (ring) => {
    const w = ring[3][0]
    range25(k, w, [...three(1.3), ...three(3.6)])
    range25Roof(k, [0, w], [ring[5], ring[4]])
    for (const i of [0, 4, 5])
      face(k, ring[i], ring[(i + 1) % 6], (n) => {
        wall(k, [0, n], [-0.3, 9.9], plain)
        if (i === 4) for (const sill of [1.1, 4.3, 7.4]) flush(k, 1.6, sill, 0.95, 1.5)
      })
    // Ends of the roof above the two flanks.
    face(k, ring[5], ring[0], (n) =>
      strip(
        k,
        [
          [0, 9.9],
          [n, 9.9],
        ],
        [
          [0, 9.9],
          [n, 11.3],
        ],
        0,
        plain
      )
    )
    face(k, ring[1], ring[2], (n) =>
      strip(
        k,
        [
          [0, 9.8],
          [n, 9.8],
        ],
        [
          [0, 11.5],
          [n, 10.4],
        ],
        0,
        plain
      )
    )
  })
}

function fitz25East(k: Kit, site: Feature) {
  fronted(k, site, 0, (ring, grade) => {
    const w = ring[1][0],
      x = 1.12
    range25(
      k,
      w,
      [
        hole(x, 0.85, 3.5, 5.2),
        hole(x, 0.85, 6.55, 8.15),
        hole(x, 0.8, 9.15, 9.62, 0.1),
        ...three(3.92),
        ...three(6.22),
      ],
      x
    )
    // Two navy doors with lights over them, in one white frame.
    for (const s of [-1, 1]) {
      leaf(
        k,
        x + s * 0.47,
        grade(x) + 0.05,
        -0.1,
        0.82,
        2.12,
        s < 0 ? navy : '#2a3f78',
        s < 0 ? undefined : [1]
      )
      panel(k, x + s * 0.47, 2.55, -0.1, 0.82, 0.66, 'glass:#4b565c')
      k.box(x + s * 0.94, 1.45, -0.06, 0.12, 3.06, 0.14, white)
    }
    k.box(x, 1.45, -0.06, 0.12, 3.06, 0.14, white)
    for (const y of [2.18, 2.92]) k.box(x, y, -0.06, 2, 0.12, 0.13, white)
    k.box(x, grade(x) - 0.02, 0.02, 2, 0.12, 0.34, 'stone:#b9b1a0')
    range25Roof(k, [0, w], [ring[4], ring[3]])
    dormer(k, 3.4, [10.42, 0.353], {
      w: 1.15,
      low: 10.78,
      high: 11.48,
      cap: 'flat',
      cheek: '#8b9195',
      frame: white,
      finish: lead,
    })
    chimney(k, [w - 0.55, -3], [0.62, 1.5], [10.6, 12.6], 'stock:#b3a992', [buff, buff, buff, buff], 0.5)
    for (const i of [1, 2, 3])
      face(k, ring[i], ring[i + 1], (n) => {
        wall(k, [0, n], [-0.3, 9.9], plain)
        if (i === 3) for (const u of [2, 5.6]) for (const sill of [1.1, 4.3, 7.4]) flush(k, u, sill, 0.95, 1.5)
      })
  })
}

const town = 'stock:#aaa79f',
  dressed = 'stone:#e0d2af'
/** Two-storey bay window in ochre stone under a pierced parapet. */
function canted(k: Kit, x: number) {
  const plan: Vec2[] = [
    [x - 1.3, 0],
    [x - 0.8, 0.8],
    [x + 0.8, 0.8],
    [x + 1.3, 0],
  ]
  for (let i = 1; i < 4; i++)
    face(k, plan[i - 1], plan[i], (n) => {
      const at = i === 2 ? [0.42, n - 0.42] : [n / 2],
        w = i === 2 ? 0.62 : 0.56,
        run: Vec2 = [-0.05, n + 0.05]
      const low = at.map((u) => hole(u, w, 1.3, 3.3, 0.1)),
        high = at.map((u) => hole(u, w, 4.3, 6.2, 0.1))
      wall(k, [0, n], [-0.3, 3.75], ochre, low, ochre)
      wall(k, [0, n], [3.75, 7.02], cream, high, cream)
      for (const o of [...low, ...high]) sash(k, o, { across: 1, up: 1, sill: '', blind: i === 2 ? 0.3 : 0 })
      for (const [from, to, out, tint] of [
        [1.16, 1.3, 0.08, cream],
        [3.62, 3.78, 0.08, ochre],
        [4.14, 4.3, 0.16, '#eeeae0'],
        [6.42, 6.6, 0.14, cream],
        [7.02, 7.12, 0.07, ochre],
      ] as const)
        band(k, run, [from, to], out, tint)
      // Small round holes through the parapet.
      for (const u of i === 2 ? [0.3, 0.55, n - 0.55, n - 0.3] : [n / 2 - 0.12, n / 2 + 0.12])
        panel(k, u, 6.82, 0.006, 0.12, 0.16, '#4a4030')
    })
  deck(k, plan, 6.7, lead)
}

/** Steep flight up to a door, solid to the ground. */
function flight(k: Kit, x: number, w: number, floor: number, n: number) {
  const rise = floor / n
  for (let i = 0; i < n; i++) {
    const out = (n - i) * 0.29
    k.box(x, rise * (i + 1) - (rise + 0.24) / 2, out / 2, w, rise + 0.24, out, stone)
  }
}

/** No 29A and Nos 1 and 2 on the corner, and the tall pair 28 and 29. */
function cornerHouses(k: Kit, site: Feature) {
  const [north, south, ridge, top] = [5.5, 17.9, -4.6, 15.3]
  const brick = 'stock:#bbb8ac'
  fronted(k, site, 4, (ring) => {
    const far = ring[3],
      long = Math.hypot(...far)
    /** A point by its distance from the west corner and its depth behind Fitzwilliam Street. */
    const along = (s: number, t = 0): Vec2 => [
      (far[0] * s - far[1] * t) / long,
      (far[1] * s + far[0] * t) / long,
    ]
    // No 29A: a white shop with its door across the corner.
    const cut = 0.96,
      step = 4.2,
      shopEnd = long - 5.6
    const ledges = (run: Vec2) => {
      band(k, run, [2.72, 3.2], 0.14, paint)
      band(k, run, [3.2, 3.36], 0.32, paint)
      band(k, run, [3.36, 3.4], 0.35, lead)
    }
    const show = hole(3.2, 3.6, 0.82, 2.6, 0.22),
      lights = [2.3, 4.1].map((x) => hole(x, 1.4, 0.1, 0.56, 0.1))
    wall(k, [cut, north], [-0.35, 2.8], paint, [show, ...lights], white)
    for (const o of lights) {
      panel(k, o.x, 0.33, -0.09, o.w, 0.46, 'glass:#39424a')
      k.box(o.x, 0.33, -0.05, 0.06, 0.46, 0.06, white)
    }
    // Pale curtains hang behind the glass.
    const curtained = (o: Opening) => {
      const [y, h] = [(o.sill + o.head) / 2, o.head - o.sill],
        n = Math.round(o.w / 0.16)
      panel(k, o.x, y, -0.2, o.w, h, 'matte:#efe9d3')
      for (let i = 0; i < n; i++)
        panel(k, o.x + ((i + 0.5) / n - 0.5) * o.w, y, -0.19, 0.05, h, 'matte:#dcd5bb')
      panel(k, o.x, y, -0.07, o.w, h, 'plateGlass:#a9bcc0')
      band(k, [o.x - o.w / 2 - 0.06, o.x + o.w / 2 + 0.06], [o.sill - 0.09, o.sill], 0.08, paint)
    }
    curtained(show)
    for (const x of [1.13, 5.33]) pilaster(k, x, 0.27, [-0.25, 2.72], 0.08, paint)
    ledges([-0.14, north])
    face(k, along(cut), [cut, 0], (w) => {
      const o = hole(w / 2, 0.96, 0, 2.66, 0.14)
      wall(k, [0, w], [-0.35, 2.8], paint, [o], white)
      leaf(k, o.x, 0.04, -0.1, 0.9, 2.02, black, [0.4, 0.6], true)
      k.box(o.x, 2.12, -0.07, 0.96, 0.1, 0.12, paint)
      panel(k, o.x, 2.42, -0.12, 0.96, 0.5, 'glass:#424d54')
      k.box(o.x, -0.08, 0.06, 1.1, 0.2, 0.46, 'stone:#b9ad95')
    })
    plane(
      k,
      [
        [0, 2.73, 0],
        [cut, 2.73, 0],
        [along(cut)[0], 2.73, along(cut)[1]],
      ],
      paint,
      true
    )
    const upper = [hole(3, 1.15, 4.15, 6.1), hole(3, 1.1, 7.4, 8.75)]
    wall(k, [0, north], [3.2, 10.12], brick, upper, '#cfc6b0')
    windows(k, upper, gauged)
    band(k, [-0.06, north], [9.36, 9.46], 0.05, brick)
    band(k, [-0.1, north], [9.46, 9.56], 0.1, brick)
    band(k, [-0.05, north], [10.12, 10.2], 0.05, 'stone:#a2967f', 0.3)

    // The street wall of all three houses, from No 2 on the left to the corner.
    face(k, far, [0, 0], (w) => {
      const x = (s: number) => w - s
      const door = hole(x(7.2), 1.1, 0.06, 2.95, 0.16),
        sashes = [hole(x(10.6), 1.1, 1.2, 3.05), hole(x(10.6), 1.1, 4.2, 6), hole(x(7.2), 1, 4.2, 6)],
        cellar = hole(x(10.6), 1, 0.08, 0.42, 0.1)
      const dark = 'stock:#aea896'
      wall(k, [0, shopEnd], [-0.35, 7.32], dark, [door, ...sashes, cellar], white)
      for (const o of sashes) {
        sash(k, o, { sill: white })
        head(k, o, 0.28, white, { splay: 0.2 })
      }
      panel(k, cellar.x, 0.25, -0.09, 1, 0.34, 'glass:#2c3338')
      head(k, cellar, 0.2, gauged)
      leaf(k, door.x, 0.12, -0.12, 0.94, 2.1, white)
      for (const s of [-1, 1]) k.box(door.x + s * 0.51, 1.5, -0.08, 0.1, 2.9, 0.16, white)
      k.box(door.x, 2.27, -0.08, 0.94, 0.1, 0.14, white)
      panel(k, door.x, 2.63, -0.13, 0.94, 0.62, 'glass:#46515a')
      head(k, door, 0.28, white, { splay: 0.2 })
      k.box(door.x, 0, 0.1, 1.25, 0.22, 0.4, stone)
      // Iron guard at the first-floor window over the door.
      for (const y of [4.3, 4.62]) k.box(door.x, y, 0.16, 1.15, 0.03, 0.03, pipe)
      for (let i = 0; i <= 6; i++) k.box(door.x - 0.56 + i * 0.187, 4.46, 0.16, 0.02, 0.34, 0.02, pipe)
      // Low part of No 29A over its shop, and its tall front with a blind recess.
      const niche = hole(x(2.1), 0.75, 6.2, 6.85, 0.1),
        display = hole(x(2.95), 2.9, 0.85, 2.6, 0.22)
      wall(k, [shopEnd, x(step)], [3.2, 7.32], brick)
      wall(k, [x(step), w], [3.2, 10.12], brick, [niche], '#8f8267')
      panel(k, niche.x, 6.52, -0.09, 0.75, 0.65, 'stock:#9b9482')
      band(k, [x(step), w + 0.06], [9.36, 9.56], 0.08, brick)
      band(k, [x(step), w + 0.05], [10.12, 10.2], 0.05, 'stone:#a2967f', 0.3)
      band(k, [0, x(step)], [6.72, 6.8], 0.04, brick)
      band(k, [0, x(step)], [7.32, 7.4], 0.05, 'stone:#a2967f', 0.3)
      wall(k, [shopEnd, x(cut)], [-0.35, 2.8], paint, [display], white)
      curtained(display)
      for (const s of [-1, 1]) k.box(display.x + s * 0.48, 1.72, -0.04, 0.07, 1.75, 0.09, paint)
      band(k, [shopEnd, x(cut)], [-0.3, 0.72], 0.04, '#38393b')
      for (const s of [1.16, 4.72, 5.42]) pilaster(k, x(s), 0.26, [-0.25, 2.72], 0.08, paint)
      ledges([shopEnd, w + 0.14])
      for (const s of [5.68, 13.1]) downpipe(k, x(s), [-0.1, 7.2])
      for (const s of [7.2, 10.6])
        dormer(k, x(s), [6.3, 2.13], {
          w: 1.25,
          low: 7.75,
          high: 8.95,
          cap: 'flat',
          cheek: '#8b9195',
          frame: white,
          finish: lead,
        })
      chimney(k, [x(5.6), -2.7], [0.6, 1.3], [9.2, 11.3], brick, [clay, buff, clay], 0.5)
      chimney(k, [x(12.9), -3.2], [0.6, 1.3], [9.2, 11.3], brick, [buff, clay, buff], 0.5)
    })
    const up = ([x, z]: Vec2, y: number): P3 => [x, y, z]
    deck(k, [along(long), along(step), along(step, 0.35), along(long, 0.35)], 7.05, lead)
    plane(
      k,
      [
        up(along(long, 0.35), 7.05),
        up(along(step, 0.35), 7.05),
        up(along(step, 1.5), 9.5),
        up(along(long, 1.5), 9.5),
      ],
      slates
    )
    const inner: Vec2 = [north, -north * Math.tan(Math.atan2(far[0], -far[1])) - 0.45]
    deck(
      k,
      [along(long, 1.5), along(step, 1.5), inner, [north, -6.4], [9.4, -6.4], [9.4, -10.3], ring[2]],
      9.5,
      lead
    )
    deck(k, [[0, 0], [north, 0], inner, along(step)], 9.95, lead)
    face(k, inner, along(step), (w) => wall(k, [0, w], [7, 10.12], brick))
    face(k, ring[2], far, (w) =>
      strip(
        k,
        [
          [0, 7],
          [w - 1.5, 7],
          [w - 0.35, 7],
        ],
        [
          [0, 9.52],
          [w - 1.5, 9.52],
          [w - 0.35, 7.07],
        ],
        0,
        brick
      )
    )
    pair(k, [north, south], [ridge, top])
  })
}

/** Nos 28 and 29, a mirrored pair with four dormers and three great stacks. */
function pair(k: Kit, [a, b]: Vec2, [ridge, top]: Vec2) {
  const eaves = 10.8,
    slope = (top - eaves) / -ridge,
    rear = (top - 10) / 5.7,
    [back, short, part] = [-10.3, -6.4, 9.4],
    height = (z: number) => top - (ridge - z) * rear,
    ends = [6.6, 16.8],
    bays = [9.7, 13.7]
  const doors = ends.map((x) => hole(x, 1.05, 0.68, 3.35, 0.3)),
    first = ends.map((x) => hole(x, 1, 4.3, 6.15)),
    second = [...ends, ...bays].map((x) => hole(x, 1.05, 7.9, 9.55))
  wall(k, [a, b], [-0.35, 10.5], town, [...doors, ...first, ...second], dressed)
  for (const o of [...first, ...second]) {
    sash(k, o, { across: 1, up: 1, sill: '#e9e4d8' })
    k.box(o.x, o.head + 0.14, 0.02, o.w + 0.3, 0.28, 0.07, dressed)
  }
  for (const x of bays) canted(k, x)
  doors.forEach((o, i) => {
    leaf(k, o.x, 0.72, -0.27, 0.92, 2.05, i ? black : '#2b3a35')
    panel(k, o.x, 3.08, -0.28, 1.05, 0.52, 'glass:#46515a')
    k.box(o.x, 2.82, -0.24, 1.05, 0.09, 0.1, white)
    k.box(o.x, 3.52, 0.03, 1.55, 0.34, 0.1, dressed)
    for (const s of [-1, 1]) k.box(o.x + s * 0.64, 1.95, 0.025, 0.22, 2.8, 0.09, dressed)
    flight(k, o.x, 1.3, 0.7, 4)
    for (const s of [-1, 1]) {
      const x = o.x + s * 0.6
      k.rod(x, 1.6, 0.05, x, 0.95, 1.1, 0.02, pipe, 5)
      k.rod(x, 0.1, 1.1, x, 0.95, 1.1, 0.022, pipe, 5)
    }
  })
  for (const x of [8.2, 11.7]) downpipe(k, x, [-0.1, 10.3])
  downpipe(k, b - 0.12, [-0.1, 10.3], false)
  // White bracketed eaves.
  band(k, [a - 0.05, b + 0.05], [10.4, 10.52], 0.42, '#eceae2')
  for (let x = a + 0.3; x < b; x += 0.83) k.box(x, 10.3, 0.16, 0.12, 0.2, 0.32, '#eceae2')
  band(k, [a - 0.05, b + 0.05], [10.46, 10.56], 0.52, pipe, -0.42)
  plane(
    k,
    [
      [a - 0.1, eaves - 0.45 * slope + 0.16, 0.45],
      [b + 0.1, eaves - 0.45 * slope + 0.16, 0.45],
      [b + 0.1, top, ridge],
      [a - 0.1, top, ridge],
    ],
    slates
  )
  plane(
    k,
    [
      [a - 0.1, top, ridge],
      [part, top, ridge],
      [part, height(short), short],
      [a - 0.1, height(short), short],
    ],
    slates
  )
  plane(
    k,
    [
      [part, top, ridge],
      [b + 0.1, top, ridge],
      [b + 0.1, height(back), back],
      [part, height(back), back],
    ],
    slates
  )
  k.rod(a - 0.1, top, ridge, b + 0.1, top, ridge, 0.1, slates, 6)
  // Gables to either side, then the steps in the rear.
  face(k, [a, short], [a, 0], (n) =>
    strip(
      k,
      [
        [0, 9],
        [n + ridge, 9],
        [n, 9],
      ],
      [
        [0, height(short)],
        [n + ridge, top],
        [n, eaves],
      ],
      0,
      town
    )
  )
  face(k, [b, 0], [b, back], (n) =>
    strip(
      k,
      [
        [0, 9.4],
        [-ridge, 9.4],
        [n, 9.4],
      ],
      [
        [0, eaves],
        [-ridge, top],
        [n, height(back)],
      ],
      0,
      town
    )
  )
  face(k, [part, short], [a, short], (n) => wall(k, [0, n], [9.3, height(short)], town))
  face(k, [part, back], [part, short], (n) =>
    strip(
      k,
      [
        [0, 9.3],
        [n, 9.3],
      ],
      [
        [0, height(back)],
        [n, height(short)],
      ],
      0,
      town
    )
  )
  face(k, [b, back], [part, back], (n) => {
    wall(k, [0, n], [-0.35, height(back)], town)
    for (const x of [1.4, 4.2]) for (const sill of [1.2, 4.3, 7.5]) flush(k, x, sill, 1, 1.7)
  })
  for (const x of [7.5, 9.6, 13.75, 15.85])
    dormer(k, x, [eaves, slope], {
      w: 1.2,
      low: 11.55,
      high: 12.85,
      cap: 'gable',
      rise: 0.62,
      cheek: '#7d858b',
      frame: white,
      finish: slates,
    })
  const pots = (n: number) => Array.from({ length: n }, (_, i) => (i % 4 === 2 ? '#d3bd8f' : buff))
  chimney(k, [a + 0.5, -1.5], [0.82, 1.7], [9.8, 15], town, pots(4), 0.75)
  chimney(k, [11.7, -2.5], [1.6, 0.85], [12, 16.6], town, pots(5), 0.8)
  chimney(k, [12.7, -7], [1.5, 0.85], [11, 16.3], town, pots(4), 0.8)
}

/** Cast-iron balcony with palmettes in scrolls, on open bars. */
function balcony(k: Kit, x: number, y: number) {
  const [w, h, d] = [1.6, 0.95, 0.55]
  const side = (n: number, count: number) => {
    for (const v of [0.02, h - 0.02]) k.box(n / 2, v, 0, n, 0.035, 0.03, pipe)
    panel(k, n / 2, h - 0.17, 0.004, n, 0.028, pipe)
    const each = n / count
    for (let i = 0; i < count; i++) {
      const u = (i + 0.5) * each,
        r = each * 0.43
      for (const s of [1, -1]) {
        const ring = (out: number) =>
          arc(u, 0, r, r, out, 6).map(([p, q]): Vec2 => [p, h * 0.42 + s * q * (0.34 / r)])
        const [inner, outer] = [ring(-0.032), ring(0)]
        strip(k, s > 0 ? inner : outer, s > 0 ? outer : inner, 0.006, pipe)
      }
      // Seven leaves of the palmette, rising from the foot of its ring.
      for (let j = -3; j <= 3; j++) {
        const t = j * 0.42,
          [c, s] = [Math.cos(t), Math.sin(t)],
          at = (a: number, b: number): P3 => [u + a * s + b * c, h * 0.3 + a * c - b * s, 0.008],
          tall = 0.3 - Math.abs(j) * 0.035
        k.tri(at(0.02, 0), at(tall * 0.75, 0.036), at(tall, 0), pipe)
        k.tri(at(0.02, 0), at(tall, 0), at(tall * 0.75, -0.036), pipe)
      }
      // Running scroll under the top rail.
      for (const v of [-0.25, 0.25]) {
        const m = u + v * each,
          half = each * 0.17
        strip(
          k,
          [
            [m - half, h - 0.15],
            [m + half - 0.03, h - 0.07],
          ],
          [
            [m - half + 0.03, h - 0.13],
            [m + half, h - 0.05],
          ],
          0.006,
          pipe
        )
      }
    }
  }
  k.at(x - w / 2, y, d, 0, () => side(w, 2))
  k.at(x - w / 2, y, 0, -Math.PI / 2, () => side(d, 1))
  k.at(x + w / 2, y, d, Math.PI / 2, () => side(d, 1))
  for (const s of [-1, 1]) k.box(x + (s * w) / 2, y + h / 2, d, 0.045, h + 0.06, 0.045, pipe)
  for (const z of [0.14, 0.34]) k.box(x, y, z, w, 0.025, 0.03, pipe)
}

/** Shallow bow of small panes with crossing Gothic bars in its head. */
function bow(k: Kit, x: number, w: number, [low, high]: Vec2) {
  const deep = 0.26,
    n = 6
  const at = (t: number, y: number, out = 0): P3 => [x + (t - 0.5) * w, y, -0.06 + deep * 4 * t * (1 - t) + out]
  const bar = (a: Vec2, b: Vec2, thick: number) => {
    const [du, dv] = [(b[0] - a[0]) * w, b[1] - a[1]],
      l = Math.hypot(du, dv),
      [px, py] = [(-dv / l) * (thick / 2 / w), (du / l) * (thick / 2)]
    const [p, q, r, s] = [
      at(a[0] - px, a[1] - py, 0.012),
      at(b[0] - px, b[1] - py, 0.012),
      at(b[0] + px, b[1] + py, 0.012),
      at(a[0] + px, a[1] + py, 0.012),
    ]
    k.tri(p, q, r, white)
    k.tri(p, r, s, white)
  }
  const spring = high - 0.72
  for (let i = 0; i < n; i++) {
    const [a, b] = [i / n, (i + 1) / n]
    const [p, q, r, s] = [at(a, low), at(b, low), at(b, high), at(a, high)]
    k.tri(p, q, r, 'glass:#5a666a')
    k.tri(p, r, s, 'glass:#5a666a')
    for (let j = 1; j < 5; j++)
      bar([a, low + (j * (spring - low)) / 4.5], [b, low + (j * (spring - low)) / 4.5], 0.024)
    if (i) bar([a, low], [a, spring], 0.026)
    // White panel below and head above.
    for (const [from, to] of [
      [-0.15, low],
      [high, high + 0.12],
    ]) {
      k.tri(at(a, from, 0.02), at(b, from, 0.02), at(b, to, 0.02), paint)
      k.tri(at(a, from, 0.02), at(b, to, 0.02), at(a, to, 0.02), paint)
    }
  }
  k.box(x, low, 0.02, w, 0.06, 0.42, paint)
  // Each bar springs both ways and meets the second one along.
  for (let i = 0; i <= n; i++)
    for (const s of [-1, 1]) {
      const point = (f: number): Vec2 => [
        (i + s * 2 * (1 - Math.cos((f * Math.PI) / 2))) / n,
        spring + 0.7 * Math.sin((f * Math.PI) / 2),
      ]
      for (let j = 0; j < 4; j++) {
        const [a, b] = [point(j / 4), point((j + 1) / 4)]
        if (Math.min(a[0], b[0]) >= -0.001 && Math.max(a[0], b[0]) <= 1.001) bar(a, b, 0.024)
      }
    }
  for (const t of [0, 1]) k.box(x + (t - 0.5) * w, (low + high) / 2, -0.03, 0.07, high - low, 0.12, paint)
}

/** Nos 26 and 27 with their balconies, and the lower No 25 with a Gothic shopfront. */
function southHouses(k: Kit, site: Feature) {
  const brick = 'stock:#b3b1a8',
    arch = 'stock:#dccfae',
    [a, b, back] = [4.45, 24.75, -9.9],
    bays = Array.from({ length: 6 }, (_, i) => a + 1.69 + i * 3.383)
  fronted(k, site, 5, (ring) => {
    const end = ring[0][0]
    const arches = [0, 2, 4].map((i) =>
        archway(bays[i], 1.15, i === 2 ? 0.75 : 0.2, 2.9, i === 2 ? 0.14 : 0.3)
      ),
      low = [1, 3, 5].map((i) => hole(bays[i], 1.2, 1.1, 3.4)),
      tall = bays.map((x) => hole(x, 1.2, 4.42, 6.9)),
      high = bays.map((x) => hole(x, 1.1, 7.75, 9.15))
    wall(k, [a, b], [-0.45, 10.3], brick, [...arches.map((o) => o.hole), ...low, ...tall, ...high], '#d6cfbd')
    arches.forEach((o, i) => o.draw(k, brick, arch, i === 1 ? undefined : i ? '#3a2c24' : '#2a3134'))
    const { x, w, sill, head: crown } = arches[1].hole
    sash(k, { x, w: w - 0.1, sill, head: crown - w / 2, depth: 0.13 }, { across: 3, up: 2, sill: '#e6e2d8' })
    for (const i of [0, 2]) k.box(arches[i].hole.x, 0, 0.16, 1.4, 0.4, 0.6, stone)
    windows(k, low, arch, { up: 2, sill: '#e6e2d8' }, 0.32)
    windows(k, high, arch, { sill: '#e0dbcf' }, 0.26)
    for (const o of tall) {
      sash(k, o, { across: 4, sill: '' })
      k.box(o.x, 5.5, -0.06, 0.11, 2.1, 0.07, white)
      k.box(o.x, 6.36, -0.06, 1.1, 0.09, 0.08, white)
      head(k, o, 0.32, arch)
      balcony(k, o.x, 4.4)
    }
    band(k, [a, b], [4.12, 4.38], 0.05, stone)
    band(k, [a, b], [9.5, 9.62], 0.08, stone)
    band(k, [a, b], [9.62, 9.78], 0.2, 'stone:#cfc6b4')
    band(k, [a, b], [10.3, 10.38], 0.05, 'stone:#a2967f', 0.32)
    const middle = (a + b) / 2
    for (const x of [a + 0.16, middle - 0.14, middle + 0.16, b - 0.14])
      downpipe(k, x, [-0.25, 9.6], x !== middle + 0.16)
    // Roof behind the parapet, with walls that rise through it at the ends and the middle.
    const [ridge, top, eaves] = [-4.5, 11.85, 9.6]
    deck(
      k,
      [
        [a, 0],
        [b, 0],
        [b, -0.5],
        [a, -0.5],
      ],
      10,
      lead
    )
    plane(
      k,
      [
        [a, 10, -0.5],
        [b, 10, -0.5],
        [b, top, ridge],
        [a, top, ridge],
      ],
      slates
    )
    plane(
      k,
      [
        [a, top, ridge],
        [b, top, ridge],
        [b, eaves, back],
        [a, eaves, back],
      ],
      slates
    )
    k.rod(a, top, ridge, b, top, ridge, 0.09, slates, 6)
    chimney(k, [middle, -2.2], [0.5, 2.6], [10, 12], brick, [buff], 0.55)
    chimney(k, [b - 0.24, -2.6], [0.48, 1.5], [10, 12.4], brick, [])
    face(k, [b, 0], [b, back], (n) => {
      wall(k, [0, n], [2.9, eaves], brick)
      strip(
        k,
        [
          [0, eaves],
          [-ridge, eaves],
          [n, eaves],
        ],
        [
          [0, 10.32],
          [-ridge, top + 0.1],
          [n, eaves + 0.05],
        ],
        0,
        brick
      )
    })
    face(k, [b, back], [a, back], (n) => {
      wall(k, [0, n], [-0.45, eaves], brick)
      for (let i = 0; i < 6; i++) for (const y of [1.2, 4.4, 7.3]) flush(k, 1.7 + i * 3.4, y, 1.05, 1.65)
    })

    // No 25: two floors, then lower and single-storey parts behind.
    const pale = 'stock:#c3c0b4',
      shop = hole(27.45, 4.4, -0.1, 2.98, 0.3),
      two = [26.55, 28.85].map((x) => hole(x, 0.95, 4.5, 5.95))
    wall(k, [b, end], [-0.45, 7.22], pale, [shop, ...two], white)
    for (const o of two) {
      sash(k, o, { sill: '#e0dbcf' })
      head(k, o, 0.34, 'stone:#ddd3ba', { splay: 0.22 })
    }
    band(k, [b, end], [3.98, 4.06], 0.03, pale)
    band(k, [b, end + 0.05], [7.22, 7.3], 0.05, 'stone:#a2967f', 0.3)
    for (const s of [-1, 1]) {
      bow(k, 27.45 + s * 1.36, 1.5, [0.8, 2.78])
      k.box(27.45 + s * 0.56, 1.4, -0.03, 0.16, 3.1, 0.2, paint)
      k.box(27.45 + s * 2.15, 1.4, -0.03, 0.12, 3.1, 0.2, paint)
    }
    leaf(k, 27.45, 0.02, -0.16, 0.95, 2.16, '#6d4c31')
    panel(k, 27.45, 2.52, -0.2, 0.98, 0.6, paint)
    k.box(27.45, 2.28, 0.06, 1.24, 0.09, 0.42, paint)
    k.box(27.45, -0.06, 0.02, 1.1, 0.16, 0.44, 'stone:#bdb29c')
    band(k, [25.15, 29.75], [2.92, 3.08], 0.24, paint)
    band(k, [25.1, 29.8], [3.08, 3.18], 0.34, paint)
    const deep = -6.2,
      flank = mid(ring[0], ring[1], 6.2 / 14.92)
    face(k, ring[0], ring[1], (n) => {
      const light = hole(12.4, 0.75, 1.3, 2.35, 0.1)
      wall(k, [0, 6.2], [-0.45, 7.22], pale)
      wall(k, [6.2, n], [-0.45, 3.1], pale, [light])
      sash(k, light, { across: 2, up: 1 })
      band(k, [-0.05, 6.2], [7.22, 7.3], 0.05, 'stone:#a2967f', 0.3)
      band(k, [6.2, n], [3.1, 3.17], 0.04, 'stone:#a2967f', 0.25)
    })
    face(k, flank, [b, deep], (n) => wall(k, [0, n], [3, 7.22], pale))
    deck(k, [[b, 0], ring[0], flank, [b, deep]], 7)
    for (const i of [1, 2])
      face(k, ring[i], ring[i + 1], (n) => {
        wall(k, [0, n], [-0.45, 3.1], pale)
        for (let x = 1.6; x < n - 1; x += 2.6) flush(k, x, 1, 1.1, 1.4)
        band(k, [0, n], [3.1, 3.17], 0.04, 'stone:#a2967f', 0.25)
      })
    deck(k, [[b, deep], flank, ring[1], ring[2], ring[3], [b, back]], 2.95)
  })
}

/** Railings, planting and a wisteria before Nos 26 to 29, in the frame of their street wall. */
function* frontArea(k: Kit) {
  const [join, line] = [4.45, 1.2]
  const at = (paint: () => void) => k.at(...origin, yawOf(corner, southEnd), paint)
  // Flags from the back of the core pavement to the houses, which stand back
  // further towards the south.
  const course = bearing(corner, southEnd)
  for (let i = 1; i < backs.length; i++) {
    const [p, q, r, t] = [backs[i - 1], backs[i], fronts[i], fronts[i - 1]]
    laid(k, [...spots([p, q], 0.032), ...spots([r, t], 0.004)], york, course)
    // A strip under the joint, where the core pavement curves away by a finger's width.
    laid(k, spots([mid(p, t, -0.08), mid(q, r, -0.08), mid(q, r, 0.04), mid(p, t, 0.04)], 0.01), york, course)
  }
  // The same flags fill the corner in front of the shop door and the wedge
  // that opens beside Nos 1 and 2.
  laid(k, spots(turning, 0.022), york, course)
  laid(k, spots(wedge, 0.05), york, course)
  laid(k, spots(opposite, -0.03), york, course)
  // Tarmac under the joint between the two carriageways.
  laid(k, spots(joint, -0.03), 'asphalt:#bab6ad', course)
  yield
  // From No 28 to No 26, with a gap at each door.
  const runs: Vec2[] = [
    [-6.1, 2.6],
    [join + 0.1, 5.46],
    [6.82, 18.98],
    [20.34, 24.65],
  ]
  for (const [i, run] of runs.entries()) {
    at(() =>
      terrain(k, () => {
        if (i) return railing(k, run, line, 1.2, 0.13)
        const w = run[1] - run[0]
        k.box(run[0] + w / 2, 0.14, line, w, 0.5, 0.24, 'stock:#8f8268')
        k.box(run[0] + w / 2, 0.42, line, w, 0.08, 0.32, 'stone:#a89c86')
        k.at(0, 0.44, 0, 0, () => railing(k, run, line, 0.72, 0.13))
      })
    )
    yield
  }
  at(() =>
    terrain(k, () => {
      // Returns from the railing to the wall on both sides of each door.
      for (const x of [...runs[0], ...runs.slice(1).flat().slice(1, 5)])
        k.at(x, 0, line, Math.PI / 2, () => railing(k, [0.02, line - 0.05], 0, 1.15, 0.14))
      for (let x = 7.6; x < 13; x += 1.4) k.box(x, 0.05, 0.62, 1.42, 0.16, 0.72, 'matte:#4d4336')
    })
  )
  yield
  at(() => {
    for (const [x, size, tint] of [
      [7.7, 0.85, '#56733f'],
      [9.3, 0.7, '#7f8f6c'],
      [11, 0.8, '#4e6a3a'],
      [12.8, 0.7, '#66804a'],
    ] as const)
      shrub(k, x, 0.62, size, tint)
    rigid(k, k.ground(8, 0.3), () => {
      const wood = 'matte:#6b5a45'
      k.rod(8.1, -0.1, 0.3, 8, 2.2, 0.1, 0.05, wood, 6)
      k.rod(8, 2.2, 0.1, 6.2, 3.75, 0.1, 0.03, wood, 5)
      k.rod(8, 2.2, 0.1, 10.6, 3.85, 0.1, 0.03, wood, 5)
      // Leaves crowd along the two arms, thin out at their tips and hang by the trunk.
      for (let i = 0; i < 34; i++) {
        const t = (i % 17) / 16,
          left = i < 14,
          stray = Math.sin(i * 12.9) * 0.22
        const [x, y] = left ? [8 - 2 * t, 2.3 + 1.45 * t] : [8 + 2.9 * t, 2.35 + 1.55 * t]
        spray(k, x + stray, y + 0.12 - ((i * 0.37) % 1) * 0.65, 0.07 + (i % 3) * 0.04, 0.2 + (i % 4) * 0.03)
      }
    })
  })
}
/** Ends of the street wall of w134022603, from the join inside No 29 to the forecourt. */
const corner: Vec2 = [199.3, 427.5],
  southEnd: Vec2 = [221.6, 447.9],
  origin = [corner[0], 0, corner[1]] as const
const york = 'flags:#e2d4be'
const turning: Vec2[] = [
    [186.18, 418.73],
    [189.95, 416.46],
    [190.25, 417.96],
    [190.1, 419.05],
    [188.63, 418.81],
    [190.36, 420.62],
    [188.97, 421.65],
  ],
  wedge: Vec2[] = [
    [190.25, 417.96],
    [189.7, 418.2],
    [200.61, 411.61],
    [201.2, 412.3],
  ],
  opposite: Vec2[] = [
    [180.95, 413.2],
    [181.6, 412.6],
    [188, 408.6],
    [189, 410.4],
    [186.6, 416.2],
    [183.7, 416.3],
  ],
  joint: Vec2[] = [
    [181.5, 420.1],
    [184.5, 419.2],
    [187.6, 419.2],
    [188.7, 417],
    [184.6, 415.4],
  ]
/** Matching points along the back of the core pavement and the walls. */
const steps = [0, 1, 2, 3, 4, 5, 6].map((i) => i / 6),
  backs: Vec2[] = [...steps.map((t) => mid([188.63, 418.81], [219.1, 450.6], t)), [220.2, 451.8]],
  fronts: Vec2[] = [...steps.map((t) => mid([190.1, 419.05], southEnd, t)), [223.12, 449.5]]

/** Nos 35 and 36: three bays of gault with paired doors. */
function doubleHouse(k: Kit, site: Feature) {
  const brick = 'stock:#b8b3a5',
    pale = 'stock:#ded0a6'
  fronted(k, site, 5, (ring) => {
    const w = ring[0][0],
      bays = [2.44, 5.49, 8.52]
    const doors = [3.99, 5.5].map((x) => archway(x, 1, 0.06, 2.32, 0.16)),
      ground = hole(8.52, 1.3, 0.82, 3.09),
      first = bays.map((x) => hole(x, 1.3, 4.14, 6.3)),
      second = bays.map((x) => hole(x, 1.32, 7.87, 9.32)),
      shop = hole(1.885, 2.16, 0.62, 3.02, 0.1)
    wall(
      k,
      [0, w],
      [-0.35, 10.2],
      brick,
      [...doors.map((d) => d.hole), ground, ...first, ...second, shop],
      '#cfc6b0'
    )
    for (const [x, wide] of [
      [3.33, 0.32],
      [4.745, 0.5],
      [6.2, 0.4],
    ])
      panel(k, x, 1.16, 0.008, wide, 2.2, pale)
    doors.forEach((d) => d.draw(k, brick, 'stock:#a89f8a', navy, '#d9cda8', 0.25))
    for (const [x, wide] of [
      [3.32, 0.34],
      [4.745, 0.5],
      [6.35, 0.7],
    ])
      k.box(x, 2.32, 0.02, wide, 0.15, 0.07, stone)
    windows(k, [ground], gauged, { sill: '#eeebe2' }, 0.32)
    windows(k, first, gauged, { sill: '' }, 0.32)
    windows(k, second, gauged, { sill: stone }, 0.24)
    band(k, [0, w], [4, 4.13], 0.06, stone)
    band(k, [0, w], [9.66, 9.76], 0.06, brick)
    band(k, [-0.03, w + 0.03], [10.2, 10.3], 0.07, 'stone:#a2967f', 0.32)
    // The former shopfront, now two tall sashes.
    for (const x of [1.36, 2.41]) sash(k, hole(x, 0.95, 0.7, 3.02, 0.09), { across: 2, up: 3, sill: '' })
    for (const x of [0.76, 1.885, 3.01]) k.box(x, 1.84, 0.02, x === 1.885 ? 0.14 : 0.24, 2.44, 0.14, paint)
    band(k, [0.7, 3.07], [-0.2, 0.62], 0.07, paint)
    for (const x of [0.74, 3.03]) k.box(x, 0.1, 0.06, 0.3, 0.7, 0.14, paint)
    band(k, [0.6, 3.17], [3.02, 3.42], 0.09, paint)
    band(k, [0.5, 3.27], [3.42, 3.58], 0.22, paint)
    // White boundary stone of two parishes.
    k.box(6.55, 0.14, 0.1, 0.34, 0.44, 0.22, '#eceae3')
    panel(k, 6.55, 0.12, 0.214, 0.18, 0.24, '#3b3c3b')
    downpipe(k, 0.1, [4.2, 9.6], false)

    // Low roof with its ridge along the street, between two gables with stacks.
    const [ridge, top, back, low] = [-2.9, 10.85, -6, 9.2]
    deck(
      k,
      [
        [0, 0],
        [w, 0],
        [w, -0.5],
        [0, -0.5],
      ],
      9.95,
      lead
    )
    plane(
      k,
      [
        [-0.1, 9.95, -0.5],
        [w, 9.95, -0.5],
        [w + 0.18, top, ridge],
        [-0.3, top, ridge],
      ],
      slates
    )
    plane(
      k,
      [
        [-0.3, top, ridge],
        [w + 0.18, top, ridge],
        [w + 0.37, low, back],
        [-0.7, low, back],
      ],
      slates
    )
    const left = ring[4],
      right = mid(ring[0], ring[1], 6 / 6.48)
    face(k, left, ring[5], (n) => {
      wall(k, [0, n], [-0.35, 9.2], brick)
      strip(
        k,
        [
          [1, 9.2],
          [n + ridge, 9.2],
          [n, 9.2],
        ],
        [
          [1, 9.2],
          [n + ridge, top],
          [n, 10.2],
        ],
        0,
        brick
      )
    })
    face(k, ring[0], right, (n) => {
      wall(k, [0, n], [2.5, 9.2], 'stock:#d8d0b6')
      strip(
        k,
        [
          [0, 9.2],
          [-ridge, 9.2],
          [n, 9.2],
        ],
        [
          [0, 10.2],
          [-ridge, top],
          [n, 9.21],
        ],
        0,
        'stock:#d8d0b6'
      )
    })
    chimney(k, [0.12, ridge], [0.62, 1.4], [9.8, 12], brick, [buff, clay], 0.7)
    chimney(k, [w - 0.2, ridge], [0.62, 1.4], [9.8, 12], brick, [clay, clay, clay], 0.7)

    // Two wings behind, under hipped slates.
    const joint: Vec2 = [6.6, -14.35],
      inner: Vec2 = [6.6, back]
    face(k, right, [-0.7, back], (n) => wall(k, [0, n], [6, 9.25], brick))
    const rears: [Vec2, Vec2, number][] = [
      [right, ring[1], 7.4],
      [ring[1], ring[2], 7.4],
      [ring[2], joint, 7.4],
      [joint, ring[3], 6.2],
      [ring[3], left, 6.2],
    ]
    for (const [p, q, y] of rears)
      face(k, p, q, (n) => {
        wall(k, [0, n], [-0.35, y], brick)
        if (n > 4) for (let x = 1.5; x < n - 1; x += 2.9) for (const sill of [1.1, 4]) flush(k, x, sill, 1, 1.6)
        band(k, [0, n], [y - 0.06, y + 0.04], 0.14, pipe)
      })
    face(k, joint, inner, (n) => wall(k, [0, n], [6, 7.4], brick))
    hipped(
      k,
      [inner, right, ring[2], joint],
      [
        [8.9, back],
        [9.3, -11.3],
      ],
      [7.4, 9.1],
      slates
    )
    hipped(
      k,
      [left, inner, joint, ring[3]],
      [
        [3, back],
        [4.2, -12.2],
      ],
      [6.2, 7.6],
      slates
    )
  })
}

/** Open timber shelter in the yard of Peterhouse. */
function shelter(k: Kit, site: Feature) {
  const timber = 'matte:#4a3f35'
  fronted(k, site, 0, (ring) => {
    const w = ring[1][0],
      d = -ring[2][1]
    for (const i of [1, 2, 3])
      face(k, ring[i], ring[(i + 1) % 4], (n) => {
        k.box(n / 2, 1.35, -0.1, n, 3.1, 0.2, i === 2 ? 'brick:#a06f57' : 'matte:#6b5b4a')
        if (i !== 2) for (let x = 0.3; x < n; x += 0.3) panel(k, x, 1.35, 0.006, 0.02, 3, timber)
      })
    for (let i = 0; i < 5; i++) k.box(0.1 + (i * (w - 0.2)) / 4, 1.35, -0.1, 0.16, 3.1, 0.16, timber)
    k.box(w / 2, 2.78, -0.1, w, 0.26, 0.14, timber)
    k.box(w / 2, 3.02, -d / 2, w + 0.4, 0.22, d + 0.4, timber)
    k.box(w / 2, 3.15, -d / 2, w + 0.3, 0.05, d + 0.3, 'matte:#6a6c6b')
    k.box(w / 2, -0.04, -d / 2, w, 0.12, d, 'stone:#9b958a')
  })
}

const place: Place = {
  paint: frontArea,
  homes: {
    w151554002: pharmacy,
    w182357081: fitz25West,
    w182357077: fitz25East,
    w134121285: cornerHouses,
    w134022603: southHouses,
    w151554019: doubleHouse,
    w151554022: shelter,
  },
}
export default place
