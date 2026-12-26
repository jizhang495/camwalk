import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { bronze, casement, copper, downpipe, labDoors, mansard, sheet, sill, vent } from './newMuseumsSouth'
import { laboratoryFront } from './pembrokeLaboratories'

const brick = 'stock:#bd9375'
const pier = 'stock:#c39775'
const frame = '#deded6'
const glass = ['glass:#424c55', 'glass:#566574', 'glass:#82909c', 'glass:#3b4a50']

// Two outer lights, narrow opening lights and a broad white post down
// the centre of each bay. The raised ground floor has an opaque skirt.
function courtWindow(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  pane: string,
  skirt = false,
  blind = false
) {
  k.box(x, y, 0.048, w + 0.11, h + 0.117, 0.113, frame)
  sheet(k, x, y, 0.111, w, h, pane)
  if (skirt) sheet(k, x, y - h * 0.36, 0.12, w, h * 0.28, '#4b5860')
  if (blind) sheet(k, x - w * 0.2, y + 0.14 * h, 0.12, w * 0.272, h * 0.72, '#d4ceba')
  for (const side of [-1, 1]) sheet(k, x + side * w * 0.337, y, 0.131, 0.061, h, frame)
  sheet(k, x, y - h * 0.219, 0.134, w, 0.057, frame)
  sheet(k, x, y + h * 0.297, 0.134, w * 0.689, 0.063, frame)
  k.box(x, y, 0.126, 0.298, h + 0.062, 0.067, frame)
  k.box(x, y - h / 2 - 0.088, 0.084, w + 0.181, 0.098, 0.206, sill)
}

function museumCourt(k: Kit, w: number, h: number) {
  const pitch = w / 6
  k.box(0, 0.121, 0.094, w, 0.274, 0.199, 'stone:#928577')
  for (let i = 0; i <= 6; i++) {
    const end = i === 0 || i === 6
    const x = (i - 3) * pitch + (i === 0 ? 0.169 : i === 6 ? -0.169 : 0)
    k.box(x, h / 2 - 0.026, 0.079, end ? 0.338 : 0.541, h - 0.038, 0.213, pier)
  }
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * pitch
    const width = pitch - 0.672
    k.box(x, 1.832, 0.074, width + 0.093, 0.329, 0.162, 'stone:#b1a593')
    k.box(x, 0.945, 0.039, width + 0.113, 1.395, 0.113, frame)
    sheet(k, x, 0.949, 0.107, width, 1.269, glass[i % 2])
    for (const u of [-1, 0, 1]) sheet(k, x + u * width * 0.321, 0.954, 0.122, u ? 0.072 : 0.285, 1.296, frame)
    courtWindow(k, x, 3.675, width, 3.077, glass[(i + 1) % 4], true, i === 2)
    for (const [j, y] of [8.101, 11.836, 15.382].entries()) {
      courtWindow(
        k,
        x,
        y,
        width,
        j === 2 ? 2.008 : 2.143,
        glass[(i + j + 1) % 4],
        false,
        i === j + 2 || i + j === 6
      )
      k.box(x, y - 1.632, 0.027, width + 0.11, 0.065, 0.069, 'stock:#8f6d55')
    }
  }
  k.box(0, h - 0.047, 0.137, w + 0.173, 0.181, 0.437, 'stone:#dbd1c1')
  k.box(0, h + 0.119, 0.146, w + 0.187, 0.153, 0.466, copper)
}

function courtReturn(k: Kit, w: number, h: number) {
  k.box(0, 0.183, 0.044, w, 0.385, 0.118, 'stock:#82614e')
  k.box(0, h - 0.117, 0.083, w, 0.246, 0.268, sill)
  const narrow = w < 4
  for (const x of narrow ? [0] : [-1.749, 1.749]) {
    for (const [j, y] of [2.301, 6.329, 10.358, 14.529].entries()) {
      casement(k, x, y, narrow ? 1.307 : 2.166, 2.123, glass[(x > 0 ? j + 1 : j) % 4], frame)
    }
  }
}

export default {
  id: 'w131662314',
  name: 'Shell Building east range',
  view: [213.994, 96.985, 192.137, 105.453, 8.34],
  wall: brick,
  roof: 'metal:#757b76',
  roofRise: 0,
  facade(k, { w, h, x, z }) {
    if (z > 128 && x > 180) laboratoryFront(k, w, h, x > 190 ? 'arch' : 'shell')
    // Party wall with Old Metallurgy.
    else if (z > 130) return true
    else if (x > 198) {
      // West cheek of the existing drive through Pembroke Arch. Only
      // the last four metres emerge beyond the covered passage.
      const drive = 13.284
      const centre = (drive - w) / 2
      sheet(k, centre, 3.624, 0.028, drive, 7.268, 'portland:#ad9884')
      for (const y of [0.393, 2.661, 4.277])
        k.box(centre, y, 0.044, drive - 0.046, 0.134, 0.125, 'portland:#8e7e6a')
      for (const y of [2.687, 6.599, 10.455, 14.453])
        casement(k, w / 2 - 2.256, y, 2.182, 2.047, glass[1], frame)
      downpipe(k, w / 2 - 0.211, h)
    } else if (x > 194) {
      labDoors(k, 0.047, 1.778)
      k.box(0, 3.206, 0.278, w, 0.266, 0.708, bronze)
      k.box(0, 3.346, 0.278, w + 0.153, 0.073, 0.817, sill)
      for (const y of [4.401, 8.101, 11.836, 15.382]) casement(k, 0, y, 1.412, 1.844, glass[0], frame)
    } else if (x > 187) museumCourt(k, w, h)
    else if (z < 95) {
      courtReturn(k, w, h)
      if (w > 7) downpipe(k, w / 2 - 0.181, h)
    } else if (w > 25) {
      // High west wall of the narrow service lane beside Goldsmiths.
      k.box(0, h - 0.117, 0.051, w, 0.256, 0.12, sill)
      for (const [i, u] of [-12.076, -8.394, -4.712, -1.03, 2.652, 6.334, 10.016, 13.067].entries()) {
        for (const [j, y] of [6.53, 10.401, 14.36].entries())
          casement(k, u, y, 1.627, 2.073, glass[(i + j) % 4], frame)
        if (!(i % 2)) vent(k, u, 2.273, 1.02, 0.48)
      }
    } else {
      for (const u of [-3.365, 0, 3.365])
        for (const y of [7.511, 12.582]) casement(k, u, y, 1.541, 2.45, glass[0])
    }
    return true
  },
  extra(k, _, h) {
    // Long copper roof over the post-war court wing. Its low west shoulder
    // and projecting stair remain flat in the 2019 height samples.
    k.at(189.965, h, 99.68, Math.atan2(22.12, -8.57), () => {
      k.at(-3.025, 0, -6.355, 0, () => mansard(k, 29.73, 12.82, 5.646, 3.491))
      for (const x of [-10.36, -4.104, 4.524]) {
        k.box(x, 5.862, -5.401, 0.757, 0.756, 0.694, 'metal:#adb2ae')
        k.box(x, 6.27, -5.401, 0.817, 0.096, 0.759, bronze)
      }
    })
    k.at(175.89, h, 137.18, Math.atan2(10.71, 27.21), () => {
      k.at(15.551, 0, -6.123, 0, () => mansard(k, 26.86, 10.192, 1.643, 2.668))
    })
  },
} satisfies BuildingDetail
