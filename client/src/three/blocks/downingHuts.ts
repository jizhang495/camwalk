import type { Feature } from '../../geo'
import { buildingLevel, foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { at, opening, panel, sheet } from './botolphMasonry'
import type { Wall } from './downingLabs'

export const trim = 'metal:#434144'
export const serviceBrick = 'brick:#adc1d2'
export const storeEaves = 2.631

export function storeHeight(k: Kit, site: Feature) {
  return storeEaves + (k.scope === 'district' ? buildingLevel('w131625060') - foundationLevel(site) : 0)
}

// The three small outlines in the yard all start at the north-east
// corner. Carry a shallow fall to the edge of each measured outline.
// The two brick cells meet along one roof seam.
export function leanRoof(
  k: Kit,
  site: Feature,
  south: number,
  north: number,
  cheek: string,
  outer: 'west' | 'east' | 'both'
) {
  const points = site.points
  const heights = [north, south, south, north]
  const h = Math.min(south, north)
  const low = points.map((p, i) => at(p, heights[i]))
  const top = points.map((p, i) => at(p, heights[i] + 0.109))
  sheet(k, top[2], top[1], top[0], top[3], 'metal:#757376')
  for (const [a, b] of [
    [2, 1],
    [1, 0],
    [0, 3],
    [3, 2],
  ]) {
    const start = points[a],
      end = points[b]
    const w = length(start, end)
    const y = (heights[a] + heights[b]) / 2
    const angle = Math.atan2(heights[b] - heights[a], w)
    const shared = (a === 1 && outer === 'west') || (a === 3 && outer === 'east')
    if (shared && outer === 'west') k.rod(...top[a], ...top[b], 0.042, trim)
    k.at(start[0], 0, start[1], yawOf(start, end), () => {
      if (heights[a] > h && heights[b] > h) panel(k, w / 2, (h + y) / 2, 0, w, y - h, cheek)
      else if (heights[a] !== heights[b])
        k.tri([0, h, 0], [w, h, 0], heights[a] > h ? [0, heights[a], 0] : [w, heights[b], 0], cheek)
      if (!shared)
        k.box(w / 2, y + 0.051, 0.037, Math.hypot(w, heights[b] - heights[a]), 0.141, 0.167, trim, 0, 0, angle)
    })
    sheet(k, low[a], low[b], top[b], top[a], trim)
  }
}

export function yardDoor({ k, base, grade, holes }: Wall, x: number, wood = false) {
  const width = 0.966,
    y = grade(x),
    height = 2.092
  holes.push(opening(x, width, base, y + height, 0.112))
  panel(k, x, (base + y + height) / 2, -0.112, width, y + height - base, '#262321')
  panel(k, x, y + 1.033, -0.094, 0.88, 2.035, wood ? '#584339' : 'metal:#52514c', 0.793, 1)
  for (let i = -3; i <= 3; i++) panel(k, x + i * 0.127, y + 1.035, -0.072, 0.013, 2.033, '#302e2a')
  if (wood) {
    panel(k, x, y + 1.478, -0.057, 0.715, 0.856, '#aea99a')
    panel(k, x, y + 1.478, -0.047, 0.667, 0.798, 'glass:#596872')
  } else for (const v of [0.347, 1.716]) k.box(x + 0.334, y + v, -0.026, 0.236, 0.044, 0.059, trim)
  k.box(x, y + height + 0.085, 0.039, 1.227, 0.151, 0.159, wood ? trim : 'brick:#bfa698')
  k.box(x, y - 0.027, 0.014, 0.966, 0.147, 0.268, 'stone:#ac9982')
  k.box(x - 0.32, y + 0.996, -0.023, 0.036, 0.167, 0.064, 'metal:#b7ad91')
}

export function grille({ k, holes }: Wall, x: number, y: number, width: number) {
  holes.push(opening(x, width, y - 0.204, y + 0.204, 0.059))
  panel(k, x, y, -0.059, width, 0.408, '#262221')
  for (let i = -2; i <= 2; i++) k.box(x, y + 0.081 * i, 0.002, width, 0.039, 0.107, trim, 0.31)
}

export function drain({ k, grade }: Wall, x: number, h: number) {
  const y = grade(x)
  k.cyl(x, (h + y) / 2, 0.099, 0.047, 0.047, h - y, trim, 8)
  for (const v of [y + 0.387, h - 0.354]) k.box(x, v, 0.082, 0.136, 0.053, 0.164, 'metal:#605958')
  k.box(x, h - 0.109, 0.097, 0.176, 0.216, 0.18, trim)
}
