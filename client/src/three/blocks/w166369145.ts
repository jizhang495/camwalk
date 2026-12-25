import type { Vec2 } from '../../geo'
import { ashleyHotel } from '../regional/ashleyHotel'
import { broadTree } from '../regional/castleEndTrees'
import { terraceHouses } from '../regional/chestertonTerrace'
import { chequers, grounds, onSite, steps } from '../regional/hamiltonParts'
import { garden, onMap } from '../regional/hamiltonPlan'
import { lucyVillas } from '../regional/lucyVillas'
import { terrain, type Kit } from '../kit'
import type { BuildingDetail } from './types'

// 74 to 88 Chesterton Road, one outline on the map: the Ashley Hotel (74 and 76),
// four gault houses (78 to 84) and two houses of Lucy Cavendish College.
// Sources stand with each painter. Party walls follow the stacks, ridges and rear
// wings in the survey of 2022.
const asphalt = 'asphalt:#aeaaa2',
  tarmac = 'asphalt:#a09b93'

function gardens(k: Kit) {
  const quad = (u0: number, u1: number, v0: number, v1: number): Vec2[] => [
    [u0, v0],
    [u1, v0],
    [u1, v1],
    [u0, v1],
  ]
  grounds(k, 'terrace', {
    coping: '#b0a285',
    paving: [
      // Public pavement up to the garden walls.
      { ring: quad(0, 31, garden - 2.7, garden), finish: asphalt },
      { ring: quad(31, 60, garden - 2.7, garden), finish: asphalt },
      // Open forecourt of 88.
      { ring: quad(0.1, 7.5, garden, -0.05), finish: tarmac },
      { ring: quad(8.4, 10.3, garden, -1.4), finish: 'flags:#b7b0a2' },
      { ring: quad(45.6, 47.6, garden, -1.5), finish: 'flags:#b7b0a2' },
      { ring: quad(35.8, 37.95, garden, -1.4), finish: 'flags:#b2a992' },
      { ring: quad(38.4, 40.1, garden, -1.4), finish: 'flags:#b2a992' },
      // Gravel court behind the hotel.
      { ring: quad(45.8, 62.6, 17.4, 26), finish: 'aggregate:#cdb48c' },
      { ring: quad(47.4, 49.2, 12.7, 17.4), finish: 'aggregate:#cdb48c' },
    ],
    shrubs: [
      { at: [1.7, -3.2], wide: 2.2, high: 4.3, tint: '#33462b' },
      { at: [26.9, -2.1], wide: 0.9, high: 0.9, tint: '#a9b86a' },
      { at: [29.4, -4.2], wide: 2.2, high: 1.3, tint: '#56703c' },
      { at: [40.9, -4.5], wide: 1.7, high: 1.35, tint: '#a8b559' },
      { at: [42.8, -4.7], wide: 1.8, high: 1.1, tint: '#7f9a4c' },
      { at: [44.6, -4.4], wide: 1.8, high: 2.1, tint: '#7d8f4a' },
      // Clipped golden cypresses in front of the hotel.
      { at: [47.8, -3.5], wide: 1.9, high: 2.1, tint: '#9fb04a' },
      { at: [51.1, -3.6], wide: 2, high: 2.2, tint: '#9fb04a' },
      { at: [59.6, 16.4], wide: 1.6, high: 1.2, tint: '#6d8442' },
    ],
  })
  onSite(k, 'terrace', () => {
    chequers(k, [22, 23.5], [garden, -1.6], ['stone:#8c4a35', 'stone:#33332f'])
    chequers(k, [23.95, 25.35], [garden, -1.6], ['stone:#e0dcce', 'stone:#33332f'])
    // Raised walk to the porch of the hotel, with steps from the side road.
    terrain(k, () => {
      k.box(60.9, 0.42, -3.2, 4, 1.02, 4.2, '#a79c86')
      k.box(60.9, 0.94, -3.2, 3.9, 0.05, 4.15, '#8f887a')
      k.at(60.9, 0, -1.1, 0, () => steps(k, 0, 2.6, 0.94, 0.05, 5, '#a59d8d'))
    })
  })
  const at = onMap('terrace')
  if (k.scope === 'district')
    broadTree(k, {
      at: at(31.6, -3.9),
      h: 7.4,
      clear: 2.2,
      r: 2.4,
      girth: 0.13,
      tints: ['#7f9c5c', '#6f8c4f', '#90ab68'],
      bark: '#6b6052',
      limbs: 11,
      sprays: 28,
      size: 0.6,
    })
}

const model: BuildingDetail = {
  id: 'w166369145',
  name: '74 to 88 Chesterton Road',
  aliases: ['Ashley Hotel'],
  view: [746.6, -1212.5, 748.7, -1203.6, 4.4],
  wall: 'stock:#cdb98c',
  roof: 'slate:#a09798',
  eaves: 8.45,
  mass(k) {
    onSite(k, 'terrace', () => {
      terraceHouses(k)
      lucyVillas(k)
      ashleyHotel(k)
    })
    gardens(k)
    return true
  },
}
export default model
