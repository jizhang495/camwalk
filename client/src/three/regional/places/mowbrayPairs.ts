import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { deck, opening } from '../accordiaParts'
import { atFront, roof } from '../bartonCloseParts'
import { coat } from '../homeFinish'
import { light, pierced, type Opening } from '../ironworksParts'
import type { Place } from '../placePainters'
import { glazed, houseDoor, stack, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { gardens, lemonNorth, lemonSouth, pinkNorth, pinkSouth } from './plans/mowbrayPairs'

// Mr Ignavy, 20 September 2020 https://www.geograph.org.uk/photo/6610072
// John Sutton, 5 March 2024 https://www.geograph.org.uk/photo/7723221
// Horizontal shades of pink wrap the north return in Geograph 2616961,
// 25 September 2011. The pair beyond is now pale yellow. The shared hips
// and extra rear depth of the northern pink house follow EA TL4555, 2019.
// Keep their shared walls blind. Rear openings and joinery are estimates.
const pink = ['#b46766', '#cf7975', '#d88c85', '#dea09b', '#e7b5af', '#f0cbbe']
const bands = pink.map((t, i): [number, number, string] => [0.32 + 0.91 * i, 1.23 + 0.91 * i, 'render:' + t])
const plinth = '#433e3c'
const frame = '#eeeae0'
const tile = coat('concrete:#685945').tint

function canted(k: Kit, x: number, finish: string) {
  const face: Vec2[] = [
    [-1.23, 0],
    [-0.921, 0.65],
    [0.921, 0.65],
    [1.23, 0],
  ]
  k.at(x, 0, 0, 0, () => {
    for (let i = 0; i < 3; i++) {
      const [u, v] = face[i],
        [a, b] = face[i + 1]
      const w = Math.hypot(a - u, b - v)
      k.at((a + u) / 2, 0, (b + v) / 2, Math.atan2(v - b, a - u), () => {
        k.box(0, 0.022, -0.051, w, 0.588, 0.105, plinth)
        k.box(0, 0.513, -0.053, w, 0.409, 0.111, finish)
        glazed(k, 0, 0.721, w, 1.477, { frame, lights: i === 1 ? 2 : 1, transom: 0.76, sill: 'stone:#d3c2ac' })
        k.box(0, 2.258, 0.01, w + 0.024, 0.119, 0.194, frame)
      })
    }
    const hood: Vec2[] = [
      [-1.417, -0.04],
      [-1.09, 0.835],
      [1.09, 0.835],
      [1.417, -0.04],
    ]
    deck(k, hood, 2.338, 'metal:#46454a')
    deck(k, hood, 2.296, frame, true)
    k.box(0, 2.317, 0.827, 2.236, 0.068, 0.061, 'metal:#4c4b4c')
  })
}

function half(spec: typeof pinkNorth) {
  const { wide: w, bay, left, rose } = spec
  const eaves = rose ? 5.774 : 5.677
  const depth = rose ? 8.06 : 8.31
  const finish = rose ? 'render:#e6aba6' : 'render:#e8d587'
  const trim = '#49433f'
  const outer = left ? 1 : -1
  const door = left ? 1.1 : w - 1.1
  return (k: Kit, site: Feature) => {
    walls(k, site, eaves, ({ w: width }, base, i) => {
      if (i === (left ? 3 : 1)) {
        if (rose && left) pierced(k, [depth - width / 2, width / 2], [base, 2.79], finish)
        return
      }
      if (i === 1 && rose && left) {
        const rear = width / 2 - depth
        pierced(k, [-width / 2, rear], [base, 2.79], finish)
        pierced(k, [rear, width / 2], [base, eaves], finish, [], [[base, 0.32, plinth], ...bands])
        return
      }
      const holes: Opening[] = []
      const pane = (x: number, y: number, width: number) =>
        holes.push(
          opening(
            x,
            y,
            width,
            1.362,
            light({ frame, cols: width > 1.19 ? 2 : 1, rail: 1.1, shade: left ? 0 : 0.19 }),
            0.114
          )
        )
      if (i === 2) {
        const x = door - w / 2
        holes.push(
          opening(x, 0.166, 1.009, 2.124, (k) => houseDoor(k, 0, 0, left ? '#e6e3de' : '#efeae0', frame), 0.173)
        )
        pane(x, 3.656, 0.936)
        pane(bay - w / 2, 3.656, 1.104)
        k.box(x, 2.359, 0.067, 1.178, 0.101, 0.231, finish)
        canted(k, bay - w / 2, rose ? bands[0][2] : finish)
        if (left) {
          k.cyl(w / 2, 2.791, 0.096, 0.05, 0.05, 5.683, trim, 7)
          for (const s of [-1, 1]) k.rod(w / 2, 2.093, 0.09, w / 2 + s * 0.551, 2.323, 0.06, 0.04, trim, 6)
        }
      } else if (i === 0) {
        for (const y of [0.819, 3.622]) for (const s of [-1, 1]) pane(s * width * 0.238, y, 1.395)
      } else if (!rose || !left) {
        pane(outer * width * 0.251, 3.638, 0.932)
      }
      // The northern rear extension sits below the main slope.
      const high = rose && left && i === 0 ? 2.77 : eaves
      const open = holes.filter((o) => o.y + o.h <= high)
      pierced(k, [-width / 2, width / 2], [base, high], finish, open, [
        [base, 0.32, plinth],
        ...(rose ? bands : []),
      ])
    })
    atFront(k, site, 2, () => {
      roof(k, [0, w, 0, depth], {
        eaves,
        ridge: rose ? 7.94 : 7.82,
        wall: finish,
        finish: tile,
        hips: left ? [3.85, 0] : [0, 3.85],
        over: 0.224,
        verge: 0.012,
        trim,
      })
      if (left) stack(k, w - 0.013, -depth / 2, 6.848, 8.783, coat('brick:#875847').tint, 3)
      k.cyl(left ? 0.071 : w - 0.071, 2.71, 0.058, 0.043, 0.043, 5.784, trim, 6)
      if (rose && left) {
        k.box(w / 2, 2.811, -9.752, w + 0.063, 0.153, 3.563, 'matte:#71695c')
        k.at(w / 2, 0, -8.07, Math.PI, () => {
          k.box(0, 4.22, 0, w, 3.17, 0.086, finish)
          for (const s of [-1, 1]) glazed(k, s * w * 0.25, 3.654, 1.39, 1.314)
        })
      }
    })
  }
}
export default {
  homes: {
    w177503122: half(pinkNorth),
    w177503127: half(pinkSouth),
    w172927746: half(lemonNorth),
    w177503133: half(lemonSouth),
  },
  *paint(k) {
    yield* paintYard(k, gardens)
  },
} satisfies Place
