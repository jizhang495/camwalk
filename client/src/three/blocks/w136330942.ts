import type { Vec2 } from '../../geo'
import { streetThreshold } from '../coreFrontage'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { along, levelPoint, pitch } from './laundressMasonry'
import type { BuildingDetail } from './types'

const id = 'w136330942'
const gault = 'stock:#b5a48c',
  buff = 'stock:#fff7df',
  tiles = 'slate:#8a7468'
const zinc = 'metal:#919190',
  black = 'metal:#393839',
  blue = '#2d3049'
const kilnHeight = 5.536,
  flat = 5.131,
  low = 2.93

// The cowl, like the kiln, is square in plan. Its skirt flares out over a
// short, dark air gap at the head of the four leaded hips.
function kilnRoof(k: Kit, corners: Vec2[]) {
  const centre = along(along(corners[0], corners[2], 0.5), along(corners[1], corners[3], 0.5), 0.5)
  const ring = (scale: number, h: number) => corners.map((p) => levelPoint(along(centre, p, scale), h))
  const eave = ring(1.045, kilnHeight),
    throat = ring(0.211, 7.522)
  const skirt = ring(0.286, 7.642),
    fold = ring(0.244, 7.864),
    crown = ring(0.202, 8.914)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    pitch(k, eave[i], eave[j], throat[j], throat[i], tiles)
    k.rod(...eave[i], ...throat[i], 0.054, zinc)
    k.rod(...eave[i], ...eave[j], 0.077, black)
    pitch(k, throat[i], throat[j], skirt[j], skirt[i], '#34312d')
    pitch(k, skirt[i], skirt[j], fold[j], fold[i], tiles)
    pitch(k, fold[i], fold[j], crown[j], crown[i], tiles)
    k.rod(...crown[i], ...crown[j], 0.053, 'metal:#cbc6b9')
    k.tri(crown[i], crown[j], levelPoint(centre, 8.935), zinc)
  }
}

function windowBand(k: Kit, x: number, y: number, w: number, h: number) {
  k.box(x, y, 0.028, w + 0.142, h + 0.111, 0.074, '#675f54')
  k.box(x, y, 0.065, w, h, 0.059, 'metal:#d5d3ca')
  k.box(x, y, 0.094, w - 0.084, h - 0.091, 0.026, 'glass:#475062')
  for (const side of [-1, 1]) k.box(x + (side * w) / 6, y, 0.119, 0.044, h, 0.042, '#d4d2c5')
  k.box(x, y - h / 2 - 0.054, 0.097, w + 0.208, 0.087, 0.237, 'stone:#8f8575')
}

function serviceDoor(k: Kit, x: number, grade: number, w: number) {
  k.box(x, grade + 1.117, 0.027, w + 0.157, 2.327, 0.081, '#3a3941')
  k.box(x, grade + 1.11, 0.059, w, 2.243, 0.062, blue)
  for (let i = 0; i < 9; i++)
    k.box(x, grade + 2.124 - i * 0.064, 0.118, w - 0.082, 0.04, 0.055, '#3b475e', 0.22)
  k.box(x - w * 0.366, grade + 1.033, 0.136, 0.13, 0.04, 0.06, zinc)
  k.box(x, grade + 2.365, 0.049, w + 0.459, 0.175, 0.143, 'stone:#cdc2ab')
  k.box(x, grade - 0.021, 0.099, w + 0.174, 0.108, 0.216, 'stone:#aa9f89')
}

function kilnFront(k: Kit, grade: number) {
  for (const x of [-0.957, 0.809]) {
    windowBand(k, x, 4.292, 1.532, 1.027)
    k.box(x, 4.997, 0.032, 1.592, 0.139, 0.089, 'stock:#d1b799')
  }
  // Extract hood and its two steel straps.
  k.box(0.972, 2.838, 0.213, 0.836, 0.297, 0.441, 'metal:#aeaca6')
  k.box(0.972, 2.686, 0.327, 0.765, 0.037, 0.224, '#36393d')
  for (const x of [0.69, 1.243]) k.box(x, 3.089, 0.063, 0.055, 0.426, 0.081, zinc)
  k.box(-1.866, grade + 0.998, 0.051, 1.189, 2.039, 0.115, '#703d3c')
  k.box(-2.249, grade + 1.038, 0.128, 0.198, 0.048, 0.048, zinc)
  // The steel stair and landing are in relief against the closed footprint.
  const landing = grade + 2.288,
    edge = -1.144
  const tread = 'stone:#c5b69f'
  k.box(-1.909, landing - 0.122, 0.083, 1.558, 0.244, 0.224, tread)
  k.rod(-2.681, landing + 0.888, 0.197, edge, landing + 0.888, 0.197, 0.022, black)
  for (let i = 0; i < 6; i++) k.box(edge - i * 0.296, landing + 0.44, 0.197, 0.027, 0.914, 0.035, black)
  const run = 3.128,
    drop = landing - grade
  for (let i = 0; i < 12; i++) {
    const x = edge + (run * (i + 0.5)) / 12,
      h = drop * (1 - i / 12)
    k.box(x, grade + h / 2 - 0.047, 0.067, run / 12, h, 0.142, 'stock:#a3937d')
    k.box(x, grade + h - 0.051, 0.099, run / 12, 0.101, 0.208, tread)
    k.box(x, grade + h + 0.394, 0.197, 0.032, 0.845, 0.032, black)
  }
  k.rod(edge, landing + 0.888, 0.197, edge + run, grade + 0.888, 0.197, 0.027, black)
  k.box(2.335, 2.559, 0.082, 0.078, 5.159, 0.118, black)
}

export default {
  id,
  name: 'Mill Lane kiln and cowl',
  view: [-74.627, 233.138, -84.978, 232.328, 3.551],
  mass(k, b) {
    const [corner, , north, west, south, yard, step] = b.points
    const back = along(west, south, 0.349),
      divide = along(yard, step, 0.452),
      join = along(south, back, 0.452)
    const level = foundationLevel(b)
    function wall(
      a: Vec2,
      d: Vec2,
      h: number,
      col: string,
      decorate?: (grade: (x: number) => number) => void,
      base?: number
    ) {
      const [x, z] = along(a, d, 0.5),
        yaw = Math.atan2(a[1] - d[1], d[0] - a[0])
      const w = Math.hypot(d[0] - a[0], d[1] - a[1])
      const bottom = base ?? (k.scope === 'building' ? 0 : wallFooting(a, d, level, 0))
      k.at(x, 0, z, yaw, () => {
        k.box(0, (h + bottom) / 2, -0.095, w + 0.026, h - bottom, 0.19, col)
        if (h !== kilnHeight) k.box(0, h, 0.02, w + 0.042, 0.095, 0.196, black)
        decorate?.((u) => streetThreshold(k, id, { x, z, yaw }, u))
      })
    }
    wall(corner, north, kilnHeight, gault, (grade) => kilnFront(k, grade(-1.866)))
    wall(north, west, kilnHeight, gault, () => {
      k.box(0, 0.27, 0.008, 5.577, 0.978, 0.025, 'stock:#978671')
      k.box(-2.209, 2.604, 0.081, 0.109, 5.397, 0.114, black)
      for (const x of [-1.658, 1.663]) k.box(x, 3.628, 0.022, 0.121, 0.338, 0.053, '#62574d')
    })
    wall(west, back, kilnHeight, gault)
    wall(back, corner, kilnHeight, gault, undefined, flat)
    kilnRoof(k, [corner, north, west, back])

    // Two successive roof levels on the later buff-brick range.
    wall(step, corner, flat, buff, () => {
      k.box(0, 3.423, 0.041, 1.077, 2.254, 0.101, blue)
      k.box(0, 4.184, 0.109, 0.894, 0.519, 0.053, 'glass:#454d53')
    })
    wall(back, join, flat, buff)
    wall(join, south, low, buff)
    wall(divide, step, flat, buff, (grade) => {
      for (const x of [-0.906, 0.955]) windowBand(k, x, 3.89, 1.621, 1.167)
      serviceDoor(k, 1.544, grade(1.544), 1.225)
      k.box(-2.233, 2.472, 0.089, 0.099, 5.068, 0.106, black)
      // The paired low downpipes and handrail return to the single-storey wing.
      k.box(-1.735, 1.017, 0.087, 0.093, 2.624, 0.103, black)
      for (const x of [-1.919, -0.745, 0.517]) {
        const floor = grade(x)
        k.rod(x, floor - 0.073, 0.192, x, 0.893, 0.192, 0.026, black)
      }
      for (const y of [0.327, 0.917]) k.rod(-2.724, y, 0.192, 0.536, y, 0.192, 0.026, black)
    })
    wall(join, divide, flat, buff, undefined, low)
    pitch(
      k,
      levelPoint(divide, flat),
      levelPoint(step, flat),
      levelPoint(back, flat),
      levelPoint(join, flat),
      'metal:#777570'
    )
    wall(yard, divide, low, buff, (grade) => {
      serviceDoor(k, 0.327, grade(0.327), 1.424)
      windowBand(k, -1.419, 0.976, 1.207, 1.809)
      k.box(-1.419, 0.808, 0.123, 1.167, 0.067, 0.053, '#d2cbc0')
      k.box(1.797, 1.114, 0.092, 0.108, 3.6, 0.112, black)
    })
    wall(south, yard, low, buff, (grade) => {
      windowBand(k, -1.665, 1.092, 2.434, 1.431)
      serviceDoor(k, 0.86, grade(0.86), 1.156)
      k.box(2.894, 1.103, 0.069, 0.093, 3.634, 0.113, black)
    })
    pitch(
      k,
      levelPoint(south, low),
      levelPoint(yard, low),
      levelPoint(divide, low),
      levelPoint(join, low),
      'metal:#7e7872'
    )
    return true
  },
} satisfies BuildingDetail
