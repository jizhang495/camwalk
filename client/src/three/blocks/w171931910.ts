import type { Kit } from '../kit'
import { door, lights, onEdge, opening, sill, wall, type Site } from '../regional/gwydirParts'
import { coat, sheet } from '../regional/homeFinish'
import { shopFront } from '../regional/newmarketStores'
import { counter } from './displayJoinery'
import { clearPane } from './norfolkJoinery'
import { slats } from './henleyFittings'
import type { BuildingDetail } from './types'

// Hugh Venables, 25 August 2021. The old office faces Coldhams Lane.
// Behind it stand two lower sheds.
// https://www.geograph.org.uk/photo/8157963
const brick = coat('brick:#966b54')
const cream = '#d8d4ca',
  cap = '#49413e'
const top = 5.857,
  floor = 0.222
const bays = [1.938, 5.007, 8.015, 10.996, 13.938]

// Dark recessed brickwork below each upstairs window. Stagger the little
// openings between the courses to match the screen.
function screen(k: Kit, x: number) {
  k.box(x, 2.871, 0.015, 1.539, 1.172, 0.061, coat('brick:#774a39').tint)
  for (let row = 0; row < 6; row++) {
    const y = 2.348 + row * 0.184
    const n = row % 2 ? 7 : 8
    for (let i = 0; i < n; i++) {
      const u = x + (i - (n - 1) / 2) * 0.184
      sheet(k, u - 0.052, u + 0.052, y, y + 0.072, 0.049, '#462f28')
      sheet(k, u - 0.055, u + 0.055, y - 0.016, y, 0.049, '#aa7058')
    }
  }
}

function coping(k: Kit, w: number) {
  k.box(w / 2, top - 0.157, 0.056, w, 0.201, 0.146, cream)
  k.box(w / 2, top - 0.029, 0.065, w + 0.069, 0.069, 0.166, cap)
}

function office(k: Kit, s: Site) {
  const lower = bays.map((x) => opening(x, 1.551, 0.675, 2.197, 0.141, cap))
  const upper = bays.map((x) => opening(x, 1.551, 3.568, 5.143, 0.139, cap))
  wall(
    k,
    s,
    s.ring[10],
    s.ring[0],
    { tops: top, bands: [[top + 0.1, brick]], ops: [...lower, ...upper] },
    (w) => {
      for (const o of lower) {
        lights(k, o, { frame: '#b4b6b3', glass: clearPane, parts: 1, transom: 1.851 })
        screen(k, o.x)
        sill(k, o, '#a7a194', 0.061, 0.071)
      }
      for (const o of upper) {
        lights(k, o, { frame: cream, glass: 'plateGlass:#8d9ea5', parts: 1, transom: 4.736 })
        k.box(o.x, 4.341, -0.813, o.w + 0.136, 1.716, 0.061, '#363538')
        sill(k, o, '#b9b2a5', 0.076, 0.077)
      }
      coping(k, w)
      k.box(12.439, 4.072, 0.057, 0.159, 0.238, 0.136, '#d9d7c7')
    }
  )
  const side = opening(1.781, 0.943, 3.57, 5.143, 0.139, cap)
  wall(k, s, s.ring[9], s.ring[10], { tops: top, bands: [[top + 0.1, brick]], ops: [side] }, (w) => {
    coping(k, w)
    lights(k, side, { frame: cream, parts: 1, transom: 4.736 })
    sill(k, side, '#b9b2a5', 0.074, 0.076)
  })
}

// The footway w1321885376 ends here. Cam Skate directs visitors round
// from Henley Way to the ramp, leaving the street windows uninterrupted.
// https://cam-skate.co.uk/visit/
function entrance(k: Kit, s: Site) {
  const o = opening(4.519, 1.296, floor, 2.563, 0.212, '#474746')
  const shutter = opening(2.337, 1.674, 0.137, 2.562, 0.098, '#5d6063')
  wall(k, s, s.ring[0], s.ring[1], { tops: top, bands: [[top + 0.1, brick]], ops: [shutter, o] }, (w) => {
    coping(k, w)
    slats(k, shutter, 15, '#858889')
    for (const x of [shutter.x, 4.722]) {
      k.box(x, 2.674, 0.13, 1.912, 0.17, 0.3, '#57595a')
      k.box(x, 2.776, 0.216, 1.956, 0.098, 0.56, '#c6c7c2', 0.221)
    }
    door(k, o, { paint: '#335e82', frame: cream, kind: 'glazed', glass: clearPane })
    const low = s.grade(18.399, -4.547) + 0.024
    const d = 2.831,
      drop = floor - low
    k.box(
      o.x,
      (floor + low) / 2 - 0.061,
      d / 2,
      1.856,
      0.122,
      Math.hypot(d, drop),
      '#8a8883',
      Math.atan2(drop, d)
    )
    k.sign(o.x, 3.129, 0.039, 1.788, 0.322, 'THE WAREHOUSE', '#262a2c', '#f0ebd9', 0, { weight: 700 })
  })
}

// The gable and loading shutter viewed along Henley Way appear in
// https://www.geograph.org.uk/photo/7928861, 21 August 2024.
function shed(k: Kit, s: Site) {
  const blue = '#3f627b'
  for (const edge of [2, 3])
    onEdge(k, s.ring[edge], s.ring[edge + 1], (w) => {
      const end = edge === 2
      for (let x = 0.166; x < w; x += 0.278) {
        const top = end ? 4.102 + 1.43 * (1 - Math.abs((2 * x) / w - 1)) : 4.02
        const clear = end
          ? Math.abs(x - 5.419) < 0.627
          : Math.abs(x - 9.28) < 1.863 || Math.abs(x - 26.86) < 0.638
        const low = clear ? (end || x > 20 ? 2.269 : 3.651) : 0.877
        if (!clear) sheet(k, x - 0.133, x + 0.145, -0.242, 0.873, 0.003, '#d9d9d6')
        sheet(k, x - 0.024, x + 0.008, low, top, 0.011, '#969998')
        sheet(k, x + 0.008, x + 0.025, low, top, 0.011, '#cbcdca')
      }
      if (end)
        for (const side of [-1, 1]) {
          k.box(
            w / 2 + (side * w) / 4,
            4.886,
            0.203,
            Math.hypot(w / 2, 1.43) + 0.117,
            0.146,
            0.279,
            blue,
            0,
            0,
            -side * Math.atan2(1.43, w / 2)
          )
          k.box(side > 0 ? w - 0.113 : 0.113, 2.084, 0.049, 0.198, 4.239, 0.115, blue)
        }
      else for (const x of [7.522, 11.04]) k.box(x, 1.728, 0.061, 0.107, 3.663, 0.14, blue)
    })
}

// Cam Skate reception tour. Savills' January 2019 schedule records
// a 76 m² office at ground level. Keep the two skating sheds closed.
function reception(k: Kit) {
  k.box(7.837, floor - 0.049, -2.705, 15.312, 0.098, 5.114, '#8f8270')
  k.box(7.84, 2.923, -2.706, 15.379, 0.141, 5.139, '#d3c8af')
  k.box(7.837, 1.549, -5.267, 15.632, 2.706, 0.129, '#c0b7ab')
  k.box(0.141, 1.543, -2.716, 0.116, 2.654, 5.186, '#cabeac')
  k.box(12.994, 1.311, -5.15, 1.382, 2.194, 0.144, '#30547d')
  k.box(13.141, 1.764, -5.063, 0.554, 0.593, 0.034, '#37404a')
  k.at(11.427, floor, -3.097, 0, () => counter(k, 2.762, '#946746', '#644635'))
  for (const x of [3.168, 6.181, 8.583]) {
    k.box(x, 0.922, -2.467, 1.984, 0.094, 0.846, '#ac8961')
    for (const s of [-1, 1]) {
      k.box(x + 0.715 * s, 0.536, -2.467, 0.085, 0.695, 0.741, cap)
      k.box(x, 0.619, -2.467 + 0.803 * s, 1.721, 0.127, 0.347, '#715844')
      for (const side of [-1, 1]) k.box(x + side * 0.57, 0.406, -2.467 + 0.803 * s, 0.073, 0.377, 0.301, cap)
    }
  }
  for (const z of [-1.529, -4.29]) {
    for (let i = 0; i < 4; i++) {
      const x = 0.491 + 3.523 * i
      k.rod(x, 2.807, z, x + 1.761, 2.572, z, 0.012, cap, 5)
      k.rod(x + 1.761, 2.572, z, x + 3.523, 2.807, z, 0.012, cap, 5)
      for (const d of [0.5, 1.761, 3.022])
        k.cyl(x + d, 2.496 + Math.abs(d - 1.761) * 0.133, z, 0.056, 0.068, 0.136, 'light:#ffd79f', 7)
    }
  }
}

export default {
  id: 'w171931910',
  name: 'The Warehouse Indoor Skatepark',
  view: [1772.187, -502.081, 1773.606, -509.396, 1.932],
  mass(k, site) {
    return shopFront(k, site, [10, 0, 9], top, (k, s) => {
      office(k, s)
      entrance(k, s)
      shed(k, s)
      reception(k)
    })
  },
} satisfies BuildingDetail
