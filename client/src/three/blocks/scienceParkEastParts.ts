import type { Kit } from '../kit'
import { chair, table } from '../regional/girtonReading'
import { charcoal, silver } from './scienceParkOfficeParts'

// Ground-floor rooms seen through the closed doors at 161 and 162.
// Bidwells' March 2026 photographs show plain contract furniture at
// 161. The smaller waiting area at 162 is an estimate, screened at back.
export function frontRoom(k: Kit, w: number, depth: number, office = false) {
  const lining = office ? 'render:#55534d' : 'render:#777367'
  k.box(0, -0.049, -depth / 2, w, 0.137, depth, '#53595d')
  k.box(0, 2.817, -depth / 2, w, 0.09, depth, lining)
  k.box(0, 1.384, -depth, w, 2.894, 0.106, 'render:#544f49')
  for (const s of [-1, 1]) {
    k.box((s * w) / 2, 1.384, -depth / 2, 0.107, 2.894, depth, lining)
    k.box(s * w * 0.226, 2.779, -depth / 2, 0.303, 0.021, 1.129, 'light:#e8ebe1')
  }
  if (office) {
    k.box(0, 1.228, 0.134 - depth, w - 0.22, 1.965, 0.027, 'glass:#354444')
    for (let i = -2; i <= 2; i++) k.box((i * w) / 5, 1.228, 0.165 - depth, 0.047, 1.97, 0.054, charcoal)
    for (const s of [-1, 1]) {
      const x = s * w * 0.219
      k.at(x, 0.031, -2.32, 0, () => {
        table(k, 1.72, 0.871, '#ccc5ab', charcoal)
        k.box(0.253, 0.913, 0, 0.05, 0.259, 0.05, charcoal)
        k.box(0.253, 1.139, 0, 0.561, 0.336, 0.043, charcoal, 0, 0.199 * s)
        k.at(-0.093, 0, -0.68, 0.122 * s, () => chair(k, '#464449', charcoal))
      })
    }
  } else {
    k.box(0, 1.384, 0.109 - depth, w * 0.74, 0.864, 0.056, '#715239')
    for (let i = 0; i < 3; i++)
      k.box(
        (i - 1) * 0.399,
        1.407 + 0.049 * i,
        0.147 - depth,
        0.221,
        0.319,
        0.011,
        i === 1 ? '#c9c0a8' : '#aebdbe',
        0,
        0,
        0.023 * i
      )
    for (const x of [-0.62, 0, 0.62]) k.at(x, 0.031, 0.43 - depth, 0, () => chair(k, '#3d6580', silver))
  }
}
