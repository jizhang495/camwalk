import type { Kit } from '../kit'
import { clothesRail, dummy } from './burleighClothes'
import { counter, lining } from './displayJoinery'
import { band, felt, parade } from './miltonParade'
import { fascia, iron, leaf, white, window } from './miltonShopfronts'
import type { BuildingDetail } from './types'

// The shop image shows a deep tiled threshold on the left. Keep the
// right window out at the pavement and turn it into the recessed door.
// https://www.each.org.uk/our-shops/
// https://www.each.org.uk/app/uploads/2023/02/Featured-images-2.png
const brick = 'brick:#af6948',
  frame = '#666764',
  pale = '#afa99f'
const display = ['#7d718c', '#90634c', '#967236', '#465e6e', '#a34e73']

function bay(k: Kit, w: number) {
  const deep = 1.154,
    turn = w * 0.661,
    head = 2.929
  fascia(k, w, band, band - head, {
    name: 'East Anglia’s Children’s Hospices',
    paint: '#8d8980',
    ink: white,
    lettering: w * 0.62,
  })
  k.box(turn / 2, 0.039, -deep / 2, turn, 0.091, deep + 0.042, 'flags:#574f46')
  k.box(turn / 2, head + 0.019, -deep / 2, turn, 0.052, deep + 0.072, '#bfbaa8')
  k.at(0, 0, -deep, 0, () => {
    // Keep the separate private door visible at the left.
    k.box(0.714, 1.455, 0, 1.423, 2.975, 0.184, frame)
    k.box(0.757, 1.178, 0.1, 1.018, 2.232, 0.068, '#514f4a')
    k.box(0.803, 1.149, 0.148, 0.318, 0.078, 0.056, iron)
    k.box(0.779, 1.831, 0.154, 0.736, 0.586, 0.074, 'glass:#495352')
    const end = turn - 1.126
    window(k, 1.395, end, head, frame, 0.277)
    leaf(k, turn - 0.553, head, frame)
    k.box(turn - 0.553, 1.494, 0.069, 0.422, 0.594, 0.027, white)
    k.box(turn - 0.553, 1.521, 0.09, 0.329, 0.356, 0.015, '#7c4973')
    k.at((1.395 + turn) / 2, 0, -0.037, 0, () =>
      lining(k, turn - 1.395, head + 0.057, 3.296, '#d6c5ab', '#927762')
    )
    k.at(3.61, 0, -2.588, 0, () => counter(k, 2.161, frame, '#c6ac89'))
    k.at(2.681, 0, -1.71, 0, () => clothesRail(k, 1.885, display))
    k.box(2.779, 0.491, -0.601, 2.124, 0.216, 0.648, frame)
    for (const [i, x] of [2.233, 2.856, 3.574].entries()) {
      k.box(x, 0.823, -0.651, 0.459, 0.391, 0.233, display[i])
      k.rod(x - 0.159, 1.062, -0.656, x + 0.159, 1.062, -0.656, 0.019, pale, 7)
    }
  })
  k.at(turn, 0, -deep, -Math.PI / 2, () => window(k, 0, deep, head, frame, 0.389))
  window(k, turn, w, head, frame, 0.387)
  k.at((turn + w) / 2, 0, -0.037, 0, () => {
    k.at(0, 0, -deep, 0, () => lining(k, w - turn, head + 0.073, 3.279, '#cec2ae', '#806851'))
    k.box(0, -0.015, -deep / 2, w - turn, 0.037, deep, '#806851')
    k.box(0, head + 0.011, -deep / 2, w - turn, 0.131, deep, pale)
    k.box((w - turn) / 2, head / 2, -deep / 2, 0.051, head, deep, pale)
    k.at(0, 0, -2.441, 0, () => clothesRail(k, 2.316, display, true))
    for (const [i, x] of [-0.921, -0.037, 0.852].entries()) dummy(k, x, -0.451, display[i + 2], i === 1, 0.409)
  })
}
const model: BuildingDetail = {
  id: 'w629906244',
  name: 'East Anglia’s Children’s Hospices',
  aliases: ['EACH Milton Road'],
  view: [1090.154, -1800.419, 1083.69, -1803.555, 2.989],
  wall: brick,
  roof: felt,
  eaves: 6.729,
  roofRise: 0,
  mass(k, { points }) {
    if (points.length !== 5) return false
    parade(k, points, 1, 2, 3, brick, 6.729, (w) => bay(k, w))
    return true
  },
}
export default model
