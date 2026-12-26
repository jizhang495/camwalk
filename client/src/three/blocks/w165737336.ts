import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { stone, iron, leaded } from './garretWindows'
import { downpipe, ashlar, coping, shield, lantern, climber } from './trinityHall'
import { tudor, quoin } from './trinityHallBays'

const brick = 'brick:#aa8d7c',
  tiles = 'slate:#a6846c'

// The north and south wall lines converge slightly at the east end. Run the
// ridge to the ends rather than letting hips cut into the crow-stepped gable.
function libraryRoof(k: Kit) {
  type Point = [number, number, number]
  const nw: Point = [-162.33, 7.1, -209.85],
    ne: Point = [-140.68, 7.1, -212.23]
  const sw: Point = [-161.25, 7.1, -200.48],
    se: Point = [-140.8, 7.1, -202.7]
  const west: Point = [-161.79, 10.5, -205.165],
    east: Point = [-140.74, 10.5, -207.465]
  k.tri(nw, west, east, tiles, [
    [-0.585, 0],
    [0, 5.81],
    [21.176, 5.81],
  ])
  k.tri(nw, east, ne, tiles, [
    [-0.585, 0],
    [21.176, 5.81],
    [21.196, 0],
  ])
  k.tri(west, sw, se, tiles, [
    [0, 5.81],
    [0, 0],
    [20.569, 0],
  ])
  k.tri(west, se, east, tiles, [
    [0, 5.81],
    [20.569, 0],
    [21.176, 5.81],
  ])
  k.rod(...west, ...east, 0.103, '#805c43')
}

function westGable(k: Kit, w: number, h: number) {
  const step = w / 15
  for (let i = -7; i <= 7; i++) {
    const rise = (8 - Math.abs(i)) * 0.527
    k.box(i * step, h + rise / 2 - 0.024, -0.139, step, rise + 0.071, 0.358, brick)
    k.box(i * step, h + rise + 0.052, -0.134, step + 0.048, 0.097, 0.461, 'stone:#776e61')
  }
  for (const s of [-1, 1]) {
    quoin(k, (s * w) / 2, -s, h)
    tudor(k, s * 2.149, 1.965, 1.353, 1.732, 2)
  }
  tudor(k, 0, 5.462, 3.301, 2.567, 4, true)
  for (const x of [-1.239, -0.413, 0.413, 1.239]) {
    k.box(x, 6.035, 0.127, 0.213, 0.213, 0.031, '#696859', 0, 0, Math.PI / 4)
    k.cyl(x, 6.035, 0.144, 0.078, 0.078, 0.019, '#9fa393', 8, Math.PI / 2)
  }
  k.box(0, 3.319, 0.053, 1.373, 1.239, 0.157, stone)
  k.box(0, 3.319, 0.124, 1.173, 1.053, 0.058, 'stone:#bca787')
  shield(k, 0, 3.286, 0.493, 0.194)
  climber(k, -3.483, 1.618, 4.24)
  climber(k, -0.069, 2.427, 2.563, '#648445')
  climber(k, 3.444, 1.951, 3.46)
}

// Door below the reading room. The upper door survives in the wall to
// the left, with a raised sill and no external stair.
function grahamStorey(k: Kit) {
  k.box(0, 1.342, 0.044, 2.439, 2.733, 0.111, coping)
  k.box(0, 1.305, 0.096, 1.958, 2.597, 0.058, '#5e321c')
  k.box(0, 1.296, 0.127, 1.297, 2.582, 0.046, '#93512c')
  k.tri([-1.225, 2.688, 0.11], [1.225, 2.688, 0.11], [0, 3.214, 0.11], coping)
  k.tri([-0.983, 2.603, 0.146], [0.983, 2.603, 0.146], [0, 2.993, 0.146], '#62351f')
  k.tri([-0.659, 2.576, 0.157], [0.659, 2.576, 0.157], [0, 2.854, 0.157], '#93512c')
  for (const s of [-1, 1]) {
    k.box(0.822 * s, 1.788, 0.136, 0.236, 1.522, 0.051, 'leaded:#3f4141')
    k.box(s * 1.093, 1.311, 0.093, 0.231, 2.607, 0.157, coping)
    k.box(s * 0.546, 2.844, 0.118, 1.301, 0.23, 0.166, coping, 0, 0, -s * 0.414)
    k.box(s * 0.325, 2.564, 0.161, 0.749, 0.073, 0.067, '#542817', 0, 0, -s * 0.41)
    k.box(s * 0.599, 1.245, 0.165, 0.09, 2.467, 0.076, '#6e3c24')
  }
  k.box(-0.48, 1.112, 0.199, 0.059, 0.346, 0.083, iron)
  k.sign(0, 1.566, 0.177, 0.597, 0.094, 'GRAHAM STOREY', '#382f26', '#ede3c6')
  k.sign(0, 1.479, 0.177, 0.597, 0.089, 'ROOM', '#382f26', '#ede3c6')
  k.box(0, 0.063, 0.113, 2.345, 0.132, 0.262, stone)
  lantern(k, 0, 3.338)
}

export default {
  id: 'w165737336',
  name: 'Trinity Hall · Old Library and Graham Storey Room',
  view: [-149.143, -184.252, -151.031, -201.65, 3.694],
  wall: brick,
  roof: tiles,
  roofRise: 0,
  facade(k, { w, h, x, z }) {
    if (x < -160) {
      westGable(k, w, h)
    } else if (w < 10) {
      k.tri([-w / 2, h - 0.02, -0.05], [w / 2, h - 0.02, -0.05], [0, 10.51, -0.05], brick)
    } else if (z > -205) {
      quoin(k, -w / 2, 1, h)
      downpipe(k, -9.758, h)
      k.box(0, h - 0.117, 0.084, w, 0.227, 0.256, iron)
      for (const u of [-8.061, -4.805, -1.547, 1.699, 4.934, 8.142]) tudor(k, u, 5.287, 1.446, 2.075, 2, true)
      for (const u of [-7.319, 1.104, 4.461]) tudor(k, u, 1.872, 1.797, 1.578, 3)
      for (const u of [-4.191, 7.781]) tudor(k, u, 1.872, 1.271, 1.578, 2)
      k.at(-1.547, 0, 0, 0, () => grahamStorey(k))
      k.box(-3.152, 4.427, 0.032, 1.124, 2.355, 0.102, ashlar)
      k.box(-3.152, 4.362, 0.104, 0.839, 2.138, 0.061, '#4c3629')
      for (const y of [3.814, 4.899]) k.box(-3.152, y, 0.145, 0.828, 0.045, 0.052, iron)
      for (const s of [-1, 1])
        k.box(-3.152 + s * 0.232, 5.414, 0.104, 0.55, 0.149, 0.133, stone, 0, 0, -s * 0.293)
      k.box(-3.152, 3.234, 0.069, 1.294, 0.137, 0.213, stone)
      for (const u of [-8.783, -5.943, -2.894, -0.248, 2.908, 6.613])
        climber(k, u, 1.112, u > 2 ? 2.784 : 3.932, '#365a2c')
      for (const u of [-8.414, -6.334, -3.326, 0.071, 2.667, 4.912, 7.647]) {
        climber(k, u, 1.891, 0.998, '#4e682f')
        for (let i = 0; i < 18; i++) {
          const px = u + 0.721 * Math.sin(i * 17.9 + u),
            py = 0.541 + 0.182 * Math.cos(i * 1.49)
          const tone = i % 3 === 0 ? '#ede4d1' : u < 0 ? '#e9ab45' : '#ba82b7'
          k.tri([px - 0.068, py, 0.21], [px + 0.062, py - 0.038, 0.208], [px, py + 0.083, 0.199], tone)
        }
      }
    } else {
      quoin(k, w / 2, -1, h)
      k.box(0, h - 0.117, 0.083, w, 0.233, 0.253, iron)
      for (const u of [-8.56, -5.317, -2.047, 1.071, 4.489, 8.127]) tudor(k, u, 5.322, 1.332, 1.86, 2)
      for (const u of [-6.765, -3.529, 2.271, 6.953]) leaded(k, u, 2.201, 1.207, 1.392, 2)
      k.box(-0.437, 1.273, 0.066, 1.631, 2.563, 0.156, stone)
      k.box(-0.437, 1.172, 0.15, 1.207, 2.362, 0.061, '#4e3425')
      for (const y of [0.541, 1.823]) k.box(-0.437, y, 0.192, 1.162, 0.059, 0.051, iron)
      downpipe(k, 10.231, h)
      downpipe(k, -9.874, h)
    }
    return true
  },
  extra(k) {
    libraryRoof(k)
  },
} satisfies BuildingDetail
