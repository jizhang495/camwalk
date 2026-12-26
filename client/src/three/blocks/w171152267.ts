import { backs, chimney, keyed, reds, sooty, terrace, whitewash, type Front } from '../regional/cityRoadTerraces'
import { eavesGutter, pierced, sash, scanOf, slate, slopes, wallOn } from '../regional/johnStreetParts'
import { axes } from '../regional/quaysidePlan'
import { box } from '../regional/tramYardParts'
import type { BuildingDetail } from './types'

// 48 to 54 City Road, west side towards Fitzroy Street: later and taller cottages of painted brick
// with curved window heads, keystones and round doors side by side.
// https://www.geograph.org.uk/photo/7773542 (14 May 2024): the lilac 48 with its green door, the
// white 49 with a blue door and a gabled dormer, the white front beside it, stack with red pots
// https://www.geograph.org.uk/photo/864715 (29 June 2008): the white fronts beyond the tree and a
// yellow brick one near the end
// The party lines, everything north of the third house and all of the rear are estimates.
// Eaves, ridges and the rooms behind follow the height survey of 2019.
const w = (37.29 - 1.7) / 7,
  lilac = 'paintedStock:#dcd6e2',
  buff = 'gault:#c4a873'
const look = { window: keyed, foot: false } as const
const left = (paint: string, brick: string, more: Partial<Front> = {}): Front => ({ w, brick, door: [0.72, paint, 'key'], low: [3.55], high: [1.45, 3.65], ...look, ...more })
const right = (paint: string, brick: string, more: Partial<Front> = {}): Front => ({ w, brick, door: [w - 0.72, paint, 'key'], low: [1.5], high: [1.45, 3.65], ...look, ...more })
const homes: Front[] = [
  right('#23a048', lilac, { pipe: false }),
  left('#22306e', whitewash),
  right('#3a4048', whitewash, { pipe: '#e4e1d8' }),
  left('#9aa7a0', whitewash),
  right('#7a2f2b', whitewash, { pipe: false }),
  left('#2d3f35', 'paintedStock:#e9e2cb'),
  right('#e9e5da', buff),
]

const model: BuildingDetail = {
  id: 'w171152267',
  name: '48 to 54 City Road',
  view: [950.8, -249.8, 943.4, -248.4, 3],
  wall: scanOf(whitewash),
  roof: scanOf(slate),
  eaves: 5.65,
  mass(k, site) {
    const p = site.points
    if (p.length !== 12) return false
    const f = axes(p[2], p[3])
    const rows = { lower: [0.85, 0.92, 1.75], upper: [3.6, 0.88, 1.7] } as { lower: [number, number, number]; upper: [number, number, number] }
    terrace(k, site, f, 1.7, { eaves: 5.7, ridge: 8.4, rear: 5.85, at: 4.15, deep: 8.4 }, homes, {
      ...rows,
      pots: { 1: reds(2), 3: reds(4, 1), 5: reds(3), 6: reds(4, 2) },
      rear: [9.4, 13.4, 23.3, 27.6, 33],
      ends: ['gable', 'gable'],
    })
    chimney(k, f, [2.05, 4.15], 8.4, reds(2), 0.8)
    // White dormer with a slated gable over 49, its cheeks boarded.
    const s = 1.7 + w * 1.55,
      [d0, d1] = [0.75, 3.9],
      [half, sill, plate, top] = [1.05, 6, 7.65, 8.35],
      board = 'enamel:#e9e8e2'
    wallOn(k, site, f, [s - half, d0], [s + half, d0], () =>
      pierced(k, [[0, sill], [2 * half, sill], [2 * half, plate], [half, top], [0, plate]], board, [
        { ...sash(half, sill + 0.35, 1.25, 1.2, { cols: 1, rails: [], reveal: undefined, deep: 0.05, ledge: '#d8d5cb' }), leaves: 2 },
      ])
    )
    wallOn(k, site, f, [s + half, d0], [s + half, d1], ({ w: long }) => pierced(k, box(0, sill, long, plate), board, []))
    wallOn(k, site, f, [s - half, d1], [s - half, d0], ({ w: long }) => pierced(k, box(0, sill, long, plate), board, []))
    slopes(
      k,
      f,
      [
        [[s - half - 0.12, d0 - 0.15, plate - 0.08], [s, d0 - 0.15, top + 0.05], [s, d1 + 0.3, top + 0.05], [s - half - 0.12, d1 + 0.3, plate - 0.08]],
        [[s, d0 - 0.15, top + 0.05], [s + half + 0.12, d0 - 0.15, plate - 0.08], [s + half + 0.12, d1 + 0.3, plate - 0.08], [s, d1 + 0.3, top + 0.05]],
      ],
      slate
    )
    // Yard wall and a low store at the south end.
    wallOn(k, site, f, [-0.02, 0], [1.7, 0], ({ w: long, base }) => {
      pierced(k, box(0, base, long, 2.3), sooty, [])
      k.box(long / 2, 2.34, -0.1, long, 0.1, 0.32, '#a59c8a')
    })
    wallOn(k, site, f, [-0.02, 8.2], [-0.02, 0], ({ w: long, base }) => pierced(k, box(0, base, long, 2.3), sooty, []))
    wallOn(k, site, f, [1.7, 8.2], [-0.02, 8.2], ({ w: long, base }) => {
      pierced(k, box(0, base, long, 2.5), sooty, [])
      eavesGutter(k, [0, long], 2.5, 0.1)
    })
    slopes(k, f, [[[-0.05, -0.02, 2.36], [1.72, -0.02, 2.36], [1.72, 8.25, 2.56], [-0.05, 8.25, 2.56]]], 'metal:#73777a')
    backs(k, site, f, 8.35, sooty, [
      [1.65, 3, 11.75, 3, 2.4],
      [3, 7.45, 11.8, 5.2, 4.7],
      [14.95, 17.6, 12, 3.1, 2.4],
      [17.6, 20.8, 12.15, 5.2, 4.7],
    ])
    return true
  },
}
export default model
