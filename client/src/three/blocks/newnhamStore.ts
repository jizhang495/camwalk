import { rng } from '../../art/pixel'
import type { Kit } from '../kit'
import { foliage, leafSprays } from '../plants'
import { chiller, letters } from '../regional/coopFittings'
import { lights, opening, sill, type Opening } from '../regional/gwydirParts'
import { sheet } from '../regional/homeFinish'
import { oval } from '../regional/millPanels'
import { groceryAisle, produce } from '../regional/romseyGrocers'
import { leaves } from '../regional/tenisonMasonry'
import { lining, shelves } from './displayJoinery'

// One row of glazed bays looks into the shop. The two poster frames
// around the corner and the short south bay are opaque in the 2017 view.
// https://capturingcambridge.org/wp-content/uploads/2023/09/The-Co-op-TE-final.pdf#page=1
const trim = 'metal:#383838',
  glass = 'plateGlass:#a1b7be',
  white = '#ede8e0',
  teal = '#038e9e',
  aqua = '#36c0cd'

export const counterBays = [8.044, 10.144, 12.31, 14.493]
export function shopOpenings(floor: number) {
  const entrance = opening(4.783, 2.416, floor, floor + 2.237, 0.17, trim)
  const displays = counterBays.map((x, i) =>
    opening(x, i ? 1.779 : 1.557, floor + 0.569, floor + 2.263, 0.125, trim)
  )
  return { entrance, displays }
}

// A lighted return with chilled stock and two aisles seen through
// the closed door. The positions are estimates, as are the packs.
// T. Elliott describes the vegetables, fruit juices and prepared food.
function provisions(k: Kit) {
  k.at(8.446, 0, -0.07, 0, () => lining(k, 16.25, 2.51, 6.488, '#d9d6cc', '#b4aca2'))
  const packs = ['#c99248', '#d46e4e', '#8e9355', '#f2e3bd', '#567587']
  for (const [x, span] of [
    [4.492, 3.76],
    [10.842, 4.186],
  ]) {
    k.at(x, 0, -6.226, 0, () => shelves(k, span, '#706558', packs))
  }
  for (const [x, seed] of [
    [2.413, 1],
    [6.746, 3],
    [11.578, 0],
  ])
    groceryAisle(k, x, -3.951, seed)
  produce(k, 8.332, -0.816, ['#8ea13f', '#c74532', '#eba139', '#8dba56'])
  for (const [x, span, z] of [
    [10.118, 1.671, -1.088],
    [13.786, 3.498, -1.216],
  ]) {
    k.at(x, 0, z, 0, () => chiller(k, 0, span))
    k.box(x, 0.172, z + 0.098, span, 0.344, 0.229, '#555955')
    k.box(x, 0.737, z - 0.12, span, 1.474, 0.364, '#c8c9c3')
  }
  // A staffed counter faces down the aisle beside the entrance.
  k.box(6.226, 0.461, -1.076, 1.218, 0.922, 1.304, '#e4dfce')
  k.box(6.226, 0.954, -1.076, 1.259, 0.065, 1.337, '#736151')
  k.box(6.183, 1.111, -0.921, 0.106, 0.278, 0.103, trim)
  k.box(6.183, 1.303, -0.921, 0.481, 0.291, 0.078, trim, -0.207)
  k.box(6.183, 1.303, -0.879, 0.402, 0.219, 0.018, '#667477', -0.207)
}

function flowers(k: Kit) {
  const rand = rng(174752196)
  for (const [j, tint] of ['#e0cfaa', '#b15b68', '#e7bd68'].entries()) {
    const x = 2.39 + j * 0.318,
      z = j === 1 ? 0.728 : 0.439,
      h = 0.646 + rand(0.288)
    k.cyl(x, 0.188, z, 0.158, 0.119, 0.377, '#3c4245', 8)
    for (const s of [-1, 1]) k.rod(x, 0.294, z, x + s * 0.065, h, z, 0.025, '#526237', 4)
    leafSprays(k, [x, h, z], 0.253, foliage('#8a984b'), rand, 34)
    for (let i = 0; i < 5; i++)
      k.cyl(x + rand(0.211) - 0.116, h + rand(0.082), z + rand(0.174) - 0.091, 0.056, 0.023, 0.069, tint, 5)
  }
}

export function shop(k: Kit, entrance: Opening, displays: Opening[]) {
  const { low: floor, top, x, w, deep } = entrance
  k.at(0, floor, 0, 0, () => {
    provisions(k)
    flowers(k)
  })
  leaves(
    k,
    x,
    floor,
    w,
    top - floor,
    -deep,
    2,
    trim,
    [
      [0.176, 0.937, true],
      [1.128, 2.167, true],
    ],
    true
  )
  k.box(x, floor + 0.995, -0.123, w, 0.15, 0.019, teal)
  k.sign(x - 0.584, floor + 0.99, -0.104, 0.95, 0.116, 'Welcome to Co-op', teal, white, 0, { height: 0.792 })
  k.box(x + 0.611, floor + 1.558, -0.141, 0.364, 0.432, 0.026, teal)
  // Holiday opening times vary. Letter each line separately.
  // https://www.coop.co.uk/store-finder/CB3-9HY/3-grantchester-street
  k.sign(x + 0.611, floor + 1.628, -0.123, 0.328, 0.079, 'Usual hours', teal, white, 0, { border: false })
  k.sign(x + 0.611, floor + 1.526, -0.123, 0.328, 0.085, '7am to 10pm', teal, white, 0, { border: false })
  for (const [i, o] of displays.entries()) {
    lights(k, o, { frame: trim, parts: 2, glass })
    sill(k, o, '#ae9f89', 0.075, 0.053, 0.058)
    // Keep the lower panes open to the stock behind the window.
    if (i < 3) {
      const u = o.x + o.w * (i === 0 ? -0.227 : 0.223)
      oval(k, u, floor + 1.776, -0.094, 0.504, 0.518, i === 1 ? '#b1d9db' : aqua)
      oval(k, u, floor + 1.836, -0.088, 0.216, 0.139, i === 2 ? '#bf5c56' : '#678d5e')
      sheet(k, u - 0.151, u + 0.151, floor + 1.681, floor + 1.717, -0.086, white)
    }
  }
  // The older green fascia has gone. Use the small turquoise clover
  // on bare brick from the later view, without the Jubilee bunting.
  // https://www.geograph.org.uk/photo/7191671
  k.at(7.994, 3.005, -0.146, 0, () => letters(k, 0, 0, 0.245, 0.132))
  k.box(3.391, floor + 1.672, 0.038, 0.211, 0.26, 0.072, '#1e364d')
  k.sign(3.391, floor + 1.671, 0.078, 0.191, 0.079, 'PayPoint', '#f0cf56', '#152c45')
}
