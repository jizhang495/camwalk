import type { Kit } from '../kit'
import { crates, grocery } from './brookfieldsGroceries'
import { counter, lining } from './displayJoinery'
import { spray } from './planting'

// Market Hill, separate from Sidney Street. AccessAble's December 2024
// survey confirms a sheltered 1.35 m automatic pair and escalators to
// the left. The northern sign, visible depth, flower tables and checkout
// positions follow the estimated plan. Local X starts at the doorway.
// https://www.accessable.co.uk/marks-and-spencer/marks-and-spencer/access-guides/marks-and-spencer-cambridge-market-hill
const dark = 'enamel:#252d2b'
const green = '#244941'
const silver = 'metal:#a9a8a1'
const glass = 'plateGlass:#b6ccc7'
const oak = '#b28960'
const sides = [-1, 1]

function entrance(k: Kit) {
  // Sidelights flank the two closed sliding leaves. The return glass
  // connects both sides to the existing window frames at the pavement.
  k.box(0, -0.086, 0.154, 2.904, 0.172, 0.332, 'honedStone:#acaca1')
  k.box(0, 0.004, -0.614, 2.47, 0.008, 1.693, 'grate:#454948')
  k.box(0, 2.295, -0.056, 2.894, 0.082, 0.748, dark)
  k.box(0, 2.179, -0.349, 2.812, 0.157, 0.172, silver)
  k.box(0, 2.153, -0.255, 0.292, 0.096, 0.058, '#21201f')
  k.box(0, 2.229, 0.095, 2.521, 0.038, 0.052, 'light:#fff7e2')
  for (const side of sides) {
    k.box(side * 1.401, 1.126, -0.023, 0.009, 2.252, 0.682, glass)
    k.box(side * 1.401, 0.046, -0.023, 0.063, 0.092, 0.682, dark)
    for (const z of [0.289, -0.354]) k.box(side * 1.4, 1.126, z, 0.074, 2.252, 0.072, dark)
    for (const x of [0.3375, 1.039]) {
      const z = x < 0.675 ? -0.402 : -0.327
      k.box(side * x, 1.054, z, 0.675, 2.108, 0.012, glass)
      for (const edge of sides) k.box(side * x + edge * 0.319, 1.053, z, 0.037, 2.106, 0.055, dark)
      k.box(side * x, 0.042, z, 0.662, 0.074, 0.054, dark)
      k.box(side * x, 1.114, z + 0.012, 0.633, 0.059, 0.008, '#d3d9ce')
    }
  }
}

function flowers(k: Kit) {
  k.box(0, 0.343, 0, 1.666, 0.686, 0.879, oak)
  k.box(0, 0.718, 0, 1.8, 0.074, 1, dark)
  for (let i = 0; i < 4; i++) {
    const x = 0.41 * (i - 1.5)
    k.cyl(x, 0.89, 0, 0.156, 0.106, 0.27, silver, 8)
    spray(k, x, 1.091, -0.04, 0.242, ['#f3b782', '#c65458', '#ffd9ad', '#b56b86'][i])
  }
}

function escalator(k: Kit) {
  for (const s of sides) {
    k.box(s * 0.505, 1.314, -1.701, 0.135, 1.039, 4.317, silver, 0.472)
    k.rod(s * 0.505, 0.844, 0, s * 0.505, 2.777, -3.789, 0.052, dark, 6)
  }
  for (let i = 0; i < 16; i++) {
    const y = 0.179 * (i + 1)
    k.box(0, y / 2, -i * 0.35 - 0.175, 0.911, y, 0.35, '#505556')
    k.box(0, y, -i * 0.35 - 0.025, 0.889, 0.014, 0.042, '#f4d269')
  }
}

export function marketHillFoodhall(k: Kit) {
  // The party wall cuts in behind the ATM. Stop the room short of the
  // next turn in the building. Only the first three displays look in.
  k.at(4.9, 0, 0, 0, () => lining(k, 20.1, 2.971, 12.55, '#e3dccf', '#ccc0aa'))
  entrance(k)
  for (const x of [-4.269, -2.967]) k.at(x, 0, -6.476, 0, () => escalator(k))
  for (const x of [2.7, 6.3]) {
    k.at(x, 0, -2.1, 0, () => flowers(k))
    k.at(x, 0, -6.55, 0, () => crates(k, 1.971, 0.766))
  }
  for (const x of [9.7, 12.25]) k.at(x, 0, -3.102, 0, () => counter(k, 1.24, green, silver))
  for (const x of [-0.029, 2.7, 6.3, 9.7, 12.25]) k.at(x, 0, -11.64, 0, () => grocery(k, 2.28, green))
  k.box(0, 2.368, -6.522, 3.066, 0.398, 0.099, green)
  for (const s of sides) k.box(s * 1.36, 2.768, -6.522, 0.018, 0.413, 0.018, dark)
  k.sign(0, 2.365, -6.465, 2.706, 0.341, 'FRUIT & VEG', 'transparent', '#fff7dd', 0, {
    border: false,
    font: 'Arial,sans-serif',
    tracking: 0.092,
  })
}
