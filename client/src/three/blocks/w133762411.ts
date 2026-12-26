import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { at, between, doors, lights, section, sheet, wall } from './kingsSchool'
import type { BuildingDetail } from './types'

// The front room under the green lantern faces the school drive.
// Its glazed side is on the left when seen from the main school.
// https://www.kcs.cambs.sch.uk/wp-content/uploads/2021/03/Kings-College-Cambridge-grounds-map.pdf
const brick = 'brick:#bc704c',
  frame = 'metal:#473f36',
  glass = 'glass:#687c82'
const trim = 'metal:#aca7a0',
  copper = 'metal:#78a094'
const eaves = 6.12,
  deck = 8.06

function practiceRoom(k: Kit, x: number) {
  k.box(x, 3.08, 0.028, 0.97, 4.74, 0.082, frame)
  k.box(x, 3.08, 0.08, 0.824, 1.36, 0.066, '#d79e48')
  for (const y of [1.6, 4.56]) {
    k.box(x, y, 0.075, 0.84, 1.45, 0.051, y < 2 ? 'glass:#384955' : glass)
    k.box(x, y - 0.769, 0.082, 1, 0.099, 0.171, 'stone:#d9c7ae')
  }
}

function lantern(k: Kit, ring: Vec2[]) {
  const [x, z] = [-750.9, 3.18]
  const peak = 8.42
  for (let i = 0; i < 6; i++) {
    const a = at(ring[i], i < 4 ? eaves : deck)
    const j = (i + 1) % 6
    const b = at(ring[j], j < 4 ? eaves : deck)
    k.tri(a, b, [x, peak, z], copper)
    k.rod(...a, ...b, 0.097, copper, 5)
    k.rod(...a, x, peak, z, 0.043, 'metal:#547268', 4)
  }
  // Six-sided louvred vent through the crown of the roof.
  k.cyl(x, 8.66, z, 1.87, 1.87, 1.55, 'metal:#454945', 6, 0, 0.14)
  for (let i = 0; i < 5; i++) k.cyl(x, 8.4 + i * 0.22, z, 1.94, 1.91, 0.092, trim, 6, 0, 0.14)
  k.cyl(x, 9.69, z, 0.036, 2.14, 0.58, copper, 6, 0, 0.14)
}

// Three stepped falls at the back descend from the high north wall.
function northRoof(k: Kit, a: Vec2, b: Vec2, c: Vec2, d: Vec2) {
  let previous = eaves
  for (let i = 0; i < 3; i++) {
    const h = 7.32 + 0.91 * i
    const p = at(between(a, b, i / 3), h),
      q = at(between(a, b, (i + 1) / 3), h)
    const u = at(between(d, c, i / 3), eaves),
      v = at(between(d, c, (i + 1) / 3), eaves)
    sheet(k, p, q, v, u, 'metal:#cac9be')
    sheet(k, [p[0], eaves, p[2]], [q[0], eaves, q[2]], q, p, brick)
    k.tri([p[0], previous, p[2]], p, u, brick, [
      [0, previous],
      [0, h],
      [9, eaves],
    ])
    k.rod(...p, ...q, 0.084, trim, 5)
    k.rod(...p, ...u, 0.081, trim, 5)
    if (i === 2) {
      k.tri([q[0], eaves, q[2]], v, q, brick, [
        [0, eaves],
        [11, eaves],
        [0, h],
      ])
      k.rod(...q, ...v, 0.081, trim, 5)
    }
    previous = h
  }
}

export default {
  id: 'w133762411',
  name: 'King’s College School Assembly Hall and Music Department',
  partOf: 'w1190200322',
  view: [-803.8, -2, -764.84, -1.21, 3.6],
  eaves,
  roofRise: 3.02,
  wall: brick,
  roof: 'plain:#986a50',
  mass(k, site) {
    const [a, b, c, d, e, f, g, h, i, j] = site.points
    site.points.forEach((p, n) =>
      section(k, p, site.points[(n + 1) % 10], (w) => {
        wall(k, w, eaves, brick)
        k.box(w / 2, 0.153, 0.023, w, 0.282, 0.091, 'brick:#965443')
        if (n === 1) {
          lights(k, w / 2, 4.21, w - 0.6, 3.11, 6, 1, frame, glass)
          doors(k, 1.73, 0.021, 2.77, 2.37, frame, frame)
          lights(k, 4.98, 1.36, 3.37, 2.16, 3, 1, frame, glass)
          k.box(w / 2, 2.55, 0.146, w, 0.114, 0.409, trim)
        }
        if (n >= 1 && n <= 4) k.box(0.102, 3.05, 0.058, 0.231, 6.34, 0.24, 'brick:#a65940')
        if (n === 0 || n === 4) {
          for (const x of [w * 0.37, w * 0.65]) practiceRoom(k, x)
        }
        if (n === 5) {
          lights(k, 6.88, 2.16, 0.97, 1.65, 1, 1, frame)
          lights(k, 9.36, 4.3, 0.72, 1.63, 1, 1, frame)
          lights(k, 11.74, 3.3, 1.18, 5.28, 1, 3, frame, glass)
          lights(k, 14.77, 4.01, 1.58, 1.61, 2, 1, frame)
          lights(k, 14.77, 1.47, 0.83, 1.05, 1, 1, frame)
        }
        if (n === 6) {
          for (const x of [2.26, 5.31, 10.01, 13.19, 17.92, 20.78]) {
            lights(k, x, 4.64, 1.88, 1.36, 2, 1, frame, glass)
            if (x !== 10.01) lights(k, x, 1.77, 1.88, 1.59, 2, 1, frame)
          }
          doors(k, 10.01, -0.097, 1.89, 2.34, frame, 'enamel:#696b58')
          for (const t of [1 / 3, 2 / 3]) k.cyl(w * t, 2.98, 0.108, 0.068, 0.068, 6.32, trim, 6)
        }
        if (n === 7 || n === 8) {
          for (const x of [w * 0.3, w * 0.69]) practiceRoom(k, x)
        }
        if (n === 9) {
          practiceRoom(k, 2.12)
          practiceRoom(k, 4.21)
          lights(k, 7.94, 4.48, 3.96, 2.11, 3, 1, frame, glass)
          doors(k, 7.94, 0.012, 2.16, 2.44, frame, 'enamel:#46594b')
          k.box(7.94, 2.66, 0.215, 3.22, 0.154, 0.73, trim)
        }
      })
    )

    const end = between(f, g, 0.619)
    northRoof(k, g, h, i, end)
    // The tiled skirt turns back at the projecting hall. A strip
    // of shallow metal roofing remains behind the lantern.
    const corners = [j, a, b, e, f, end, i]
    const inside: Vec2[] = [
      [-763.47, -5.01],
      [-762.19, 1.65],
      [-758.04, 1.24],
      [-743.43, -0.82],
      [-737.78, -1.81],
      [-738.96, -8.67],
      [-758.04, -6.03],
    ]
    const centre = at([-751, -3.68], deck)
    for (let n = 0; n < 7; n++) {
      const m = (n + 1) % 7
      const u = at(inside[n], deck),
        v = at(inside[m], deck)
      k.tri(u, v, centre, 'metal:#b8b9b5')
      if (n === 2) continue
      const l = at(corners[n], eaves),
        r = at(corners[m], eaves)
      sheet(k, l, r, v, u, n === 5 ? 'metal:#b8b9b5' : 'plain:#986a50')
      k.rod(...l, ...r, 0.094, frame, 5)
    }
    lantern(k, [b, c, d, e, inside[3], inside[2]])
    return true
  },
} satisfies BuildingDetail
