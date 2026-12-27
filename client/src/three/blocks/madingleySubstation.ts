import type { Kit } from '../kit'

// The 2025 council plan and EA surface establish the three masses. The
// closed sheet-metal doors, louvre positions and colours are estimates.
const edge = 'enamel:#485653',
  metal = 'metal:#89938e'

export function grille(k: Kit, x: number, y: number, w: number, h: number, z = 0) {
  k.box(x, y, z + 0.044, w, h, 0.092, edge)
  k.box(x, y, z + 0.097, w - 0.08, h - 0.083, 0.025, '#262e2e')
  const rows = Math.max(3, Math.round(h / 0.135))
  for (let i = 0; i < rows; i++)
    k.box(x, y + ((i + 0.5) / rows - 0.5) * (h - 0.1), z + 0.122, w - 0.092, 0.067, 0.083, metal, 0.491)
}

export function steelDoors(k: Kit, x: number, step: number, w: number, h: number, colour: string) {
  k.box(x, step + 0.5 * h, 0.036, w + 0.229, h + 0.132, 0.117, '#323738')
  k.box(x, step - 0.025, 0.094, w + 0.288, 0.144, 0.26, 'stone:#a89c89')
  k.box(x, step + h + 0.094, 0.067, w + 0.39, 0.158, 0.218, 'stone:#b9b4a9')
  for (const s of [-1, 1]) {
    const u = x + s * w * 0.25
    k.box(u, step + 0.5 * h, 0.103, w / 2 - 0.017, h - 0.02, 0.051, colour)
    grille(k, u, step + h - 0.575, w / 2 - 0.245, 0.728, 0.059)
    k.box(u, step + 0.388, 0.145, w / 2 - 0.219, 0.504, 0.051, edge)
    k.box(u, step + 0.388, 0.171, w / 2 - 0.302, 0.414, 0.023, colour)
    for (const y of [0.336, h - 0.215])
      k.box(x + s * (w / 2 - 0.046), step + y, 0.159, 0.142, 0.177, 0.04, metal)
  }
  k.box(x, step + 1.048, 0.169, 0.283, 0.069, 0.064, metal)
}

export function plantWall(k: Kit, w: number, h: number) {
  k.box(0, 0.079, 0.021, w + 0.036, 0.397, 0.097, 'stone:#948b7a')
  k.box(0, h - 0.157, 0.037, w + 0.119, 0.272, 0.171, 'stone:#c4b9a3')
  k.box(0, h + 0.027, 0.049, w + 0.196, 0.095, 0.238, 'metal:#666a63')
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.163), h / 2, 0.042, 0.282, h - 0.059, 0.146, 'stone:#b3aaa0')
}
