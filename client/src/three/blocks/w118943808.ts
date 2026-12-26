import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { pierced, downpipe, light, type Opening } from '../regional/ironworksParts'
import { pitched, stack, threshold, walls } from '../regional/placeParts'
import { pubRoof } from '../regional/newmarketPubRoofs'

// The Corner House on River Lane, seen from Newmarket Road. The 12 May
// 2008 view gives the timbered gable and chimney silhouettes. Take the
// lighter infill and painted sign from the more recent pub photographs.
// https://www.geograph.org.uk/photo/798134
// https://camra.org.uk/pubs/corner-house-cambridge-131458
// https://www.thecornerhousepub.co/about
// EA 2022 composite 6.1 / 8.3 m. Glazing divisions, side door, yard wall
// openings and timber joints are estimates fitted to the mapped corners.
const brick = 'brick:#b87b62',
  lime = 'plaster:#f1eee1',
  oak = 'matte:#302d2a',
  green = '#204b3c',
  brass = 'metal:#c7a566',
  slates = 'slate:#867872'
const eaves = 6.1,
  ridge = 8.3

function leaded(k: Kit, w: number, h: number) {
  const n = Math.round(w / 0.59),
    pitch = w / n
  panel(k, 0, h / 2, 0, w, h, oak)
  for (let i = 0; i < n; i++) {
    const x = pitch * (i + (1 - n) / 2)
    panel(k, x, h / 2, 0.014, pitch - 0.07, h - 0.15, 'leaded:#65716c')
    panel(k, x, h * 0.72, 0.026, pitch - 0.07, 0.058, oak)
    panel(k, x, h * 0.85, 0.023, pitch - 0.13, 0.063, 'leaded:#af9256')
  }
  k.box(0, -0.04, 0.105, w + 0.16, 0.095, 0.28, 'stone:#c0b4a0')
}

function entrance(k: Kit, w: number, h: number, deep: number) {
  panel(k, 0, h / 2, 0, w, h, oak)
  for (const s of [-1, 1]) {
    const x = (s * w) / 4
    panel(k, x, 1.05, 0.01, w / 2 - 0.06, 2.1, green)
    panel(k, x, 1.52, 0.021, w / 2 - 0.22, 0.83, 'leaded:#6d7569')
    k.box(x, 0.57, 0.025, w / 2 - 0.23, 0.63, 0.034, 'matte:#1d4235')
    k.box(s * 0.08, 1.13, 0.08, 0.032, 0.46, 0.076, brass)
  }
  panel(k, 0, (2.13 + h) / 2, 0.016, w - 0.12, h - 2.25, 'leaded:#857957')
  k.box(0, 0, deep / 2, w, 0.06, deep + 0.17, 'stone:#b6ac99')
}

function gable(k: Kit) {
  // The cross ridge dies into the main roof. The front truss follows both
  // slopes, with a shorter upright each side of the king post.
  k.at(0, 0, -2.51, -Math.PI / 2, () =>
    pitched(k, {
      w: 2.51,
      d: 2.42,
      eaves,
      ridge,
      wall: lime,
      finish: slates,
      trim: oak,
      over: 0.14,
      verge: 0.15,
    })
  )
  k.box(0, 7.16, 0.04, 0.14, 2.14, 0.1, oak)
  for (const s of [-1, 1]) {
    k.box(s * 1.19, 6.63, 0.04, 0.115, 1.07, 0.1, oak)
    k.box(s * 1.23, 7.16, 0.054, 3.22, 0.145, 0.1, oak, 0, 0, -s * Math.atan2(2.2, 2.42))
    k.box(s * 0.57, 6.62, 0.037, 1.42, 0.1, 0.09, oak, 0, 0, s * 0.74)
  }
}

const model: BuildingDetail = {
  id: 'w118943808',
  name: 'The Corner House',
  view: [1778.1, -589.0, 1775.5, -610.1, 3.75],
  wall: brick,
  roof: slates,
  eaves,
  roofRise: 2.2,
  mass(k, site) {
    if (site.points.length !== 4) return false
    pubRoof(k, site, eaves, ridge, slates, lime)
    walls(k, site, eaves, (f, base, i) => {
      const { w } = f,
        half = w / 2
      const front = i === 0,
        lane = i === 3,
        yard = i === 2
      const bays = front
        ? [-6.31, -3.11, 3.11, 6.31]
        : lane
          ? [-3.21, 0, 3.21]
          : yard
            ? [-6, -2, 2, 6]
            : [-2.52, 2.52]
      const lower: Opening[] = bays.map((x) => ({
        x,
        y: front || lane ? 0.8 : 1.16,
        w: front ? 2.48 : lane ? 2.03 : 1.43,
        h: front || lane ? 1.78 : 1.26,
        deep: 0.16,
        fill: front || lane ? leaded : light({ cols: 2, frame: oak }),
      }))
      if (front || yard) {
        const foot = Math.max(-0.06, threshold(k, site, f, 0) + 0.05)
        lower.push({ x: 0, y: foot, w: front ? 1.85 : 1.42, h: 2.56 - foot, deep: 0.26, fill: entrance })
      }
      const upper: Opening[] = (front ? [...bays, 0] : bays).map((x) => ({
        x,
        y: 4.08,
        w: front ? 1.91 : 1.55,
        h: 1.37,
        deep: 0.125,
        plain: true,
        fill: front || lane ? leaded : light({ cols: 2, frame: oak }),
      }))
      pierced(k, [-half, half], [base, 3.1], brick, lower)
      pierced(k, [-half, half], [3.1, eaves], lime, upper)
      for (const y of [3.16, 3.84, 5.7, 6.02]) k.box(0, y, 0.034, w, 0.14, 0.095, oak)
      const posts = front
        ? [-7.91, -4.71, -1.59, 1.59, 4.71, 7.91]
        : lane
          ? [-4.78, -1.61, 1.61, 4.78]
          : [-half + 0.2, half - 0.2]
      for (const x of posts) k.box(x, 4.57, 0.04, 0.15, 2.83, 0.09, oak)
      if (front || lane) {
        for (const x of bays)
          for (const s of [-1, 1]) {
            k.box(x + s * 0.53, 3.5, 0.048, 1.08, 0.095, 0.09, oak, 0, 0, s * 0.55)
          }
      }
      if (front || yard) {
        k.box(0, 6.03, 0.15, w + 0.18, 0.11, 0.17, 'metal:#363630')
        downpipe(k, half - 0.21, base, 5.91, oak)
      }
      if (front) {
        gable(k)
        for (const s of [-1, 1]) stack(k, s * 6.07, -5.05, 7.66, 9.21, brick, 3)
        k.box(0, 3.25, 0.14, 6.9, 0.83, 0.16, green)
        k.sign(0, 3.25, 0.23, 6.71, 0.71, 'CORNER HOUSE', green, '#f7e9c2', 0, {
          font: 'Georgia',
          tracking: 0.09,
          border: true,
        })
        for (const s of [-1, 1]) {
          k.box(s * 1.21, 2.28, 0.15, 0.18, 0.36, 0.22, 'glass:#d8ba7c')
          k.box(s * 1.21, 2.49, 0.15, 0.27, 0.07, 0.28, oak)
        }
      }
      if (lane) {
        k.box(0, 7.1, 0.041, 0.15, 2.05, 0.11, oak)
        for (const s of [-1, 1]) k.box(s * 2.45, 7.13, 0.041, 5.23, 0.15, 0.12, oak, 0, 0, -s * 0.415)
      }
    })
    return true
  },
}
export default model
