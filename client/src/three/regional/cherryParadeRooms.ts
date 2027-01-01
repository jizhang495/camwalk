import { counter, lining } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { glazed } from './placeParts'
import { shelves } from './shopProps'

const ivory = '#f3e8d3'
const steel = 'metal:#b9bcba'
const blue = '#17509b'

// Double-sided boards turned towards the two approaches. Use simple text.
export function board(k: Kit, x: number, y: number, w: number, rows: string[], paint: string, ink: string) {
  const step = rows.length > 3 ? 0.166 : 0.206
  const h = (rows.length + 0.65) * step
  k.box(x, y, 0.18, 0.047, 0.078, 0.41, steel)
  k.box(x, y, 0.266 + w / 2, 0.127, h, w, paint)
  for (const s of [-1, 1])
    k.at(x + s * 0.071, y, 0.266 + w / 2, (s * Math.PI) / 2, () => {
      for (const [i, text] of rows.entries())
        k.sign(
          0,
          ((rows.length - 1) / 2 - i) * step,
          0,
          Math.min(w - 0.082, text.length * 0.123),
          step * 0.944,
          text,
          text === 'TILL LATE' ? ink : 'transparent',
          text === 'TILL LATE' ? paint : ink,
          0,
          { font: 'Arial,sans-serif', weight: 700, border: false, height: 0.898 }
        )
    })
}

// Closed displays at 202 and 206 Cherry Hinton Road. Geograph 7720955
// and 7348179 show the colours and notices in the window. Infer the
// equipment and stock from the current trades, keeping the thresholds free.
export function fishAndChips(k: Kit, w: number, h: number) {
  const x = w / 2
  for (const u of [0.129, w - 0.129]) board(k, u, h + 0.23, 0.86, ['FISH', '& CHICKN'], blue, ivory)
  k.at(x, 0, 0, 0, () => lining(k, w, h, 3.42, '#d9e2df', '#7c7c75'))
  k.at(x, 0, -1.82, 0, () => counter(k, w - 0.88, blue, steel))
  k.at(w - 0.076, 0, -1.42, -Math.PI / 2, () => {
    for (let i = 0; i < 2; i++) {
      const u = i * 0.754 - 0.377
      panel(k, u, 1.58, 0, 0.683, 0.917, blue)
      panel(k, u, 1.586, 0.01, 0.603, 0.835, ivory)
      for (let j = 0; j < 6; j++) panel(k, u, 1.773 - j * 0.085, 0.021, 0.45, 0.034, '#976541')
    }
  })
  const left = 0.58
  const wide = w * 0.48
  const mid = left + wide / 2
  // Illuminated hot cabinet with separate metal trays.
  for (const y of [0.968, 1.414]) k.box(mid, y, -1.79, wide, 0.05, 0.5, steel)
  for (const f of [0, 0.5, 1]) k.box(left + f * wide, 1.19, -1.565, 0.026, 0.43, 0.026, steel)
  for (let i = 0; i < 4; i++) {
    const u = left + ((i + 0.5) * wide) / 4
    k.box(u, 1.033, -1.78, wide / 4 - 0.02, 0.079, 0.355, steel)
    k.box(u, 1.098, -1.78, wide / 4 - 0.08, 0.05, 0.27, i % 2 ? '#da9946' : '#d9b063')
  }
  panel(k, mid, 1.19, -1.55, wide, 0.414, 'plateGlass:#c0caca')
  k.box(mid, 1.38, -1.83, wide, 0.02, 0.06, 'light:#ffefb8')
  for (let i = -1; i <= 1; i++) {
    const u = x + i * w * 0.293
    const wide = w * 0.279
    k.box(u, 1.87, -3.27, wide, 0.85, 0.12, '#233d5b')
    k.sign(u, 2.12, -3.2, wide * 0.69, 0.15, ['FISH', 'CHIPS', 'CHICKEN'][i + 1], 'transparent', ivory)
    for (let j = 0; j < 4; j++) panel(k, u, 1.955 - j * 0.11, -3.2, wide * (j % 2 ? 0.6 : 0.72), 0.024, ivory)
  }
}

export function localStore(k: Kit, w: number, h: number, door: number) {
  const red = '#b24034'
  const stock = ['#628669', '#995545', '#d2a354', '#ede2cd', '#376489', '#dc864c']
  board(k, 0.194, h + 1.614, 1.036, ['OFF', 'LICENCE', 'OPEN', 'TILL LATE'], ivory, '#18346a')
  k.at(w - 0.368, 0, 0.463, 0, () => board(k, 0, h + 1.115, 0.517, ['POST', 'OFFICE'], red, ivory))
  // The upper room projects over the sign. Its end lights face along the shops.
  k.at(0.639 * w, 0, 0, 0, () => {
    k.box(0, 4.42, 0.265, 2.384, 2.46, 0.56, 'render:#eae7d8')
    k.box(0, 5.682, 0.284, 2.524, 0.118, 0.666, 'slate:#4a4747')
    k.at(0, 0, 0.55, 0, () => glazed(k, 0, 3.643, 2.16, 1.82, { lights: 3, transom: 0.733 }))
    for (const s of [-1, 1])
      k.at(s * 1.195, 0, 0.274, (s * Math.PI) / 2, () =>
        glazed(k, 0, 3.643, 0.457, 1.82, { lights: 1, transom: 0.733 })
      )
  })
  k.at(w / 2, 0, 0, 0, () => lining(k, w, h, 3.67, '#ddded6', '#97907f'))
  k.at(w * 0.29, 0, -2.5, 0, () => counter(k, w * 0.53, red, ivory))
  k.at(w * 0.75, 0, -3.4, 0, () => shelves(k, w * 0.43, '#474543', stock, 5))
  k.at(w - 0.26, 0, -1.73, -Math.PI / 2, () => shelves(k, 2.62, ivory, stock, 5))
  k.box(w * 0.28, 1.87, -3.52, w * 0.44, 0.45, 0.09, red)
  k.sign(w * 0.28, 1.87, -3.463, w * 0.36, 0.2, 'POST OFFICE', 'transparent', ivory)
  // Small notices and a lower strip of larger cards behind the plate glass.
  for (let i = 0; i < 5; i++) {
    const step = (w - door - 0.81) / 5
    const x = door + 0.56 + (i + 0.5) * step
    const tint = stock[(i + 1) % stock.length]
    panel(k, x, 0.765, -0.164, step * 0.93, 0.63, i === 2 ? '#67849e' : ivory)
    panel(k, x, 0.92, -0.156, step * 0.82, 0.17, tint)
    for (const y of [0.59, 0.675, 0.76]) panel(k, x, y, -0.155, step * 0.63, 0.024, '#4b484e')
  }
}
