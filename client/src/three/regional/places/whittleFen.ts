import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { alongRun, wallRun } from '../bandedWall'
import { coat, panel } from '../homeFinish'
import { block, face, onSide, rect, sweep } from '../judgeParts'
import { ivy } from '../maltingLaneParts'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { benchPoint, bin, line, seat, yaw } from './plans/whittleFen'

// John Sutton's 2014 and 2015 views and Mr Ignavy's winter view of 2017
// distinguish the flat stone cap below Whittle from older pitched coping.
// https://www.geograph.org.uk/photo/4185235
// https://www.geograph.org.uk/photo/4714664
// https://www.geograph.org.uk/photo/6482686
const field = 'stock:#f6e4c6:#b9aa8c:0.92',
  garden = 'stock:#e4bd8d:#b59f7c',
  coping = ['stone:#afbcdc', 'stone:#94a3c5', 'stone:#bfcdf3', 'stone:#adb8d7']

/** A few darker fired headers and stretchers, on the stock texture's 26 courses per 2 m. */
function mixedBricks(k: Kit, w: number, top: number, older: boolean, herbal: boolean) {
  const random = rng(713 + Math.round(w)),
    fired = ['stock:#c18a66', 'stock:#ce815c', 'stock:#9f8e73', 'stock:#efdcaa']
  for (let row = -10; row < top * 13 - 1; row++) {
    const bottom = row / 13
    for (let pair = random(8) | 0; pair < 3 * w - 1; pair += 3 + (random(older ? 6 : 23) | 0)) {
      const left = (pair + (row % 2 ? 0 : 0.5)) / 3,
        header = random() < 0.55
      // Larger, irregular pale repairs interrupt the stock courses on
      // the Herbal Garden projection in Sutton's September 2014 view.
      if (herbal && row % 3 === 0 && row + 3 < top * 13 && random() < 0.36) {
        rect(
          k,
          left + 0.007,
          Math.min(w, left + 0.23 + random(0.26)),
          bottom + 0.006,
          bottom + (random() < 0.65 ? 0.146 : 0.22),
          0.247,
          random() < 0.5 ? 'stone:#d0dcdf' : 'stone:#a4abbd'
        )
        continue
      }
      rect(
        k,
        left + (header ? 2 / 9 : 0) + 0.009,
        left + (header ? 1 / 3 : 2 / 9) - 0.009,
        bottom + 0.008,
        bottom + 0.069,
        0.237,
        fired[random(fired.length) | 0]
      )
    }
  }
}

/** Individual weathered stones sloping back from a projecting lip. */
function saddle(k: Kit, start: number, w: number, top: number, herbal: boolean) {
  const n = Math.ceil(w / (herbal ? 0.35 : 0.46)),
    crest = top + (herbal ? 0.88 : 0.43),
    random = rng(Math.round(193 * w))
  const profile: Vec2[] = [
    [0.23, top],
    [0.287, top],
    [0.287, top + 0.055],
    [0.06, crest],
    [-0.06, crest],
    [-0.287, top + 0.055],
    [-0.287, top],
    [-0.23, top],
  ]
  let left = start
  for (let j = 1; j <= n; j++) {
    const end = j === n ? w : (w * j) / n + random(0.14) - 0.07
    const stone = coping[random(coping.length) | 0]
    // Break the long slope at the narrow bedding joints. Use the shared
    // aggregate grain on the worn faces among the smoother stones.
    sweep(k, left, end, profile.slice(0, 3), stone)
    sweep(k, left, end, profile.slice(3), stone)
    const front = profile.slice(2, 4)
    sweep(k, left, left + 0.015, front, 'stone:#556681')
    sweep(k, left + 0.015, end, front, random() < 0.4 ? 'aggregate:#c0c7ce' : stone)
    left = end
  }
  for (const u of [start, w]) {
    const end = profile.slice(1, -1).map(([z, y]): [number, number, number] => [u, y, z])
    face(k, u === w ? end.reverse() : end, coping[0])
  }
}

function boundary(k: Kit, i: number) {
  // The coping runs level while the meadow rises by about 80 cm. Use
  // one rigid datum at the south-west corner of the Whittle Building.
  rigid(k, k.ground(...line[1]), () =>
    onSide(k, line[i], line[i + 1], (w) => {
      const top = [2.1, 2.14, 2.64, 2.73, 2.05, 2.05][i],
        herbal = i >= 4,
        start = herbal ? -0.235 : 0,
        foot = herbal ? -1.25 : i ? -0.42 : -1.05,
        tint = i ? garden : field
      block(k, [start, w], [foot, top], [-0.23, 0.23], tint, 'blr')
      panel(
        k,
        start,
        w,
        foot,
        top,
        0.23,
        coat(herbal ? 'gault:#797261:#918874:0.76' : i ? 'gault:#9d784b:#bcac85:1' : 'gault:#b69d69:#d2bf98:1'),
        0,
        0.63,
        1.08
      )
      mixedBricks(k, w, top, i > 0, herbal)
      if (i) {
        saddle(k, start, w, top, herbal)
        if (i === 1) {
          // The lower pitch meets a set-back parapet opposite the side arch.
          // Mr Ignavy, 14 August 2026, https://www.geograph.org.uk/photo/8384474
          block(k, [0, w], [top, top + 0.56], [-0.22, 0.045], garden, 'fblr')
          block(k, [0, w], [top + 0.56, top + 0.71], [-0.26, 0.08], coping[1], 'fblrt')
        }
        return
      }
      // Pale flat cap and the battered buttress visible towards Granta Place.
      block(k, [0, w], [top, top + 0.055], [-0.26, 0.26], 'stone:#af9983', 'fblrtu')
      block(k, [0, w], [top + 0.055, top + 0.21], [-0.28, 0.28], 'portland:#e2d6ba', 'fblrt')
      const slope = [
        [0.64, foot],
        [0.27, top],
        [0.23, top],
        [0.23, foot],
      ] as Vec2[]
      sweep(k, 12.15, 12.8, slope, field)
      for (const u of [12.15, 12.8]) {
        const side = slope.map(([z, y]): [number, number, number] => [u, y, z])
        face(k, u > 12.15 ? side.reverse() : side, field)
      }
    })
  )
}

/** Two broad green boards and curved iron arms, facing the public footpath. */
function furniture(k: Kit) {
  const paint = 'enamel:#355944'
  // Scuffed earth between the legs and where feet rest on the grass.
  pave(
    k,
    [
      benchPoint(-0.83, 0.22),
      benchPoint(-0.58, 0.02),
      benchPoint(0, 0.12),
      benchPoint(0.5, -0.09),
      benchPoint(0.78, 0.14),
      benchPoint(0.65, 0.39),
      benchPoint(0.23, 0.42),
      benchPoint(-0.14, 0.37),
      benchPoint(-0.42, 0.48),
    ],
    -0.032,
    'aggregate:#66583d'
  )
  rigid(k, k.ground(...seat), () =>
    k.at(seat[0], 0, seat[1], yaw, () => {
      for (const x of [-0.8, 0.8]) {
        const end = [
          [0.18, -0.11],
          [0.23, 0.41],
          [0.29, 0.5],
          [0.25, 0.56],
          [0.16, 0.59],
          [-0.24, 0.59],
        ]
        for (let i = 1; i < end.length; i++) {
          const [z, y] = end[i - 1],
            [q, h] = end[i]
          k.rod(x, y, z, x, h, q, 0.022, paint, 6)
        }
        k.rod(x, -0.11, -0.11, x, 0.78, -0.29, 0.024, paint, 6)
        k.box(x, 0.365, 0, 0.04, 0.042, 0.48, paint)
      }
      k.rod(0, 0.37, -0.2, 0, 0.76, -0.28, 0.021, paint, 6)
      for (const side of [-1, 1]) k.box(0, 0.4, side * 0.11, 1.78, 0.04, 0.205, '#43694c')
      k.box(0, 0.722, -0.239, 1.78, 0.135, 0.045, '#4c7257', -0.18)
    })
  )
  terrain(k, () =>
    k.at(bin[0], 0, bin[1], 0, () => {
      k.cyl(0, 0.16, 0, 0.285, 0.285, 0.42, 'metal:#464539', 14)
      for (let i = 0; i < 14; i++) {
        const a = (i * Math.PI) / 7
        k.box(
          0.29 * Math.sin(a),
          0.175,
          0.29 * Math.cos(a),
          0.108,
          0.48,
          0.032,
          i % 3 ? '#877355' : '#67583e',
          0,
          a
        )
      }
    })
  )
}

/** The ivy covered the corner in 2015 but was cut back by August 2026. */
function climber(k: Kit) {
  const [x, z] = line[2]
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, -0.72, () => {
      k.at(0, 0, 0.25, 0, () => ivy(k, [-0.83, 1.35], [-0.06, 1.55], { seed: 113, per: 42, size: 0.39 }))
    })
  )
}

// The public path w143724083 remains the standard ribbon. Keep its 1.64 m
// walking strip clear. Short fine grass follows the edge more closely than
// the taller, scattered stems further out in the meadow.
function* verge(k: Kit, a: Vec2, b: Vec2) {
  const random = rng(Math.round(73 * a[1])),
    run = wallRun([a, b])
  for (let s = 0; s < run.length; s += 4) {
    const span = Math.min(4, run.length - s)
    absolute(k, () => {
      for (let i = 0; i < 13 * span; i++) {
        const far = i % 4 < 2,
          d = far ? 1.15 + random(1.72) : 0.96 + random(0.25),
          [x, z] = alongRun(run, s + random(span), i % 2 ? d : -d)
        clump(
          k,
          [x, k.ground(x, z) - 0.085, z],
          0.115 + random(far ? 0.085 : 0.045),
          0.072 + random(0.075),
          i % 3 ? '#658539' : '#738c42',
          { seed: i, cards: 2, light: 1.08, spikes: far && i % 3 === 0 }
        )
      }
    })
    yield
  }
}

// The mown grass blends back into the meadow between the paved and unpaved
// paths. Terrain triangles have one tint each, so stagger their edges.
function meadow(k: Kit) {
  let edge: Vec2[] = [line[5], [11.3, 434.3], [5, 433.1], [-3.1, 434.4], [-10.9, 434.8]]
  pave(k, [...line.slice(0, 5), ...edge, [-16.7, 423.8], [-21.8, 408], [-30.8, 389.8]], -0.042, 'grass:#70a33a')
  const random = rng(412)
  for (const tint of ['#77a53f', '#7da644', '#84a849', '#8aa94e', '#90aa52', '#96ab55']) {
    const next: Vec2[] = edge.map(([x, z], j) => {
      if (j === 0) return [x + (line[6][0] - line[5][0]) / 6, z + (line[6][1] - line[5][1]) / 6]
      if (j === edge.length - 1) return [x + 0.73, z + 1.4]
      return [x + 0.88, z + 1.04 + random(0.8)]
    })
    for (let j = 0; j < edge.length - 1; j++)
      pave(k, [edge[j], edge[j + 1], next[j + 1], next[j]], -0.042, 'grass:' + tint)
    edge = next
  }
}

function* paint(k: Kit) {
  for (let i = 0; i < line.length - 1; i++) {
    boundary(k, i)
    yield
  }
  furniture(k)
  yield
  climber(k)
  yield
  meadow(k)
  yield
  const run = wallRun(line),
    random = rng(233),
    briar = { ...foliage('#4f673b'), core: foliage('#708458').core }
  for (let s = 0; s < run.length - 1; ) {
    const brambles = s > run.starts[5] - 5,
      spacing = brambles ? 1.72 : 2.8
    absolute(k, () => {
      for (let i = 0; i < 10; i++) {
        const [x, z] = alongRun(run, s + random(Math.min(spacing, run.length - s)), 0.32 + random(0.95))
        clump(k, [x, k.ground(x, z) - 0.07, z], 0.15 + random(0.31), 0.39, i % 3 ? '#6c8033' : '#59662f', {
          seed: i,
          cards: 3,
          spikes: i % 5 === 0,
        })
      }
      if (s > run.starts[2] - 2) {
        // Denser brambles wrap the projecting Herbal Garden corner seen from the south.
        const [x, z] = alongRun(run, s, brambles ? 0.9 : 0.58)
        leafyShrub(
          k,
          [x, k.ground(x, z) - 0.08, z],
          brambles ? 2.55 + random(0.45) : 1.95,
          brambles ? 0.94 + random(0.57) : 0.48 + random(0.55),
          brambles ? briar : foliage('#527734'),
          { seed: s, cards: brambles ? 65 : 32, size: brambles ? 0.52 : 0.4 }
        )
      }
    })
    s += spacing
    yield
  }
  // The low, dense growth at the Granta Place end screens the old wall.
  absolute(k, () => {
    for (const [x, z, w, h] of [
      [-28.6, 386.6, 4.7, 3.65],
      [-26.5, 386.2, 3.5, 3.1],
      [-29.55, 385.4, 3.2, 4.2],
    ]) {
      leafyShrub(k, [x, k.ground(x, z) - 0.1, z], w, h, foliage('#3b5e2e'), { seed: w, size: 0.68, cards: 52 })
    }
  })
  yield
  yield* verge(k, [-22.9, 395.7], [-7.6, 410.1])
  yield* verge(k, [-7.6, 410.1], [19.1, 444.45])
}

export default { paint } satisfies Place
