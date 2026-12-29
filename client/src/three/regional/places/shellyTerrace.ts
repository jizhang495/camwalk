import { terrainHeight } from '@camwalk/shared'
import { region } from '../../../geo/region'
import { absolute, terrain, type Kit } from '../../kit'
import { clump } from '../../plants'
import type { Point } from '../homeFinish'
import type { Place } from '../placePainters'
import { roadFinish } from '../roadFinish'
import { roadSection } from '../roadSection'
import { strip, thicket } from '../ruralParts'
import { cottage } from '../shellyRange'
import { garden, gardenEnd, level, levels, post, rail, terrace } from './plans/shellyTerrace'

// John Sutton, Down Shelly Row, 23 March 2024.
// https://www.geograph.org.uk/photo/7732699
// Keep both ends of the public path and the existing lower row beyond
// this rail. Colours, flag size, rail spacing and lamp height estimated.
const iron = 'metal:#393937'
const steel = 'metal:#919ba2'

function bank(k: Kit) {
  // The top shares its vertices with the walking floor. Close the
  // retaining wall on the house side where the garden meets the ramp.
  const top = (s: number, v: number): Point => [s, level(s, v), v]
  const toe = (s: number, v: number): Point => [s, terrainHeight(...terrace.at(s, v)) - 0.03, v]
  const back = -0.29
  for (let i = 1; i < levels.length; i++) {
    const a = levels[i - 1][0],
      b = levels[i][0]
    const p = top(a, rail),
      q = top(b, rail),
      r = top(b, back),
      t = top(a, back)
    // Four staggered courses between the rear and the rail. Match the
    // worn shoulders of the large flags at the top of the rise.
    const flags = 'wornFlags:#ada78b'
    k.tri(p, q, r, flags, [
      [a * 0.8, 0],
      [b * 0.8, 0],
      [b * 0.8, 1.8],
    ])
    k.tri(p, r, t, flags, [
      [a * 0.8, 0],
      [b * 0.8, 1.8],
      [a * 0.8, 1.8],
    ])
    const base = 'stone:#8e8774'
    const from = i === 1 ? gardenEnd : a
    k.tri(toe(b, back), toe(from, back), top(from, back), base)
    k.tri(toe(b, back), top(from, back), r, base)
    // Two courses of stones laid up the sloping bank. Split the joints
    // at mid-height and run their ends down into the pavement at the toe.
    const count = Math.ceil((b - a) / 0.36)
    const stone = (s: number, f: number): Point => {
      const v = rail + 0.42 * (1 - f)
      const low = toe(s, rail + 0.42)[1]
      return [s, low + (level(s) - low) * f, v]
    }
    for (let row = 0; row < 2; row++) {
      const f = row ? 0.514 : 0,
        g = row ? 1 : 0.487
      const at = (j: number) => a + (b - a) * Math.min(1, Math.max(0, (j - 0.5 * row) / count))
      for (let j = 0; j < count + row; j++) {
        const l = at(j),
          h = at(j + 1)
        const tint = ['#757e6a', '#828570', '#969383', '#848976', '#929586'][(i + 2 * j + 3 * row) % 5]
        const joint = Math.min(h - l, 0.019)
        const slice = (x: number, y: number, finish: string) => {
          const u = stone(x, f),
            v = stone(y, f),
            w = stone(y, g),
            z = stone(x, g)
          k.tri(u, v, w, finish, [
            [x, f],
            [y, f],
            [y, g],
          ])
          k.tri(u, w, z, finish, [
            [x, f],
            [y, g],
            [x, g],
          ])
        }
        slice(l, h - joint, 'stone:' + tint)
        slice(h - joint, h, j % 3 ? '#575745' : '#566439')
        if (!row) {
          const x = stone(l, g),
            y = stone(h, g),
            v = stone(h, 0.514),
            w = stone(l, 0.514)
          k.tri(x, y, v, '#555744')
          k.tri(x, v, w, '#555744')
        }
        // A few tufts rooted in the upper joints, away from the walk.
        if (row && j % 3 === 1 && i > 1) {
          clump(
            k,
            stone(h - 0.01, 0.97),
            0.059 + 0.033 * Math.sin(h * 7),
            0.235,
            j % 2 ? '#739044' : '#79974d',
            { cards: 4, seed: h }
          )
        }
      }
    }
  }
  // The only exposed vertical ends are the height of the existing flags.
  for (const s of [levels[0][0], levels.at(-1)![0]]) {
    const a = toe(s, back),
      b = toe(s, rail + 0.42),
      c = top(s, rail),
      d = top(s, back)
    const tint = '#877e6f'
    if (s < 0) {
      k.tri(b, c, d, tint)
      k.tri(b, d, a, tint)
    } else {
      k.tri(a, d, c, tint)
      k.tri(a, c, b, tint)
    }
  }
}

// Use the walking floor's sloping triangles for the private path, including
// the diagonal where the two falls meet. Its only step is at the public walk.
function gardenPath(k: Kit) {
  const [a, b, c, d] = garden.corners
  const below = ([x, , z]: Point): Point => [x, terrainHeight(x, z) - 0.04, z]
  const sill = ([x, y, z]: Point): Point => [x, y - 0.08, z]
  const flags = 'wornFlags:#b5a78e'
  k.tri(a, b, c, flags, [
    [0, 0],
    [2.92, 0],
    [2.92, 1.81],
  ])
  k.tri(a, c, d, flags, [
    [0, 0],
    [2.92, 1.81],
    [0, 1.81],
  ])
  const edge = (p: Point, q: Point, l: Point, r: Point) => {
    k.tri(l, r, q, 'stone:#a0987c')
    k.tri(l, q, p, 'stone:#a0987c')
  }
  edge(a, b, sill(a), sill(b))
  edge(b, c, below(b), below(c))
  edge(c, d, below(c), below(d))
  edge(d, a, below(d), below(a))
}

function railing(k: Kit) {
  const ends = [...levels.slice(1, -1).map(([s]) => s), 22]
  for (let i = 1; i < ends.length; i++) {
    const a = ends[i - 1],
      b = ends[i]
    for (const h of [0.53, 0.84]) k.rod(a, level(a) + h, rail, b, level(b) + h, rail, 0.015, iron, 6)
    const n = Math.max(1, Math.round((b - a) / 1.64))
    for (let j = 0; j < n + Number(i === ends.length - 1); j++) {
      const x = a + ((b - a) * j) / n,
        y = level(x)
      if (Math.abs(x - post) < 0.18) continue
      k.cyl(x, y + 0.44, rail, 0.032, 0.037, 0.91, iron, 8)
      for (const h of [0.53, 0.84, 0.91]) k.cyl(x, y + h, rail, 0.046, 0.046, 0.043, iron, 8)
    }
  }
  k.at(post, level(post), rail, 0, () => {
    k.cyl(0, 0.55, 0, 0.095, 0.106, 1.15, steel, 10)
    k.cyl(0, 5.68, 0, 0.055, 0.081, 9.13, steel, 10)
    k.box(0, 10.22, 0.31, 0.245, 0.125, 0.71, steel)
    k.box(0, 10.148, 0.34, 0.2, 0.025, 0.58, '#eae6d9')
    k.at(-0.088, 2.25, 0, -Math.PI / 2, () => {
      const print = { border: false, height: 1, weight: 700, font: 'Arial, sans-serif', pixelsPerMetre: 720 }
      k.cyl(0, 0.24, 0, 0.153, 0.153, 0.026, '#b32b27', 20, Math.PI / 2)
      k.cyl(0, 0.24, 0.012, 0.117, 0.117, 0.008, '#eeede7', 20, Math.PI / 2)
      k.sign(0, 0.24, 0.023, 0.204, 0.113, '20', 'transparent', '#25262a', 0, print)
      k.box(0, -0.12, 0, 0.275, 0.312, 0.023, '#292a2d')
      k.sign(0, -0.12, 0.015, 0.234, 0.274, 'R', '#eeede7', '#25262a', 0, { ...print, height: 0.79 })
    })
  })
}

function* paint(k: Kit) {
  const frame = (run: () => void) => absolute(k, () => k.at(-393.2, 0, -967.3, terrace.yaw(0), run))
  frame(() => bank(k))
  absolute(k, () => gardenPath(k))
  yield
  frame(() => {
    railing(k)
    k.box(-6.54, 15.57, -1.095, 0.232, 0.478, 2.01, 'stone:#ac9e79')
    for (let i = 0; i < 3; i++) k.box(-6.54, 15.838, -0.425 - i * 0.67, 0.254, 0.067, 0.664, 'stone:#c4b48d')
    const y = level(-2, -0.29)
    k.box(-2.045, y - 0.14, -0.95, 2.89, 0.62, 1.39, 'stone:#bfb99a')
    for (let i = 0; i < 5; i++) {
      const x = -2.045 + 0.59 * (i - 2)
      k.box(x, y + 0.19, -0.95, 0.582, 0.083, 1.44, i % 2 ? 'stone:#c4bf9d' : 'stone:#d0caac')
    }
  })
  // The two rounded ends extend 0.36 m beyond these centres. Keep the
  // foliage just inside the stone curb, with tips breaking over the top.
  thicket(k, [terrace.at(-3.09, -0.95), terrace.at(-1, -0.95)], 1.2, 2.2, {
    core: ['#718b58', '#738352', '#6f8551'],
    tints: ['#b7c691', '#a5bb82', '#c9d79e', '#a2b978'],
    rough: 0.044,
    sprays: 22,
    size: 0.37,
  })
  yield
  // Follow the very same offsets and intermediate bends as the kerbs.
  const way = region.roads.find((r) => r.id === 'w141699666')!
  terrain(k, () => {
    for (const i of [1, 2]) {
      const section = roadSection(way, i)
      const stops = [i === 1 ? 6 / section.d : 0, ...(section.bends ?? []), 1]
      for (let j = 1; j < stops.length; j++)
        for (const side of [-1, 1])
          for (const inset of [0.2, 0.36]) {
            const r = side * (section.half - inset)
            strip(k, section, r - 0.032, r + 0.032, 'marking:#d9bf70', -0.002, stops[j - 1], stops[j])
          }
    }
  })
}

export default {
  homes: { w130065922: cottage, w130065923: cottage, w130065914: cottage },
  paint,
  ribbon(k, way, index, section) {
    const { half, d } = section
    const finish = roadFinish(way, false, index)
    if (index) return strip(k, section, -half, half, finish, -0.021)
    // Along the first mapped leg the origin of the terrace is at 17.35 m.
    strip(k, section, -half, half, finish, -0.021, 0, (17.35 + levels[0][0]) / d)
    strip(k, section, -half, half, finish, -0.021, (17.35 + levels.at(-1)![0]) / d, 1)
  },
} satisfies Place
