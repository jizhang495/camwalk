import type { Kit } from '../kit'
import { panel } from '../wallPanel'

// Local metres. The finished floor is at y=0 and the shopfront at z=0.
// The building supplies the glazing. Keep the lining behind its reveals.
export function lining(k: Kit, w: number, h: number, d: number, wall: string, floor: string) {
  k.box(0, -0.02, -d / 2, w, 0.04, d, floor)
  k.box(0, h + 0.02, -d / 2, w, 0.04, d, '#e8e3da')
  k.box(0, h / 2, 0.02 - d, w, h, 0.04, wall)
  for (const s of [-1, 1]) {
    k.box(s * (w / 2 - 0.02), h / 2, (0.04 - d) / 2, 0.04, h, d - 0.04, wall)
    k.box(s * (w / 2 - 0.05), 0.055, (0.04 - d) / 2, 0.02, 0.11, d - 0.04, '#685a50')
  }
  const strips = Math.max(1, Math.round(w / 2.4))
  for (let i = 0; i < strips; i++) {
    const x = ((i + 0.5) / strips - 0.5) * w
    k.box(x, h - 0.022, -d / 2, 0.118, 0.044, d * 0.72, '#b2a893')
    k.box(x, h - 0.048, -d / 2, 0.086, 0.008, d * 0.7, 'light:#ffedc9')
  }
}

// Furniture is centred on the origin, with the customer facing towards -Z.
const iron = '#302e2c'

export function counter(k: Kit, w: number, front: string, top: string) {
  k.box(0, 0.055, 0, w - 0.12, 0.11, 0.51, iron)
  k.box(0, 0.5, 0, w - 0.06, 0.78, 0.59, front)
  k.box(0, 0.915, 0, w, 0.05, 0.65, top)
  k.box(0, 0.84, 0.302, w - 0.06, 0.024, 0.014, 'metal:#ba9861')
  const panels = Math.max(1, Math.round(w / 0.56))
  for (let i = 0; i <= panels; i++) {
    k.box((i / panels - 0.5) * (w - 0.1), 0.466, 0.304, 0.04, 0.712, 0.018, front)
  }
  const x = 0.22 * w
  k.box(x, 0.964, -0.018, 0.252, 0.048, 0.178, iron)
  k.box(x, 1.042, -0.02, 0.05, 0.108, 0.052, iron)
  k.box(x, 1.16, -0.044, 0.299, 0.201, 0.045, iron, 0.24)
  k.box(x, 1.16, -0.018, 0.167, 0.067, 0.01, '#607d82', 0.24)
}

// Broad groups of cartons share a colour and one shelf-edge ticket.
export function shelves(k: Kit, w: number, wood: string, stock: readonly string[], rows = 4) {
  k.box(0, 1.05, -0.158, w, 2.1, 0.024, wood)
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.015), 1.05, 0.012, 0.03, 2.1, 0.316, wood)
  k.box(0, 2.08, 0.012, w - 0.06, 0.04, 0.316, wood)
  k.box(0, 0.052, -0.018, w - 0.06, 0.104, 0.256, iron)
  const rise = 1.956 / rows
  const groups = Math.max(1, Math.min(8, Math.round(w / 0.36)))
  const pitch = (w - 0.06) / groups
  for (let row = 0; row < rows; row++) {
    const y = 0.104 + rise * row
    k.box(0, y + 0.02, 0.006, w - 0.06, 0.04, 0.304, wood)
    k.box(0, y + 0.023, 0.163, w - 0.06, 0.034, 0.01, iron)
    if (!stock.length) continue
    for (let i = 0; i < groups; i++) {
      const x = (i + 0.5 - groups / 2) * pitch
      const h = (rise - 0.04) * (0.51 + ((i * 3 + row) % 5) * 0.093)
      const z = (i + row) % 2 ? 0.032 : 0.008
      k.box(x, y + 0.04 + h / 2, z, pitch * 0.92, h, 0.208, stock[(row + i) % stock.length])
      panel(k, x, y + 0.04 + h * 0.64, z + 0.11, pitch * 0.58, h * 0.19, '#e7dac0')
      panel(k, x, y + 0.023, 0.17, Math.min(pitch * 0.7, 0.091), 0.027, '#ffedc4')
    }
  }
}

// Two covers, 1.68 by 0.78 m including the chair backs.
export function bistro(k: Kit, wood: string, seat: string) {
  k.cyl(0, 0.02, 0, 0.204, 0.223, 0.04, iron, 10)
  k.cyl(0, 0.374, 0, 0.038, 0.038, 0.668, iron, 8)
  k.cyl(0, 0.729, 0, 0.348, 0.348, 0.042, wood, 12)
  for (const s of [-1, 1]) {
    const x = s * 0.588
    for (const leg of [-1, 1]) {
      k.box(x - s * 0.156, 0.214, leg * 0.155, 0.032, 0.428, 0.032, wood)
      k.box(x + s * 0.177, 0.391, leg * 0.155, 0.032, 0.782, 0.032, wood)
    }
    k.box(x, 0.456, 0, 0.409, 0.056, 0.398, seat)
    k.box(x + s * 0.202, 0.743, 0, 0.048, 0.2, 0.403, seat, 0, 0, -s * 0.104)
  }
  k.cyl(0.114, 0.757, 0.094, 0.079, 0.069, 0.014, '#eae3d7', 8)
  k.cyl(0.114, 0.805, 0.094, 0.044, 0.031, 0.082, '#fffbec', 8)
}
