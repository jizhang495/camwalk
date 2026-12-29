import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { litterBin } from '../matthewsGroundParts'
import { stand } from '../parkerFurniture'
import { piecesTree } from '../piecesTrees'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { arch, bin, depth, lean, leaning, shade, span, yaw } from './plans/dianaGarden'

// The planted cross and outer beds from the 1 m EA surface. Keep the
// grass and the four paths exposed between them. Dimensions are radii.
// The source photograph and estimates are in plans/dianaGarden.ts.
const beds: [x: number, z: number, length: number, width: number, turn: number][] = [
  [486.4, -253.3, 1.94, 1.03, 1.65],
  [486.3, -249.1, 1.92, 1.11, 1.48],
  [493.7, -259.1, 2.16, 1.08, 0.06],
  [498.3, -258.8, 1.7, 0.92, -0.16],
  [503, -253.8, 1.89, 1.01, 1.72],
  [503.1, -248.5, 2.52, 1.18, 1.45],
  [491.6, -242.7, 2.12, 1.04, 0.12],
  [496.4, -242.7, 2.22, 1.03, 0.05],
  [491.2, -251.1, 0.91, 0.79, 1.6],
  [495.1, -254.1, 0.93, 0.76, 0.12],
  [498, -250.2, 0.93, 0.74, 1.48],
  [494.5, -247.2, 0.87, 0.69, 0.07],
]

const leaves = ['#5d7737', '#557333', '#365025', '#8d934b', '#526628']
const pale = ['#fff4da', '#f1dbd0', '#e7cf9f']

// Small groups of open flowers. Shade the petals towards their centre.
function flowers(k: Kit, x: number, y: number, z: number, seed: number) {
  for (let i = 0; i < 6; i++) {
    const turn = i * 2.4 + seed
    const r = 0.05 + i * 0.036
    const u = x + Math.cos(turn) * r
    const v = z + Math.sin(turn) * r
    const h = y - 0.43 * r + 0.04 * Math.sin(3 * turn)
    // Outer flowers face out over the bed, the centre opens upwards.
    const tilt = 0.22 + 0.21 * i
    const petal = (j: number): [number, number, number] => {
      const angle = (j * Math.PI) / 3
      const along = Math.cos(angle) * 0.083
      const out = Math.sin(angle) * 0.083
      return [
        u + along * Math.cos(turn) * Math.cos(tilt) - out * Math.sin(turn),
        h - along * Math.sin(tilt) + 0.011 * Math.cos(3 * angle),
        v + along * Math.sin(turn) * Math.cos(tilt) + out * Math.cos(turn),
      ]
    }
    for (let j = 0; j < 6; j++)
      k.tri([u, h + 0.035, v], petal(j + 1), petal(j), pale[(seed + i) % 3], undefined, [0.74, 1, 1])
  }
}

function bed(k: Kit, [x, z, long, wide, turn]: (typeof beds)[number], seed: number) {
  const at = (u: number, v: number): Vec2 => [
    x + u * Math.cos(turn) + v * Math.sin(turn),
    z - u * Math.sin(turn) + v * Math.cos(turn),
  ]
  const edge = Array.from({ length: 16 }, (_, i) => {
    const a = (i * Math.PI) / 8
    return at(Math.cos(a) * long, Math.sin(a) * wide)
  })
  pave(k, edge, -0.021, 'soil:#574333')
  const inner = seed >= 8
  const n = inner ? 4 : Math.round(4 * long)
  // Taller backing on either flank. Low pale flowers face the lawn.
  const backing = seed === 2 || seed === 5
  for (let i = 0; i < n; i++) {
    const a = i * 2.4 + seed
    const radius = Math.sqrt((i + 0.5) / n)
    const [u, v] = at((long - 0.38) * Math.cos(a) * radius, (wide - 0.33) * Math.sin(a) * radius)
    const high = (inner ? 0.49 : backing ? 1.41 : 0.8) + 0.15 * Math.cos(a * 3)
    const tint = backing && i % 3 ? '#4d4a27' : leaves[(seed + i) % 5]
    rigid(k, k.ground(u, v), () => {
      leafyShrub(k, [u, -0.04, v], inner ? 0.82 : backing ? 1.52 : 1.18, high, foliage(tint), {
        seed: a,
        cards: inner ? 19 : 29,
      })
      if (!backing && (!inner || i % 2)) flowers(k, u, high * 0.89, v, seed + i)
    })
  }
}

// A pair of curved iron ribs carries the climbers above the approach.
// Only the outside outline and some pale blooms resolve in the photograph.
function arbour(k: Kit) {
  const iron = 'enamel:#192920'
  const spring = 2.03
  stand(k, arch, yaw, () => {
    for (const side of [-1, 1]) {
      const x = side * span
      for (const end of [-1, 1]) {
        const z = end * depth * 0.5
        k.rod(x, -0.1, z, x, spring, z, 0.029, iron, 6)
      }
      for (let i = 0; i < 5; i++) {
        const y = 0.21 + i * 0.39
        k.rod(x, y, -depth / 2, x, y, depth / 2, 0.018, iron, 5)
        leafyShrub(
          k,
          [x, y - 0.27, Math.sin(i * 3.6) * 0.16],
          0.81,
          0.81,
          foliage(i % 2 ? '#36511e' : '#243d1d'),
          {
            seed: side * i,
            cards: 20,
          }
        )
      }
    }
    const point = (i: number, z: number): [number, number, number] => {
      const t = (i * Math.PI) / 12
      return [span * Math.cos(t), spring + 0.94 * Math.sin(t), z]
    }
    for (let i = 0; i <= 12; i++) {
      k.rod(...point(i, -depth / 2), ...point(i, depth / 2), 0.018, iron, 5)
      if (i === 12) break
      for (const z of [-depth / 2, depth / 2]) k.rod(...point(i, z), ...point(i + 1, z), 0.028, iron, 6)
      const [x, y, z] = point(i + 0.5, Math.sin(i * 2.4) * 0.17)
      leafyShrub(k, [x, y - 0.23, z], 0.91, 0.71, foliage(i % 2 ? '#486827' : '#354521'), {
        seed: i,
        cards: 23,
      })
      if (i % 3 === 1) flowers(k, x, y + 0.32, z + 0.18, i)
    }
  })
}

function meadow(k: Kit) {
  for (let i = 0; i < 190; i++) {
    const a = i * 2.39996
    const r = Math.sqrt(i / 190)
    const x = leaning[0] + 5.9 * r * Math.cos(a)
    const z = leaning[1] + 3.4 * r * Math.sin(a)
    rigid(k, k.ground(x, z), () =>
      clump(k, [x, -0.06, z], 0.49 + 0.17 * Math.cos(3 * a), 0.89, i % 3 ? '#94ad60' : '#abaf60', {
        seed: a,
        cards: 5,
      })
    )
  }
}

export default {
  *paint(k) {
    arbour(k)
    yield
    litterBin(k, bin)
    for (const [i, group] of beds.entries()) {
      bed(k, group, i)
      yield
    }
    meadow(k)
    yield
    piecesTree(k, {
      at: leaning,
      height: 12.7,
      clear: 2.2,
      radius: 6.9,
      girth: 0.24,
      lean,
      colours: ['#425d29', '#526835', '#4e7129', '#698249'],
    })
    yield
    // The winter surface gives a sparse 8 m return here. Estimate the full
    // leaf-on outline from the people beneath it, not the precise species.
    piecesTree(k, {
      at: shade,
      height: 16.9,
      clear: 2.5,
      radius: 9.8,
      girth: 0.39,
      colours: ['#6a883a', '#678a3b', '#548229', '#79924b'],
    })
  },
} satisfies Place
