import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { stone, leaded, fired } from './garretWindows'
import { downpipe, lead, lantern, shield, climber } from './trinityHall'
import { cantedBay, tudor } from './trinityHallBays'

const bath = 'stone:#d7b379',
  red = 'brick:#c48c6b'

// The last oriel and the polygonal corner belong to this outline. The
// gabled bays and the two staircases continue on w165737340, to the west.
function lawnBay(k: Kit, w: number) {
  const centre = -0.236
  downpipe(k, -w / 2 + 0.154, 13.273)
  k.box(centre, 2.286, 0.025, 3.973, 2.609, 0.071, bath)
  k.box(centre, 3.602, 0.035, 4.222, 0.181, 0.298, lead)
  for (const s of [-1, 1]) {
    leaded(k, centre + s * 1.544, 2.124, 0.457, 1.97, 1, bath)
    k.box(centre + s * 1.914, 2.123, 0.118, 0.151, 2.492, 0.193, bath)
  }
  leaded(k, centre, 2.124, 1.989, 1.97, 3, bath)
  // The two upper tiers share splays but have different glazing.
  cantedBay(k, centre, 3.582, 10.421, 2.432, 0.871, 0.793, red, (width, middle) => {
    leaded(k, 0, 5.754, width - 0.329, 2.004, middle ? 3 : 1, bath)
    tudor(k, 0, 9.023, width - 0.349, 1.644, middle ? 3 : 1)
    for (const y of [3.686, 4.482, 7.275, 7.988, 10.361]) {
      k.box(0, y, 0.039, width + 0.064, 0.149, 0.227, y === 7.275 ? stone : bath)
      if (y === 7.275 || y === 10.361) k.box(0, y + 0.102, 0.103, width + 0.128, 0.055, 0.236, lead)
    }
    if (middle) {
      for (const x of [-0.741, 0, 0.741]) k.box(x, 4.107, 0.055, 0.617, 0.433, 0.151, 'stone:#c8a56d')
    }
  })
  for (const s of [-1, 1]) k.box(centre + s * 1.126, 3.329, 0.264, 0.248, 0.687, 0.372, bath, 0.652)
  leaded(k, centre, 12.119, 2.207, 1.283, 3, stone)
  k.box(0, 11.276, 0.066, w, 0.115, 0.171, stone)
  climber(k, 2.034, 0.921, 3.243)
}

function sideDoor(k: Kit, w: number) {
  k.box(0, 1.445, 0.043, w, 2.909, 0.114, bath)
  k.cyl(0, 2.017, 0.084, 0.699, 0.699, 0.138, '#523323', 16, Math.PI / 2)
  k.box(0, 1.039, 0.111, 1.413, 2.073, 0.126, '#513024')
  for (let i = -4; i <= 4; i++) {
    const x = i * 0.149
    const h = 2.012 + Math.sqrt(0.673 ** 2 - x ** 2)
    k.box(x, h / 2, 0.172, 0.141, h, 0.056, i % 2 ? '#583021' : '#623725')
  }
  k.cyl(0.514, 1.141, 0.201, 0.043, 0.043, 0.076, 'metal:#d09d55', 8, Math.PI / 2)
  k.box(0, 2.934, 0.103, w, 0.124, 0.164, bath)
  k.box(0, 3.29, 0.084, 0.688, 0.698, 0.22, bath)
  shield(k, 0, 3.294, 0.288, 0.234)
  k.box(0, 3.689, 0.144, 0.944, 0.147, 0.247, stone)
  lantern(k, 0, 2.674)
  k.box(0, 0.061, 0.102, w, 0.139, 0.27, stone)
}

export default {
  id: 'w165737328',
  name: 'Trinity Hall · Latham east oriel',
  view: [-174.776, -206.875, -169.034, -214.543, 5.521],
  wall: fired,
  roof: 'slate:#83756b',
  // This end has a high plain attic parapet, unlike the gables to the west.
  eaves: 13.353,
  roofRise: 0,
  facade(k, { x, z, w, h }) {
    if (z < -219) return true
    k.box(0, h - 0.037, 0.011, w + 0.016, 0.139, 0.193, stone)
    k.box(0, h + 0.071, 0.037, w + 0.041, 0.069, 0.246, lead)
    if (w < 1.82) {
      sideDoor(k, w)
      return true
    }
    k.box(0, 0.26, 0.033, w, 0.528, 0.116, red)
    k.box(0, 0.542, 0.077, w, 0.096, 0.157, bath)
    if (x < -167) {
      lawnBay(k, w)
    } else if (w < 3) {
      // The chamfers are in the survey. Keep the corner flush to each face.
      for (const y of [3.576, 7.181, 10.663, 11.257]) k.box(0, y, 0.067, w + 0.087, 0.11, 0.18, stone)
      for (const y of [3.692, 7.297, 10.779]) k.box(0, y, 0.084, w + 0.114, 0.062, 0.259, lead)
      tudor(k, 0, 2.098, 1.193, 1.793, 2)
      tudor(k, 0, 5.738, 1.212, 1.658, 2)
      leaded(k, 0, 9.219, 0.724, 1.349, 1, bath)
      leaded(k, 0, 12.107, 0.719, 1.298, 1, stone)
    } else {
      // The high brick flank beside Cherry Tree Court is largely blind.
      downpipe(k, -1.991, h)
      for (const y of [5.657, 9.126]) leaded(k, -0.747, y, 1.114, 1.486, 2, bath)
      leaded(k, 1.378, 12.036, 1.057, 1.412, 2, stone)
      k.box(0, 11.269, 0.046, w, 0.113, 0.187, stone)
    }
    return true
  },
  extra(k, _, h) {
    for (const [x, z, span] of [
      [-168.94, -218.118, 1.247],
      [-164.348, -217.983, 0.763],
    ]) {
      k.at(x, h, z, -0.637, () => {
        k.box(0, 0.893, 0, span, 1.923, 1.081, fired)
        k.box(0, 1.817, 0, span + 0.182, 0.163, 1.283, stone)
      })
    }
  },
} satisfies BuildingDetail
