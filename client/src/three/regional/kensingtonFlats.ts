import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import type { Hole } from './homeFronts'
import { toLocal } from './homePlan'
import { bar, framed, onPlot, opening, wall, type Plot } from './millRoadWork'
import { sheet } from './placeParts'

// Kensington Court, Quainton Close, D07 B423 w169995325.
// https://www.onthemarket.com/details/11569813/ (Carter Jonas, undated)
// The blocks have shallow inward slopes on the 11 December 2019 EA scan.
// Only the west elevation is clear. The garden side repeats its pattern.
const brick = coat('brick:#ad8875:#a68e7d:0.48')
const white = 'enamel:#e2e3e0'
const cream = 'enamel:#d2d1c9'
const coping = 'metal:#414345'
const high = 9.904,
  soffit = 8.805,
  low = 8.574

// White opaque panels between successive lights divide the two outer bays.
// They are slightly behind the mullions and continuous across all three lights.
function outer(k: Kit, h: Hole) {
  framed(k, h, {
    paint: white,
    lights: [0.27, 0.43, 0.3],
    bar: 0.081,
    bars: [0.888, 2.26, 3.508, 4.914, 6.128, 7.53],
    sill: cream,
    glass: 'glass:#99a9b2',
  })
  for (const y of [2.286, 4.94, 7.555]) {
    const height = y > 7 ? 0.219 : 1.137
    k.box(h.x, h.low + y + height / 2, -0.084, h.w - 0.134, height, 0.041, cream)
    for (const f of [-0.23, 0.2])
      k.box(h.x + h.w * f, h.low + y + height / 2, -0.048, 0.038, height, 0.043, white)
  }
}

function frontage(plot: Plot, p: Vec2, q: Vec2, west: boolean) {
  const { k } = plot
  const tall = [2.09, 20.168].map((x) => opening(x, 3.274, 0.067, 7.903, 0.129))
  const rooms: Hole[] = []
  const timber = [6.486, 15.58]
  for (let i = 0; i < 3; i++) {
    const y = i * 2.581
    for (const x of timber) rooms.push(opening(x, 2.124, 1.048 + y, 2.234 + y, 0.109))
    for (const x of [8.873, 10.141, 11.902, 13.18]) rooms.push(opening(x, 0.949, 1.149 + y, 2.242 + y, 0.101))
  }
  wall(plot, {
    p,
    q,
    tops: soffit,
    paint: brick,
    holes: [...rooms, ...tall],
    dress: (w) => {
      for (const h of tall) outer(k, h)
      for (const h of rooms) {
        const wide = h.w > 1.5
        framed(k, h, {
          paint: white,
          bar: 0.058,
          lights: wide ? [1, 1.7, 1] : [1],
          bars: wide ? [[], [0.848], []] : [],
          sill: cream,
          seed: Math.round(h.x * 5 + h.low),
          glass: h.low > 4 ? 'glass:#93a9be' : undefined,
        })
        // The second small hopper in the middle row stands open at the foot.
        if (west && h.x === 10.141 && h.low > 3 && h.low < 5) {
          k.box(h.x, h.low + 0.55, 0.051, 0.903, 1.064, 0.067, white, -0.26)
          k.box(h.x, h.low + 0.564, 0.095, 0.798, 0.971, 0.021, 'glass:#658293', -0.26)
        }
      }
      for (const x of timber) {
        for (const y of [2.25, 4.831, 7.412]) {
          const height = 1.344
          k.box(x, y + height / 2, 0.015, 2.148, height, 0.041, '#896f5c')
          for (let i = 1; i < 10; i++) k.box(x, y + (i * height) / 10, 0.042, 2.148, 0.019, 0.022, '#473c32')
        }
      }
      // Service cabinets are outside the masonry and raised off the soil.
      if (west)
        for (const x of [5.033, 5.676, 16.694, 17.337, 17.98]) {
          k.box(x, 0.583, 0.112, 0.628, 0.533, 0.229, 'metal:#898681')
          k.box(x, 0.589, 0.232, 0.56, 0.451, 0.024, 'metal:#d1cec3')
          k.box(x + 0.212, 0.58, 0.248, 0.039, 0.04, 0.018, coping)
        }
      // White horizontal boarding, narrow dark capping and a visible underside.
      k.box(w / 2, (high + soffit) / 2, 0.102, w + 0.099, high - soffit, 0.297, white)
      k.box(w / 2, soffit - 0.033, 0.217, w + 0.079, 0.068, 0.492, '#b7ad9e')
      for (let i = 1; i < 6; i++) k.box(w / 2, soffit + i * 0.182, 0.253, w + 0.087, 0.014, 0.012, '#acaeac')
      k.box(w / 2, high + 0.019, 0.113, w + 0.147, 0.074, 0.373, coping)
    },
  })
}

// The stair link is set well back between the two parallel wings.
function returns(plot: Plot, p: Vec2, q: Vec2, lobby = false) {
  const { k } = plot
  const w = Math.hypot(q[0] - p[0], q[1] - p[1])
  const windows: Hole[] = []
  for (let i = 0; i < 3; i++) {
    if (lobby) windows.push(opening(w / 2, 2.268, i * 2.581 + (i ? 0.579 : 0.084), 2.284 + i * 2.581, 0.134))
    else
      for (const x of [w * 0.239, w * 0.745])
        windows.push(opening(x, 1.573, 0.921 + i * 2.581, 2.242 + i * 2.581, 0.115))
  }
  wall(plot, {
    p,
    q,
    tops: low,
    paint: brick,
    holes: windows,
    dress: () => {
      for (const h of windows) {
        const door = lobby && h.low < 0.5
        framed(k, h, {
          paint: white,
          lights: lobby ? [0.268, 0.464, 0.268] : [0.42, 0.58],
          bars: door ? [0.788] : [],
          bar: 0.066,
          sill: door ? undefined : cream,
          seed: Math.round(h.x + h.low * 6),
        })
        if (door) k.box(h.x - 0.413, 1.183, 0.041, 0.039, 0.479, 0.171, coping)
      }
    },
  })
  bar(k, [p, low], [q, low], 0.196, 0.134, coping)
}

export function kensingtonFlats(k: Kit, site: Feature) {
  onPlot(k, site, site.points[11], site.points[0], (plot) => {
    const p = site.points.map((pt) => toLocal(plot.frame, pt))
    for (const [l, r, a, b] of [
      [11, 0, 1, 10],
      [5, 6, 7, 4],
    ]) {
      frontage(plot, p[l], p[r], l === 11)
      for (const [i, j, from, to] of [
        [r, a, high, low],
        [b, l, low, high],
      ]) {
        const w = Math.hypot(p[j][0] - p[i][0], p[j][1] - p[i][1])
        wall(plot, {
          p: p[i],
          q: p[j],
          paint: brick,
          tops: [
            [0, from],
            [w, to],
          ],
        })
        bar(k, [p[i], from], [p[j], to], 0.116, 0.098, coping)
      }
      sheet(
        k,
        [
          [p[l][0], high, -p[l][1]],
          [p[r][0], high, -p[r][1]],
          [p[a][0], low, -p[a][1]],
          [p[b][0], low, -p[b][1]],
        ],
        '#62605a'
      )
    }
    for (const i of [1, 2, 3, 7, 8, 9]) returns(plot, p[i], p[i + 1], i === 2 || i === 8)
    sheet(
      k,
      [9, 2, 3, 8].map((i): [number, number, number] => [p[i][0], low, -p[i][1]]),
      '#535659'
    )
  })
}
