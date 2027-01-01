import type { Kit } from '../kit'
import type { Opening } from '../regional/gwydirParts'
import { sheet } from '../regional/homeFinish'

// Metal doors, shutters and the broad horizontal vent at the former
// furniture showroom. Keep the slats just in front of the back plate.
export function slats(k: Kit, o: Opening, count: number, tint = '#636a6c') {
  const { x, w, low, top, deep } = o
  const left = x - w / 2,
    right = x + w / 2
  sheet(k, left, right, low, top, 0.007 - deep, tint)
  const h = Math.min(0.027, ((top - low) * 0.139) / count)
  for (let j = 1; j < count; j++) {
    const y = low + ((top - low) * j) / count
    sheet(k, left, right, y, y + h, 0.012 - deep, '#404648')
  }
}

export function roller(k: Kit, o: Opening) {
  slats(k, o, 21, '#748080')
  const { x, w, low, top, deep } = o
  for (const side of [-1, 1])
    k.box(x + side * (w / 2 - 0.043), (top + low) / 2, 0.067 - deep, 0.086, top - low, 0.134, '#3f484b')
  k.box(x, top - 0.061, 0.092 - deep, w + 0.019, 0.122, 0.177, '#484b4c')
  k.box(x, top + 0.031, 0.142, w + 0.271, 0.088, 0.348, 'metal:#a5a59d')
  k.box(x, low - 0.041, 0.072, w + 0.101, 0.089, 0.529, '#98948c')
}
