import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { climber } from '../defrevilleParts'
import { kerbside } from '../kerbside'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { drive, finger, ivy, kerbs, lamps, lines } from './plans/yorkStreetWest'

// York Street: kerbs at the north end, and what stands along the west side.
//
// Double yellow lines and dark tarmac on the west side, a lamp with the sign of the 20 mph
// zone, and ivy up to the gutter: https://www.geograph.org.uk/photo/6981800 (4 October
// 2021) and https://www.geograph.org.uk/photo/6676386 (15 November 2020). The first lamp:
// https://www.geograph.org.uk/photo/4353157 (2 February 2015). The end wall of 127 with its
// plate and lamp, and cars on the west side at the north end:
// https://www.geograph.org.uk/photo/6334514 (2 December 2019). Lamps at 37 and 85 and the
// finger post at 99 are in the agents' pictures named in streets/w1103282181.ts.
// Estimated: the first and the third lamp and the ivy to within a house, where the lines
// end, the kerbs to about 0.3 m, and the tarmac between 103a and 105.
const steel = '#98a1a4',
  tarmac = 'asphalt:#aaa6a0',
  yellow = 'marking:#cbb057'

const sides = Object.fromEntries(
  Object.entries(kerbs).map(([id, edges]) => {
    const last = id === 'w1103282181'
    return [
      id,
      {
        [-1]: kerbOf(edges[-1], last ? [[91.6, 96.7]] : [], last ? [drive] : []),
        1: kerbOf(edges[1], last ? [[0, 1.6]] : [[18.9, 20.7]], []),
      } as Record<-1 | 1, ReturnType<typeof kerbOf>>,
    ]
  })
)

/** The yellow lines from Sleaford Street to the bend. */
function southEnd(k: Kit) {
  const section = roadSection(region.roads.find((f) => f.id === 'w1014648362')!, 0),
    { d, half } = section
  terrain(k, () => {
    for (const inset of [0.2, 0.33])
      strip(k, section, -(half - inset - 0.025), -(half - inset + 0.025), yellow, -0.003, 7 / d, 1)
  })
}

/** Tarmac at the foot of the end wall, as far as the pavement of Abbey Walk. */
const corner: Vec2[] = [
  [1604.4, -257.6],
  [1603.1, -257.6],
  [1593.4, -254.1],
  [1592.7, -255.85],
  [1604, -260.4],
]

/** Tarmac from the pavement through the gap between 103a and 105. */
function yard(k: Kit) {
  const section = roadSection(region.roads.find((f) => f.id === 'w1103282181')!, 0),
    { d } = section
  terrain(k, () => strip(k, section, -4.55, -15.6, tarmac, 0.012, 21.05 / d, 24.3 / d))
}

function lamp(k: Kit, { at: [x, z], along, limit }: (typeof lamps)[number]) {
  rigid(k, k.ground(x, z), () =>
    // Local X runs along the street and Z to the road, which is east.
    k.at(x, 0, z, Math.atan2(-along[1], along[0]), () => {
      const top = 5.6
      k.cyl(0, 0.62, 0, 0.066, 0.07, 1.36, steel, 10)
      k.cyl(0, (top + 1.25) / 2, 0, 0.036, 0.046, top - 1.25, steel, 10)
      k.rod(0, top - 0.04, 0, 0, top + 0.03, 0.4, 0.024, steel, 7)
      k.box(0, top + 0.05, 0.62, 0.19, 0.07, 0.72, '#b2b9ba')
      k.box(0, top + 0.005, 0.66, 0.13, 0.02, 0.46, '#e8e6da')
      if (!limit) return
      for (const turn of [-1, 1])
        k.at(turn * 0.052, 2.45, 0, (turn * Math.PI) / 2, () => {
          k.cyl(0, 0, 0.006, 0.155, 0.155, 0.012, '#b3231f', 20, Math.PI / 2)
          k.cyl(0, 0, 0.0095, 0.117, 0.117, 0.012, '#eceae2', 20, Math.PI / 2)
          k.sign(0, 0, 0.018, 0.2, 0.11, '20', 'transparent', '#1f2022', 0, {
            border: false,
            height: 1.05,
            weight: 700,
            font: 'Arial, sans-serif',
            pixelsPerMetre: 720,
          })
        })
    })
  )
}

/** Black post with one arm to the south, for people on foot and on cycles. */
function fingerPost(k: Kit) {
  const {
    at: [x, z],
    along,
  } = finger
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, Math.atan2(-along[1], along[0]), () => {
      const iron = '#1c1d1f'
      k.cyl(0, 1.2, 0, 0.035, 0.04, 2.44, iron, 8)
      k.box(-0.32, 2.28, 0.01, 0.56, 0.12, 0.02, iron)
      k.sign(-0.3, 2.28, 0.024, 0.42, 0.09, 'Mill Rd', 'transparent', '#eceae2', 0, {
        border: false,
        height: 0.8,
        weight: 600,
        font: 'Arial, sans-serif',
        pixelsPerMetre: 640,
      })
    })
  )
}

/** White plate low on the end wall of 127. */
function plate(k: Kit) {
  const { points } = region.buildings.find((b) => b.id === 'w67660205')!
  const [a, b] = [points[2], points[3]],
    long = Math.hypot(b[0] - a[0], b[1] - a[1]),
    along: Vec2 = [(b[0] - a[0]) / long, (b[1] - a[1]) / long],
    // Out of the wall, to the north
    out: Vec2 = [-along[1] * Math.sign(along[0]), along[0] * Math.sign(along[0])]
  const face: Vec2 = out[1] < 0 ? out : [-out[0], -out[1]]
  const [x, z] = [a[0] + along[0] * 1.5 + face[0] * 0.035, a[1] + along[1] * 1.5 + face[1] * 0.035]
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, Math.atan2(face[0], face[1]), () => {
      k.box(0, 1.3, -0.004, 1.12, 0.2, 0.02, '#eeede6')
      k.sign(0, 1.3, 0.012, 1.04, 0.15, 'ABBEY WALK', 'transparent', '#1b1c1e', 0, {
        border: false,
        height: 0.85,
        weight: 700,
        font: 'Arial, sans-serif',
        pixelsPerMetre: 480,
      })
    })
  )
}

function creeper(k: Kit) {
  const {
    at: [x, z],
    along,
  } = ivy
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, Math.atan2(-along[1], along[0]), () =>
      climber(
        k,
        [
          [0.1, 0.1],
          [0, 1.5],
          [-0.12, 3],
          [-0.5, 4.1],
        ],
        0.75,
        120,
        ['#4f7034', '#5d7f3d', '#43622d'],
        0.2,
        0.05
      )
    )
  )
}

const place: Place = {
  ribbon(k, f, index, section) {
    kerbside(k, f, index, section, 1, sides[f.id][1])
    kerbside(k, f, index, section, -1, sides[f.id][-1])
    streetParking(k, f.id, index)
  },
  *paint(k) {
    southEnd(k)
    yield
    for (const id of Object.keys(kerbs)) {
      kerbMarks(k, id, kerbs[id], lines[id], [], sides[id])
      yield
    }
    yard(k)
    pave(k, corner, 0.03, tarmac)
    for (const item of lamps) lamp(k, item)
    fingerPost(k)
    plate(k)
    yield
    creeper(k)
  },
}
export default place
