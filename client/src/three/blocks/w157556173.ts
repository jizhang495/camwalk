import type { Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { block, face, onSide, rect } from '../regional/judgeParts'
import { elevation, gableWall, merlons, mix, polygon, prism, step, type Skin } from '../regional/leysParts'
import { courtFront, skin, white } from '../regional/leysPeterhouse'
import { sheet, type P3 } from '../regional/placeParts'
import { near } from './regionalDetails'
import type { BuildingDetail } from './types'

// Gisborne Court, Peterhouse. The western half was widened in the late 1880s.
// https://www.british-history.ac.uk/rchme/cambs/pp156-167
// John Sutton, 29 September 2014, shows both gables above the south windows.
// His 25 October 2015 view resolves the crenellated west end and its flues.
// https://www.geograph.org.uk/photo/4185235
// https://www.geograph.org.uk/photo/4714664
// Mr Ignavy's reverse view, 14 August 2026, shows the open turret crowns.
// https://www.geograph.org.uk/photo/8384474
// The roof survey gives 8.8 / 10.6 m over the range. The old court eaves
// stay lower. The raised parapets and turret tops are photographic estimates.
const eaves = 8.8,
  ridge = 10.6,
  slate = 'slate:#888f98'
const wall = 'stock:#d5ceb5:#978e79:0.86',
  stone = 'portland:#d8cba8',
  flue = 'stock:#b2a78d:#766f5a:0.8'
const outer: Skin = { wall, dress: stone, bars: stone, seed: 2 }
const cap = { wall, cap: stone, pitch: 1.22, high: 0.54 }

/** The twin lights rise above the battlements. Their slate cheeks run back
 * into the shallow slope over the nineteenth-century extension. */
function attic(k: Kit, x: number) {
  const l = x - 1.57,
    r = x + 1.57,
    foot = 10.36,
    peak = 11.72
  elevation(
    k,
    [l, r],
    [7.65, foot],
    [{ at: [x], y: 8.03, h: 1.88, w: 1.34, lights: 2, rise: 0.27, sash: [2, 3] }],
    outer
  )
  face(
    k,
    [
      [l, foot, 0],
      [r, foot, 0],
      [x, peak, 0],
    ],
    wall
  )
  block(k, [x - 0.91, x + 0.91], [9.98, 10.08], [0, 0.13], stone, 'ftu')
  for (const s of [-1, 1]) {
    const q = x + s * 1.57
    const cheek: P3[] = [
      [q, 7.65, 0],
      [q, foot, 0],
      [q, 8.3, -4],
      [q, 7.65, -4],
    ]
    face(k, s < 0 ? cheek : cheek.reverse(), wall)
    const roof: P3[] = [
      [q, foot, 0],
      [x, peak, 0],
      [x, 9.66, -4],
      [q, 8.3, -4],
    ]
    sheet(k, s < 0 ? roof : roof.reverse(), slate)
    k.box(x + s * 0.785, (foot + peak) / 2 + 0.07, -0.06, 2.16, 0.16, 0.29, stone, 0, 0, -s * 0.714)
    block(k, [q - 0.1, q + 0.1], [foot - 0.08, foot + 0.17], [-0.21, 0.09], stone)
  }
}

function south(k: Kit, w: number, base: number) {
  const at = [2.35, 4.95, w - 4.95, w - 2.35]
  elevation(
    k,
    [0, w],
    [base, 7.65],
    [
      { y: 1.05, h: 1.7, w: 1.4, at, lights: 2, rails: [0.6] },
      { y: 4.3, h: 2.2, w: 1.48, at, lights: 2, rise: 0.43, sash: [2, 3] },
    ],
    outer
  )
  for (const x of [3.65, w - 3.65]) {
    attic(k, x)
    for (const u of [x - 1.3, x + 1.3])
      for (const s of [-1, 1]) {
        block(k, [u + s * 0.91 - 0.04, u + s * 0.91 + 0.04], [6.03, 6.27], [0, 0.12], stone)
      }
  }
  for (const [l, r] of [
    [0, 2.08],
    [5.22, w - 5.22],
    [w - 2.08, w],
  ]) {
    block(k, [l, r], [7.65, eaves], [-0.31, 0], wall, 'fb')
    merlons(k, [l, r], eaves, cap)
  }
  k.cyl(1.17, 3.89, 0.142, 0.058, 0.058, 7.78, 'enamel:#34352f', 6)
  k.cyl(1.17, 7.79, 0.142, 0.153, 0.068, 0.25, 'enamel:#34352f', 8)
}

/** Octagonal flue with stone collars and an open crenellated crown. */
function turret(k: Kit, [x, z]: Vec2, base: number, top: number, radius: number) {
  const ring = polygon(x, z, radius)
  const crown = top - 0.44
  prism(k, ring, [base, crown], base > eaves ? flue : wall, '#36312a')
  for (const y of [3.89, 7.78, top - 1.18]) {
    if (y <= base) continue
    prism(k, polygon(x, z, radius + 0.04), [y - 0.055, y], '#605748')
    prism(k, polygon(x, z, radius + 0.055), [y, y + 0.11], stone, stone)
  }
  ring.forEach((p, i) =>
    onSide(k, p, ring[(i + 1) % 8], (w) => {
      block(k, [w * 0.23, w * 0.77], [crown, top], [-0.115, 0], flue, 'flrtb')
    })
  )
}

function fenEnd(k: Kit, w: number, base: number) {
  rect(k, 0, w, base, eaves, 0, wall)
  // The stepped screen rises across the old ridge, with paired flues above it.
  for (const [l, r, y] of [
    [0, 1.3, eaves],
    [1.3, 2.55, 10.04],
    [2.55, 3.85, 10.93],
    [3.85, 6.85, 11.79],
    [6.85, 8.15, 10.84],
    [8.15, w, 9.94],
  ]) {
    if (y > eaves) block(k, [l, r], [eaves, y], [-0.32, 0], wall, 'flrb')
    merlons(k, [l, r], y, cap)
  }
  for (const x of [5.18, 6.01]) turret(k, [x, -0.37], 11.52, 14.38, 0.43)
}

export default {
  id: 'w157556173',
  name: 'Gisborne Court south range, Peterhouse',
  partOf: 'w157556168',
  view: [19.7, 411.6, 15.8, 402.4, 4.5],
  wall: white,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 12 || !near(p[0], 9.9, 404.9)) return false
    const level = foundationLevel(site)
    const base = (a: Vec2, b: Vec2) => (k.scope === 'building' ? -0.12 : wallProfile(a, b, level, -0.12).base)
    courtFront(k, p[4], p[11], true, ridge, 4.1)
    const at = [1.7, 4.8, 7.9, 11]
    onSide(k, p[2], p[3], (w) =>
      elevation(
        k,
        [0, w],
        [base(p[2], p[3]), 7.1],
        [
          { y: 1.05, h: 1.6, w: 1.25, at, lights: 2 },
          { y: 4.25, h: 1.9, w: 1.25, at, lights: 2, rise: 0.5 },
        ],
        skin
      )
    )
    // Gable over the lower building on the east
    onSide(k, p[3], p[4], (w) => gableWall(k, w, [3.5, 7.1], ridge, [], skin))
    for (const i of [11, 0, 1]) {
      const a = p[i],
        b = p[(i + 1) % p.length]
      onSide(k, a, b, (w) => {
        if (i === 11) fenEnd(k, w, base(a, b))
        else if (i === 0) south(k, w, base(a, b))
        else {
          rect(k, 0, w, base(a, b), eaves, 0, wall)
          merlons(k, [0, w], eaves, cap)
        }
        for (const y of [3.89, 7.78]) block(k, [0, w], [y, y + 0.11], [0, 0.09], stone, 'ftu')
      })
    }
    // The turret at the court corner already has its shaft on the north elevation.
    turret(k, step(p[11], p[4], 0.35), 10.82, 12.2, 0.4)
    // Keep the west shaft inside the corner's existing clearance to the drive.
    turret(k, step(p[0], p[1], 0.56), base(p[0], p[1]), 12.5, 0.5)
    turret(k, step(p[1], p[0], 0.23), base(p[0], p[1]), 12.5, 0.5)

    // The slate rises visibly behind the southern battlements. Its break
    // and the concealed flat between the two crests are estimates.
    const west = step(p[11], p[0], 4.1),
      east = mix(p[3], p[4], 0.5)
    const join = step(west, east, Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]))
    const atY = ([x, z]: Vec2, y: number): P3 => [x, y, z]
    const left = atY(west, ridge),
      middle = atY(join, ridge),
      right = atY(east, ridge)
    sheet(k, [atY(p[4], 7.1), atY(p[11], 7.1), left, right], slate)
    sheet(k, [atY(p[2], 7.1), atY(p[3], 7.1), right, middle], slate)
    const front = atY(step(p[0], p[11], 2.34), ridge),
      back = atY(step(p[1], p[2], 2.34), ridge)
    sheet(k, [atY(step(p[0], p[11], 0.29), 8.36), atY(step(p[1], p[2], 0.29), 8.36), back, front], slate)
    face(k, [front, back, middle, left], 'metal:#888782')
    k.rod(...front, ...back, 0.06, slate, 5)
    // The eastern steps climb to the existing chimney on the old ridge.
    onSide(k, p[2], join, (w) => {
      for (const [l, r, y] of [
        [0, 0.91, 10.79],
        [0.91, 1.8, 11.45],
        [1.8, w, 12.18],
      ]) {
        block(k, [l, r], [7.1, y], [-0.31, 0], wall, 'flrb')
        block(k, [l - 0.025, r + 0.025], [y, y + 0.13], [-0.35, 0.04], stone, 'flrtb')
      }
    })
    k.rod(...left, ...right, 0.09, slate, 6)
    return true
  },
} satisfies BuildingDetail
