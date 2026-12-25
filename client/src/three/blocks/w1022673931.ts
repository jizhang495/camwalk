import { broadTree } from '../regional/castleEndTrees'
import { grounds, onSite, pave } from '../regional/hamiltonParts'
import { onMap } from '../regional/hamiltonPlan'
import { regisFlats } from '../regional/regisFlats'
import type { BuildingDetail } from './types'

// 47 Hamilton Road. The sources stand with the painter in regisFlats.ts.
const model: BuildingDetail = {
  id: 'w1022673931',
  name: '47 Hamilton Road',
  view: [886.4, -1168.7, 893.6, -1177.8, 5],
  wall: 'stock:#cfc6ba',
  roof: 'matte:#40464c',
  eaves: 9.2,
  mass(k) {
    onSite(k, 'regis', () => {
      regisFlats(k)
      // Block paving for the cars, and a bed along the front.
      const drive = 'flags:#bdb8ae'
      pave(
        k,
        [
          [-7.6, -8.6],
          [18.8, -8.6],
          [18.8, -1.9],
          [-7.6, -1.9],
        ],
        drive
      )
      pave(
        k,
        [
          [4.7, -1.9],
          [7.8, -1.9],
          [7.8, 2],
          [4.7, 2],
        ],
        drive
      )
      for (const [a, b] of [
        [-7.6, 4.6],
        [8, 18.8],
      ])
        pave(
          k,
          [
            [a, -1.9],
            [b, -1.9],
            [b, 1],
            [a, 1],
          ],
          'soil:#6b5a47',
          -0.01
        )
      if (k.scope === 'building') return
      for (const [a, b] of [
        [-7.6, 4.6],
        [8, 18.8],
      ])
        k.box((a + b) / 2, 0.03, 1.95, b - a, 0.1, 0.1, '#b9b4aa')
    })
    grounds(k, 'regis', {
      shrubs: Array.from({ length: 15 }, (_, i) => {
        const u = -6.6 + i * 1.72
        return {
          at: [u, -1.1 + (i % 3) * 0.18] as [number, number],
          wide: 0.75 + (i % 4) * 0.12,
          high: 0.75 + ((i * 7) % 5) * 0.13,
          tint: i % 3 ? '#4c6638' : '#6b8047',
          seed: i + 3,
        }
      }).filter(({ at: [u] }) => u < 4.2 || u > 8.3),
    })
    if (k.scope === 'district')
      broadTree(k, {
        at: onMap('regis')(-6.9, -2.4),
        h: 6.2,
        clear: 1.7,
        r: 1.25,
        girth: 0.09,
        tints: ['#7f9c5c', '#8fa45c', '#90ab68'],
        bark: '#6f6456',
        limbs: 8,
        sprays: 20,
        size: 0.42,
      })
    return true
  },
}
export default model
