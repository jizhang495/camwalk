import type { Kit } from '../kit'
import { lattice } from '../regional/regentShopParts'
import { opening } from './botolphMasonry'
import { bistro, lining as room } from './displayJoinery'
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
        const floor = threshold(k, site, face, 0) + 0.017
        k.at(0, floor, -0.187, 0, () => stalls(k, 3.561 - floor))
        // The paired limestone blades double up near the outer bays.
        for (let j = -2; j <= 2; j++) {
          const x = j * 2.62
          grid(k, holes, [x - 1.044, x + 1.044, 5.65, 11.71], 4, 9, metal, stone, 'glass:#465662', 0.26)
          band(k, x - 1.15, x + 1.15, 5.44, 5.66, 0.24, stone)
          band(k, x - 1.15, x + 1.15, 11.69, 11.9, 0.14, stone)
        }
        for (const side of [-1, 1]) {
          for (let j = 0; j < 4; j++) {
            const x = side * (1.31 + j * 2.62),
              outside = j === 3
            k.box(x, 8.94, 0.156, outside ? 0.64 : 0.5, 9.75, 0.35, stone)
            k.box(x, 8.82, 0.349, 0.117, 9.07, 0.05, 'stone:#cbb994')
            k.box(x, 13.77, 0.227, outside ? 0.85 : 0.69, 0.27, 0.51, stone)
          }
          for (const x of [7.26, 7.95, 8.64]) {
            grid(k, holes, [x * side - 0.245, x * side + 0.245, 5.64, 10.23], 1, 7, metal, stone)
          }
        }
        band(k, -w / 2, w / 2, 13.39, 13.82, 0.105, stone)
        for (let j = -3; j <= 3; j++) {
          const x = j * 3.05,
            side = Math.abs(j) === 3,
            y = threshold(k, site, face, x)
          if (side || j === 0) {
            const opening: Hole = [x - 1.31, x + 1.31, y, 3.5]
            holes.push(opening)
            lining(k, opening, 0, -0.56, side ? stone : enamel)
            k.at(x, y, -0.56, 0, () => glazedEntrance(k, 2.62, 3.5 - y, side ? metal : enamel, true, !side))
            k.box(x, y - 0.022, -0.143, 2.66, 0.065, 0.84, stone)
          } else {
            const light: Hole = [x - 1.35, x + 1.35, 0.52, 3.48]
            holes.push(light)
            lining(k, light, 0, -0.2, enamel)
            lattice(k, opening(x, 2.7, 0.52, 3.48, 0.2), 3, 3, enamel, 'plateGlass:#a1b7be')
            band(k, x - 1.39, x + 1.39, 0.11, 0.5, 0.07, enamel)
            band(k, x - 1.41, x + 1.41, 0.48, 0.55, 0.12, brass)
          }
        }
        // Tiered cinema canopy. The two sign bands read in sequence at eye
        // level. No posters or current programme are reproduced.
        band(k, -10.82, 10.82, 3.51, 3.79, 1.99, metal)
        band(k, -10.7, 10.7, 3.82, 4.49, 1.94, enamel)
        k.sign(0, 4.14, 1.954, 5.24, 0.53, 'THE REGAL', 'transparent', '#ebd19f')
        for (const side of [-1, 1]) {
          k.sign(8.12 * side, 4.14, 1.954, 4.2, 0.43, 'ARTS PICTUREHOUSE', 'transparent', '#f0ead6')
        }
        band(k, -10.81, 10.81, 4.47, 4.61, 2.01, brass)
        for (let j = -8; j <= 8; j++) k.box(j * 1.18, 3.494, 1.311, 0.158, 0.052, 0.158, 'light:#f9e4bc')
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
