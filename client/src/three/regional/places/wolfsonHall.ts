import { region } from '../../../geo/region'
import { foundationLevel } from '../../foundations'
import { rigid, type Kit } from '../../kit'
import type { P3 } from '../placeParts'
import type { Place } from '../placePainters'
import { bench } from '../girtonGarden'
import { landing } from '../wolfsonHallPlan'
import { seats, urns, yaw } from './plans/wolfsonHall'

const diningHall = region.buildings.find((site) => site.id === 'w24620505')!
const leeHall = region.buildings.find((site) => site.id === 'w24620646')!

// Spiky cordylines in ribbed stone urns at the corner of the arcade.
// The paired pots at Lee Hall have lower, arching variegated leaves.
// https://www.cambridge-colleges.co.uk/wp-content/uploads/2020/12/IMG_3771-1024x683.jpg
// https://www.cambridge-colleges.co.uk/wp-content/uploads/2020/12/IMG_3833-1024x683.jpg
function strapLeaves(k: Kit, kind: (typeof urns)[number]['kind']) {
  const tall = kind === 'court',
    lee = kind === 'lee'
  const shades = tall
    ? ['#5c2b31', '#923b4c', '#773039', '#703134']
    : ['#79993f', '#a3b36a', '#475e2b', '#687d35']
  for (let i = 0; i < 47; i++) {
    const a = i * 2.4,
      u = Math.cos(a),
      v = Math.sin(a),
      m = ((i * 13) % 47) / 47
    const h =
      (tall ? 1.42 - 0.284 * m : lee ? 1.124 - 0.187 * m : 0.847 - 0.21 * m) + 0.064 * Math.sin(i * 1.81)
    const tip = tall ? h + 0.458 - 1.225 * m : lee ? 0.115 + 0.631 * m : 1.095 - 0.642 * m
    const r = tall ? 0.335 + 0.302 * m : lee ? 0.438 + 0.227 * m : 0.134 + 0.245 * m
    const p = (d: number, y: number, t = 0): P3 => [d * u - t * v, y, d * v + t * u]
    const start = p(0.049, tall ? 1.058 : 0.439)
    const left = p(r * 0.62, h, -0.059),
      right = p(r * 0.62, h, 0.059),
      end = p(r, tip)
    const tone = shades[i % 4]
    k.tri(start, left, right, tone)
    k.tri(left, end, right, tone)
    k.tri(start, right, left, tone)
    k.tri(right, end, left, tone)
  }
}

function urn(k: Kit, kind: (typeof urns)[number]['kind']) {
  const stone = '#c2ad8b',
    clay = '#86422f'
  if (kind === 'lee') {
    k.cyl(0, 0.224, 0, 0.341, 0.249, 0.448, clay, 10)
    k.cyl(0, 0.429, 0, 0.369, 0.369, 0.075, '#a05641', 10)
    strapLeaves(k, kind)
    return
  }
  k.box(0, 0.045, 0, 0.337, 0.09, 0.337, stone)
  k.cyl(0, 0.141, 0, 0.135, 0.17, 0.108, stone, 10)
  k.cyl(0, 0.286, 0, 0.268, 0.149, 0.201, stone, 10)
  k.cyl(0, 0.424, 0, 0.218, 0.271, 0.102, stone, 10)
  k.cyl(0, 0.49, 0, 0.259, 0.251, 0.05, stone, 10)
  if (kind === 'court') {
    for (let i = 0; i < 10; i++) {
      const u = Math.sin((i * Math.PI) / 5),
        v = Math.cos((i * Math.PI) / 5)
      k.rod(u * 0.172, 0.214, v * 0.172, u * 0.265, 0.391, v * 0.265, 0.019, '#ae9876', 5)
    }
    k.cyl(0, 0.784, 0, 0.077, 0.061, 0.617, '#6a4e33', 7)
  }
  strapLeaves(k, kind)
}

export default {
  *paint(k) {
    const level = foundationLevel(diningHall)
    for (const [x, z] of seats)
      rigid(k, level + landing, () => k.at(x, 0, z, yaw, () => bench(k, 'wood:#594131')))
    yield
    for (const {
      at: [x, z],
      yaw: turn,
      kind,
    } of urns) {
      const y = kind === 'lee' ? foundationLevel(leeHall) + 0.033 : level + (kind === 'court' ? landing : 0.07)
      rigid(k, y, () => k.at(x, 0, z, turn, () => urn(k, kind)))
      yield
    }
  },
} satisfies Place
