import type { Kit } from '../kit'
import { counter, lining, shelves } from '../blocks/displayJoinery'
import { mannequin } from '../blocks/shopDisplays'
import { spray } from '../blocks/planting'
import { ellipse, panel } from './millPanels'
import { turned, type Profile } from './turnedStone'
import { cup, shelves as backShelves } from './shopProps'

const navy = '#1d2747'
const iron = 'metal:#39363a'
const gold = 'metal:#b88d56'
const oak = '#b4875e'
const milk = '#fff6e6'
const steel = 'metal:#b6b9bc'
const sides = [-1, 1]

// Property particulars on tensioned cables. The little gables, binding
// strips and type lines suggest listings without implying specific offers.
function listings(k: Kit, x: number, height: number, count: number) {
  for (let j = 0; j < count; j++) {
    const u = x + (j - (count - 1) / 2) * 0.568
    for (const s of sides) k.box(u + s * 0.173, height / 2, 0, 0.007, height, 0.007, steel)
    for (const row of [0, 1, 2]) {
      const y = 0.705 + row * 0.524
      k.box(u, y, 0, 0.369, 0.412, 0.02, milk)
      panel(k, u, y + 0.054, 0.014, 0.313, 0.225, '#89b2c8')
      panel(k, u, y - 0.026, 0.015, 0.313, 0.064, '#819568')
      panel(k, u, y + 0.034, 0.016, 0.207, 0.119, (row + j) % 2 ? oak : '#d9bd8a')
      k.tri([u - 0.123, y + 0.087, 0.018], [u + 0.123, y + 0.087, 0.018], [u, y + 0.152, 0.018], navy)
      for (const s of sides) panel(k, u + s * 0.048, y + 0.031, 0.019, 0.036, 0.059, navy)
      panel(k, u, y - 0.112, 0.014, 0.271, 0.027, navy)
      panel(k, u - 0.041, y - 0.158, 0.014, 0.189, 0.011, iron)
    }
  }
}

function desk(k: Kit) {
  for (const s of sides) k.box(s * 0.655, 0.358, 0, 0.066, 0.716, 0.616, oak)
  k.box(0, 0.74, 0, 1.505, 0.048, 0.778, oak)
  k.box(0.28, 0.777, 0, 0.27, 0.026, 0.18, iron)
  k.box(0.28, 0.862, 0, 0.052, 0.144, 0.052, iron)
  k.box(0.28, 1.059, 0, 0.544, 0.34, 0.046, iron)
  k.box(0.28, 1.059, 0.026, 0.499, 0.297, 0.009, '#819aa2')
  k.box(-0.421, 0.78, 0.089, 0.283, 0.032, 0.393, navy, 0, 0.188)
  for (const s of sides) {
    const z = s * 0.669
    k.cyl(-0.28, 0.037, z, 0.214, 0.224, 0.074, iron, 8)
    k.cyl(-0.28, 0.247, z, 0.032, 0.032, 0.346, steel, 6)
    k.box(-0.28, 0.462, z, 0.494, 0.084, 0.434, navy)
    k.box(-0.28, 0.722, z + s * 0.222, 0.468, 0.461, 0.077, navy, s * 0.104)
  }
}

// No. 170 only. The next bay at No. 168 belongs to a separate model.
// https://www.yell.com/biz/hazell-and-kent-ltd-cambridge-10121326/
export function hazellKent(k: Kit, w: number, h: number) {
  k.at(w / 2, 0, 0, 0, () => lining(k, w, h, 5.15, '#dedbd1', '#797d83'))
  k.at(0, 0, -0.16, 0, () => {
    listings(k, 1.5, h, 4)
    listings(k, 4.235, h, 1)
  })
  k.at(1.39, 0, -1.91, Math.PI / 2, () => desk(k))
  k.at(2.324, 0, -3.76, 0, () => counter(k, 2.35, navy, oak))
  k.at(0.665, 0, -4.921, 0, () => shelves(k, 1.079, oak, [navy, '#b29976', '#6a7267'], 5))
  k.box(2.797, 1.764, -5.075, 2.738, 0.638, 0.05, navy)
  k.sign(2.797, 1.78, -5.042, 2.54, 0.392, 'HAZELL & KENT', navy, milk, 0, {
    font: 'Georgia,serif',
    border: false,
  })
  k.cyl(4.386, 0.271, -2.257, 0.185, 0.135, 0.542, navy, 9)
  k.cyl(4.386, 0.845, -2.257, 0.023, 0.043, 0.636, oak, 6)
  for (const y of [0.871, 1.204]) spray(k, 4.386, y, -2.286, 0.413)
}

const clothes = ['#aa5444', '#6b8389', '#d39347', '#3f515f', '#73657a', '#bb986d', '#37564a']
function rail(k: Kit, w: number) {
  for (const s of sides) {
    k.box((s * w) / 2, 0.036, 0, 0.074, 0.072, 0.547, iron)
    k.cyl((s * w) / 2, 0.879, 0, 0.019, 0.019, 1.614, steel, 6)
  }
  k.box(0, 1.655, 0, w, 0.04, 0.04, steel)
  const n = Math.floor(w / 0.142)
  for (let i = 0; i < n; i++) {
    const x = w * ((i + 0.5) / n - 0.5)
    const colour = clothes[i % clothes.length]
    const h = 0.696 + (i % 4) * 0.101
    panel(k, x, 1.593, 0, 0.015, 0.118, gold)
    k.box(x, 1.492 - h / 2, 0, 0.103, h, 0.382, colour, 0, 0.063)
    k.box(x, 1.492, 0, 0.105, 0.099, 0.496, colour, 0.114, 0.063)
    k.box(x + 0.008, 1.359, 0.186, 0.093, 0.304, 0.11, colour, 0.204, 0.063)
  }
}

function donations(k: Kit) {
  k.box(0, 0.413, 0, 1.423, 0.826, 0.584, oak)
  k.box(0, 0.85, 0, 1.48, 0.048, 0.635, '#6f4833')
  cup(k, -0.461, 0.898, 0, 0.106, 0.137, 0.048, gold, 10)
  cup(k, -0.461, 1.145, 0, 0.031, 0.044, 0.446, gold, 7)
  k.cyl(-0.461, 1.445, 0, 0.128, 0.217, 0.279, '#b55240', 12)
  k.cyl(-0.461, 1.307, 0, 0.217, 0.218, 0.018, 'light:#ffe1b7', 12)
  const vase: Profile = [
    [0.071, 0],
    [0.119, 0.186],
    [0.047, 0.288],
    [0.059, 0.378],
  ]
  turned(k, vase, 0.016, 0.874, 0, 1, '#739b8b', 9)
  // The bowls nest, so only the foot of the first, the rims and
  // the inside of the top bowl are exposed.
  for (let i = 0; i < 4; i++) {
    const y = 0.99 + i * 0.054
    const h = i ? 0.036 : 0.107
    cup(k, 0.458, y - 0.009 - h / 2, 0, 0.143, i ? 0.126 : 0.081, h, milk, 10)
    cup(k, 0.458, y, 0, 0.153, 0.143, 0.018, '#566d8a', 10)
  }
  cup(k, 0.458, 1.163, 0, 0.142, 0.142, 0.004, milk, 10)
}

function teddy(k: Kit, x: number, colour: string) {
  // Overlapping plush heads and bodies share a rounded silhouette.
  const shape = [
    [0, -1],
    [0.84, -0.58],
    [1, 0],
    [0.84, 0.58],
    [0, 1],
  ] as const
  for (const y of [0.681, 0.803]) turned(k, shape, x, y, -0.19, 0.089, colour, 8)
  for (const s of sides) {
    turned(k, shape, x + s * 0.066, 0.865, -0.191, 0.046, colour, 6)
    ellipse(k, x + s * 0.032, 0.814, -0.107, 0.009, 0.011, iron, 6)
  }
  ellipse(k, x, 0.783, -0.096, 0.045, 0.033, milk)
  ellipse(k, x, 0.79, -0.093, 0.016, 0.012, iron, 6)
}

// Volunteer photographs show rails of clothes and donated household goods.
// https://millroadcambridge.org/blogs/members/romsey-mill-charity-shop
// https://www.romseymill.org/our-charity-shop
export function romseyMill(k: Kit, w: number, h: number) {
  k.at(w / 2, 0, 0, 0, () => lining(k, w, h, 5.84, '#dfceb0', '#93765e'))
  // Notices inside the door and a row of soft toys on the ledge.
  panel(k, 0.653, 0.852, -0.165, 0.312, 0.377, milk)
  for (let j = 0; j < 4; j++) panel(k, 0.653, 0.969 - j * 0.065, -0.161, 0.232, j ? 0.015 : 0.045, navy)
  k.at(2.134, 0, -0.641, 0, () => donations(k))
  k.box(2.876, 0.575, -0.184, 2.785, 0.042, 0.215, oak)
  for (const [j, colour] of ['#c98e52', '#db819b', '#689596', '#cba75d', '#936283'].entries())
    teddy(k, 2.227 + j * 0.341, colour)
  k.at(3.94, 0, -0.796, 0, () => {
    k.box(0, 0.189, 0.207, 1.371, 0.378, 0.557, '#855b3b')
    mannequin(k, -0.329, '#34726a', true, 0.378)
    mannequin(k, 0.33, '#935747', false, 0.378)
  })
  k.at(0.267, 0, -2.923, Math.PI / 2, () => shelves(k, 2.817, oak, clothes, 6))
  k.at(2.547, 0, -2.174, 0.236, () => rail(k, 2.845))
  k.at(3.57, 0, -5.196, 0, () => rail(k, 2.434))
  k.at(1.37, 0, -4.327, 0, () => counter(k, 1.741, '#417664', oak))
  k.at(1.15, 0, -5.582, 0, () => backShelves(k, 1.922, oak, clothes))
}
