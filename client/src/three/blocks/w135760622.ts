import { terrainHeight } from '@camwalk/shared'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { coat, stack, wall, white, type Light } from '../regional/defrevilleParts'
import { door, opening, pipe } from '../regional/gwydirParts'
import { cuts, depth, eaves, ridge, rowPoint, rowYaw, slate } from '../regional/places/plans/ferryLane'
import { highStreetRoof } from '../regional/ferryHighStreet'
import { takeawayWindow } from '../regional/ferryWindows'
import type { BuildingDetail } from './types'

// 180 High Street. The street photograph dates from the previous business.
// Use the current operator's dark ground and light type on the fascia.
// https://www.bitestreetindia.uk/
const width = cuts[1],
  centre = width / 2
const upper = coat('painted:#dedddc')
const base = coat('painted:#833a40')
const look = { brick: upper, red: upper, stone: white, frame: '#463433' }
const [x, z] = rowPoint(0, 0)

function takeaway(k: Kit) {
  const entry = opening(width - 0.716, 0.886, 0.119, 2.766, 0.143)
  const pane = opening(1.308, 1.648, 1.126, 2.563, 0.143)
  wall(
    k,
    [0, 0],
    [width, 0],
    3.057,
    { brick: base, red: base, stone: '#81313b' },
    {
      lights: [
        { ...entry, panes: 'open' },
        { ...pane, panes: 'open' },
      ],
      more: () => {
        door(k, entry, {
          paint: '#8c3932',
          kind: 'glazed',
          frame: '#572626',
          over: 0.32,
          glass: 'glass:#9dacae',
        })
        takeawayWindow(k, pane.x, pane.w, pane.low, pane.top)
      },
    }
  )
  wall(k, [0, 0], [width, 0], eaves, look, {
    base: 3.057,
    lights: [1.188, width - 1.078].map(
      (x): Light => ({ x, w: 0.793, low: 3.706, top: 5.339, head: 'none', panes: [3, 2] })
    ),
  })
  wall(
    k,
    [0, depth],
    [0, 0],
    [
      [0, eaves],
      [depth / 2, ridge],
      [depth, eaves],
    ],
    look
  )
  wall(
    k,
    [width, 0],
    [width, depth],
    [
      [0, eaves],
      [depth / 2, ridge],
      [depth, eaves],
    ],
    look
  )
  k.box(centre, 3.176, 0.074, width - 0.137, 0.671, 0.173, '#1c1d21')
  k.sign(centre, 3.253, 0.174, width - 0.357, 0.47, 'BITE STREET INDIA', 'transparent', '#f5efde', 0, {
    font: 'Georgia,serif',
    weight: 800,
    border: false,
    height: 0.867,
  })
  k.sign(centre, 2.977, 0.176, width - 0.769, 0.137, 'AUTHENTIC KERALA CUISINE', 'transparent', '#efebd8', 0, {
    weight: 700,
    border: false,
    tracking: 0.11,
  })
  pipe(k, 0.054, -0.1, eaves, 0.179, '#47332d')
  highStreetRoof(k, 0, look)
  stack(k, {
    u: [width - 0.305, width + 0.281],
    v: [depth / 2 - 0.626, depth / 2 + 0.654],
    foot: ridge - 0.597,
    top: ridge + 1.346,
    brick: coat('gault:#a38768'),
    pots: 2,
    high: 0.231,
    flare: 0.076,
  })
}

export default {
  id: 'w135760622',
  name: 'Bite Street India',
  aliases: ['Bite Street India Ltd', '180 High Street, Chesterton'],
  view: [1805.954, -1584.485, 1819.487, -1579.111, 2.25],
  eaves,
  roofRise: ridge - eaves,
  roof: slate,
  wall: upper.tint,
  mass(k, site) {
    if (site.points.length !== 4) return false
    const grade = k.scope === 'building' ? 0 : terrainHeight(...rowPoint(cuts[2], 0)) - foundationLevel(site)
    k.at(x, grade, z, rowYaw, () => takeaway(k))
    return true
  },
} satisfies BuildingDetail
