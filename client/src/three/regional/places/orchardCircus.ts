import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { windowGlass } from '../../wallPanel'
import { coat, panel } from '../homeFinish'
import { casement, frame } from '../orchardAsterParts'
import { gardenRails, pipe } from '../orchardFacades'
import { square, steel } from '../orchardSweetpeaFlats'
import { keyed, slate, stock, trim } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { sheet, stack, walls, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import { doorX, garden, plates } from './plans/orchardCircus'

const white = coat('render:#ece8de')
const stone = 'castConcrete:#c6b293'
const paint = 'enamel:#202127'
const low = 9.102,
  high = 11.974
const hip = 14.688,
  shoulder = 11.87

// The three sides of the stone frame sit almost flush with the wall.
// On the small windows the bottom rail tips forward to vent the stair.
function opening(k: Kit, x: number, y: number, small = false) {
  const w = small ? 0.613 : 1.114,
    h = small ? 0.598 : y < 2 ? 1.455 : 1.179
  k.box(x, y, 0.032, w + 0.339, h + 0.306, 0.103, stone)
  k.at(0, 0, 0.083, 0, () => casement(k, x, y, w, h, small ? 1 : 2, 'none'))
  k.box(x, y - h / 2 - 0.089, 0.151, w + 0.359, 0.118, 0.25, stone)
  if (small && y > 6) k.box(x, y - 0.242, 0.218, w, 0.069, 0.108, frame)
}

function entrance(k: Kit, x: number, lampSide: number, glazed = false) {
  k.box(x, 1.127, 0.023, 1.397, 2.544, 0.16, stone)
  k.box(x, 1.106, 0.109, 1.127, 2.321, 0.065, glazed ? frame : '#dfded4')
  k.box(x, 1.096, 0.146, 1.032, 2.248, 0.06, paint)
  if (glazed) {
    windowGlass(k, x, 1.168, 0.184, 0.867, 1.988, 4)
  } else {
    for (let i = -3; i <= 3; i++) k.box(x + i * 0.132, 1.094, 0.178, 0.011, 2.146, 0.018, '#13171b')
    k.box(x, 0.994, 0.203, 0.309, 0.055, 0.054, steel)
    windowGlass(k, x, 1.775, 0.199, 0.144, 0.238, 3)
  }
  k.box(x + 0.422, 1.012, 0.217, 0.051, 0.266, 0.064, steel)
  k.box(x, 0.039, 0.282, 1.178, 0.145, 0.527, '#bfb6a6')
  k.box(x, 2.479, 0.437, 1.627, 0.057, 0.887, 'glass:#a3adad')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.594, 2.432, 0.421, 0.057, 0.059, 0.912, steel)
    k.rod(x + s * 0.594, 2.788, 0.03, x + s * 0.594, 2.462, 0.743, 0.019, steel, 5)
  }
  const lamp = x + lampSide * 0.981
  k.box(lamp, 1.787, 0.074, 0.112, 0.316, 0.147, steel)
  k.box(lamp, 1.816, 0.184, 0.144, 0.178, 0.157, '#efe0bd')
  k.box(lamp, 1.942, 0.176, 0.211, 0.071, 0.214, '#ede7d7')
  if (!glazed) k.box(lamp, 0.746, 0.094, 0.301, 0.541, 0.195, '#e6e2d5')
}

function at([x, z]: Vec2, y: number): P3 {
  return [x, y, z]
}
function mix([x, z]: Vec2, [a, b]: Vec2, t: number): Vec2 {
  return [x + (a - x) * t, z + (b - z) * t]
}

// The changing widths at the front and back make a single rectangular
// pitched roof unsuitable. Share the ridge points along the party walls.
function roof(k: Kit, front: Vec2[], back: Vec2[], h: number, H: number, cladding: string) {
  const [l, r] = front,
    [a, b] = back
  const m = mix(l, a, 0.461),
    n = mix(r, b, 0.461)
  sheet(k, [at(l, h), at(r, h), at(n, H), at(m, H)], slate)
  sheet(k, [at(b, h), at(a, h), at(m, H), at(n, H)], slate)
  sheet(k, [at(r, h), at(b, h), at(n, H)], cladding)
  k.rod(...at(m, H), ...at(n, H), 0.076, 'slate:#59554f', 6)
  return mix(m, n, 0.472)
}

function house(k: Kit, site: Feature) {
  const first = site.id === 'w262269418',
    last = site.id === 'w262269410'
  const [a, b, l, r] = site.points
  const cut = first ? 1.269 / Math.hypot(l[0] - r[0], l[1] - r[1]) : 0
  const start = mix(l, r, cut),
    rear = mix(b, a, cut)
  if (first) {
    roof(k, [l, start], [b, rear], shoulder, hip, stock.tint)
    sheet(k, [at(start, low), at(rear, low), at(rear, shoulder), at(start, shoulder)], stock.tint)
  }
  const [x, z] = roof(k, [start, r], [rear, a], low, high, white.tint)
  k.at(x, 0, z, Math.atan2(l[1] - r[1], r[0] - l[0]), () =>
    stack(k, 0, 0, high - 0.872, high + 0.808, stock.tint, 1)
  )
  walls(k, site, low, ({ w }, base, i) => {
    if (i === 1 || (i === 3 && !last)) return
    k.at(-w / 2, 0, 0, 0, () => {
      if (first) {
        const split = w * cut
        const atStart = i === 2
        panel(k, atStart ? 0 : w - split, atStart ? split : w, base, shoulder, 0, stock)
        panel(k, atStart ? split : 0, atStart ? w : w - split, base, low, 0, white)
        if (atStart) pipe(k, split - 0.148, shoulder)
      } else panel(k, 0, w, base, low, 0, white)
      k.box(w / 2, low + 0.048, 0.025, w + 0.022, 0.099, 0.173, trim)
      if (i === 2) {
        const d = doorX[site.id]
        const side = d > w / 2 ? -1 : 1
        const u = side === 1 ? w - 1.373 : 1.126
        entrance(k, d, side)
        for (const y of [1.397, 4.425, 7.341]) opening(k, u, y)
        for (const y of [4.517, 7.443]) {
          opening(k, d, y, true)
          k.box((u + d) / 2, y, 0.041, 0.161, 0.149, 0.084, '#ad9b7e')
        }
      } else if (i === 0) {
        if (site.id === 'w262269415') {
          // The aerial view has a narrow bank of collectors on the
          // inward-facing slope between the two central stacks.
          const a = Math.atan2(high - low, 4.747)
          const y = low + 0.508 * (high - low)
          k.box(2.847, y + 0.114, -2.411, 2.891, 0.103, 3.911, frame, a)
          for (let t = -1; t <= 1; t++)
            k.box(
              2.847,
              y + 0.177 + t * 1.281 * Math.sin(a),
              -2.371 - t * 1.281 * Math.cos(a),
              2.739,
              0.044,
              1.204,
              'glass:#343141',
              a
            )
        }
        pipe(k, 0.135, low)
        for (const y of [1.406, 4.221, 7.117]) {
          casement(k, w * 0.246, y, 1.206, 1.227)
          casement(k, w * 0.706, y, 1.074, 1.192)
        }
      }
    })
  })
}

// The four-storey block stands proud of the lower arc. The upper stair
// and steel balcony frame continue through the white projection.
function flats(k: Kit, site: Feature) {
  const [a, b, c, d, e, f] = site.points
  const bend: Vec2 = [120.196, -3219.704]
  const tie = mix(f, a, 0.461)
  const h = shoulder
  sheet(k, [at(e, h), at(f, h), at(tie, hip), at(bend, hip)], slate)
  sheet(k, [at(d, h), at(e, h), at(bend, hip)], slate)
  sheet(k, [at(c, h), at(d, h), at(bend, hip)], slate)
  sheet(k, [at(b, h), at(c, h), at(bend, hip)], slate)
  sheet(k, [at(a, h), at(b, h), at(bend, hip), at(tie, hip)], slate)
  k.rod(...at(bend, hip), ...at(tie, hip), 0.087, 'slate:#525354', 6)
  walls(k, site, h, ({ w }, base, i) => {
    if (i === 5) return
    panel(k, -w / 2, w / 2, base, h, 0, stock)
    k.box(0, h - 0.074, 0.073, w, 0.137, 0.211, frame)
    if (i !== 4) {
      const n = Math.max(1, Math.floor(w / 2.539))
      for (let j = 0; j < n; j++) {
        for (const y of [1.408, 4.321, 7.169, 10.262]) {
          casement(k, w * ((j + 0.5) / n - 0.5), y, 1.159, 1.277)
        }
      }
      return
    }
    k.at(-w / 2, 0, 0, 0, () => {
      for (const y of [1.424, 4.317, 7.241, 10.268]) {
        keyed(k, 2.481, y, 1.363, 1.223)
        if (y > 2) keyed(k, 9.187, y, 1.177, 1.241)
      }
      const x = 5.936
      k.box(x, 6.062, -0.319, 3.363, 12.45, 1.343, white.tint)
      k.box(x, 12.316, -0.396, 3.531, 0.163, 1.566, trim)
      k.at(x, 0, 0.357, 0, () => {
        casement(k, 0, 1.183, 1.536, 2.144, 2, 'none')
        for (const y of [3.014, 5.929, 8.869]) square(k, 0, y, 2.803)
      })
      for (const s of [-1, 1]) k.box(x + s * 1.393, 4.832, 1.416, 0.088, 9.917, 0.088, steel)
      entrance(k, 9.179, -1, true)
      k.box(8.114, 1.301, 0.104, 0.341, 0.254, 0.154, steel)
      pipe(k, 0.187, h)
    })
  })
}

export default {
  homes: {
    w262269409: flats,
    w262269418: house,
    w262269417: house,
    w262269416: house,
    w262269415: house,
    w262269414: house,
    w262269413: house,
    w262269411: house,
    w262269410: house,
  },
  *paint(k) {
    yield* paintYard(k, garden)
    yield* gardenRails(k, plates)
  },
} satisfies Place
