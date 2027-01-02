import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { cycle } from '../madingleyFurniture'
import type { Place } from '../placePainters'
import { alongParts, lampColumn } from '../placeParts'
import { strip, thicket } from '../ruralParts'
import study from '../streets/w27048415'
import { stripe } from '../yardParts'
import { at, axis, end, fringe, join, lamps, timber, yaw } from './plans/longBridge'

// From the east parapet to the foot of the slope. Posts and rails, shared
// path, short separator dashes and inspection covers after JThomas, 2016.
// https://www.geograph.org.uk/photo/4873252
// The second view shows the verge opening out further down the north walk.
// https://www.geograph.org.uk/photo/770835
// Keep the existing map deck. East West Rail shows a proposed replacement.
// https://eastwestrail.co.uk/consultation/consultation-brochure-html
const white = 'marking:#dbd9cf'
const kerb = 'stone:#aaa597'
const ribbon: NonNullable<Place['ribbon']> = (k, _way, i, section) => {
  const { d } = section,
    start = i ? join : 0
  const band = (a: number, b: number, l: number | Vec2, r: number | Vec2, finish: string, y: number) =>
    strip(k, section, l, r, finish, y, (a - start) / d, (b - start) / d)
  const cuts = i ? [join, end - 4.16, end] : [0, 4, 26.45, 45.69, join]
  const north = (s: number) => (s === 4 || s === 26.45 ? -4.38 : -4)
  for (const [j, b] of cuts.slice(1).entries()) {
    const a = cuts[j]
    const edge = (r: number): Vec2 => [north(a) + r, north(b) + r]
    band(a, b, edge(0), 4, study.surface, -0.009)
    band(a, b, edge(-0.159), edge(0), kerb, 0.007)
    band(a, b, edge(0), edge(0.146), 'asphalt:#726e68', -0.004)
    for (const r of [0.224, 0.407]) band(a, b, edge(r), edge(r + 0.078), 'marking:#b8a062', 0)
    if (b < end) {
      band(a, b, 4, 4.17, kerb, 0.007)
      band(a, b, 4.17, 7.07, 'asphalt:#867f73', -0.013)
    }
    // Keep both mapped paths. The unmade strip widens for a short stretch
    // between the north kerb and the edge of the cycle track.
    const here = (s: number) => (s < 45.69 ? north(s) - 0.159 : s < end ? -5.78 : -4.16)
    band(a, b, -8.78, [here(a), here(b)], 'asphalt:#ac9c92', -0.013)
    if (b >= 45.69) band(a, b, [here(a), here(b)], edge(-0.159), 'grass:#9e9e6c', -0.023)
  }
}

function* posts(k: Kit, line: Vec2[], side: number) {
  // Grey horizontal planks on weathered posts. The deeper beam stops
  // before the rail returns to its lighter section halfway down.
  const wood = ['matte:#625d4c', 'matte:#716c57', 'matte:#67644f', 'matte:#7a7563']
  let bay = 0
  yield* alongParts(k, line, 2.13, (w, _j, last) => {
    const colour = wood[(bay * 7 + (bay >> 2)) % 4],
      heavy = bay < 14
    bay++
    const z = side * 0.098
    for (const u of last ? [-w / 2, w / 2] : [-w / 2]) {
      k.box(u, 0.489, 0, 0.136, 1.362, 0.137, colour)
      k.box(u, 1.17, 0, 0.139, 0.018, 0.14, 'matte:#8b8673')
    }
    for (const h of [0.489, 1.016]) {
      k.box(0, h, z, w + 0.007, 0.119, 0.063, colour)
      k.box(-w / 2 + 0.061, h, z + side * 0.035, 0.024, 0.025, 0.016, 'metal:#403f33')
    }
    if (heavy) {
      k.box(0, 0.647, z + side * 0.084, w + 0.008, 0.152, 0.114, 'matte:#686860')
      k.box(0, 0.729, z + side * 0.084, w + 0.008, 0.018, 0.118, 'matte:#777770')
      k.box(0, 0.134, z, w + 0.007, 0.104, 0.063, 'matte:#494638')
    }
  })
}

function* paint(k: Kit) {
  stripe(k, axis, [1.1, end - 4.4], 0, { dash: 3.61, gap: 4.38, finish: white })
  stripe(k, axis, [2.4, 31.55], -5.32, { dash: 0.481, gap: 2.29, wide: 0.063, finish: white, y: 0.002 })
  terrain(k, () => {
    cycle(k, ...at(5.62, -7.16), yaw - Math.PI / 2)
    for (const [s, r, l] of [
      [9.92, -7.36, 0.7],
      [16.36, -7.46, 0.47],
      [45.58, -7.34, 0.85],
      [59.83, -7.32, 0.52],
    ]) {
      const [x, z] = at(s, r)
      k.at(x, 0, z, yaw, () => {
        k.box(0, -0.006, 0, l, 0.016, 0.638, 'metal:#7a756d')
        k.box(0, 0.003, 0, l - 0.032, 0.005, 0.607, 'stone:#c2b39d')
        for (const side of [-1, 1]) k.box(0, 0.007, side * 0.214, 0.126, 0.006, 0.038, 'metal:#494745')
      })
    }
  })
  for (const [i, p] of lamps.entries()) lampColumn(k, ...p, i < 4 ? yaw : yaw + Math.PI, 8.29)
  yield
  yield* posts(k, timber[0], 1)
  yield* posts(k, timber[1], -1)
  for (const [i, line] of fringe.entries()) {
    thicket(k, line, 1.94, i > 2 ? 1.22 : 2.8, {
      core: ['#3a502a', '#405331', '#496535'],
      rough: 0.2,
      sprays: 3.24,
      size: i > 2 ? 0.53 : 0.81,
    })
    yield
  }
  // Evergreen understorey on the south flank, sparse ivy lifting
  // through the lower rail on the north.
  for (const [s, r, size] of [
    [16.62, 11.26, 6.3],
    [22.39, 10.64, 5.44],
    [28.04, 11.18, 6.21],
    [34.46, 11.42, 6.86],
    [39.14, 11.09, 6.28],
    [43.66, 10.29, 4.79],
    [50.17, 10.81, 5.91],
    [54.66, 10.17, 5.29],
    [60.51, 11.33, 6.27],
    [67.17, 11.07, 6.82],
    [75.11, 10.83, 6.44],
    [83.49, 10.37, 6.13],
    [90.77, 11.22, 5.95],
    [99.12, 11.43, 5.65],
    [109.46, 10.68, 5.44],
    [8.21, -9.51, 1.28],
    [11.12, -9.31, 1.41],
    [12.51, -9.43, 2.52],
    [17.97, -9.51, 1.61],
    [22.47, -9.73, 1.42],
    [27.81, -10.28, 2.17],
    [34.93, -10.96, 3.76],
    [44.76, -10.83, 3.22],
    [57.17, -10.77, 3.91],
    [73.2, -11.43, 4.57],
    [89.75, -11.66, 3.83],
    [101.19, -11.04, 3.91],
    [110.53, -11.27, 4.37],
  ]) {
    const [x, z] = at(s, r)
    const leaves = foliage(s % 3 < 1 ? '#46572f' : '#304628')
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, -0.067, z], size, size, leaves, {
        seed: s,
        size: Math.min(0.83, size * 0.22),
        sides: 7,
        cards: 95,
      })
    )
  }
  yield
}
export default { paint, ribbon } satisfies Place
