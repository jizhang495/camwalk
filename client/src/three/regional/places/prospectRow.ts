import type { Vec2 } from '../../../geo'
import { rigid } from '../../kit'
import { leafyShrub } from '../../plants'
import { yawOf } from '../../streetPlan'
import { kerbside } from '../kerbside'
import { bush } from '../orchardPlants'
import { bollard } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { along, gardenWall, lampColumn, pave } from '../placeParts'
import { pressFence, pressFrame, rowFrame, yardParts } from '../prospectPlan'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { aprons, bed, bollards, corners, fence, kerbs, lamp, lines, mouths, nameWall, paths, shrubs } from './plans/prospectRow'

// The road and pavements of Prospect Row and the south end of Eden Street, the yard wall of The
// Cricketers, the garden fences of The Free Press and the bed at the end of City Road.
// https://www.geograph.org.uk/photo/7651122 (3 March 2023), the yard wall and its dark green gate
// https://www.geograph.org.uk/photo/5810677 (17 June 2018), the pales of the garden
// https://www.geograph.org.uk/photo/710689 (22 February 2008), the bed and its stone edge
const sides = new Map(
  (Object.keys(kerbs) as (keyof typeof kerbs)[]).map((id) => [
    id as string,
    {
      edges: kerbs[id],
      lines: lines[id],
      open: { [-1]: kerbOf(kerbs[id][-1], mouths[id][-1], []), 1: kerbOf(kerbs[id][1], mouths[id][1], []) },
    },
  ])
)
const old = 'stock:#bdb39b',
  wood = 'matte:#5d5145'

/** A line moved to its left, for the back of a kerb. */
const beyond = (line: Vec2[], by: number) =>
  line.map((p, i): Vec2 => {
    const a = line[Math.max(0, i - 1)],
      b = line[Math.min(line.length - 1, i + 1)],
      d = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [p[0] + ((b[1] - a[1]) / d) * by, p[1] - ((b[0] - a[0]) / d) * by]
  })

export default {
  ribbon(k, f, index, section) {
    const { edges, lines, open } = sides.get(f.id)!
    if (!index) kerbMarks(k, f.id, edges, lines, [], open)
    kerbside(k, f, index, section, -1, open[-1])
    kerbside(k, f, index, section, 1, open[1])
  },
  *paint(k) {
    for (const ring of aprons) pave(k, ring, -0.02, 'asphalt:#c0bbb1')
    for (const [i, ring] of paths.entries()) pave(k, ring, -0.02, i ? 'asphalt:#aeaaa2' : 'pavement:#a59d8d')
    for (const [i, { kerb, back }] of corners.entries()) {
      const inner = beyond(kerb, i ? -0.13 : 0.13)
      pave(k, [...kerb, ...inner.reverse()], 0.02, 'stone:#b2ada3')
      pave(k, [...kerb, ...back], 0.014, 'asphalt:#aeaaa2')
    }
    yield
    const [west, gate, east] = yardParts
    for (const line of [west, east]) gardenWall(k, line, 2.36, old, 'stock:#a59b83', 0.23)
    along(k, gate, 2, (w) => {
      k.box(0, 1.08, 0, w - 0.06, 2.06, 0.06, 'enamel:#24372f')
      for (let i = -3; i <= 3; i++) k.box((i / 7) * w, 1.08, 0, 0.016, 2.02, 0.072, '#16241e')
      for (const s of [-1, 1]) k.box((s * w) / 2, 1.15, 0, 0.09, 2.34, 0.12, '#1d2c26')
      k.box(0, 2.24, 0, w + 0.1, 0.1, 0.14, '#1d2c26')
    })
    yield
    // Dark boards beside the gable of The Free Press, then pointed pales along the pavement.
    const place = (line: Vec2[]) => line.map(([u, v]) => pressFrame(u, v))
    for (const [line, tint] of [
      [place(pressFence.boards), wood],
      [fence, 'matte:#6a4632'],
    ] as [Vec2[], string][])
      along(k, line, 1.8, (size) => {
        const n = Math.round(size / 0.15)
        for (let i = 0; i < n; i++) k.box(((i + 0.5) / n - 0.5) * size, 0.9, 0, 0.14, 1.78, 0.025, tint)
        for (const y of [0.4, 1.45]) k.box(0, y, -0.035, size, 0.09, 0.045, tint)
        k.box(-size / 2, 0.93, -0.05, 0.1, 1.9, 0.1, tint)
      })
    lampColumn(k, lamp[0], lamp[1], Math.PI, 5.2, 'metal:#979c9d')
    // Yard wall behind No. 6. Its painted name faces the path from the north, below the ivy.
    gardenWall(k, nameWall, 2.1, 'stock:#c4b592', 'stock:#a59b83', 0.23)
    const [, a, b] = nameWall
    rigid(k, k.ground(...a), () =>
      k.at(a[0], 0, a[1], yawOf(b, a), () => {
        k.at(0, 0, 0, 0, () => {
          k.sign(-1.75, 1.62, -0.12, 1.5, 0.24, '25 CITY ROAD', 'transparent', '#26282a', Math.PI, {
            font: 'Georgia,serif',
            border: false,
            height: 0.8,
            weight: 600,
            pixelsPerMetre: 260,
          })
        })
      })
    )
    for (let i = 0; i < 6; i++) {
      const t = 0.08 + i * 0.13,
        at: Vec2 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
      rigid(k, k.ground(...at), () =>
        leafyShrub(k, [at[0], 1.95, at[1]], 1.25, 0.75, { core: 'foliage:#46602f', tints: ['#4e6c35', '#5f7f42', '#3d5729'] }, { size: 0.3, seed: i })
      )
    }
    along(k, place(pressFence.pales), 1.8, (size) => {
      const n = Math.round(size / 0.15)
      for (let i = 0; i < n; i++) {
        const x = ((i + 0.5) / n - 0.5) * size
        k.box(x, 0.56, 0, 0.085, 1.08, 0.022, wood)
        k.cyl(x, 1.13, 0, 0.004, 0.06, 0.08, wood, 4, 0, Math.PI / 4)
      }
      for (const y of [0.3, 0.85]) k.box(0, y, -0.035, size, 0.08, 0.045, wood)
      k.box(-size / 2, 0.58, -0.05, 0.09, 1.2, 0.09, wood)
    })
    for (const [u, v, high, wide] of shrubs) {
      const [x, z] = pressFrame(u, v)
      bush(k, x, z, high, wide, ['#4f6d38', '#64824a', '#3f5a2f'])
    }
    yield
    // The rose beside the door of No. 2, seen in 2025, and shrubs behind the railings. The rose also
    // climbs over the hood and the window, which is left out.
    for (const [u, v, high, wide, bloom] of [
      [19.45, -0.85, 2, 1.45, '#d98a9c'],
      [22.1, -0.8, 1.5, 1.05, undefined],
      [26, -0.8, 1.35, 1.0, undefined],
      [9.6, -0.75, 1, 0.75, '#e6dfd2'],
    ] as [number, number, number, number, string | undefined][]) {
      const [x, z] = rowFrame(u, v)
      bush(k, x, z, high, wide, ['#50703c', '#638349', '#3f5c30'], 1, bloom)
    }
    for (const at of bollards) bollard(k, at, 0)
    yield
    // Bed with a low edge of stone, shrubs and spiky leaves round its tree.
    const ring = [...bed, bed[0]]
    along(k, ring, 0.7, (size, i) => {
      k.box(0, 0.12, 0, size + 0.02, 0.5, 0.22, 'stone:#b9b2a2')
      k.box(0, 0.38, 0, size - 0.02, 0.07, 0.26, ['stone:#c4bdae', 'stone:#b5ad9c'][i % 2])
    })
    pave(k, bed, 0.3, '#54483a')
    const mid: Vec2 = [bed.reduce((s, p) => s + p[0], 0) / bed.length, bed.reduce((s, p) => s + p[1], 0) / bed.length]
    bed.forEach(([x, z], i) => {
      for (const t of [0.24, 0.62]) {
        const at: Vec2 = [x + (mid[0] - x) * t, z + (mid[1] - z) * t]
        bush(k, ...at, 0.95 + ((i * 3) % 4) * 0.12, 1.15, [
          ['#6f7f52', '#83935f', '#5a6b43'],
          ['#94a08a', '#a7b29b', '#7f8c76'],
          ['#4c6536', '#5f7a45', '#3c532b'],
        ][(i + (t > 0.5 ? 1 : 0)) % 3])
      }
    })
    const spike: Vec2 = [mid[0] - 0.6, mid[1] + 1.4]
    rigid(k, k.ground(...spike), () => {
      for (let i = 0; i < 44; i++) {
        const a = i * 2.4,
          r = 0.22 + (i % 6) * 0.07,
          [c, s] = [Math.cos(a), Math.sin(a)],
          tint = ['#7d8d50', '#8fa05e', '#6d7d45'][i % 3]
        k.rod(spike[0], 0.3, spike[1], spike[0] + r * 0.6 * c, 0.95, spike[1] + r * 0.6 * s, 0.011, tint, 3)
        k.rod(spike[0] + r * 0.6 * c, 0.95, spike[1] + r * 0.6 * s, spike[0] + r * 1.6 * c, 0.98 - r * 0.4, spike[1] + r * 1.6 * s, 0.008, tint, 3)
      }
    })
  },
} satisfies Place
