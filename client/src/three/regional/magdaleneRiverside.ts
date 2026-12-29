import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { iron, type Point } from './magdaleneCourt'
import { groundOver, type Ground } from './magdaleneGrounds'
import { maples, riverWall, yew } from './magdalenePlan'

// The buff brick river wall below Bright’s Building and the Pepys garden,
// and the trees that frame the river front and the New Library. The wall is
// a facing in front of the shared bank, on the same mapped shore. It stands
// low beside the drive and hides the foot of the garden further on.
// 5 October 2020: https://www.geograph.org.uk/photo/6958110
// 29 August 2017: https://www.geograph.org.uk/photo/5633827
// 10 December 2016: https://www.geograph.org.uk/photo/5342419
// 14 March 2024: https://commons.wikimedia.org/wiki/File:New_Library,_Magdalene_College_2024-03-14_(1).jpg
// The yew is placed from the architects’ site plan of the garden court:
// https://www.archdaily.com/986471/new-library-magdalene-college-niall-mclaughlin-architects
// The wall is ±0.3 m. The sizes and places of the maples are estimates.
const facing = 'stock:#d9c8a6',
  wet = 'stock:#8f8467',
  capping = 'stock:#b3a184'

export function riverFacing(k: Kit, level: number) {
  const water = -level
  for (let i = 1; i < riverWall.length; i++) {
    const [a, rise] = riverWall[i - 1],
      [b, next] = riverWall[i]
    const w = length(a, b),
      n = Math.max(1, Math.round(w / 3.2)),
      yaw = yawOf(a, b)
    for (let j = 0; j < n; j++) {
      const at = (t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
      const p = at(j / n),
        q = at((j + 1) / n)
      // The coping steps where the garden wall rises beside the river path.
      const lift = Math.abs(rise - next) > 0.3 ? rise : rise + ((next - rise) * (j + 0.5)) / n
      const [l, r] = [p, q].map((v) => walkHeight(...v) - level + lift)
      const d = length(p, q),
        lean = Math.atan2(r - l, d),
        top = (l + r) / 2,
        foot = water - 0.3
      k.at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, yaw, () => {
        k.box(0, (top + foot) / 2 - 0.05, -0.1, d + 0.04, top - foot - 0.1, 0.36, facing)
        k.box(0, water + 0.05, -0.084, d + 0.05, 0.36, 0.384, wet)
        k.box(0, top - 0.09, -0.1, d + 0.06, 0.06, 0.42, facing, 0, 0, lean)
        k.box(0, top - 0.02, -0.1, d + 0.07, 0.11, 0.48, capping, 0, 0, lean)
        // Round tie plates and weep holes, one of each to a length.
        if (rise < 0.5 && j % 2 === 0) {
          k.cyl(-0.6, water + 0.72, 0.09, 0.11, 0.11, 0.03, iron, 10, Math.PI / 2)
          k.box(0.7, water + 0.42, 0.083, 0.09, 0.11, 0.01, '#2c2a24')
        }
      })
    }
  }
}

const wild = (i: number, j: number) => {
  const s = Math.abs(Math.sin(i * 12.9898 + j * 78.233)) * 43758.5453
  return s - Math.floor(s)
}

// The trunk forks low into rising boughs. The crown is open enough to show
// the branches and the windows behind, in summer leaf.
function maple(k: Kit, [x, z, r, seed]: [number, number, number, number], ground: Ground) {
  const y = ground(x, z),
    bark = '#5f5346',
    greens = ['#4f6b30', '#5f7d39', '#44602c', '#72904a', '#808f48']
  k.cyl(x, y + 0.75, z, 0.07, 0.105, 1.7, bark, 9)
  const boughs = 6
  for (let i = 0; i < boughs; i++) {
    const a = seed * 1.7 + (i * 2 * Math.PI) / boughs + 0.4 * wild(i, seed),
      out = r * (i % 2 ? 0.42 : 0.62)
    const elbow = [x + out * 0.5 * Math.cos(a), y + 2.35 + 0.15 * (i % 2), z + out * 0.5 * Math.sin(a)]
    k.rod(x, y + 1.45 + 0.05 * i, z, elbow[0], elbow[1], elbow[2], 0.036, bark, 6)
    // Three twigs leave each bough, and each carries a loose tuft of leaves.
    for (let t = 0; t < 3; t++) {
      const b = a + (t - 1) * 0.72,
        far = out * (t === 1 ? 1 : 1.18)
      const tip = [
        x + far * Math.cos(b),
        y + (t === 1 ? 3.75 : 2.75) + 0.55 * (i % 2) + 0.35 * wild(i * 3 + t, seed),
        z + far * Math.sin(b),
      ]
      k.rod(elbow[0], elbow[1], elbow[2], tip[0], tip[1], tip[2], 0.018, bark, 4)
      const size = r * 0.36
      for (let n = 0; n < 76; n++) {
        const g = 1 - (2 * (n + 0.5)) / 76,
          m = Math.sqrt(1 - g * g),
          turn = n * 2.39996 + i + t,
          deep = 0.35 + 0.75 * Math.sqrt(wild(n, i * 5 + t + seed))
        const c = [
          tip[0] + size * deep * m * Math.cos(turn),
          tip[1] + size * deep * g * 1.05,
          tip[2] + size * deep * m * Math.sin(turn),
        ]
        // Broad leaves lie nearly level and tilt a little each way.
        const s = wild(n * 7 + t, i + seed),
          l = 0.11 + 0.05 * s,
          w = 0.055 + 0.025 * s,
          q = turn + s * 2.4,
          u = Math.cos(q),
          v = Math.sin(q),
          roll = 0.09 * (wild(n, t + 9) - 0.5)
        const base: Point = [c[0] - u * l, c[1] + 0.045, c[2] - v * l],
          end: Point = [c[0] + u * l, c[1] - 0.06, c[2] + v * l]
        const ink = Math.floor(s * 61) % greens.length
        k.tri(base, [c[0] - v * w, c[1] + 0.03 + roll, c[2] + u * w], end, greens[ink])
        k.tri(base, end, [c[0] + v * w, c[1] + 0.03 - roll, c[2] - u * w], greens[(ink + 1) % 5])
      }
    }
  }
}

// EA 1 m first/last returns are 13.47/13.32 m over the trunk and 15.2/14.4 m
// over the fork 2 m east and 4 m north. The widest sprays reach towards the
// porch. The underside and individual boughs are estimates from the 2024 view.
function spreadingYew(k: Kit, [x, z]: [number, number], ground: Ground) {
  const y = ground(x, z) - 0.1,
    bark = '#4d3a2e'
  const greens = ['#354c2e', '#496137', '#293e28', '#556c40', '#3a5334']
  k.cyl(x, y + 1.6, z, 0.34, 0.52, 3.4, bark, 9)
  k.cyl(x, y + 8.1, z, 0.07, 0.34, 10, bark, 8)
  k.rod(x, y + 3.1, z, x + 2, y + 14.4, z - 4, 0.1, bark, 4)
  // Height, half-width, northern and southern limits from the trunk, boughs.
  const rows = [
    [2.4, 4.2, 8.2, 3.3, 8],
    [3.65, 5.5, 9.5, 4.3, 8],
    [5, 6.2, 9.7, 5.3, 8],
    [6.5, 6.7, 10.1, 6, 8],
    [7.8, 6.8, 9.6, 5.6, 8],
    [9, 6.5, 9, 5, 8],
    [10.25, 6.1, 8.1, 4.1, 7],
    [11.5, 5.5, 7.5, 3.2, 7],
    [12.45, 4.6, 6.3, 2.3, 6],
    [13.1, 3.7, 5.6, 1.3, 5],
    [14.4, 1.75, 4.9, -2.4, 4],
  ]
  for (const [j, [level, width, north, south, boughs]] of rows.entries()) {
    for (let i = 0; i < boughs; i++) {
      const a = ((i + 0.32 * Math.sin(j * 2.3 + i * 1.74)) * 2 * Math.PI) / boughs - Math.PI / 2,
        reach = 0.92 + 0.08 * Math.cos(i * 5.1 + j * 2.3),
        h = level + 0.42 * Math.sin(4.1 * i + j) - (level >= 13 ? 0.48 : 0),
        // Branches on the porch side spring from the leaning fork.
        lean = Math.sin(a) < 0 || level > 13.1 ? Math.max(0, (h - 3.1) / 11.3) : 0,
        ox = x + 2 * lean,
        oz = z - 4 * lean,
        dx = x + Math.max(0, level - 12.45) + width * reach * Math.cos(a) - ox,
        dz = z + (south - north + (north + south) * reach * Math.sin(a)) / 2 - oz,
        long = Math.hypot(dx, dz),
        c = dx / long,
        s = dz / long,
        seed = j * 10 + i,
        rise = (j === 0 ? -1.08 : Math.min(0.58, 0.12 * h - 0.8)) + 0.4 * (wild(seed, 1) - 0.5),
        sag = 0.14 + 0.34 * wild(seed, 2)
      // The old lower limbs hang down, then turn up again at the tips.
      const branch = (u: number): Point => [
        ox + dx * u,
        y + h + rise * u - sag * (1 - Math.abs(2 * u - 1)),
        oz + dz * u,
      ]
      k.rod(...branch(0), ...branch(0.5), 0.035 + 0.006 * long, bark, 4)
      k.rod(...branch(0.5), ...branch(0.94), 0.029, bark, 4)

      // Alternate side shoots on the timber. Fold each fan across its stem
      // so the sun catches the ridges and sky shows between the sprays.
      const shoots = Math.round(3 + 1.28 * long)
      for (let m = 0; m < shoots; m++) {
        const u = 0.1 + (0.84 * (m + 0.25 + 0.5 * wild(m, seed))) / shoots
        const [bx, by, bz] = branch(u)
        const forward = Math.min(long * (1 - u), 0.45 + 0.6 * wild(seed, m + 3)),
          side = (m % 2 ? 1 : -1) * (0.32 + 0.16 * long * (1 - u) * wild(m + 5, seed)),
          vx = c * forward - s * side,
          vz = s * forward + c * side,
          vy = 0.72 * (wild(m + 7, seed) - 0.5) + 0.26 * u,
          angle = Math.atan2(vz, vx)
        k.rod(bx, by, bz, bx + vx, by + vy, bz + vz, 0.015, bark, 3)
        for (let n = 0; n < 7; n++) {
          const t = (n + 0.5) / 7,
            q = wild(m * 7 + n, seed),
            turn = angle + (n % 2 ? 1 : -1) * (1.25 - t) * (0.65 + q),
            l = 0.33 + 0.25 * q,
            w = 0.14 - 0.04 * t,
            lift = 0.16 * Math.cos(n * 4.7 + m) + 0.28 * t - 0.23,
            tx = Math.cos(turn),
            tz = Math.sin(turn)
          const p: Point = [bx + vx * t, by + vy * t, bz + vz * t]
          const tip: Point = [p[0] + tx * l, p[1] + lift, p[2] + tz * l]
          const wing = (e: number): Point => [
            p[0] + tx * l * 0.45 - tz * w * e,
            p[1] + lift * 0.36 - 0.055,
            p[2] + tz * l * 0.45 + tx * w * e,
          ]
          const ink = (m + n + seed) % greens.length
          k.tri(p, wing(1), tip, greens[ink])
          k.tri(p, tip, wing(-1), greens[(ink + 1) % greens.length])
        }
      }
    }
  }
}

export function riverTrees(k: Kit, level: number) {
  const ground = groundOver(level)
  for (const m of maples) maple(k, m, ground)
}

export function gardenTree(k: Kit, level: number) {
  spreadingYew(k, yew, groundOver(level))
}
