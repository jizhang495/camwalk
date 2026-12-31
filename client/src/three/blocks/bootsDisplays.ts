import type { Kit } from '../kit'
import { counter, lining, shelves } from './displayJoinery'

const chalk = '#fffbed'
const blue = '#142f68'
const charcoal = '#23202a'
const brass = 'metal:#bd915b'
const beauty = ['#e3b48e', '#c67471', '#eee3d4', '#b55256', '#835460']
const pharmacy = ['#418c9f', '#a9cae2', '#f3ebdd', '#6e9e98', '#d6b174']

// Low tester island with stepped trays and a raised, illuminated mirror.
function testers(k: Kit, trim: string) {
  k.box(0, 0.446, 0, 2.32, 0.892, 0.79, trim)
  k.box(0, 0.899, 0, 2.409, 0.063, 0.88, chalk)
  k.box(0, 0.811, 0.407, 2.311, 0.026, 0.028, brass)
  k.box(0, 1.111, -0.197, 0.044, 0.361, 0.048, brass)
  k.cyl(0, 1.472, -0.202, 0.287, 0.287, 0.059, '!#fff3d7', 16, Math.PI / 2)
  k.cyl(0, 1.472, -0.171, 0.248, 0.248, 0.023, 'glass:#83949b', 16, Math.PI / 2)
  for (const s of [-1, 1]) {
    k.box(s * 0.723, 1.019, -0.121, 0.756, 0.182, 0.372, trim)
    for (let i = 0; i < 5; i++) {
      const x = s * (0.431 + i * 0.145)
      const colour = beauty[i]
      k.box(x, 1.205, -0.102, 0.118, 0.192, 0.095, colour)
      k.cyl(x, 1.334, -0.102, 0.037, 0.037, 0.067, brass, 8)
      k.box(x, 1.202, -0.052, 0.077, 0.056, 0.008, chalk)
      k.cyl(x, 0.989, 0.192, 0.042, 0.042, 0.118, charcoal, 8)
      k.cyl(x, 1.089, 0.192, 0.031, 0.031, 0.082, colour, 8)
    }
  }
}

function department(k: Kit, x: number, text: string, health = false) {
  const paint = health ? blue : charcoal
  k.box(x, 1.201, -6.331, 3.913, 2.402, 0.135, paint)
  k.sign(x, 2.247, -6.252, 2.85, 0.279, text, 'transparent', chalk, 0, { border: false, weight: 700 })
  k.at(x, 0, -6.085, 0, () => shelves(k, 3.732, paint, health ? pharmacy : beauty, 5))
}

// Each street sees a different end of the same large store. Floors are
// set locally to meet the two entrances at different pavement heights.
export function pettyCuryBeauty(k: Kit, h: number) {
  lining(k, 13.531, h, 6.457, '#dad8d6', '#c8c1b6')
  department(k, -4.51, 'pharmacy', true)
  department(k, 0, 'health', true)
  department(k, 4.51, 'beauty')
  k.at(-3.487, 0, -3.271, 0.132, () => counter(k, 3.327, blue, chalk))
  k.at(3.567, 0, -2.694, -0.193, () => testers(k, charcoal))
  for (const s of [-1, 1]) {
    k.box(s * 1.472, 0.729, -1.258, 0.096, 1.458, 0.464, '#e3dfd9')
    k.box(s * 1.472, 1.313, -1.023, 0.078, 0.144, 0.016, blue)
  }
}

export function sidneyBeauty(k: Kit) {
  k.at(17.428, 0, 0, 0, () => lining(k, 34.35, 2.545, 6.457, '#ebe7de', '#cfc6b8'))
  department(k, 2.438, 'fragrance')
  department(k, 10.843, 'skin care')
  department(k, 17.223, 'beauty')
  department(k, 22.492, 'No7')
  department(k, 27.14, 'pharmacy', true)
  department(k, 31.794, 'health', true)
  for (const [i, x] of [1.729, 11.73, 18.373, 22.61, 31.411].entries()) {
    k.at(x, 0, i % 2 ? -3.63 : -2.429, i % 2 ? 0.196 : -0.093, () => testers(k, i > 3 ? blue : charcoal))
  }
  k.at(26.961, 0, -4.437, 0, () => counter(k, 3.646, blue, chalk))
  k.box(26.81, 0.009, -0.927, 3.19, 0.018, 1.81, '#463e41')
  for (const x of [8.125, 14.329, 21.36, 24.975]) {
    k.box(x, 1.261, -2.874, 0.322, 2.522, 0.382, chalk)
    k.box(x, 1.53, -2.668, 0.31, 0.947, 0.05, blue)
    for (let i = 0; i < 4; i++) k.box(x, 1.788 - i * 0.152, -2.635, 0.217, 0.041, 0.017, chalk)
  }
}
