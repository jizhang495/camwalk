import { ashlarCourse } from '../ashlarCourse'
import { streetThreshold } from '../coreFrontage'
import type { Kit } from '../kit'
import { band, type Hole, pierced } from '../regional/libraryParts'
import { panel, windowGlass } from '../wallPanel'
import type { BuildingDetail } from './types'

// Free School Lane, between the Old Cavendish and the Phoenix Building.
// AccessAble's main entrance photograph shows the paired oak leaves,
// flanking glazed lights, little letter plate and railing to their right.
// https://www.accessable.co.uk/university-of-cambridge/new-museums-site/access-guides/department-of-social-anthropology
const buff = 'honedStone:#e1d4bc'
const pale = 'honedStone:#efe6d5'
const ashlar = 'portland:#fffefa'
const brick = 'brick:#d8cfca:#b0a090:0.82'
const frame = 'enamel:#302e2c'
const lead = 'metal:#56585c'
const bronze = 'metal:#967b58'
const glass = 'glass:#67686b'
const sides = [-1, 1]

// Mr Ignavy, 18 November 2023, looking south. Three tall lights on the
// pale range, four narrower ones between brick piers past the bend.
// https://www.geograph.org.uk/photo/7725427
function lights(
  k: Kit,
  holes: Hole[],
  x: number,
  sill: number,
  head: number,
  width: number,
  count: number,
  rows: number,
  seed: number,
  open = false
) {
  const left = x - width / 2,
    y = (sill + head) / 2,
    h = head - sill,
    pitch = width / count
  holes.push([left, left + width, sill, head])
  panel(k, x, y, 0.021, width, h, frame)
  for (let i = 0; i <= count; i++) {
    const u = left + i * pitch,
      jamb = i === 0 || i === count
    // At this angle the side of the frame is more visible than its face.
    // Leave a dark rebate between the glass and each dressed mullion.
    k.box(u, y, 0.042, jamb ? 0.192 : 0.154, h, 0.059, frame)
    k.box(u, y, 0.103, jamb ? 0.176 : 0.105, h, 0.074, pale)
    if (!jamb) k.box(u, y, 0.141, 0.062, h, 0.026, buff)
    if (i === count) break
    const centre = u + pitch / 2,
      w = pitch - 0.156
    const tint = (seed + i) % 3 ? 'glass:#71868b' : 'glass:#505c5b'
    const vent = open && (i === 0 || i === count - 1)
    const height = vent ? h - h / rows : h
    windowGlass(k, centre, sill + height / 2, 0.034, w, height - 0.075, seed, sill < 1, tint)
    if (vent) {
      const rise = h / rows - 0.095,
        mid = head - rise / 2 - 0.036,
        z = 0.048 + rise * 0.071
      k.box(centre, mid, z, w, rise, 0.026, frame, -0.143)
      k.box(centre, mid, z + 0.018, w - 0.046, rise - 0.053, 0.012, 'glass:#9aaeb9', -0.143)
    }
  }
  for (let j = 1; j < rows; j++) {
    const v = sill + h * (sill < 1 ? 0.61 : j / rows)
    k.box(x, v, 0.053, width, 0.116, 0.052, frame)
    k.box(x, v, 0.102, width, 0.056, 0.065, buff)
  }
  k.box(x, head - 0.012, 0.071, width, 0.058, 0.096, frame)
  k.box(x, head + 0.084, 0.088, width + 0.258, 0.168, 0.138, pale)
  k.box(x, sill + 0.018, 0.044, width, 0.052, 0.057, frame)
  k.box(x, sill - 0.081, 0.119, width + 0.216, 0.087, 0.144, buff)
  k.box(x, sill - 0.042, 0.132, width + 0.216, 0.048, 0.158, pale, 0.351)
}

// The shoe of the pipe clears the splayed water table. Keep both sockets
// on the visible side of the stonework, including on the uphill pavement.
function pipe(k: Kit, x: number, h: number) {
  const paint = 'enamel:#737b82'
  k.cyl(x, (h + 1.725) / 2, 0.203, 0.052, 0.052, h - 1.725, paint, 8)
  k.rod(x, 1.734, 0.203, x, 1.529, 0.292, 0.052, paint, 8)
  k.cyl(x, 0.767, 0.292, 0.056, 0.056, 1.534, paint, 8)
  for (const y of [1.801, 3.237, 5.851, 8.39]) {
    k.box(x, y, 0.178, 0.204, 0.064, 0.112, lead)
    k.cyl(x, y, 0.203, 0.067, 0.067, 0.095, lead, 8)
    k.cyl(x, y + 0.046, 0.203, 0.069, 0.069, 0.016, 'metal:#c1c4bf', 8)
  }
  k.box(x, h - 0.15, 0.184, 0.247, 0.279, 0.247, lead)
}

// A stained foot under the pale course, darkest beside the drain.
// The piers close the ends and the splayed cap closes the top.
function plinth(k: Kit, w: number, drain: number) {
  const left = -w,
    right = -1.804
  for (const row of [0, 1]) {
    const blocks: [number, string][] = []
    const tints = row
      ? ['honedStone:#ebdfc7', 'honedStone:#e3dbc9', 'honedStone:#ede4d0']
      : ['honedStone:#aeaa96', 'honedStone:#a8a488', 'honedStone:#aaa58f']
    let start = left
    for (let i = 0; start < right; i++) {
      const end = start + (row && !i ? 0.562 : i % 2 ? 1.106 : 1.275)
      start = right - end < 0.325 ? right : end
      blocks.push([start, tints[i % 3]])
    }
    ashlarCourse(k, left, row * 0.718, (row + 1) * 0.718, 0.202, blocks, (x, y) => {
      const damp = Math.max(0, 1 - Math.abs(x - drain) / 1.38)
      return row ? 1.08 - 0.15 * damp : 0.48 + 0.72 * y - 0.31 * damp
    })
  }
  k.box((left + right) / 2, 1.478, 0.148, right - left, 0.13, 0.174, 'honedStone:#b9b19e', 0.47)
}

// Local origin at the mapped entrance. Negative distances run north to
// the Old Cavendish party wall. The pavement rises towards the gate.
function north(k: Kit, w: number, h: number) {
  const holes: Hole[] = []
  const drain = -9.754
  for (let i = 0; i < 4; i++) {
    const x = -3.86 - i * 3.834
    lights(k, holes, x, 2.171, 5.197, 2.302, 3, 3, 11 + i, i === 1)
    lights(k, holes, x, 6.596, 9.397, 2.302, 3, 2, 22 + i)
  }
  pierced(k, [-w, -1.804], [1.476, h], holes, ashlar, 0.126)
  band(k, -1.804, 0, 0, h, 0.029, ashlar)
  plinth(k, w, drain)
  for (const d of [1.936, 5.774, 13.442, w - 0.148]) {
    k.box(-d, (h + 1.487) / 2, 0.079, 0.266, h - 1.487, 0.218, ashlar)
    k.box(-d, 0.359, 0.126, 0.294, 0.718, 0.247, 'honedStone:#aba592')
    k.box(-d, 1.108, 0.126, 0.294, 0.78, 0.247, 'honedStone:#e7dcc6')
    k.box(-d, 1.504, 0.163, 0.302, 0.098, 0.193, 'honedStone:#b9b19e', 0.44)
  }
  band(k, -w, 0, 5.928, 6.056, 0.221, buff)
  band(k, -w, 0, 6.056, 6.137, 0.255, pale)
  band(k, -w, 0, 6.137, 6.18, 0.265, lead)
  band(k, -w, 0, h - 0.233, h, 0.232, pale)
  pipe(k, drain, h)
}

function entrance(k: Kit) {
  k.box(0, 1.578, 0.117, 3.62, 3.133, 0.098, buff)
  k.box(0, 1.428, 0.174, 1.398, 2.786, 0.041, '#3d3028')
  k.box(0, 0.043, 0.2, 1.548, 0.078, 0.326, buff)
  for (const s of sides) {
    const x = s * 0.327
    k.box(x, 1.126, 0.201, 0.643, 2.087, 0.072, '#a77a51')
    for (const y of [0.576, 1.196, 1.808]) {
      k.box(x, y, 0.245, 0.446, 0.513, 0.024, '#684630')
      k.box(x, y, 0.258, 0.399, 0.462, 0.029, '#926742')
    }
    k.box(s * 0.065, 1.113, 0.283, 0.072, 0.096, 0.039, bronze)
    k.ball(s * 0.065, 1.126, 0.312, 0.026, 0.026, 0.028, 'metal:#403830')
    k.box(s * 0.79, 1.412, 0.206, 0.173, 2.815, 0.22, pale)
    k.box(s * 1.69, 1.839, 0.203, 0.191, 2.045, 0.217, pale)
    k.box(s * 1.245, 1.821, 0.182, 0.56, 1.944, 0.064, frame)
    for (let i = 0; i < 3; i++)
      if (s > 0 || i > 0) k.box(s * 1.245, 1.197 + i * 0.621, 0.226, 0.485, 0.569, 0.02, glass)
    k.box(s * 1.244, 0.773, 0.229, 0.754, 0.104, 0.228, pale)
  }
  k.box(0, 3.011, 0.195, 3.65, 0.263, 0.239, buff)
  for (let i = 0; i < 4; i++) k.box((i - 1.5) * 0.318, 2.552, 0.224, 0.286, 0.341, 0.053, glass)
  k.box(-0.349, 1.514, 0.281, 0.311, 0.099, 0.024, bronze)
  k.box(-1.245, 1.434, 0.236, 0.331, 0.113, 0.039, 'metal:#51473d')
  k.box(-2.204, 1.673, 0.283, 0.49, 0.355, 0.055, '#cfdbe3')
  for (const s of sides)
    k.box(-2.204 + s * 0.029, 1.751, 0.318, 0.057, 0.104, 0.014, s < 0 ? '#8f3c27' : '#ebe5dc')
  k.sign(-2.204, 1.596, 0.316, 0.458, 0.082, 'SOCIAL ANTHROPOLOGY', '#cfdbe3', '#232c36', 0, { border: false })
  k.box(0, 3.647, 0.115, 0.243, 0.231, 0.084, 'perforated:#57443f')
}

// A dark, full-height opening between narrow lights near the Hopkinson
// gable. Its use is unclear in the oblique photograph. Keep it closed.
function endBay(k: Kit, holes: Hole[], x: number) {
  holes.push([x - 1.432, x + 1.432, -0.16, 2.842])
  k.box(x, 1.342, 0.023, 2.922, 3.016, 0.052, '#382e2b')
  k.box(x, 1.058, 0.05, 1.256, 2.436, 0.042, '#50392e')
  k.box(x, 2.937, 0.092, 3.054, 0.19, 0.175, pale)
  k.box(x, 0.009, 0.081, 1.524, 0.127, 0.231, buff)
  for (const s of sides) {
    const u = x + s * 1.074
    k.box(x + s * 0.561, 1.068, 0.081, 0.088, 2.381, 0.032, '#3f302b')
    k.box(x + s * 0.701, 1.341, 0.092, 0.133, 3.002, 0.153, pale)
    k.box(x + s * 1.441, 1.788, 0.096, 0.121, 2.108, 0.162, pale)
    k.box(u, 0.778, 0.103, 0.734, 0.101, 0.198, buff)
    windowGlass(k, u, 1.822, 0.063, 0.524, 1.913, 17, true)
    panel(k, u, 2.167, 0.077, 0.576, 0.041, frame)
    panel(k, x + s * 0.309, 2.567, 0.071, 0.565, 0.429, glass)
  }
  for (const y of [0.266, 0.954, 2.175]) k.box(x, y, 0.08, 1.04, 0.111, 0.032, '#423029')
}

// The darker brick upper storey has pairs of short lights between
// projecting piers. Its parapet remains below the measured ridge.
function south(k: Kit, w: number, h: number) {
  const holes: Hole[] = [[0, 1.82, -0.16, 3.456]]
  band(k, 0, 1.82, -0.16, 3.456, 0.034, brick)
  lights(k, holes, 2.238, 1.565, 2.793, 0.528, 1, 2, 8)
  for (const x of [4.495, 8.398]) lights(k, holes, x, 0.993, 2.873, 3.044, 4, 2, 5)
  endBay(k, holes, 12.209)
  lights(k, holes, 15.626, 0.993, 2.873, 2.283, 3, 2, 6)
  for (const [i, x] of [2.363, 7.28, 12.197, 15.984].entries()) {
    const narrow = i === 3
    lights(k, holes, x, 3.853, 6.194, narrow ? 1.545 : 3.277, narrow ? 2 : 4, 2, 24 + i, i === 2)
    lights(k, holes, x, 7.119, 9.325, narrow ? 0.872 : 1.765, narrow ? 1 : 2, 2, 37 + i)
  }
  pierced(k, [0, w], [-0.16, h], holes, brick, 0.112)
  // Close the returns where the skin meets the oblique door and gable.
  band(k, 0, 0.16, 3.456, h, 0.133, brick)
  band(k, 0, 1.87, 3.401, 3.487, 0.153, brick)
  band(k, 1.818, 1.891, 0.794, 3.456, 0.126, brick)
  band(k, w - 0.156, w, 0.794, h, 0.131, brick)
  for (const [left, right] of [
    [1.82, 11.51],
    [12.908, w],
  ]) {
    band(k, left, right, -0.18, 0.691, 0.141, 'brick:#857a77:#857a73:0.67')
    band(k, left, right, 0.691, 0.794, 0.192, buff)
  }
  band(k, 0, w, 6.511, 6.641, 0.188, brick)
  band(k, 0, w, 6.641, 6.712, 0.22, lead)
  band(k, 0, w, h - 0.162, h, 0.18, buff)
  for (const x of [0.196, 4.821, 9.739, 14.656, w - 0.196]) {
    k.box(x, (h + 6.868) / 2, 0.052, 0.342, h - 6.556, 0.321, brick)
    k.box(x, h + 0.172, 0.024, 0.392, 0.092, 0.429, buff)
    k.box(x, h + 0.274, 0.024, 0.487, 0.112, 0.476, pale)
  }
  pipe(k, 14.197, h)
  for (let i = 0; i < 9; i++) k.cyl(1.821 + i * 0.145, 0.702, 0.254, 0.02, 0.02, 1.372, bronze, 6)
  for (const y of [0.206, 1.224, 1.301]) k.box(2.4, y, 0.261, 1.22, 0.035, 0.051, bronze)
}

export default {
  id: 'w500707195',
  name: 'Social Anthropology',
  aliases: ['Department of Social Anthropology'],
  view: [98.17, 95.25, 102.68, 93.1, 2.54],
  facade(k, { a, b, w, h }) {
    // The main door is OSM n921621548 at the change of street angle.
    if (a[0] === 102.68 && a[1] === 93.1) k.at(-w / 2, 0, 0, 0, () => south(k, w, h))
    else if (b[0] === 102.68 && b[1] === 93.1) k.at(w / 2, 0, 0, 0, () => north(k, w, h))
    else return false
    return true
  },
  extra(k) {
    const face = { x: 102.68, z: 93.1, yaw: -1.126 }
    const step = streetThreshold(k, 'w500707195', face, 0)
    k.at(face.x, step, face.z, face.yaw, () => entrance(k))
  },
} satisfies BuildingDetail
