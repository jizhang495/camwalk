import type { Kit } from '../kit'
import { casement, pane } from './downingPlaceParts'
import type { BuildingDetail } from './types'

// D033, Mineralogy, 1933. The photo from the southwest shows the same
// shield two floors high as on the court front. The escape covers bay six
// on that front and occupies its own three edges of the mapped outline.
const stone = 'stone:#e1cca5'
const cill = 'stone:#d1b995'
const iron = 'metal:#423d38'
const paint = '#e3e1d5'
const dark = 'glass:#33404c'
const levels = [2.07, 5.45, 8.8, 12.15, 15.5]

function light(k: Kit, x: number, y: number, single = false, h = 1.95, street = false) {
  const w = single ? 0.76 : 1.6
  const glass = Math.sin(3 * x + 2 * y) > 0.42 ? 'glass:#65707a' : dark
  k.box(x, y, 0.031, w + 0.13, h + 0.15, 0.087, street ? 'stock:#776152' : stone)
  k.box(x, y, 0.074, w, h, 0.028, paint)
  casement(k, x, y, 0.093, w - 0.071, h - 0.082, single ? 2 : 4, h > 3 ? 8 : 4, paint, glass)
  if (!single) k.box(x, y, 0.102, 0.122, h + 0.055, 0.064, street ? paint : stone)
  if (street) {
    k.box(x, y - h / 2 - 0.047, 0.074, w + 0.28, 0.147, 0.183, cill)
    k.box(x, y + h / 2 + 0.107, 0.032, w + 0.16, 0.209, 0.092, 'stock:#866e5c')
    if (h > 3) k.box(x, y + 0.08, 0.113, w, 0.1, 0.06, paint)
  }
}

function shield(k: Kit, x: number) {
  k.box(x, 7.115, 0.02, 2.19, 6.1, 0.083, cill)
  for (const s of [-1, 1]) {
    k.box(x + s * 1.04, 7.12, 0.107, 0.188, 6.07, 0.24, stone)
    k.box(x + s * 0.82, 3.79, 0.136, 0.3, 0.41, 0.282, cill)
    k.box(x + s * 0.51, 7.16, 0.106, 0.61, 0.235, 0.068, stone, 0, 0, -s * 0.15)
  }
  for (const y of [4.02, 10.2]) k.box(x, y, 0.11, 2.56, 0.19, 0.41, stone)
  k.box(x, 10.35, 0.135, 2.69, 0.115, 0.493, 'stone:#897862')
  k.box(x, 7.23, 0.134, 0.579, 0.433, 0.158, stone)
  k.tri([x - 0.29, 7.02, 0.213], [x, 6.8, 0.213], [x + 0.29, 7.02, 0.213], stone)
}

function mainDoor(k: Kit) {
  // D033-B between the two single casements. Closed leaves at the outer stop.
  const x = -8.109
  k.box(x, 1.54, 0.064, 1.98, 3.08, 0.183, stone)
  k.box(x, 1.4, 0.159, 1.606, 2.8, 0.035, '#412e22')
  k.box(x, 3.1, 0.123, 2.13, 0.128, 0.228, cill)
  k.box(x, 2.816, 0.182, 0.427, 0.096, 0.12, '#f4e4cb')
  for (const s of [-1, 1]) {
    const u = x + s * 0.388
    k.box(u, 1.386, 0.172, 0.759, 2.754, 0.051, '#785034')
    for (let i = 0; i < 4; i++) {
      const y = 0.467 + i * 0.625
      k.box(u, y, 0.199, 0.577, 0.553, 0.023, '#4a3429')
      k.box(u, y, 0.216, 0.493, 0.474, 0.03, '#906547')
    }
    k.box(x + s * 0.073, 1.131, 0.217, 0.053, 0.194, 0.035, 'metal:#bc9963')
  }
}

function escape(k: Kit, w: number, h: number, door: boolean) {
  const frame = 'metal:#424647'
  k.box(0, (h + 0.8) / 2, 0.044, w, h - 0.8, 0.112, 'glass:#597180')
  // The stair's stringers and landings read through the dark curtain wall.
  for (let i = 0; i < 5; i++) {
    const y = 0.98 + i * 3.35
    k.box(0, y, 0.104, w, 0.144, 0.035, frame)
    if (i < 4) {
      for (const s of [-1, 1]) {
        const run = w * 0.72
        k.box(
          0,
          y + (s < 0 ? 0.84 : 2.52),
          0.112,
          Math.hypot(run, 1.68),
          0.104,
          0.033,
          'metal:#788289',
          0,
          0,
          s * Math.atan2(1.68, run)
        )
      }
    }
  }
  for (let i = 0; i <= 5; i++) k.box((i / 5 - 0.5) * w, (h + 0.79) / 2, 0.137, 0.057, h - 0.75, 0.075, frame)
  if (door) {
    k.box(0.365, 1.247, 0.155, 1.46, 2.494, 0.068, frame)
    for (const s of [-1, 1]) k.box(0.365 + s * 0.34, 1.297, 0.191, 0.601, 2.229, 0.02, 'glass:#303d44')
    k.box(0.365, 1.056, 0.213, 1.35, 0.087, 0.044, 'metal:#bcc2bc')
  }
  k.box(0, h + 0.081, 0.083, w + 0.49, 0.243, 0.41, frame)
}

export default {
  id: 'w131636312',
  name: 'Mineralogy north court façade',
  view: [326.07, 120.147, 334.989, 140.689, 7.805],
  wall: 'stock:#ac9a8b',
  eaves: 17.8,
  roof: 'metal:#726f6a',
  roofRise: 0,
  facade(k, { x, z, h, w }) {
    if (x > 350 && w > 10 && w < 12) return true // adjoining Physiology and Sedgwick walls
    k.box(0, h - 0.095, 0.024, w + 0.126, 0.195, 0.227, cill)
    k.box(0, h - 0.62, 0.022, w, 0.135, 0.127, 'stock:#655448')
    k.box(0, 0.818, 0.047, w, 0.148, 0.192, cill)
    if (x < 329 && z < 144) {
      escape(k, w, h, x > 328)
      return true
    }
    if (x > 358) {
      // Downing Place. The tall lecture theatre lights span the first
      // two levels. A secondary entrance shares the fourth opening.
      for (let i = -2; i <= 2; i++) {
        const u = 2.31 * i
        for (const y of levels.slice(2)) light(k, u, y, false, 1.94, true)
        if (i !== 1) light(k, i === 0 ? -0.155 : u, 3.55, false, 4.97, true)
        else {
          // D033-C is offset to the left within this bay.
          k.box(2.068, 3.035, 0.044, 2.231, 6.129, 0.097, stone)
          k.box(2.068, 6.143, 0.052, 2.279, 0.205, 0.137, 'stock:#866e5c')
          k.box(2.068, 2.859, 0.123, 2.321, 0.152, 0.177, cill)
          casement(k, 2.068, 4.494, 0.108, 2.045, 2.981, 5, 5, paint, dark)
          casement(k, 2.673, 1.854, 0.106, 0.843, 1.696, 2, 3, paint, dark)
          k.box(1.508, 1.384, 0.15, 1.037, 2.768, 0.061, '#564233')
          pane(k, 1.508, 1.872, 0.192, 0.871, 1.394, dark)
          k.box(1.508, 1.696, 0.201, 0.903, 0.059, 0.033, '#746550')
          k.box(1.913, 1.104, 0.208, 0.058, 0.315, 0.053, 'metal:#bbab95')
        }
      }
    } else if (w > 19) {
      const north = z < 145
      const centre = north ? 5.08 : 0
      const pitch = north ? 3.06 : w / 7
      shield(k, centre)
      for (let i = -3; i <= (north ? 1 : 3); i++) {
        for (const y of levels) light(k, centre + i * pitch, y, false, y < 3 ? 2.29 : 1.95)
      }
      if (north) {
        mainDoor(k)
        for (const y of levels) {
          for (const u of [-9.55, -6.654]) light(k, u, y, true, y < 3 ? 2.21 : 1.95)
          if (y > 3) light(k, -8.109, y)
        }
      }
    } else if (w > 13) {
      for (const u of [-3.42, 0, 3.42]) for (const y of levels) light(k, u, y, false, y < 3 ? 2.29 : 1.95)
    } else if (x < 325) {
      for (const y of levels) light(k, 0, y, false, y < 3 ? 2.29 : 1.95)
    } else if (w > 5) {
      for (const y of levels) light(k, -1.57, y)
      for (const u of [0.12, 1.04, 1.96]) for (const y of levels.slice(0, 4)) light(k, u, y + 1.49, true, 1.75)
    }
    if (w > 13 && w < 14) {
      for (const s of [-1, 1]) {
        const u = s * (w / 2 - 0.91)
        k.cyl(u, 8.39, 0.141, 0.06, 0.06, 16.78, iron, 7)
        k.box(u, 16.72, 0.129, 0.234, 0.328, 0.22, iron)
        for (const y of [2.35, 7.6, 13.86]) k.box(u, y, 0.096, 0.197, 0.066, 0.213, iron)
      }
    }
    return true
  },
} satisfies BuildingDetail
