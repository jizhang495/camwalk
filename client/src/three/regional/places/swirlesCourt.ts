import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../../geo'
import { counter, lining } from '../../blocks/displayJoinery'
import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { along, walls, pave, threshold } from '../placeParts'
import { lawn, lodge, seats, seatYaw, swirlesGround } from './plans/swirlesCourt'
import { pane, panel, reveal, quad, wall, type Point } from '../eddingtonElevations'

// Swirles Court, four ranges around three gardens. R H Partnership and
// GRAHAM describe the projecting common rooms, perforated window screens
// and 3–5 storeys. The University report shows the 2017 completion.
// https://rhpartnership.co.uk/projects/swirles-court-eddington
// https://www.graham.co.uk/projects/swirles-court-north-west-cambridge/
// https://www.admin.cam.ac.uk/reporter/documents/em/em-annual-report-2017.pdf#page=10
// Grey masonry on D only, photographed on 18 April 2018:
// https://www.cambridge2000.com/cambridge2000/html/2018/P41819696.html
// Map entrances, screen movement and room sizes remain estimates.
// Access to the staircases, lodge and communal gardens is by card.
// https://www.girton.cam.ac.uk/accommodation/swirles-court
const ink = 'metal:#343f46'
const grey = 'metal:#858888'
const blue = 'metal:#4a505d'
const glass = ['glass:#48616c', 'glass:#687c83', 'glass:#536970', 'glass:#626f71']

// The fixed vent sits next to the openable light. A second screen can
// slide over the glazed part on sunny elevations. Coarsen the dots for
// legibility on the walk from the lodge to Turing Way.
// https://www.cibsejournal.com/technical/motorway-services-controlling-external-noise-in-naturally-ventilated-homes/
// https://www.cambridge2000.com/gallery2/html/2017/P90913056m.html
function bedroom(k: Kit, x: number, y: number, w: number, seed: number, dark: boolean, south: boolean) {
  const h = 2.104,
    s = seed % 2 ? 1 : -1
  const sash = w * 0.128
  panel(k, x, y, 0.025, w, h, ink)
  pane(k, x, y, 0.056, w - 0.105, h - 0.129, glass[seed % glass.length])
  for (const u of [-0.39, 0.052, 0.392]) panel(k, x + u * s * w, y, 0.073, 0.047, h - 0.11, grey)
  if (seed % 3)
    panel(k, x - s * (w * 0.39 - sash / 2 - 0.042), y, 0.079, sash, h - 0.15, seed % 5 ? '#7d9259' : '#548483')
  const width = w * 0.46
  const at = x + s * (w * 0.49 - width / 2)
  wall(
    k,
    at - width / 2,
    0.129,
    at + width / 2,
    0.129,
    y - h / 2 + 0.029,
    y + h / 2 - 0.029,
    dark ? 'perforated:#b8b9bb' : 'perforated:#eee8d9',
    0,
    23 / 19
  )
  panel(k, at - (s * width) / 2, y, 0.136, 0.038, h - 0.09, grey)
  if (south && seed % 9 === 2) panel(k, x - s * 0.215 * w, y, 0.154, 0.424 * w, h - 0.061, 'perforated:#d3d1ca')
  reveal(k, x, y, w, h, 0.015, 0.206, dark ? '#514d50' : '#bbafa1')
  k.box(x, y + h / 2, 0.109, w + 0.091, 0.061, 0.302, 'metal:#c2beba')
  panel(k, x, y - h / 2, 0.214, w + 0.053, 0.067, 'metal:#a7a4a0')
}

// Alternating recessed lights fold around a dark, projecting kitchen bay.
// The splayed frames are visible from both directions along Turing Way.
function kitchen(k: Kit, x: number, w: number, n: number, step: number) {
  const low = step + 0.02,
    top = step * n - 0.23
  k.box(x, (low + top) / 2, 0.031, w, top - low, 0.098, blue)
  for (let i = 1; i < n; i++) {
    const base = i * step,
      s = i % 2 ? 1 : -1,
      mid = x + 0.105 * w * s
    const left = mid - 0.304 * w,
      right = mid + 0.304 * w
    const a = x - w / 2,
      b = x + w / 2
    const bottom = base + 0.42,
      head = base + step - 0.45
    wall(k, a, 0.081, left, 0.537, bottom, head, blue)
    wall(k, right, 0.537, b, 0.081, bottom, head, blue)
    for (const [h, t] of [
      [i === 1 ? low : base + 0.001, bottom],
      [i === n - 1 ? top : base + step, head],
    ]) {
      const A: Point = [a, h, 0.081],
        B: Point = [b, h, 0.081],
        C: Point = [right, t, 0.537],
        D: Point = [left, t, 0.537]
      if (h < t) {
        quad(k, A, B, C, D, blue)
        k.tri(A, D, [a, t, 0.081], blue)
        k.tri(B, [b, t, 0.081], C, blue)
      } else {
        quad(k, D, C, B, A, blue)
        k.tri(D, A, [a, t, 0.081], blue)
        k.tri([b, t, 0.081], B, C, blue)
      }
    }
    pane(k, mid, (bottom + head) / 2, 0.542, right - left, head - bottom, glass[i % glass.length])
    panel(k, mid + 0.206 * w * s, (bottom + head) / 2, 0.561, 0.056, head - bottom, 'metal:#b1b9b5')
    for (const u of [left, right])
      k.box(u, (bottom + head) / 2, 0.551, 0.087, head - bottom + 0.094, 0.064, ink)
    for (const y of [bottom, head]) k.box(mid, y, 0.543, right - left, 0.084, 0.072, ink)
  }
}
function porch(k: Kit, x: number, y: number) {
  const height = 2.53
  panel(k, x, y + height / 2, 0.025, 2.51, height, ink)
  pane(k, x - 0.41, y + 1.2, 0.054, 1.29, 2.21, 'glass:#314850')
  pane(k, x + 0.705, y + 1.2, 0.054, 0.75, 2.21, 'glass:#617578')
  reveal(k, x, y + height / 2, 2.51, height, 0.016, 0.217, ink)
  k.box(x + 0.105, y + 1.17, 0.118, 0.045, 0.76, 0.083, grey)
  k.box(x, y + height + 0.068, 0.52, 2.76, 0.137, 1.13, blue)
}

// The photograph of the post room shows a six-by-six panel on two
// dark stems. Use the colours and groupings without any personal data.
// https://www.cambridge2000.com/gallery2/html/2017/P90913026m.html
function post(k: Kit, colours: string[]) {
  const stains = ['#bcbfc1', '#eeac25', '#c22e5d', '#ea6e31']
  for (const x of [-0.505, 0.505]) k.box(x, 0.286, 0, 0.107, 0.572, 0.093, ink)
  k.box(0, 1.16, 0, 1.88, 1.34, 0.298, 'metal:#484644')
  for (let j = 0; j < 6; j++)
    for (let i = 0; i < 6; i++) {
      const x = (i - 2.5) * 0.31,
        y = 0.622 + j * 0.214
      const colour = Number(colours[j][i])
      panel(k, x, y, 0.156, 0.296, 0.199, stains[colour])
      panel(k, x - 0.102, y, 0.161, 0.041, 0.093, ink)
      panel(k, x + 0.031, y - 0.022, 0.161, 0.095, 0.032, '#e5e4db')
    }
}

// Paired brown settees and oval table by the post boxes.
// https://www.cambridge2000.com/gallery2/html/2017/P90913050m.html
function waiting(k: Kit) {
  for (const side of [-1, 1])
    k.at(0, 0, side * 0.944, side < 0 ? 0 : Math.PI, () => {
      const leather = '#694942'
      k.box(0, 0.311, 0, 2.225, 0.279, 0.782, leather)
      k.box(0, 0.624, -0.299, 2.246, 0.536, 0.192, leather, -0.092)
      for (const s of [-1, 1]) {
        k.box(1.05 * s, 0.563, 0, 0.162, 0.396, 0.751, leather, 0, s * 0.076)
        for (const z of [-0.28, 0.28]) k.box(0.917 * s, 0.105, z, 0.037, 0.203, 0.036, grey)
      }
    })
  k.ball(0, 0.404, 0, 1.015, 0.035, 0.387, '#e2ded4')
  for (const x of [-0.621, 0.621]) k.box(x, 0.203, 0, 0.064, 0.398, 0.064, grey)
}

// AccessAble lists an 88 cm single door and a 90 cm active leaf under
// the covered approach. Keep the desk to the left after entering. Fit
// an estimated view into the waiting area, with card control intact.
// https://www.accessable.co.uk/girton-college/access-guides/porters-lodge
function porters(k: Kit, w: number, base: number, top: number, y: number) {
  const { left, right, inset } = lodge
  const mid = (left + right) / 2,
    width = right - left
  for (const [a, b] of [
    [0, left],
    [right, w],
  ])
    wall(k, a, 0, b, 0, base, top, ink)
  for (let i = 0; i < 4; i++)
    pane(k, ((i + 0.5) * left) / 4, (y + top) * 0.5, 0.033, left / 4 - 0.116, top - y - 0.173, 'glass:#293538')
  reveal(k, mid, (top + base) / 2, width, top - base, -inset, 0, ink)
  panel(k, w / 2, top - 0.067, 0.04, w, 0.16, ink)
  if (y > base) panel(k, mid, (y + base) / 2, -inset, width, y - base, ink)
  k.at(mid, y, -inset, 0, () => {
    const h = top - y
    lining(k, width, h, 5.482, '#7b776f', '#858079')
    pane(k, 0, h / 2, -0.023, width, h, 'plateGlass:#939d9e')
    for (const a of [-width / 2, -6.23, -4.46, -1.84, 0.742, 3.277, 5.46, width / 2])
      k.box(a, h / 2, 0, 0.093, h, 0.108, ink)
    for (const y of [0.046, 2.294, h - 0.058]) k.box(0, y, 0, width, 0.098, 0.109, ink)
    for (const [door, d] of [
      [-5.47, 0.9],
      [6.714, 0.88],
    ]) {
      for (const side of [-1, 1]) k.box(door + (side * (d + 0.052)) / 2, 1.147, 0.032, 0.058, 2.294, 0.084, ink)
      k.sign(door, 2.524, 0.045, 1.334, 0.184, 'Porters Lodge', 'transparent', '#f6f4db', 0, { border: false })
      for (const h of [0.73, 0.85]) k.box(door + d / 2 + 0.119, h, 0.074, 0.095, 0.091, 0.042, grey)
      k.box(door + d / 2 - 0.128, 1.083, 0.103, 0.03, 0.482, 0.045, grey)
    }
    k.at(-0.653, -0.04, -3.08, 0, () => counter(k, 3.148, '#705c52', '#ded4b7'))
    k.at(-3.79, 0, -2.374, 0, () => waiting(k))
    k.at(-6.188, 0, -5.215, 0, () => post(k, ['222200', '000033', '011033', '110000', '000000', '000000']))
    k.at(-4.229, 0, -5.215, 0, () => post(k, ['003300', '003300', '000022', '000220', '010000', '111000']))
    k.at(-2.27, 0, -5.215, 0, () => post(k, ['222233', '000033', '000000', '001100', '000110', '000000']))
  })
}

// Each row is numbered from the left as seen from outside. A shared
// room now occupies a single, wider opening over its staircase.
type Bays = [bays: number, stairs?: number[], kitchens?: number[], blind?: number[], gates?: number[]]
type Row = Bays | { abuts: number } | 'lodge' | 'slit'
const lodgeBays: Bays = [7, [], [0]]

function range(n: number, height: number, rows: Row[], dark = false) {
  return (k: Kit, site: Feature, ring: Vec2[] = site.points) => {
    const step = (height - 0.25) / n
    const brick = dark ? 'brick:#71646a:#74676c:0.62' : 'brick:#d6c8b6:#c7b9a7:0.64'
    walls(
      k,
      site,
      height,
      (face, base, i) => {
        const { w } = face
        const south = face.b[0] - face.a[0] > w * 0.4
        const l = -w / 2,
          r = w / 2
        const row = rows[i]
        if (typeof row === 'object' && 'abuts' in row) {
          if (row.abuts < height) {
            wall(k, l, 0, r, 0, row.abuts - 0.08, height, brick)
            k.box(0, height - 0.046, 0, w + 0.11, 0.101, 0.211, grey)
          }
          return
        }
        const cut = row === 'lodge'
        wall(k, l, 0, r, 0, cut ? step : base, height, brick)
        k.box(0, height - 0.046, 0, w + 0.11, 0.101, 0.211, grey)
        if (cut) {
          const y = threshold(k, site, face, l + lodge.right - 1.27)
          k.at(l, 0, 0, 0, () => porters(k, w, base, step, y))
        } else panel(k, 0, (base + 0.24) / 2, 0.017, w, 0.24 - base, dark ? '#545658' : '#a5987c')
        if (row === 'slit') {
          for (let f = 1; f < n; f++) {
            const y = (f + 0.53) * step
            pane(k, -0.47, y, 0.023, 0.593, 1.977, glass[f])
            reveal(k, -0.47, y, 0.627, 2.022, 0.011, 0.193, ink)
          }
          return
        }
        const [count, stairs = [], kitchens = [], blind = [], gates = []] = cut ? lodgeBays : row
        const pitch = w / count
        for (let j = 0; j < count; j++) {
          if (blind.includes(j)) continue
          const x = l + pitch * (j + 0.5)
          const opening = Math.min(2.956, pitch - 0.626)
          const common = kitchens.includes(j)
          if (common) kitchen(k, x, pitch - 0.118, n, step)
          const door = stairs.includes(j)
          if (door) porch(k, x, threshold(k, site, face, x))
          else if (gates.includes(j)) {
            // w501347258 ends beneath the north wing. The dark return
            // under the pair of bedrooms stays closed to the player.
            panel(k, x, (step + base) / 2, 0.026, pitch - 0.09, step - base, ink)
            pane(k, x, step * 0.45, 0.052, pitch - 0.32, step * 0.81, 'glass:#273339')
            for (const u of [-1, 0, 1]) panel(k, x + u * 0.996, step * 0.45, 0.069, 0.05, step * 0.82, ink)
          } else if (!cut) bedroom(k, x, step * 0.52, opening, i + j, dark, south)
          if (common) continue
          if (door) {
            const y = (step * n + step) / 2
            panel(k, x, y, 0.025, 2.46, step * (n - 1), blue)
            for (let f = 1; f < n; f++) {
              pane(k, x, (f + 0.5) * step, 0.056, 2.14, step - 0.16, 'glass:#546a73')
              panel(k, x, (f + 0.5) * step, 0.074, 0.06, step - 0.16, ink)
            }
          } else
            for (let f = 1; f < n; f++) bedroom(k, x, step * (f + 0.52), opening, i + 3 * j + f, dark, south)
        }
      },
      ring
    )
    const top = ring.map(([x, z]) => new Vector2(x, z))
    const at = (i: number): Point => [top[i].x, height - 0.045, top[i].y]
    for (const [a, b, c] of ShapeUtils.triangulateShape(top, [])) k.tri(at(a), at(c), at(b), 'grass:#85815b')
  }
}

function split([x, z]: Vec2, [u, v]: Vec2, t: number): Vec2 {
  return [x + (u - x) * t, z + (v - z) * t]
}

export default {
  homes: {
    // A five-storey turn, a lower link and the long four-storey range.
    // The 2019 EA profile changes about 12 and 20 m from the north end.
    // Richard Chivers shows both full-width steps on RHP’s project page.
    w501347168(k, site) {
      const [a, b, c, d] = site.points
      const u = split(d, a, 0.159),
        v = split(c, b, 0.159),
        x = split(d, a, 0.267),
        z = split(c, b, 0.267)
      range(5, 15.47, [{ abuts: 9.62 }, [3, [], [2]], [3, [], [2]], [3, [0], [0]]])(k, site, [u, v, c, d])
      range(3, 9.62, [{ abuts: 12.58 }, [2], { abuts: 15.47 }, [2]])(k, site, [x, z, v, u])
      range(4, 12.58, ['slit', [14, [2, 9], [2, 7, 11]], { abuts: 9.62 }, [14, [0, 6, 11], [0, 6, 11]]])(
        k,
        site,
        [a, b, z, x]
      )
    },
    w501347169(k, site) {
      range(3, 10, [
        [3, [], [0]],
        [6, [4]],
        [8, [6], [7]],
        'lodge',
        [3, [], [1]],
        [11, [], [1, 7]],
        [3],
        [11, [1], [9]],
        [9, [4], [0]],
      ])(k, site)
      pave(k, swirlesGround(site).ceilings[0], 0.011, 'flags:#b3aba2')
      k.at(-2197.1, 9.98, -1677.5, 0.057, () => {
        k.box(0, 1.1, 0, 6, 2.25, 5.7, blue)
        k.box(0, 2.26, 0, 6.2, 0.14, 5.9, grey)
      })
    },
    // The three-storey wing at the west of the formal garden drops
    // one floor at the inner pair of windows. Girton's courtyard view
    // and the roof profile agree on this step.
    w501347170(k, site) {
      const p = site.points
      const outer = split(p[9], p[0], 0.495),
        inner = split(p[2], p[1], 0.287)
      range(3, 10.55, [[3, [], [1]], [5, [2]], { abuts: 13.39 }, [5, [], [2]]])(k, site, [
        p[0],
        p[1],
        inner,
        outer,
      ])
      range(4, 13.39, [
        { abuts: 10.55 },
        [2],
        [5, [2], [2], [], [0, 1]],
        [9, [6], [7]],
        [2],
        [1],
        [8, [], [1, 7]],
        [3],
        [11, [5], [0, 9]],
        [5, [3], [2]],
      ])(k, site, [outer, inner, ...p.slice(2)])
    },
    w501347171(k, site) {
      range(4, 12.88, [[5], [2], [1, [], [], [0]], [1, [0]], [5, [], [2]], [3, [], [0]]], true)(k, site)
    },
  },
  *paint(k) {
    // Shallow entrance aprons abut the existing paths. Keep the timber
    // crossings, steps, gardens and private footways on their mapped lines.
    pave(k, lawn, 0.314, 'grass:#87a45c')
    along(k, [...lawn, lawn[0]], 2.13, (w) => {
      k.box(0, 0.124, 0, w, 0.411, 0.194, 'castConcrete:#d3d1c9')
      k.box(0, 0.354, 0, w - 0.012, 0.069, 0.255, 'castConcrete:#efede3')
    })
    pave(k, [lawn[0], lawn[1], [-2176.54, -1693.34], [-2200.4, -1692.47]], 0.011, 'flags:#c8b7a1')
    for (const [x, z] of seats)
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0, z, seatYaw, () => {
          for (const s of [-1, 1]) k.box(s * 0.98, 0.15, 0, 0.321, 0.448, 0.481, 'castConcrete:#dad3c4')
          for (const j of [-2, -1, 0, 1, 2])
            k.box(0, 0.42, j * 0.105, 2.38, 0.092, 0.099, j % 2 ? '#6c523d' : '#775c49')
        })
      )
    yield
    // Fill the gap between the Pheasant Drive service loop and the
    // lodge. Follow the edge of w501347268 to retain the grass bank.
    pave(
      k,
      [
        [-2191.4, -1674.4],
        [-2158.5, -1676.3],
        [-2147.1, -1651.5],
        [-2155, -1649.2],
        [-2148.6, -1643.3],
        [-2145, -1640.5],
        [-2159.7, -1633.4],
        [-2161.1, -1636.6],
        [-2165.7, -1638.6],
        [-2164.2, -1643.1],
        [-2176.6, -1669.9],
        [-2191.1, -1669],
      ],
      0.011,
      'flags:#b3aba2'
    )
    const flags = 'flags:#c1b5a4'
    pave(
      k,
      [
        [-2259.7, -1689],
        [-2243, -1689.9],
        [-2242.8, -1683.7],
        [-2259.3, -1683],
      ],
      -0.032,
      flags
    )
    pave(
      k,
      [
        [-2246.2, -1665.4],
        [-2242, -1665.7],
        [-2241.8, -1659.8],
        [-2245.8, -1659.6],
      ],
      -0.032,
      flags
    )
    pave(
      k,
      [
        [-2248.9, -1715.1],
        [-2245.2, -1715.3],
        [-2245, -1709.7],
        [-2248.6, -1709.5],
      ],
      -0.032,
      flags
    )
    yield
    pave(
      k,
      [
        [-2204, -1671.7],
        [-2190.6, -1672.4],
        [-2190.3, -1664.4],
        [-2203.4, -1663.8],
      ],
      -0.031,
      flags
    )
    pave(
      k,
      [
        [-2170.8, -1686.1],
        [-2163, -1686.6],
        [-2162.2, -1675],
        [-2170, -1674.5],
      ],
      -0.031,
      flags
    )
    pave(
      k,
      [
        [-2204, -1742.3],
        [-2200.5, -1742.5],
        [-2199.8, -1728.4],
        [-2203.5, -1728],
      ],
      -0.031,
      flags
    )
  },
} satisfies Place
