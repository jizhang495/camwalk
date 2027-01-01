import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { jamb } from '../regional/millPanels'
import {
  balcony,
  brick,
  cap,
  coping,
  crown,
  metal,
  pier,
  solar,
  span,
  window,
  zincBay,
} from '../regional/novoDental'
import {
  curve,
  front,
  head,
  lobby,
  origin,
  parapet,
  party,
  setback,
  yaw,
} from '../regional/places/plans/novoDental'
import { sheet } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// D10 B262. The letting photograph shows the completed shell, still
// without its tenant. The practice gallery supersedes that entrance.
// https://www.onthemarket.com/details/17580813/
// https://novodentalcare.co.uk/gallery/
// https://www.cqc.org.uk/location/1-26119291395
const steel = 'metal:#48423e'
const glass = 'plateGlass:#a8aaa4'
const birch = 'matte:#ceac80'
const ivory = 'matte:#eee2cf'
const letters = { border: false, font: 'Arial,sans-serif', tracking: 0.059, weight: 600 }

function reception(k: Kit) {
  // A single sightline through the door to the end of the fluted desk,
  // the computer and the lit name on the slatted wall.
  k.box(4.516, 1.405, -3.744, 8.471, 2.839, 0.156, 'matte:#d4c1a6')
  k.box(6.472, 1.366, -3.624, 4.395, 2.802, 0.144, 'matte:#806149')
  for (let i = 0; i < 44; i++) panel(k, 4.364 + 0.098 * i, 1.37, -3.537, 0.064, 2.733, birch)
  k.box(7.247, 2.185, -3.512, 2.297, 0.788, 0.104, 'light:#cbe8f0')
  k.sign(7.247, 2.284, -3.45, 2.231, 0.482, 'NOVO', '#162427', '#e8f4f6', 0, letters)
  k.sign(7.247, 1.933, -3.45, 2.231, 0.229, 'DENTAL CARE', '#162427', '#d8eef4', 0, letters)
  k.box(5.198, 0.463, -2.416, 2.594, 0.924, 0.733, birch)
  for (let i = 0; i < 29; i++) panel(k, 3.947 + i * 0.089, 0.463, -2.041, 0.054, 0.906, 'matte:#e1c59c')
  k.box(5.198, 0.945, -2.416, 2.663, 0.058, 0.769, ivory)
  k.box(6.926, 0.587, -2.415, 0.873, 1.174, 0.749, ivory)
  k.box(5.707, 1.288, -2.298, 0.636, 0.397, 0.083, steel)
  k.cyl(5.707, 1.096, -2.323, 0.03, 0.057, 0.242, steel, 6)
  k.cyl(5.18, 1.097, -2.174, 0.068, 0.056, 0.242, 'matte:#976e42', 8)
  for (const i of [-1, 0, 1]) {
    const x = 5.18 + i * 0.074,
      y = 1.361 - Math.abs(i) * 0.072
    k.rod(5.18, 1.205, -2.174, x, y, -2.174, 0.009, '#59672c', 4)
    k.cyl(x, y, -2.174, 0.056, 0.032, 0.072, i ? '#b86753' : '#e2b596', 7)
  }
  k.box(2.101, 1.359, -3.618, 1.266, 2.67, 0.13, 'matte:#bcab91')
  k.box(2.301, 1.069, -3.538, 0.154, 0.039, 0.057, metal)
  for (const x of [2.461, 4.247, 6.033, 7.819]) k.cyl(x, 2.702, -1.512, 0.095, 0.095, 0.026, 'light:#fff6d7', 9)
}

function blade(k: Kit) {
  // Off-white double-sided projecting sign and its two dark brackets.
  k.at(6.156, 2.992, 0.539, -Math.PI / 2, () => {
    for (const y of [-0.059, 0.089]) k.box(-0.381, y, 0, 0.313, 0.042, 0.049, steel)
    const outline: Vec2[] = [
      [-0.281, 0.176],
      [-0.183, 0.314],
      [0, 0.293],
      [0.174, 0.317],
      [0.274, 0.192],
      [0.255, 0.047],
      [0.18, -0.311],
      [0.104, -0.337],
      [0, -0.131],
      [-0.106, -0.339],
      [-0.173, -0.294],
      [-0.267, 0.055],
    ]
    for (let i = 0; i < outline.length; i++) {
      const [x, y] = outline[i],
        [u, v] = outline[(i + 1) % outline.length]
      sheet(
        k,
        [
          [x, y, -0.046],
          [u, v, -0.046],
          [u, v, 0.046],
          [x, y, 0.046],
        ],
        cap
      )
      for (const z of [-0.046, 0.046]) k.tri([0, 0, z], [x, y, z], [u, v, z], '#e8e5de')
    }
    for (const s of [-1, 1]) {
      const side = s === 1 ? 0 : Math.PI
      k.sign(0, 0.131, s * 0.05, 0.471, 0.162, 'NOVO', '#e8e5de', '#303b46', side, letters)
      k.sign(0, 0.021, s * 0.05, 0.445, 0.079, 'DENTAL CARE', '#e8e5de', '#303b46', side, letters)
    }
  })
  k.box(6.117, 1.843, 0.046, 0.155, 0.216, 0.093, steel)
  k.box(6.117, 1.835, 0.104, 0.122, 0.057, 0.036, 'light:#ece9df')
}

function glazing(k: Kit, x: number, w: number, entry = false) {
  const count = entry ? 3 : 2
  panel(k, x, 1.165, -0.042, w, 2.283, glass)
  panel(k, x, 2.469, -0.044, w, 0.429, metal)
  for (let i = 0; i <= count; i++)
    jamb(k, x + w * (i / count - 0.5), head / 2, -0.024, 0.074, head, 0.114, metal)
  for (const y of [0.044, 2.284, head - 0.038]) k.box(x, y, -0.026, w + 0.041, 0.069, 0.118, metal)
  k.box(x, -0.092, -0.042, w + 0.083, 0.233, 0.201, 'stone:#aea799')
  if (entry) {
    k.box(x - 0.423, 1.122, 0.073, 0.042, 0.462, 0.061, metal)
    k.box(x, 0.146, -0.039, w / 3, 0.131, 0.097, metal)
    for (let i = 0; i < 4; i++) panel(k, x + 1.057, 1.789 - 0.094 * i, -0.026, 0.339, 0.041, '#e9e8df')
  }
}

function practice(k: Kit) {
  reception(k)
  pier(k, 1.309, 2.618, -0.227, 3.284)
  pier(k, 1.309, 2.618, 5.469)
  pier(k, 0.06, 0.12, 3.284, 5.469)
  pier(k, 2.558, 0.12, 3.284, 5.469)
  balcony(k, 1.309, 2.378, 3.284, 1.495)
  pier(k, 4.277, 3.318, head)
  pier(k, 6.226, 0.58)
  glazing(k, 4.277, 3.318, true)
  blade(k)
  window(k, 3.731, 1.929)
  window(k, 5.612, 0.879, 3.284, 2.202, false)
  coping(k, 6.516)
}

// The last bay on the curve has a field of projecting headers rather
// than a bedroom window. Keep the visible face and its shaded returns.
function bond(k: Kit, w: number) {
  for (let row = 0; row < 12; row++) {
    for (let col = 0; col < 9 - (row % 2); col++) {
      const x = w / 2 + 0.196 * (col - 4 + (row % 2) / 2),
        y = 3.411 + 0.171 * row
      panel(k, x, y, 0.072, 0.104, 0.087, 'paintedStock:#ebdeca')
      for (const s of [-1, 1]) {
        const edge = x + s * 0.052
        sheet(
          k,
          [
            [edge, y - 0.043, 0],
            [edge, y - 0.043, 0.072],
            [edge, y + 0.043, 0.072],
            [edge, y + 0.043, 0],
          ],
          brick
        )
      }
      sheet(
        k,
        [
          [x - 0.052, y + 0.043, 0],
          [x - 0.052, y + 0.043, 0.072],
          [x + 0.052, y + 0.043, 0.072],
          [x + 0.052, y + 0.043, 0],
        ],
        'paintedStock:#eee3d0'
      )
    }
  }
}

function curvedWall(k: Kit) {
  for (let i = 0; i < 4; i++) {
    const a = curve[2 * i],
      b = curve[2 * i + 2]
    // Four flat glazed units between the masonry piers. Two short
    // chords carry each parapet, so it turns above the straight glass.
    span(k, a, b, (w) => {
      const gap = w - 0.537
      for (const x of [0.132, w - 0.132]) pier(k, x, 0.312, -0.24, 5.508)
      pier(k, w / 2, gap, head, 3.284)
      glazing(k, w / 2, gap)
      if (i === 0) {
        balcony(k, w / 2, gap, 3.284, 1.344)
        pier(k, w / 2, gap, 5.469, 5.512)
      } else {
        pier(k, w / 2, gap, 3.284, 5.522)
        if (i === 3) bond(k, w)
        else window(k, w / 2, gap - 0.09)
      }
    })
    for (let j = 2 * i; j < 2 * i + 2; j++)
      span(k, curve[j], curve[j + 1], (w) => {
        pier(k, w / 2, w + 0.049, 5.497)
        coping(k, w)
      })
  }
  // Pale partitions beyond the glazing. No view into the treatment rooms.
  k.box(6.427, 1.374, 8.653, 5.191, 2.782, 0.156, ivory)
  k.box(3.885, 1.384, 9.258, 0.127, 2.789, 1.472, '#e4dac9')
  k.box(4.681, 0.342, 9.454, 1.384, 0.671, 0.632, 'matte:#9c8466')
  k.box(4.681, 0.696, 9.454, 1.417, 0.099, 0.676, ivory)
  k.box(7.538, 1.317, 9.553, 1.117, 2.591, 0.147, 'matte:#cfb696')
  k.box(8.056, 1.065, 9.677, 0.037, 0.435, 0.071, metal)
  for (const x of [5.64, 7.113]) k.cyl(x, 2.696, 10.414, 0.109, 0.109, 0.045, 'light:#fff6dc', 9)
}

function apartmentDoor(k: Kit) {
  const [[left], [, back], [right]] = lobby
  const depth = front - back
  k.box(left - 0.084, 1.281, back / 2, 0.168, 2.959, back, ivory)
  k.at(left, 0, front, Math.PI / 2, () => pier(k, depth / 2, depth + 0.026, -0.237, head))
  k.at(right, 0, back, -Math.PI / 2, () => pier(k, depth / 2, depth + 0.026, -0.237, head))
  k.at(0, 0, back, 0, () => {
    const x = (right + left) / 2
    pier(k, x, right - left, -0.229, head)
    k.box(x, 1.173, 0.028, 2.268, 2.434, 0.114, metal)
    for (const side of [-1, 1]) {
      panel(k, x + side * 0.563, 1.245, 0.095, 1.047, 2.057, 'glass:#77776e')
      k.box(x + side * 0.134, 1.119, 0.171, 0.038, 0.519, 0.035, cap)
    }
    k.box(left + 0.243, 1.348, 0.038, 0.142, 0.383, 0.102, steel)
  })
  k.box((left + right) / 2, head + 0.021, (front + back) / 2, right - left, 0.047, depth, ivory)
  k.at(0, 0, front, 0, () => {
    const start = curve[8][0]
    pier(k, (start + left) / 2, left - start, -0.24, head)
    pier(k, (party + right) / 2, party - right, -0.24, head)
    pier(k, (start + party) / 2, party - start, head)
    window(k, 9.057, 0.761, 3.284, 2.202, false)
    window(k, 11.247, 2.208)
    k.at(start, 0, 0, 0, () => coping(k, party - start))
  })
  span(k, [party, front], [party, setback], (w) => {
    pier(k, w / 2, w)
    coping(k, w)
  })
}

function backWall(k: Kit) {
  pier(k, party / 2, party)
  coping(k, party)
  k.box(3.182, 1.103, 0.043, 1.132, 2.236, 0.12, metal)
  panel(k, 3.182, 1.157, 0.116, 0.951, 1.967, 'glass:#646863')
  window(k, 2.574, 0.755, 3.284, 2.192, false)
  for (const x of [6.2, 8.219]) {
    k.box(x, 1.111, 0.048, 1.942, 2.278, 0.115, 'metal:#847e73')
    for (let i = 0; i < 14; i++) panel(k, x - 0.907 + i * 0.139, 1.109, 0.119, 0.089, 2.165, metal)
  }
  k.box(9.661, 2.807, 0.069, 0.096, 5.855, 0.137, metal)
  window(k, 11.308, 1.936)
}

function topFloor(k: Kit) {
  const edge: Vec2[] = [
    [2.097, 7.468],
    [2.541, 9.334],
    [3.763, 10.915],
    [5.6, 11.972],
    [7.767, 12.343],
  ]
  const rooms = [0, 1.748, 1.782, 0]
  for (let i = 0; i < 4; i++) span(k, edge[i], edge[i + 1], (w) => zincBay(k, w, rooms[i]))
  span(k, [2.097, 0], edge[0], (w) => {
    zincBay(k, 2.769, 2.076)
    k.at(2.769, 0, 0, 0, () => zincBay(k, 2.174, 1.449))
    k.at(4.943, 0, 0, 0, () => zincBay(k, w - 4.943, 1.664))
  })
  span(k, edge[4], [7.767, 11.151], (w) => zincBay(k, w))
  span(k, [7.767, 11.151], [party, 11.151], (w) => zincBay(k, w, 1.963))
  span(k, [party, 11.151], [party, setback], (w) => zincBay(k, w))
  span(k, [party, 0], [2.097, 0], (w) => {
    zincBay(k, 3.41, 1.879)
    k.at(3.41, 0, 0, 0, () => zincBay(k, w - 3.41))
  })
  const roof = 'matte:#9e9c93'
  k.box(7.464, crown - 0.061, 3.734, 10.734, 0.122, 7.468, roof)
  sheet(k, [[7.767, crown, 7.468], ...edge.map(([x, z]): [number, number, number] => [x, crown, z])], roof)
  k.box((party + 7.767) / 2, crown - 0.061, 9.3095, party - 7.767, 0.122, 3.683, roof)
  solar(k, 6.057, 2.153)
  k.box(10.648, crown + 0.174, 3.827, 1.587, 0.351, 1.267, 'metal:#aea99c')
  k.box(10.648, crown + 0.355, 3.827, 1.68, 0.105, 1.38, cap)
  for (const x of [8.962, 9.524]) k.cyl(x, crown + 0.142, 7.028, 0.109, 0.132, 0.289, metal, 9)
}

function slab(k: Kit, y: number, finish: string) {
  const inset = y < 1 ? 0 : 0.094
  k.box(party / 2, y - 0.039, 3.258 + inset / 2, party - 2 * inset, 0.078, 6.516 - inset, finish)
  // The straight chords under the glass are inset from the parapet.
  const rim = y < 1 ? curve.filter((_, i) => i % 2 === 0) : curve
  const end = y < 1 ? 9.171 : party
  sheet(
    k,
    [
      [1.135, y, 6.516],
      ...rim.map(([x, z]): [number, number, number] => [x, y, z]),
      [end, y, front],
      [end, y, 6.516],
    ],
    finish
  )
}

export default {
  id: 'w135931275',
  name: 'Novo Dental Care, Green End Road',
  aliases: ['Novo Dental Care', '196 Green End Road'],
  view: [1956.466, -1820.099, 1974.953, -1826.375, 3.7],
  wall: brick,
  roof: cap,
  eaves: 6.981,
  roofRise: 1.949,
  mass(k, site) {
    if (site.points.length !== 4) return false
    k.at(origin[0], 0, origin[1], yaw, () => {
      slab(k, 0.028, 'matte:#c3a582')
      slab(k, 2.732, ivory)
      slab(k, parapet - 0.216, 'matte:#8a8678')
      k.at(0, 0, 0, -Math.PI / 2, () => practice(k))
      k.at(0, 0, 6.516, 0, () => {
        pier(k, 0.568, 1.136)
        coping(k, 1.136)
        k.cyl(0.274, 3.273, 0.103, 0.057, 0.064, 6.783, metal, 8)
      })
      k.at(1.135, 0, 6.516, -Math.PI / 2, () => {
        pier(k, 0.476, 0.952)
        coping(k, 0.952)
      })
      curvedWall(k)
      apartmentDoor(k)
      k.at(party, 0, 0, Math.PI, () => backWall(k))
      topFloor(k)
    })
    return true
  },
} satisfies BuildingDetail
