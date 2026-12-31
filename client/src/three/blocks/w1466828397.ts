import { terrain, type Kit } from '../kit'
import { shopPaving } from '../regional/shopPaving'
import { lattice } from '../regional/regentShopParts'
import { opening } from './botolphMasonry'
import { bistro, lining as room } from './displayJoinery'
import { stairHall } from './stAndrewStairs'
import { brassPendant, pubBar } from './stAndrewBar'
import type { BuildingDetail } from './types'
import { glazedEntrance } from './shopDisplays'
import { type Hole, band, lining, panel, pierced } from '../regional/libraryParts'
import { flatCap, grid } from '../regional/parkSideLights'
import { walls, threshold } from '../regional/placeParts'

// The wide building along the access footway w147495445. The tall mass
// behind the street is the auditorium. The 1999 conversion retains the
// two side cinema entrances and the central ground-floor public house.
const brick = 'brick:#a45c44',
  stone = 'stone:#dfceb0',
  metal = 'metal:#3c4240'
const brass = 'metal:#b29255',
  enamel = '#293c37'
// The stalls bar is on the right beyond the front tables. The cinema
// stairs on either side have independent entrances outside this room.
// https://www.pubsgalore.co.uk/pubreviews/54614/
function stalls(k: Kit, ceiling: number) {
  room(k, 15.194, ceiling, 6.39, '#dabb86', '#764837')
  k.at(4.854, 0, -4.861, 0, () => pubBar(k, 4.917, '#633628'))
  k.sign(4.853, 2.693, -6.331, 2.44, 0.41, 'REAL ALES', enamel, '#e4c690')
  // Stepped mirrored panel between booths and bar, on the axis of
  // the cinema entrance. Return dado rails along both side walls.
  k.box(0.137, 0.566, -6.299, 4.011, 1.132, 0.106, '#603f33')
  k.box(0.137, 1.145, -6.237, 4.011, 0.054, 0.133, brass)
  for (let i = -2; i <= 2; i++) {
    const x = 0.137 + i * 0.478
    const h = 1.564 - Math.abs(i) * 0.237
    k.box(x, 1.292 + h / 2, -6.297, 0.478, h, 0.116, enamel)
    k.box(x, 1.292 + h / 2, -6.228, 0.407, h - 0.126, 0.034, 'glass:#786e62')
    k.box(x, 1.292 + h, -6.216, 0.481, 0.055, 0.07, brass)
  }
  for (const s of [-1, 1]) {
    k.box(7.528 * s, 0.549, -3.147, 0.077, 1.098, 6.254, '#603f33')
    k.box(7.469 * s, 1.113, -3.147, 0.093, 0.061, 6.254, brass)
    const u = 0.137 + s * 1.639
    k.box(u, 1.96, -6.274, 0.214, 0.808, 0.138, enamel)
    k.box(u, 2.044, -6.157, 0.137, 0.465, 0.123, 'light:#ffdf9e')
    for (const x of [3.05, 6.1]) {
      k.at(s * x, 0, -1.53, 0, () => {
        bistro(k, '#824b36', '#883932')
        brassPendant(k, ceiling, enamel)
      })
    }
    // Brass bands on the paired columns between the seating bays.
    k.box(4.588 * s, ceiling / 2, -2.436, 0.384, ceiling, 0.394, enamel)
    for (const y of [0.177, 2.943, 3.061]) k.box(4.588 * s, y, -2.436, 0.437, 0.061, 0.447, brass)
    k.box(s * 1.466, 0.004, -3.488, 0.041, 0.008, 5.479, '#d3a357')
  }
  for (const x of [-5.968, -3.153]) {
    k.box(x, 0.831, -6.061, 2.451, 1.662, 0.411, '#742f32')
    k.box(x, 0.249, -5.572, 2.452, 0.498, 0.603, '#ad6e4d')
    k.box(x, 0.386, -4.824, 0.149, 0.772, 0.142, metal)
    k.box(x, 0.777, -4.824, 1.634, 0.072, 0.757, '#8c4d33')
    k.box(x, 2.434, -6.291, 2.313, 1.182, 0.087, enamel)
    for (const s of [-1, 1]) {
      k.box(x + s * 0.587, 2.434, -6.235, 0.736, 0.736, 0.037, brass, 0, 0, 0.785)
      k.box(x + s * 0.587, 2.434, -6.203, 0.605, 0.605, 0.034, '#924535', 0, 0, 0.785)
    }
  }
}

// 24 December 2021. The nine tall windows have diamond lights above
// the central rails and a row of white moulded panels at the foot.
// https://www.geograph.org.uk/photo/7199939
function cinemaFront(k: Kit, holes: Hole[], w: number) {
  const white = '#f5f2ea'
  const pitch = 2.123
  for (let i = -4; i <= 4; i++) {
    const x = pitch * i
    grid(k, holes, [x - 0.665, x + 0.665, 6.469, 11.811], 3, 4, white, stone, 'glass:#52616b', 0.12)
    grid(k, holes, [x - 0.665, x + 0.665, 4.983, 5.826], 3, 1, white, stone)
    for (const s of [-1, 1]) {
      k.box(x + s * 0.302, 11.069, -0.078, 0.035, 1.261, 0.033, white, 0, 0, 0.445)
      k.box(x + s * 0.302, 11.069, -0.078, 0.035, 1.261, 0.033, white, 0, 0, -0.445)
      k.box(x + s * 0.716, 8.365, 0.011, 0.106, 6.992, 0.079, stone)
    }
    band(k, x - 0.693, x + 0.693, 5.808, 6.488, 0.068, white)
    k.box(x, 6.132, 0.093, 1.272, 0.064, 0.057, '#eeeade')
    k.cyl(x, 6.137, 0.121, 0.191, 0.191, 0.092, white, 12, Math.PI / 2)
  }
  for (let i = -4.5; i <= 4.5; i++) {
    const x = pitch * i
    k.cyl(x, 8.49, 0.047, 0.308, 0.325, 6.798, stone, 12)
    for (const y of [5.15, 11.739, 11.891]) k.cyl(x, y, 0.048, 0.375, 0.375, 0.098, stone, 12)
    if (Math.abs(i) > 2.5) continue
    k.rod(x, 7.433, 0.311, x, 7.451, 0.816, 0.027, metal)
    k.rod(x, 7.451, 0.816, x, 6.57, 0.816, 0.019, metal)
    k.cyl(x, 6.536, 0.816, 0.305, 0.169, 0.307, '#624534', 9)
    k.ball(x, 6.719, 0.816, 0.379, 0.148, 0.346, '#456342')
    for (const s of [-1, 1]) k.ball(x + s * 0.169, 6.727, 1.061, 0.112, 0.102, 0.105, '#9571b4')
  }
  band(k, -9.843, 9.843, 4.519, 5.067, 0.124, stone)
  band(k, -w / 2, w / 2, 11.935, 13.735, 0.093, stone)
  for (const y of [12.804, 13.014, 13.627]) band(k, -w / 2, w / 2, y, y + 0.181, 0.292, stone)
}

// The lift is on the right. The box office and screens are upstairs.
// Keep the visible landing separate from the pub on both sides.
// https://www.cambridgefilmfestival.org.uk/accessibilty
// https://www.geograph.org.uk/photo/7199937
function cinemaEntry(k: Kit, h: number, side: number) {
  const red = '#8b3132'
  k.at(side * 0.183, 0, -0.56, 0, () => stairHall(k, 3.217, h, '#4c272b', side > 0))
  // Returns to the side walls of the wider stair hall.
  for (const s of [-1, 1]) {
    const width = 0.298 + s * side * 0.183
    k.box(s * (1.31 + width / 2), h / 2, -0.575, width, h, 0.053, red)
    k.box(s * 1.283, h / 2, 0.131, 0.105, h, 0.269, red)
    // Small, original programme graphics in lit poster cases.
    for (const depth of [0.252, 1.536]) {
      const x = depth < 1 ? s * 1.299 : s * 1.548 + side * 0.183
      k.at(x, 1.464, -depth, (-s * Math.PI) / 2, () => {
        const width = depth < 1 ? 0.46 : 0.863
        k.box(0, 0, 0.038, width, 1.332, 0.068, metal)
        k.box(0, 0, 0.078, width - 0.054, 1.259, 0.023, s < 0 ? '#237284' : '#803540')
        k.cyl(0, 0.166, 0.098, width * 0.33, width * 0.33, 0.019, '#edbf62', 12, Math.PI / 2)
        for (let i = 0; i < 3; i++)
          k.box(0, -0.31 - i * 0.067, 0.102, width * (0.76 - 0.09 * i), 0.027, 0.019, '#fcecd5')
        k.box(0, 0.64, 0.092, width - 0.06, 0.031, 0.065, 'light:#ffedcd')
      })
    }
  }
  k.box(0, (2.439 + h) / 2, -0.432, 2.596, h - 2.439, 0.08, '#1e2226')
  k.sign(0, 2.858, -0.378, 2.151, 0.346, 'ARTS PICTUREHOUSE', 'transparent', '#ebdfc7', 0, {
    font: 'Arial, sans-serif',
    border: false,
    tracking: 0.085,
  })
}

function canopy(k: Kit) {
  const slate = '#343841'
  const gold = 'metal:#c59858'
  band(k, -10.82, 10.82, 3.51, 3.79, 1.99, metal)
  band(k, -10.7, 10.7, 3.75, 4.716, 1.94, slate)
  band(k, -7.337, 7.337, 4.703, 4.991, 1.953, slate)
  band(k, -1.949, 1.949, 4.98, 5.322, 1.967, slate)
  k.sign(0, 4.276, 1.983, 7.316, 0.928, 'THE REGAL', 'transparent', '#d1a36a', 0, {
    font: 'Arial, sans-serif',
    border: false,
    tracking: 0.043,
    raised: true,
  })
  k.sign(0, 5.04, 1.982, 3.337, 0.276, 'WETHERSPOON', 'transparent', '#c49864', 0, {
    font: 'Arial, sans-serif',
    border: false,
    tracking: 0.042,
  })
  for (const side of [-1, 1]) {
    const x = side * 9.081
    const style = { font: 'cursive', border: false, height: 0.924 }
    for (const [j, word] of ['Picture', 'House'].entries())
      k.sign(x, 4.424 - j * 0.372, 1.963, 2.256, 0.427, word, 'transparent', '#6ac0ff', 0, style)
    k.box(x, 3.785, 1.965, 1.817, 0.035, 0.024, 'light:#589de5')
    for (const [a, b, y] of [
      [1.06, 1.969, 5.309],
      [2.92, 4.638, 4.964],
      [4.822, 7.338, 4.731],
    ]) {
      k.rod(side * a, 3.72, 1.968, side * b, y, 1.968, 0.035, gold, 6)
    }
    k.box(side * 7.32, 4.185, 1.971, 0.041, 1.026, 0.029, gold)
  }
  k.box(0, 3.729, 1.982, 14.636, 0.044, 0.051, gold)
  for (let j = -8; j <= 8; j++) k.box(j * 1.18, 3.494, 1.311, 0.158, 0.052, 0.158, 'light:#f9e4bc')
}

const regal: BuildingDetail = {
  id: 'w1466828397',
  name: 'The Regal',
  aliases: ['Arts Picturehouse'],
  view: [451.5, 124.03, 438.6, 113.65, 5.5],
  eaves: 13.8,
  roofRise: 0,
  wall: brick,
  roof: 'metal:#68645f',
  mass(k, site) {
    flatCap(k, site, 13.8, 'metal:#68645f')
    walls(k, site, 13.8, (face, base, i) => {
      const { w } = face,
        holes: Hole[] = []
      if (i === 9) {
        terrain(k, () => shopPaving(k, site.id, face))
        const floor = threshold(k, site, face, 0) + 0.017
        k.at(0, floor, -0.187, 0, () => stalls(k, 3.561 - floor))
        cinemaFront(k, holes, w)
        const oak = '#71422d'
        for (let j = -3; j <= 3; j++) {
          const x = j * 3.05,
            side = Math.abs(j) === 3,
            y = threshold(k, site, face, x)
          if (side || j === 0) {
            const opening: Hole = [x - 1.31, x + 1.31, y, 3.5]
            holes.push(opening)
            lining(k, opening, 0, -0.56, side ? '#8b3132' : oak)
            if (side) k.at(x, y, 0, 0, () => cinemaEntry(k, 3.5 - y, Math.sign(j)))
            k.at(x, y, -0.56, 0, () => glazedEntrance(k, 2.62, 3.5 - y, side ? metal : oak, true, true))
            k.box(x, y - 0.022, -0.143, 2.66, 0.065, 0.84, stone)
          } else {
            const light: Hole = [x - 1.35, x + 1.35, 0.52, 3.48]
            holes.push(light)
            lining(k, light, 0, -0.2, oak)
            lattice(k, opening(x, 2.7, 0.52, 3.48, 0.2), 3, 3, oak, 'plateGlass:#a1b7be')
            band(k, x - 1.39, x + 1.39, 0.11, 0.5, 0.07, oak)
            band(k, x - 1.41, x + 1.41, 0.48, 0.55, 0.12, brass)
          }
        }
        canopy(k)
        // The upper volume stops short of both the street and the narrowing
        // rear plot. Keep clear of the taper in the party wall at edge 11.
        k.box(0.43, 15.53, -26.4, 19.4, 3.51, 26.6, brick)
        k.box(0.43, 17.41, -26.4, 19.67, 0.28, 26.91, 'metal:#615f5d')
      } else if (i === 8 || i === 6) {
        // High level strips and exit leaves face the service walk, with no
        // display frontage around the auditorium.
        const n = i === 8 ? 8 : 3
        for (let j = 0; j < n; j++) {
          const x = w * ((j + 0.5) / n - 0.5)
          grid(k, holes, [x - 1.18, x + 1.18, 8.35, 9.78], 4, 2, metal, brick)
          if (j === 1 || j === n - 2) {
            const y = threshold(k, site, face, x)
            const opening: Hole = [x - 0.84, x + 0.84, y, 2.42]
            holes.push(opening)
            lining(k, opening, 0, -0.11, brick)
            panel(k, ...opening, metal, -0.11)
            k.box(x, 1.12, -0.055, 0.036, 2.23, 0.042, '#767573')
          }
        }
        band(k, -w / 2, w / 2, 13.6, 13.88, 0.064, stone)
      } else if (i === 13 || i === 15 || i === 19) {
        grid(k, holes, [-1.24, 1.24, 6.45, 7.71], 4, 2, metal, brick)
      }
      pierced(k, [-w / 2, w / 2], [base, 13.8], holes, brick)
    })
    return true
  },
}
export default regal
