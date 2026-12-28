import type { Kit } from '../kit'
import { limestone } from '../limestone'
import { clump, foliage, leafyShrub } from '../plants'
import { block, plate } from '../regional/bodleyMasonry'
import { windowGlass } from '../wallPanel'
import { panel } from './trinityHall'

// Common details of the three adjoining ranges on Latham Lawn.
// N Chadwick, Trinity Hall, 9 April 2016, https://www.geograph.org.uk/photo/5145224
export const red = 'brick:#a9959f:#827370:0.78'
export const bath = limestone('#947850', 0.14)
export const honey = limestone('#af946d', 0.11)
export const worn = limestone('#816548', 0.23)
export const shadow = limestone('#604833', 0.44)
const slate = 'slate:#5a585d'
const sides = [-1, 1]

// A broad transom across all lower lights and much finer square leadwork
// within each. Vary the reflection across the different facets of a bay.
export function lights(
  k: Kit,
  x: number,
  bottom: number,
  top: number,
  width: number,
  n: number,
  transom = true,
  arched = true
) {
  const pitch = width / n,
    h = top - bottom,
    y = (top + bottom) / 2
  const q = Math.max(2, Math.round(pitch / 0.138))
  const rows = Math.round(h / 0.15)
  const tints = ['glass:#61748a', 'glass:#3f4a56', 'glass:#44596e', 'glass:#65778b']
  const seed = Math.round(41 * width + bottom * 7)
  const grid = '#47403a'
  for (let j = 0; j < n; j++) {
    const u = x + pitch * (j + 0.5 - n / 2)
    windowGlass(k, u, y, 0.041, pitch, h, 0, false, tints[(j + seed) % 4])
    for (let i = 1; i < q; i++) panel(k, u + pitch * (i / q - 0.5), y, 0.048, 0.013, h, grid)
    if (!arched) continue
    for (const s of sides) {
      const edge = u + (s * pitch) / 2
      plate(
        k,
        [
          [edge, top - 0.213],
          [edge, top + 0.01],
          [u, top + 0.01],
          [u + s * pitch * 0.31, top - 0.046],
        ],
        [],
        0.114,
        bath
      )
    }
  }
  for (let i = 1; i < rows; i++) panel(k, x, bottom + h * (i / rows), 0.053, width, 0.014, grid)
  for (let i = 0; i <= n; i++)
    block(
      k,
      x + (i - n / 2) * pitch,
      bottom - 0.074,
      top + 0.084,
      i && i !== n ? 0.091 : 0.127,
      0.012,
      0.167,
      bath
    )
  if (transom) k.box(x, bottom + h * 0.614, 0.104, width + 0.064, 0.098, 0.148, honey)
  k.box(x, top + 0.068, 0.074, width + 0.233, 0.136, 0.201, bath)
  k.box(x, bottom - 0.067, 0.081, width + 0.259, 0.141, 0.251, honey)
}

// The beds stop either side of the steps. Keep the narrow verge close
// to the brick line and outside the circulation space on the lawn.
export function border(k: Kit, x: number, y: number, w: number) {
  const leaf = foliage('#3a6644')
  k.box(x, y - 0.066, 0.228, w, 0.177, 0.451, 'matte:#423635')
  const n = Math.ceil(w / 0.42)
  for (let i = 0; i < n; i++) {
    const seed = (i + 0.1 * x) * 4.372 + w * 7.316
    const u = x + w * ((i + 0.5 + 0.173 * Math.sin(seed)) / n - 0.5),
      t = Math.cos(seed)
    const size = 0.264 + 0.145 * t
    clump(
      k,
      [u, y + 0.012, 0.298 + Math.sin(i * 3.216 + x) * 0.067],
      size,
      0.362 + 0.12 * Math.cos(seed * 0.37),
      i % 3 ? '#56725a' : '#6d8051',
      {
        seed,
        cards: 8,
      }
    )
    if (i % 4 === 0)
      leafyShrub(k, [u, y + 0.018, 0.277], 0.531, 0.447 + t * 0.138, leaf, {
        seed,
        cards: 19,
        sides: 4,
        size: 0.225,
      })
  }
}

// Follow the main roof behind each gable. The smaller stair roof turns
// back to the brick range and is visible from the east end of the lawn.
export function gable(k: Kit, x: number, w: number, base: number, peak: number, depth: number) {
  const rise = peak - base,
    length = Math.hypot(w / 2, rise)
  const slope = Math.atan2(rise, w / 2)
  k.tri([x - w / 2, base, 0.024], [x + w / 2, base, 0.024], [x, peak, 0.024], red)
  for (const s of sides) {
    const u = x + (s * w) / 4
    k.box(u, base + rise / 2, -depth / 2 + 0.008, length + 0.125, 0.111, depth + 0.122, slate, 0, 0, -s * slope)
    k.box(u, base + rise / 2 + 0.041, 0.073, length + 0.143, 0.129, 0.241, worn, 0, 0, -s * slope)
    k.box(x + s * (w / 2 - 0.084), base - 0.072, 0.093, 0.204, 0.368, 0.228, bath)
  }
}
