import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { at, elevation, masonry, mix, opening, panel } from './botolphMasonry'
import { both, honey, iron, ketton, pale, pitch, roundLight } from './sidneyCourts'
import type { BuildingDetail } from './types'

const red = 'brick:#c2a99f',
  darker = 'brick:#b19488',
  tile = 'slate:#b48367'
const eave = 9.9,
  ridge = 13.2
const low = 8.544,
  high = 11.034

// The Chapel Court portal belongs to w147456520. Here the 1910–12 chapel
// continues to the south-east, between Mong Hall garden and South Court.
// The oak panelling inside comes well up the wall below the high windows.
function choir(k: Kit, w: number, base: number) {
  const windows = [-5.62, -2.056, 1.502, 5.073].map((x) => opening(x, 1.401, 4.587, 8.026, 0.211))
  masonry(k, w, base, eave, red, windows, '#9f7560')
  for (const o of windows) {
    roundLight(k, o, red, 'stone:#dfc9a9')
    const x = o.x
    panel(k, x, 6.051, -0.175, 0.047, 2.922, iron)
    for (const y of [5.32, 6.127, 6.929]) panel(k, x, y, -0.16, o.w, 0.03, iron)
  }
  // Brick plinth and a slightly recessed course on the otherwise blind
  // lower wall. The last bay returns onto the Old Library's pale masonry.
  k.box(0, (base + 0.423) / 2, 0.029, w, 0.423 - base, 0.157, darker)
  k.box(0, 0.449, 0.062, w, 0.103, 0.149, honey)
  k.box(0, 3.978, 0.025, w, 0.137, 0.137, darker)
  for (const s of both) {
    const x = s * (w / 2 - 0.283)
    k.box(x, (eave + base) / 2, 0.014, 0.568, eave - base, 0.146, darker)
    k.box(x - s * 0.441, 4.861, 0.097, 0.104, 9.969, 0.106, iron)
    k.box(x - s * 0.441, 9.541, 0.097, 0.27, 0.31, 0.18, iron)
  }
  k.box(0, 9.658, 0.033, w, 0.218, 0.231, darker)
  k.box(0, eave, 0.036, w + 0.099, 0.137, 0.321, 'metal:#51433d')
}

function crossGable(k: Kit, w: number, side: number, base: number) {
  const o = opening(-side * 1.138, 1.612, 4.418, 8.105, 0.189)
  masonry(k, w, base, low, red, [o])
  roundLight(k, o, red, darker)
  const x = o.x
  for (const s of both) panel(k, x + s * 0.252, 5.864, -0.132, 0.037, 2.875, iron)
  k.tri([-w / 2, low, 0], [w / 2, low, 0], [0, high, 0], red)
  k.box(0, (base + 0.517) / 2, 0.043, w, 0.517 - base, 0.161, darker)
  k.box(0, 0.568, 0.064, w, 0.103, 0.168, honey)
  k.cyl(0, 9.394, 0.032, 0.557, 0.557, 0.128, darker, 16, Math.PI / 2)
  k.cyl(0, 9.394, 0.108, 0.387, 0.387, 0.043, 'glass:#354151', 16, Math.PI / 2)
  for (const s of both)
    k.box(
      (s * w) / 4,
      (high + low) / 2,
      0.03,
      Math.hypot(w / 2, high - low) + 0.068,
      0.147,
      0.239,
      darker,
      0,
      0,
      -s * Math.atan2(high - low, w / 2)
    )
  if (side < 0) {
    k.box(-w * 0.355, 7.483, 0.024, 1.181, 1.469, 0.144, honey)
    panel(k, -w * 0.355, 7.477, 0.104, 0.942, 1.236, 'leaded:#445362')
    panel(k, -w * 0.355, 7.477, 0.122, 0.081, 1.236, pale)
  }
}

export default {
  id: 'w147456533',
  name: 'Sidney Sussex Chapel, red brick extension',
  view: [241.11, -342.261, 227.217, -331.619, 5.397],
  wall: red,
  roof: tile,
  eaves: eave,
  roofRise: ridge - eave,
  mass(k, site) {
    const p = site.points
    elevation(k, site, p[4], p[0], (w, base) => choir(k, w, base))
    elevation(k, site, p[12], p[11], (w, base) => {
      const o = opening(0.227, 1.328, 4.187, 7.983, 0.176)
      masonry(k, w, base, eave, red, [o])
      roundLight(k, o, red, ketton)
      k.box(0, 0.406, 0.045, w, 0.149, 0.176, honey)
      k.box(0, eave, 0.037, w, 0.159, 0.277, iron)
    })
    for (const [i, j] of [
      [11, 10],
      [8, 7],
    ]) {
      elevation(k, site, p[i], p[j], (w, base) => {
        masonry(k, w, base, low, red)
        k.box(0, 0.568, 0.064, w, 0.103, 0.168, honey)
        k.box(0, low, 0.034, w, 0.116, 0.199, iron)
        k.box(i === 8 ? -w / 2 + 0.18 : w / 2 - 0.18, low / 2, 0.094, 0.105, low, 0.113, iron)
      })
    }
    for (const [i, j] of [
      [7, 6],
      [6, 4],
      [0, 12],
    ])
      elevation(k, site, p[i], p[j], (w, base) => masonry(k, w, base, eave, red))
    const a = mix(p[12], p[0], 0.649),
      b = mix(p[6], p[4], 0.66)
    pitch(k, p[4], p[0], b, a, eave, ridge, tile)
    const start = mix(a, b, 0.248),
      finish = mix(a, b, 0.947)
    pitch(k, p[12], p[11], a, start, eave, ridge, tile)
    pitch(k, p[11], p[7], start, finish, eave, ridge, tile)
    pitch(k, p[7], p[6], finish, b, eave, ridge, tile)
    pitch(k, p[0], p[12], a, a, eave, ridge, red)
    pitch(k, p[6], p[4], b, b, eave, ridge, red)
    k.rod(...at(a, ridge), ...at(b, ridge), 0.105, '#96654f', 8)

    // Two transverse ridges run back into the main pitch. Between them
    // the valley turns down into the narrow passage behind South Court.
    const middle = mix(p[10], p[8], 0.5),
      rear = mix(p[11], p[7], 0.5)
    const crossing = (l: Vec2, r: Vec2, left: Vec2, right: Vec2, s: number) => {
      elevation(k, site, l, r, (w, base) => crossGable(k, w, s, base))
      const front = mix(l, r, 0.5)
      const apex = mix(front, mix(left, right, 0.5), 1.942)
      pitch(k, left, l, apex, front, low, high, tile)
      pitch(k, r, right, front, apex, low, high, tile)
      k.rod(...at(front, high), ...at(apex, high), 0.092, '#976451', 8)
    }
    crossing(p[10], middle, p[11], rear, -1)
    crossing(middle, p[8], rear, p[7], 1)
    elevation(k, site, p[11], p[7], (w) => panel(k, 0, (low + eave) / 2, 0, w, eave - low, red))
    return true
  },
} satisfies BuildingDetail
