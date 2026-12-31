import type { Kit } from '../kit'

const iron = '#302d2c'
const steel = 'metal:#a39d93'

// Along the back edge of a booth, facing the window.
export function banquette(k: Kit, w: number, seat: string) {
  k.box(0, 0.184, 0, w - 0.06, 0.368, 0.477, '#543626')
  k.box(0, 0.425, 0.039, w, 0.114, 0.465, seat)
  k.box(0, 0.748, -0.195, w, 0.61, 0.112, seat, -0.084)
  k.box(0, 1.05, -0.219, w, 0.035, 0.119, '#71452e')
  const seams = Math.round(w / 0.29)
  for (let i = 1; i < seams; i++)
    k.box((i / seams - 0.5) * w, 0.757, -0.136, 0.011, 0.526, 0.013, '#573931', -0.084)
}

// A two-place pedestal table, ceramic dishes and a caddy of cutlery.
export function diningTable(k: Kit, w: number, wood: string) {
  k.box(0, 0.019, 0, 0.455, 0.038, 0.389, iron)
  k.box(0, 0.38, 0, 0.079, 0.684, 0.079, iron)
  k.box(0, 0.746, 0, w, 0.048, 0.678, wood)
  for (const s of [-1, 1]) {
    k.cyl(s * w * 0.246, 0.781, 0.05, 0.122, 0.087, 0.022, '#f7e7d0', 10)
    k.cyl(s * w * 0.246, 0.823, 0.05, 0.069, 0.045, 0.062, '#d2bea2', 8)
  }
  k.cyl(0, 0.842, -0.187, 0.053, 0.045, 0.144, '#b98350', 8)
  for (const s of [-1, 0, 1]) k.box(s * 0.021, 0.953, -0.187, 0.009, 0.133, 0.012, steel, 0, 0, -s * 0.146)
}

// A broad steel extractor with a lit lip over the coals. The skewers
// rest across the firebox, handles pointing away from the window.
export function charcoal(k: Kit, w: number, ceiling: number) {
  const top = ceiling - 0.72
  k.box(0, 0.45, 0, w - 0.07, 0.9, 0.708, '#575551')
  k.box(0, 0.925, 0, w, 0.05, 0.764, steel)
  k.box(0, 0.987, 0, w - 0.152, 0.074, 0.55, iron)
  k.box(0, 1.033, 0, w - 0.18, 0.018, 0.459, 'light:#ca582b')
  for (let j = -2; j <= 2; j++) k.box(0, 1.057, j * 0.098, w - 0.139, 0.027, 0.025, iron)
  for (let i = -4; i <= 4; i++) {
    const x = i * w * 0.087
    k.box(x, 1.086, -0.031, 0.015, 0.013, 0.657, steel)
    k.box(x, 1.117, 0.025, 0.104, 0.078, 0.32, i % 2 ? '#ae5127' : '#db8c49')
    k.box(x, 1.123, 0.118, 0.109, 0.078, 0.062, i % 3 ? '#7c3522' : '#93a044')
  }
  k.box(0, top + 0.383, -0.149, w * 0.58, 0.674, 0.482, 'metal:#7c7a76')
  k.box(0, top + 0.164, 0.014, w, 0.209, 0.87, steel)
  k.box(0, top + 0.027, 0.014, w + 0.057, 0.065, 0.94, 'metal:#65615a')
  k.box(0, top - 0.016, 0.381, w - 0.152, 0.025, 0.074, 'light:#ffdd9e')
}
