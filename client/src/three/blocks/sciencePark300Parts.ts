import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet, type P3 } from '../regional/placeParts'
import { along } from './trinityCentreParts'

export const eaves = 6.536
export const frame = 'metal:#393b40',
  stone = 'castConcrete:#b9af9f'

// Pair each eaves corner with its ridge point. At a hip, both corners
// meet at one point. The wings of 300 instead meet a flat upper roof.
export function hip(k: Kit, ring: Vec2[], ridge: Vec2[], height: number, slates: string, gable?: number) {
  ring.forEach(([x, z], i) => {
    if (i === gable) return
    const j = (i + 1) % ring.length
    const [u, v] = ring[j],
      [l, b] = ridge[i],
      [r, d] = ridge[j]
    const a: P3 = [x, eaves, z],
      c: P3 = [u, eaves, v],
      top: P3 = [l, height, b]
    sheet(k, [a, c, [r, height, d], top], slates)
    k.rod(x, eaves, z, l, height, b, 0.054, slates, 5)
    along(k, ring[i], ring[j], (w) => {
      k.box(w / 2, eaves - 0.056, 0.184, w + 0.129, 0.115, 0.526, 'metal:#c0b6a1')
      k.box(w / 2, eaves - 0.063, 0.453, w + 0.157, 0.161, 0.098, frame)
    })
  })
}

// Both refurbished upper floors have a suspended grid and recessed
// light panels. Align the metal tees and vents to the same module.
export function ceiling(k: Kit, w: number, d: number, lights: number, rows: number) {
  const y = 2.732
  k.box(w / 2, y + 0.066, -d / 2, w, 0.127, d, 'render:#e2dfd7')
  const u = w / (lights * 3),
    v = d / (rows * 3),
    tee = 'metal:#bcbdbb'
  for (let i = 1; i < lights * 3; i++) k.box(i * u, y - 0.006, -d / 2, 0.022, 0.019, d, tee)
  for (let j = 1; j < rows * 3; j++) k.box(w / 2, y - 0.005, -j * v, w, 0.017, 0.021, tee)
  for (let i = 0; i < lights; i++)
    for (let j = 0; j < rows; j++) {
      const x = (i * 3 + 1.5) * u,
        z = -(j * 3 + 1.5) * v
      k.box(x, y - 0.014, z, u - 0.051, 0.031, v - 0.056, 'light:#f5f2eb')
      if ((j + i) % 2 === 0) k.box(x + u, y - 0.017, z, u - 0.114, 0.035, 0.193, 'ribbedMetal:#727578')
    }
}
