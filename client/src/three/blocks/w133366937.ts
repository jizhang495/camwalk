import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { coat } from '../regional/homeFinish'
import { paintWall, type Hole } from '../regional/homeFronts'
import { pitched, walls, threshold } from '../regional/placeParts'
import { frameOn, onPlan } from '../regional/planBlocks'
import { sashWindow } from './sashWindow'

// The former weigh house at the edge of Coldham's Common. The Museum of
// Cambridge describes two openings flanking the door and three stacks.
// A public view along the path, with no entry into the private garden.
const green = '#345044',
  iron = 'metal:#334239',
  stone = 'stone:#b9aa8f'
const wall = 'stock:#d7bd96',
  roof = 'slate:#858890'
const eaves = 2.48,
  rise = 0.77

function stack(k: Kit, x: number, top: number, twin = false) {
  const width = twin ? 0.67 : 0.49
  k.box(x, (top + 2.68) / 2, 0, width, top - 2.68, 0.49, wall)
  k.box(x, top - 0.192, 0, width + 0.046, 0.078, 0.536, 'stock:#b59473')
  k.box(x, top - 0.065, 0, width + 0.135, 0.118, 0.623, wall)
  k.box(x, top + 0.008, 0, width + 0.064, 0.04, 0.539, stone)
  for (const u of twin ? [-0.148, 0.148] : [0]) {
    k.cyl(x + u, top + 0.172, 0, 0.106, 0.126, 0.318, '#9c5841', 8)
    k.cyl(x + u, top + 0.334, 0, 0.128, 0.128, 0.073, '#b26848', 8)
    k.cyl(x + u, top + 0.373, 0, 0.082, 0.082, 0.012, '#453730', 8)
  }
}

// Slightly splayed brick heads and a flush brick course at the eaves.
function head(k: Kit, x: number, y: number, w: number) {
  const n = 2 * Math.round(w / 0.206) + 1,
    step = (w + 0.11) / n
  for (let i = 0; i < n; i++) {
    const u = i - (n - 1) / 2
    k.box(
      x + u * step,
      y + 0.092,
      0.012,
      step - 0.006,
      0.178,
      0.066,
      i % 3 ? '#a78664' : '#b69370',
      0,
      0,
      -u * 0.023
    )
  }
}

function door(k: Kit, x: number, low: number, w: number) {
  k.at(x, low, 0, 0, () => {
    const h = 2.078
    k.box(0, h / 2, -0.143, w, h, 0.075, green)
    for (const s of [-1, 1]) {
      k.box(s * (w / 2 - 0.037), h / 2, -0.077, 0.073, h, 0.158, iron)
      for (const y of [0.544, 1.47]) {
        k.box(s * 0.193, y, -0.094, 0.325, 0.748, 0.034, '#1f382e')
        k.box(s * 0.193, y, -0.072, 0.272, 0.692, 0.023, y < 1 ? '#456557' : 'glass:#46535a')
        if (y > 1) k.box(s * 0.193, y, -0.046, 0.272, 0.031, 0.046, green)
      }
    }
    k.box(0, 2.041, -0.063, w, 0.074, 0.159, iron)
    k.box(0, 1.012, -0.067, 0.295, 0.069, 0.094, 'metal:#b09569')
    k.box(0.382, 0.961, -0.023, 0.043, 0.139, 0.092, 'metal:#cab479')
    k.box(0, 0.039, -0.008, w + 0.05, 0.094, 0.409, stone)
    head(k, 0, h, w)
  })
}

export default {
  id: 'w133366937',
  name: 'Coldham’s Common gatehouse from the lane',
  view: [2205.068, -284.012, 2213.1, -289.233, 1.65],
  eaves,
  roofRise: rise,
  wall,
  roof,
  mass(k, site) {
    const finish = coat('gault:#b3956e')
    walls(k, site, eaves, (face, base, i) => {
      const { w } = face
      const holes: Hole[] = []
      k.at(-w / 2, 0, 0, 0, () => {
        const window = (x: number, width: number, low = 0.798, top = 2.018) => {
          holes.push({ kind: 'window', x, w: width, low, top, deep: 0.148, lights: 2 })
          sashWindow(k, x, (low + top) / 2, -0.145, width, top - low, 2, green)
          k.box(x, low - 0.034, -0.012, width + 0.169, 0.079, 0.311, stone)
          head(k, x, top, width)
        }
        if (i === 3) {
          window(2.68, 1.069)
          window(9.16, 1.069)
          const low = threshold(k, site, face, 0) - 0.038
          holes.push({ kind: 'door', x: w / 2, w: 1.028, low, top: low + 2.078, deep: 0.18, lights: 1 })
          door(k, w / 2, low, 1.028)
        } else if (i === 1) {
          window(2.37, 0.931)
          window(6.56, 0.72, 1.288, 1.984)
          window(9.77, 0.947)
        } else if (i === 0) {
          window(w / 2, 0.902, 0.925, 2.019)
        }
        paintWall(k, {
          w,
          base,
          tops: [
            [0, eaves],
            [w, eaves],
          ],
          holes,
          paint: () => finish,
        })
        k.box(w / 2, 2.313, 0.013, w, 0.072, 0.078, wall)
        if (i === 3 || i === 1) {
          const x = i === 3 ? 0.249 : 0.409
          k.cyl(x, 1.126, 0.081, 0.049, 0.049, 2.491, iron, 7)
          k.rod(x, 2.231, 0.081, x, 2.369, 0.222, 0.052, iron, 7)
          for (const h of [0.389, 2.087]) k.box(x, h, 0.076, 0.155, 0.042, 0.148, iron)
        }
      })
    })
    const frame = frameOn(site.points[3], site.points[0])
    onPlan(k, site, frame, eaves, () => {
      k.at(5.963, 0, -1.519, 0, () => {
        pitched(k, {
          w: 5.963,
          d: 1.515,
          eaves,
          ridge: eaves + rise,
          finish: roof,
          wall,
          hips: [1.54, 1.54],
          over: 0.156,
          trim: green,
        })
        // Close the small variation in depth under the rear eave.
        k.box(0, 2.373, 0, 12.18, 0.029, 3.278, '#394438')
        stack(k, -4.688, 4.048)
        stack(k, 0.288, 4.184, true)
        stack(k, 4.619, 3.982)
      })
    })
    return true
  },
} satisfies BuildingDetail
