import type { Kit } from '../kit'

// Capitals drawn as strokes, for words that are cut in stone and follow an arch. Each glyph
// lists its strokes as pairs of digits, across and up, on a grid of four by six.
const glyphs: Record<string, string> = {
  A: '002640 1232',
  B: '00063645443303 3342413000',
  C: '4536160501103041',
  D: '00062645412000',
  E: '46060040 0333',
  F: '460600 0333',
  G: '45361605011030414323',
  H: '0006 4046 0343',
  I: '0006',
  J: '4641301001',
  K: '0006 4602 1340',
  L: '060040',
  M: '0006234640',
  N: '00064046',
  O: '160501103041453616',
  P: '00063645443303',
  R: '00063645443303 2340',
  S: '453616050413334241301001',
  T: '0646 2620',
  U: '060110304146',
  V: '062046',
  W: '0610243046',
  Y: '0623 4623 2320',
  '1': '051610',
  '4': '30360242',
  '6': '4536160501103041423303',
  '8': '13040516364544331302011030414233',
  '9': '0110304145361605041343',
  '·': '0203',
  ' ': '',
}
const width = (ch: string) => (ch === 'I' || ch === '·' ? 0 : ch === '1' ? 1 : ch === ' ' ? 1.4 : 4)
const gap = 1.7

/**
 * Letters of height h over a length w. `place` takes metres from the middle of the line and
 * above its foot, so that a line can bend.
 */
export function cut(
  k: Kit,
  text: string,
  w: number,
  h: number,
  tint: string,
  place: (u: number, v: number) => [number, number, number],
  weight = 0.13
) {
  const marks = [...text],
    long = marks.reduce((s, ch) => s + width(ch) + gap, -gap)
  const sx = w / long,
    sy = h / 6,
    r = (weight * h) / 2
  let left = -w / 2
  for (const ch of marks) {
    for (const path of (glyphs[ch] ?? '').split(' ')) {
      const at = path.match(/../g)?.map((t) => [left + Number(t[0]) * sx, Number(t[1]) * sy]) ?? []
      at.slice(1).forEach(([x, y], i) => {
        const [a, b] = at[i],
          d = Math.hypot(x - a, y - b),
          [u, v] = [((x - a) * r) / d, ((y - b) * r) / d]
        const p = place(a - u * 0.8 + v, b - v * 0.8 - u),
          q = place(x + u * 0.8 + v, y + v * 0.8 - u),
          s = place(x + u * 0.8 - v, y + v * 0.8 + u),
          t = place(a - u * 0.8 - v, b - v * 0.8 + u)
        k.tri(p, q, s, tint)
        k.tri(p, s, t, tint)
      })
    }
    left += (width(ch) + gap) * sx
  }
}
