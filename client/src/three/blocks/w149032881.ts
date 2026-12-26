import type { Kit } from '../kit'
import { brickCornice, flatArch, roofBand, type RoofSection } from './botolphBrickwork'
import { drain } from './garretWindows'
import { cellar } from './gault'
import { plainSash, sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// No. 54 is the last three-storey house before the much lower shops on
// Botolph Lane. The door and passage are at opposite ends of the frontage.
// https://historicengland.org.uk/listing/the-list/list-entry/1342715
// https://www.theedkins.co.uk/jo/walks/listed/martrump54.jpg
// https://www.fitzbillies.com/cdn/shop/files/Fitzbillies-Trumpington-Street-Exterior-Bikes.jpg
// https://www.greatercambridgeplanning.org/media/yi3imlbj/botolph-lane.pdf
const stock = 'stock:#bcad93',
  gauged = 'stock:#978773',
  ivory = '#eee9de',
  iron = 'metal:#32302d'

function sash(k: Kit, x: number, sill: number, w: number, h: number) {
  k.box(x, sill + h / 2, 0.011, w + 0.107, h + 0.053, 0.052, '#5a5247')
  sashWindow(k, x, sill + h / 2, 0.039, w, h, 3, ivory)
  k.box(x, sill - 0.048, 0.078, w + 0.163, 0.102, 0.223, ivory)
  flatArch(k, x, sill + h + 0.024, w + 0.106, 0.298, gauged)
}

function frontDoor(k: Kit, foot: number) {
  const green = '#20483d',
    brass = 'metal:#b89c62'
  k.box(0, 1.563, 0.027, 1.312, 3.126, 0.069, '#3e3930')
  k.box(0, 1.231, 0.063, 1.061, 2.389, 0.071, green)
  for (const s of [-1, 1]) {
    k.box(s * 0.581, 1.561, 0.096, 0.118, 3.123, 0.168, ivory)
    for (const [y, h] of [
      [0.574, 0.754],
      [1.543, 0.759],
      [2.162, 0.287],
    ]) {
      k.box(s * 0.236, y, 0.096, 0.393, h, 0.042, '#102e29')
      k.box(s * 0.236, y, 0.111, 0.326, h - 0.078, 0.038, green)
    }
    k.box(s * 0.175, 2.821, 0.132, 0.027, 0.479, 0.042, ivory)
  }
  k.box(0, 2.821, 0.093, 1.073, 0.484, 0.047, 'glass:#4e5254')
  k.box(0, 2.498, 0.112, 1.093, 0.155, 0.132, ivory)
  k.box(0, 2.427, 0.156, 1.109, 0.043, 0.093, ivory)
  k.box(0, 3.087, 0.106, 1.111, 0.074, 0.126, ivory)
  k.box(0, 1.046, 0.129, 0.322, 0.078, 0.058, brass)
  k.ball(-0.413, 1.034, 0.143, 0.042, 0.043, 0.061, brass)
  k.box(0, 0.032 - foot / 2, 0.087, 1.337, 0.126 + foot, 0.296, 'stone:#b4a692')
  flatArch(k, 0, 3.127, 1.314, 0.296, gauged)
}

function trumpington(k: Kit, w: number, h: number) {
  // A shallow roof behind the almost horizontal parapet. The right
  // end is stepped back against the stack by No. 53.
  const ridge: RoofSection = [-5.47, 5.469, h + 0.678, -2.563]
  roofBand(k, [-5.47, 5.469, h, -0.23], ridge, 'slate:#8d9096', h, stock)
  roofBand(k, ridge, [-5.47, 5.469, h, -5.156], 'slate:#8d9096', h, stock)
  brickCornice(k, w, h, stock)
  k.box(0, 4.13, 0.061, w, 0.143, 0.223, ivory)
  for (const x of [-3.649, -0.037, 3.328]) {
    sash(k, x, 4.246, 1.221, 2.159)
    sash(k, x, 7.587, 1.194, 1.762)
  }

  // Split the darker foot courses either side of the openings.
  const foot = k.scope === 'district' ? 0.221 : 0
  for (const [l, r] of [
    [-w / 2, -4.304],
    [-2.994, 4.021],
    [5.255, w / 2],
  ])
    k.box((l + r) / 2, 0.281 - foot / 2, 0.003, r - l, 0.59 + foot, 0.043, 'stock:#817365')
  k.at(-3.649, 0, 0, 0, () => frontDoor(k, foot))

  // Three lights over the basement grille. The narrow sidelights have
  // the same four tiers of glazing as the broad centre sash.
  k.at(-0.037, 0, 0, 0, () => {
    k.box(0, 2.284, 0.033, 2.771, 2.157, 0.065, '#534d43')
    sashWindow(k, 0, 2.284, 0.068, 1.389, 2.126, 3, ivory)
    for (const s of [-1, 1]) {
      sashWindow(k, s * 1.037, 2.284, 0.069, 0.579, 2.126, 1, ivory)
      for (const y of [1.772, 2.787]) k.box(s * 1.037, y, 0.121, 0.492, 0.025, 0.028, ivory)
      k.box(s * 0.72, 2.284, 0.112, 0.124, 2.152, 0.116, ivory)
      k.box(s * 1.352, 2.284, 0.082, 0.081, 2.152, 0.137, ivory)
    }
    flatArch(k, 0, 3.364, 2.777, 0.329, gauged)
    k.box(0, 1.155, 0.092, 2.975, 0.139, 0.247, ivory)
    k.at(0, -foot * 0.7, 0, 0, () => cellar(k, 0, 2.739))
    k.box(0, 0.399, 0.115, 2.853, 0.294, 0.184, 'paintedStock:#ded9c9')
    k.box(0, 0.557, 0.107, 2.889, 0.042, 0.224, 'metal:#8e8e85')
  })

  // A shadowed opening in the picture. The map has a continuous solid
  // here, so close the recess with a dark door at the footprint.
  k.at(4.638, 0, 0, 0, () => {
    k.box(0, 1.107, 0.032, 1.23, 2.239, 0.06, '#191919')
    k.box(0, 1.135, 0.065, 0.946, 2.097, 0.033, '#232221')
    for (const s of [-1, 1]) {
      k.box(s * 0.555, 1.115, 0.09, 0.075, 2.234, 0.156, s < 0 ? ivory : '#5e584d')
      k.box(s * 0.245, 1.113, 0.079, 0.422, 1.994, 0.031, '#1c1c1b')
    }
    k.box(0, 2.223, 0.077, 1.227, 0.06, 0.156, ivory)
    k.box(0, 0.038 - foot / 2, 0.081, 1.197, 0.127 + foot, 0.306, 'stone:#8a7e69')
    flatArch(k, 0, 2.254, 1.235, 0.332, gauged)
  })
}

function botolph(k: Kit, w: number, h: number) {
  const foot = k.scope === 'district' ? 0.221 : 0
  k.box(0, 0.251 - foot / 2, 0.008, w, 0.559 + foot, 0.051, 'stock:#817365')
  k.box(0, h - 0.163, 0.006, w, 0.256, 0.143, stock)
  k.box(0, h - 0.022, 0, w, 0.077, 0.301, 'stone:#afa18a')
  drain(k, -w / 2 + 0.147, h)
  sash(k, -1.658, 2.872, 1.067, 2.284)
  sash(k, -1.658, 6.331, 1.067, 2.126)
  // Board sizes are estimated. Leave the notices unlettered.
  for (const x of [-0.218, 1.097]) {
    k.box(x, 1.934, 0.041, 1.203, 1.488, 0.107, iron)
    k.box(x, 1.934, 0.094, 1.114, 1.391, 0.022, x < 0 ? '#9a927b' : '#6a786c')
    k.box(x, 2.678, 0.066, 1.25, 0.047, 0.173, iron)
  }
  k.box(1.591, 3.092, 0.018, 1.502, 0.266, 0.054, ivory)
  k.sign(1.591, 3.092, 0.05, 1.481, 0.249, 'BOTOLPH LANE', '#e5e2d5', '#262621', 0, {
    height: 0.75,
    weight: 600,
  })
}

export default {
  id: 'w149032881',
  name: '54 Trumpington Street corner house',
  view: [22.322, 204.303, 34.622, 200.482, 4.365],
  wall: stock,
  eaves: 10.541,
  roof: 'slate:#83878a',
  roofRise: 0,
  facade(k, { x, z, w, h }) {
    if (x < 35) trumpington(k, w, h)
    else if (z < 195 && w > 5) botolph(k, w, h)
    else if (x > 44 && w < 3) {
      for (const y of [2.16, 5.278, 8.445]) {
        plainSash(k, 0.065, y, 0.022, 0.956, 1.558)
        k.box(0.065, y - 0.821, 0.037, 1.099, 0.102, 0.184, ivory)
      }
      drain(k, -1.179, h)
    }
    return true
  },
  extra(k) {
    k.at(37.957, 0, 204.498, -1.27, () => {
      k.box(0, 11.516, 0, 0.62, 2.064, 1.556, stock)
      k.box(0, 12.52, 0, 0.811, 0.163, 1.73, gauged)
      for (const u of [-0.512, 0, 0.512]) k.cyl(0, 12.812, u, 0.129, 0.177, 0.475, 'brick:#b9795b')
    })
  },
} satisfies BuildingDetail
