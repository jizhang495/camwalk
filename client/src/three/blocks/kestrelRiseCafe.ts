import type { Kit } from '../kit'
import { shopDoor, shopGlass } from './andrewArcadeRow'
import { panel } from './botolphMasonry'
import { chiller } from './brookfieldsGroceries'
import { bistro, counter, lining, shelves } from './displayJoinery'
import { clearPane } from './norfolkJoinery'

const black = 'metal:#363739'
const timber = 'weatheredOak:#995d36'
const seat = '#c1b7a6'
const cream = '#eedcc4'

// The back of the room and the right-hand wall appear in the 2026
// customer photos. Slatted timber carries through behind the counter.
function battens(k: Kit, w: number, h: number) {
  panel(k, 0, h / 2, 0, w, h, '#342920')
  const n = Math.ceil(w / 0.094)
  for (let i = 0; i < n; i++) k.box(w * ((i + 0.5) / n - 0.5), h / 2, 0.024, w / n - 0.024, h, 0.048, timber)
}

function table(k: Kit) {
  bistro(k, timber, seat)
  k.box(0, 0.73, 0, 0.796, 0.043, 0.759, timber)
  k.cyl(-0.157, 0.76, -0.048, 0.126, 0.1, 0.02, '#f9f0db', 10)
  k.cyl(-0.157, 0.789, -0.048, 0.089, 0.09, 0.045, '#c48947', 8)
  for (const x of [-0.194, -0.119]) k.ball(x, 0.833, -0.049, 0.028, 0.026, 0.027, '#b7322e')
}

export function cafe(k: Kit, w: number) {
  const head = 2.521
  lining(k, w + 0.235, 3.117, 8.913, cream, '#c4b6a4')
  k.box(0, 0.009, -0.723, 1.346, 0.018, 1.239, '#775c40')
  for (const s of [-1, 1]) {
    for (const z of [-1.352, -3.298]) {
      k.at(s * 2.112, 0, z, Math.PI / 2, () => table(k))
      k.at(s * (w / 2 + 0.038), 0, z, (-s * Math.PI) / 2, () => {
        for (const t of [-1, 1]) k.box(t * 0.816, 1.539, 0.036, 0.039, 2.924, 0.041, '#d8c3a7')
        k.box(0, 1.801, 0.083, 0.036, 1.117, 0.064, black)
        k.box(0, 1.803, 0.124, 0.009, 1.042, 0.018, 'light:#ffe1a4')
      })
    }
    k.at(s * (w / 2 + 0.039), 0, -5.611, (-s * Math.PI) / 2, () => battens(k, 2.49, 3.107))
    k.box(s * 1.713, 3.048, -3.679, 0.037, 0.017, 6.32, 'light:#fff3da')
  }
  k.box(0, 3.052, -0.523, 3.448, 0.017, 0.043, 'light:#fff3da')
  k.at(-0.492, 0, -5.517, 0, () => {
    counter(k, 3.833, timber, black)
    k.at(0, 0.093, 0.37, 0, () => battens(k, 3.748, 0.779))
    k.box(0, 0.883, 0.423, 3.721, 0.027, 0.014, 'light:#ffcd88')
  })
  k.at(0, 0, -8.806, 0, () => battens(k, w, 3.11))
  k.at(-0.814, 0, -8.397, 0, () => shelves(k, 2.792, black, ['#b3b5af', '#f2e6cf', '#956b39'], 3))
  k.at(2.43, 0, -5.871, -1.298, () => chiller(k, '#433b36'))
  const door = 1.102
  const pane = (w - door) / 4
  panel(k, 0, head / 2, 0, door, head, clearPane)
  shopDoor(k, 0, door, head, black, 'metal:#e6d4ab')
  // The narrow door is all glass. A row of pale markings makes the
  // closed leaf distinct from the clear panels on either side.
  for (const i of [-2, -1, 0, 1, 2]) panel(k, i * 0.143, 1.344, 0.021, 0.044, 0.044, '#e9dfc7')
  for (const s of [-1, 1])
    for (const i of [0, 1]) shopGlass(k, s * (door / 2 + pane * (i + 0.5)), pane, head, black, 0.173)
  k.box(0, 2.846, 0.031, w + 0.097, 0.708, 0.221, '#3b3730')
  k.sign(0, 2.857, 0.15, 4.227, 0.512, 'Cafe Trumpington', 'transparent', '#f4dfb3', 0, {
    font: 'Georgia,serif',
    height: 0.847,
    border: false,
  })
}

// No trading name confirmed for the smaller tenancy beside the cycle
// room. The clear upper panes and plain blinds don't assert a stock range.
export function unitTwo(k: Kit, w: number) {
  lining(k, w + 0.124, 3.121, 4.982, '#c9c5bc', '#b0a89e')
  for (let i = 0; i < 4; i++) {
    const x = w * ((i + 0.5) / 4 - 0.5)
    shopGlass(k, x, w / 4, 2.548, black, 0.173)
    panel(k, x, 0.864, -0.086, w / 4 - 0.096, 1.415, '#b9c2bb')
    panel(k, x, 2.085, -0.29, w / 4 - 0.036, 0.865, '#aea798', 1.014, 0.672)
  }
  k.box(0, 2.826, -0.023, w + 0.064, 0.683, 0.169, 'metal:#6d7370')
}
