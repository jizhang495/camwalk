import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { stone } from './garretWindows'
import { downpipe, lead, panel, reveal, lantern, climber, leaves } from './trinityHall'
import { cantedBay } from './trinityHallBays'

const lodge = 'stone:#dab584',
  trim = 'stone:#d7b17b',
  tile = 'slate:#a47b65'

// The Lodge has broader stone jambs and rectangular glazing. Divide the
// wide court windows into three pairs with heavier intermediate mullions.
function lights(k: Kit, x: number, y: number, w: number, h: number, count: number, frame = stone) {
  k.box(x, y, 0.039, w + 0.223, h + 0.224, 0.163, frame)
  panel(k, x, y, 0.137, w, h, 'glass:#475254')
  for (let i = 1; i < count; i++) {
    const paired = count === 6 && i % 2 === 0
    k.box(x + w * (i / count - 0.5), y, 0.147, paired ? 0.153 : 0.087, h + 0.046, paired ? 0.168 : 0.121, frame)
  }
  if (h > 1.34) k.box(x, y + h * 0.196, 0.168, w + 0.076, 0.086, 0.103, frame)
  k.box(x, y - h / 2 - 0.066, 0.113, w + 0.305, 0.117, 0.236, frame)
}

function gable(k: Kit, x: number, w: number, shoulder: number, peak: number) {
  const half = w / 2,
    rise = peak - shoulder,
    pitch = Math.atan2(rise, half)
  const slope = Math.hypot(half, rise)
  k.box(x, (shoulder + 8.002) / 2, -1.797, w, shoulder - 8.002, 3.671, lodge)
  k.tri([x - half, shoulder, 0.039], [x + half, shoulder, 0.039], [x, peak, 0.039], lodge)
  k.tri([x + half, shoulder, -3.61], [x - half, shoulder, -3.61], [x, peak, -3.61], lodge)
  for (const s of [-1, 1]) {
    k.box(x + (s * half) / 2, shoulder + rise / 2, -1.765, slope + 0.154, 0.139, 3.785, tile, 0, 0, -s * pitch)
    k.box(x + (s * half) / 2, shoulder + rise / 2, 0.151, slope + 0.171, 0.157, 0.181, stone, 0, 0, -s * pitch)
  }
}

function bay(k: Kit, x: number, width: number, n: number) {
  cantedBay(k, x, 4.213, 7.296, width, 0.714, 0.55, trim, (w, main) => {
    lights(k, 0, 5.987, w - 0.307, 2.032, main ? n : 1, trim)
    for (const y of [4.263, 4.863, 7.178]) k.box(0, y, 0.044, w + 0.058, 0.15, 0.241, stone)
    k.box(0, 7.341, 0.048, w + 0.094, 0.09, 0.272, lead)
    const blocks = main ? 3 : 1
    for (let i = 0; i < blocks; i++) {
      const u = w * ((i + 0.5) / blocks - 0.5)
      k.box(u, 7.511, 0, (w / blocks) * 0.568, 0.319, 0.235, trim)
      k.box(u, 7.688, 0, (w / blocks) * 0.638, 0.088, 0.282, lead)
    }
  })
  for (const s of [-1, 1]) k.box(x + (s * width) / 2, 3.974, 0.166, 0.283, 0.754, 0.295, trim, 0.523)
}

// Pale lower shaft and a divided brick head where the older bay meets
// the two taller gables, seen from the private Fellows' Garden.
function chimney(k: Kit) {
  const pale = 'stone:#dbcbb6',
    brick = 'brick:#b18967'
  k.box(0, 2.728, 0.071, 3.532, 5.498, 0.198, pale)
  k.box(0, 8.055, 0.098, 2.235, 5.213, 0.276, pale)
  for (const s of [-1, 1]) {
    k.tri([s * 1.756, 5.472, 0.169], [0, 5.472, 0.169], [s * 0.896, 7.091, 0.169], pale)
    k.box(s * 1.396, 6.242, 0.137, 1.879, 0.132, 0.23, reveal, 0, 0, -s * 1.089)
    k.box(s * 0.479, 12.261, -0.523, 0.762, 3.374, 1.296, brick)
    k.box(s * 0.479, 13.816, -0.498, 0.87, 0.237, 1.489, reveal)
    k.cyl(s * 0.479, 14.241, -0.531, 0.121, 0.161, 0.623, stone, 8)
  }
  k.box(0, 8.941, 0.196, 0.841, 4.477, 0.231, 'stone:#baaf99')
  k.box(0, 11.12, -0.379, 2.283, 0.201, 1.424, reveal)
  k.at(0, 0, 0.145, 0, () => lights(k, 0, 4.431, 1.707, 1.197, 3, 'stone:#baaf99'))
  climber(k, -0.336, 2.261, 2.573)
}

function gardenFront(k: Kit, h: number) {
  // The low return by Clare occupies the last six metres of this edge.
  const end = 7.557
  k.box(-2.937, 8.679, -0.463, 20.988, 1.219, 0.946, lodge)
  // Close both ends of the long garden slope. The surveyed roof recedes
  // behind the gables before reaching the corners of this elevation.
  k.box(-2.937, 10.338, -1.978, 20.933, 0.13, 4.785, tile, 0.552)
  k.box(-2.937, 9.863, -6.673, 20.933, 0.13, 6.422, tile, -0.59)
  for (const s of [-1, 1]) {
    k.at(-2.937 + s * 10.444, 0, 0, (s * Math.PI) / 2, () => {
      const a: [number, number, number] = [0, 8.046, 0]
      const b: [number, number, number] = [s * 9.243, 8.046, 0]
      const c: [number, number, number] = [s * 4.003, 11.582, 0]
      const d: [number, number, number] = [0, 9.184, 0]
      if (s > 0) {
        k.tri(a, b, c, lodge)
        k.tri(a, c, d, lodge)
      } else {
        k.tri(a, c, b, lodge)
        k.tri(a, d, c, lodge)
      }
    })
  }
  // The eaves stop at the gables, clear of the upper lights.
  k.box(-10.228, 9.191, 0.077, 6.398, 0.168, 0.224, lead)
  k.box(5.19, 9.191, 0.077, 4.731, 0.168, 0.224, lead)
  k.box(-2.937, 4.287, 0.058, 20.988, 0.146, 0.166, trim)
  k.box(-9.915, 0.451, 0.058, 7.025, 0.146, 0.166, trim)
  k.box(2.409, 0.451, 0.058, 10.295, 0.146, 0.166, trim)
  for (const x of [-4.574, 0.369]) {
    gable(k, x, 4.91, 10.576, 12.982)
    k.box(x, 10.728, 0.061, 0.726, 0.614, 0.159, trim)
    k.box(x, 11.062, 0.104, 0.863, 0.119, 0.192, stone)
    k.tri([x - 0.342, 10.465, 0.139], [x, 10.202, 0.139], [x + 0.342, 10.465, 0.139], trim)
  }
  k.at(-9.41, 0, 0, 0, () => chimney(k))
  const door = -4.574
  bay(k, door, 2.162, 2)
  bay(k, 0.369, 1.479, 2)
  bay(k, 5.023, 1.472, 2)
  k.box(door, 2.13, 0.048, 3.612, 4.209, 0.077, trim)
  leaves(k, door, 1.324, 2.416, '#543d30')
  lights(k, door, 3.022, 1.301, 0.896, 2, trim)
  for (const s of [-1, 1]) lights(k, door + s * 1.339, 2.201, 0.451, 2.527, 1, trim)
  k.box(door, 0.219, 0.116, 2.019, 0.123, 0.247, 'stone:#b0936e')
  k.box(5.023, 2.233, 0.087, 0.417, 4.213, 0.207, trim)
  for (const y of [0.469, 3.609]) k.box(5.023, y, 0.128, 0.721, 0.218, 0.214, stone)
  for (const u of [-11.979, -1.459, 6.706]) lights(k, u, 2.258, 0.523, 2.394, 1, stone)
  lights(k, 2.544, 2.247, 1.781, 2.382, 3, stone)
  lights(k, -11.721, 8.369, 1.093, 1.178, 2, trim)
  lights(k, door, 8.892, 1.793, 1.498, 3, trim)
  for (const u of [-0.77, 1.52]) lights(k, u, 8.761, 0.957, 1.193, 2, trim)
  for (const x of [-12.717, -2.133, 7.046]) downpipe(k, x, 9.22)
  climber(k, 0.383, 2.149, 4.512, '#829350')
  climber(k, -6.959, 0.899, 2.749)
  k.box(10.471, h - 0.127, 0.033, 5.831, 0.201, 0.198, stone)
  for (const u of [end + 1.315, end + 4.332]) lights(k, u, 5.298, 1.195, 1.571, 2)
  lights(k, 11.92, 2.357, 1.217, 1.246, 2)
  downpipe(k, 8.011, h)
  for (const u of [-2.361, 6.769]) {
    k.box(u, 11.143, -3.961, 0.719, 4.792, 1.126, 'brick:#b78869')
    k.box(u, 13.492, -3.961, 0.951, 0.214, 1.278, reveal)
  }
}

function libraryCourt(k: Kit, w: number, h: number) {
  const door = 2.482,
    right = 6.323
  k.box(0, 0.314, 0.016, w, 0.635, 0.082, trim)
  k.box(0, h - 0.126, 0.081, w, 0.162, 0.187, stone)
  gable(k, right, 6.714, 8.904, 11.911)
  k.box(right, 4.274, 0.093, 6.128, 0.186, 0.214, trim)
  k.box(right, 7.83, 0.112, 6.681, 0.181, 0.256, stone)
  for (const y of [2.334, 5.971]) {
    lights(k, right, y, 4.369, 2.315, 6, trim)
  }
  lights(k, right, 8.827, 2.066, 1.417, 3, stone)
  k.box(door, 1.421, 0.034, 1.743, 2.836, 0.137, trim)
  leaves(k, door, 1.394, 2.612, '#4b3124')
  k.tri([door - 0.74, 2.588, 0.165], [door + 0.74, 2.588, 0.165], [door, 3.077, 0.165], '#4b3124')
  for (const s of [-1, 1]) {
    k.box(door + s * 0.841, 1.353, 0.111, 0.193, 2.729, 0.219, stone)
    k.box(door + s * 0.436, 2.908, 0.123, 1.171, 0.241, 0.204, stone, 0, 0, -s * 0.602)
  }
  lantern(k, door, 3.529)
  lights(k, door, 5.613, 1.137, 1.914, 2, trim)
  for (const u of [-8.576, -5.177, -1.778]) {
    lights(k, u, 2.281, 1.727, 1.953, 3)
    lights(k, u, 5.617, 1.571, 1.808, 3)
  }
  for (const u of [-6.796, 0.327, 9.473]) downpipe(k, u, h)
  climber(k, -3.417, 1.512, 3.266)
}

export default {
  id: 'w151177819',
  name: 'Trinity Hall · Lodge garden front',
  view: [-185.101, -167.181, -162.33, -166.553, 4.8],
  wall: lodge,
  roof: tile,
  facade(k, { w, h, x, z }) {
    if (x < -161) gardenFront(k, h)
    else if (z < -178) libraryCourt(k, w, h)
    else if (x < -150 && z < -155) {
      // Service face towards the narrow court behind H and I staircases.
      k.box(0, h - 0.171, 0.033, w, 0.195, 0.235, stone)
      for (const u of [-6.691, -3.686, -0.571, 2.571, 5.844]) {
        lights(k, u, 5.428, 1.332, 1.626, 2)
        if (u !== -3.686) lights(k, u, 2.293, 1.334, 1.485, 2)
      }
      leaves(k, -3.686, 1.469, 2.502)
      gable(k, 2.391, 5.662, 8.486, 11.777)
      lights(k, 2.391, 8.662, 1.097, 1.219, 2)
      downpipe(k, 7.462, h)
      downpipe(k, -7.82, h)
    } else if (z > -154 || (z > -169 && x < -144)) {
      k.box(0, h - 0.202, 0.084, w, 0.179, 0.261, trim)
      for (const u of [-w * 0.292, 0, w * 0.292]) lights(k, u, 5.502, 1.224, 1.714, 2)
      if (w < 9) lights(k, -1.821, 2.174, 1.348, 1.657, 2)
      downpipe(k, w / 2 - 0.411, h)
    }
    return true
  },
} satisfies BuildingDetail
