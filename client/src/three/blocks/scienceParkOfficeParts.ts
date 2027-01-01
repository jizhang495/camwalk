import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'

// Repeated bays on the office floors at 26 and 29. The rails are on the
// face of the glass, leaving the space in front for each building's fins.
export const silver = 'metal:#d2d5d3',
  charcoal = 'metal:#38404a',
  clear = 'plateGlass:#9bbbc2'

export function ribbon(k: Kit, l: number, r: number, low: number, high: number, n: number, frame = charcoal) {
  const w = (r - l) / n,
    mid = (low + high) / 2
  const sky =
    low >= 8
      ? ['glass:#496b83', 'glass:#526f83', 'glass:#57778a']
      : ['glass:#3a525f', 'glass:#374f61', 'glass:#455f71']
  for (let i = 0; i < n; i++) {
    const x = l + (i + 0.5) * w
    const seed = Math.floor(x * 0.53 + low * 1.9)
    windowGlass(k, x, mid, 0, w, high - low, seed, low < 2, sky[seed % sky.length])
    if (i) panel(k, l + i * w, mid, 0.021, 0.063, high - low, frame)
  }
  for (const x of [l + 0.028, r - 0.028]) panel(k, x, mid, 0.022, 0.056, high - low, frame)
  for (const y of [low + 0.028, high - 0.028]) k.box((l + r) / 2, y, 0.024, r - l, 0.056, 0.074, frame)
}
