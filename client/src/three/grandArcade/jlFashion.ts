import { mannequin } from '../blocks/shopDisplays'
import type { Kit } from '../kit'
import { outfit } from './uniqlo'

// John Lewis Cambridge, first floor. The arrangements, seasonal colours and
// stock are illustrative. Aisle fixtures can be seen from all four sides.
// https://www.johnlewis.com/our-shops/cambridge
// https://uk.tortoisepath.com/place/john-lewis-partners-cambridge/
const oak = '#ba8962'
const ivory = '#faf5e9'
const ink = '#27262d'
const brass = 'metal:#e5bc7f'
const chrome = 'metal:#d3d3cf'
const light = '!#fff7df'
const sides = [-1, 1]
const fabrics = ['#863c4a', '#dda37f', '#f1dabb', '#224b50', '#8aa299', '#c2d7dc', '#26334d', '#c56b47']
type Point = [number, number, number]
type Palette = (i: number) => string

function palette(kind: number): Palette {
  const start = Math.floor(kind / 5) * 3
  return (i) => fabrics[(start + i) % fabrics.length]
}

// The curved leather handle and foldover flap share the body tint. Use
// the small brass catches to pick up the lights above the display.
function bag(k: Kit, colour: string, tall: boolean) {
  const h = tall ? 0.312 : 0.22
  k.box(0, h / 2, 0, 0.372, h, 0.156, colour)
  const loop = (i: number, r: number): Point => [
    r * Math.cos((i * Math.PI) / 6),
    h + (tall ? 1.39 : 0.88) * r * Math.sin((i * Math.PI) / 6),
    0,
  ]
  for (let i = 0; i < 6; i++) {
    k.tri(loop(i, 0.081), loop(i, 0.106), loop(i + 1, 0.106), colour)
    k.tri(loop(i, 0.081), loop(i + 1, 0.106), loop(i + 1, 0.081), colour)
  }
  k.tri([-0.185, h, 0.081], [0, h - 0.118, 0.086], [0.185, h, 0.081], colour, undefined, [1.26, 0.57, 1.26])
  k.box(0, h - 0.101, 0.086, 0.047, 0.031, 0.018, brass)
}

function handbags(k: Kit, tint: Palette) {
  k.box(0, 0.069, 0, 4.47, 0.138, 2.26, oak)
  k.box(0, 0.395, 0, 4.55, 0.514, 2.31, ivory)
  k.box(0, 0.678, 0, 4.61, 0.052, 2.37, oak)
  for (const s of sides) {
    k.box(s * 1.71, 0.958, 0, 0.047, 0.51, 0.897, brass)
    k.box(0, 1.176, s * 0.482, 3.77, 0.026, 0.029, light)
    k.at(0, 0, 0, s < 0 ? Math.PI : 0, () => {
      for (let i = -2; i <= 2; i++) {
        const x = i * 0.866
        const top = i % 2 ? 0.861 : 0.704
        if (i % 2) k.box(x, 0.7825, 0.825, 0.568, 0.157, 0.437, ivory)
        k.at(x, top, 0.825, -i * 0.143, () => bag(k, tint(i + 3 + s), !i))
      }
      for (let i = 0; i < 4; i++)
        k.at((i - 1.5) * 0.932, 1.249, 0.263, -0.27, () => bag(k, tint(i + 3 - s), i % 2 === 0))
    })
  }
  k.box(0, 1.219, 0, 3.89, 0.06, 1.048, ivory)
}

// Shoulder, angled front fold, lower flare and the brass hanger hook.
// Close all four faces so the opposite aisle sees real garments too.
function rail(k: Kit, w: number, h: number, tint: Palette, offset: number, length?: number) {
  k.box(0, h, 0, w, 0.036, 0.036, chrome)
  for (const s of sides) k.box(s * (w / 2 - 0.018), h / 2, 0, 0.036, h, 0.042, chrome)
  const count = Math.floor(w / 0.188)
  for (let i = 0; i < count; i++) {
    const x = (w - 0.066) * ((i + 0.5) / count - 0.5)
    const y = h - 0.183
    const hem = y - (length ?? 0.786 + 0.109 * (Math.floor(i / 3) % 4) + (i % 3) * 0.015)
    const cloth = tint(Math.floor(i / 3) + offset)
    const shoulder: Point = [x, h - 0.069, 0]
    k.tri([x - 0.009, h, 0], shoulder, [x + 0.009, h, 0], brass)
    const fold = (width: number, depth: number, height: number): Point[] => [
      [x - width, height, -depth],
      [x - width * 0.67, height, depth],
      [x + width, height, depth * 0.89],
      [x + width * 0.63, height, -depth],
    ]
    const top = fold(0.058, 0.206, y)
    const bottom = fold(0.084, i % 2 ? 0.237 : 0.245, hem)
    for (let a = 0; a < 4; a++) {
      const b = (a + 1) % 4
      k.tri(shoulder, top[a], top[b], cloth)
      k.tri(top[a], bottom[a], top[b], cloth, undefined, [1, 0.69, 1.17])
      k.tri(top[b], bottom[a], bottom[b], cloth, undefined, [1.17, 0.69, 0.94])
    }
    // Let the sleeve fall forward past the fold. The cuff stops well
    // above the skirt, and shortens for the children's tops downstairs.
    const cuff = y - Math.min((y - hem) * 0.71, 0.528 + (i % 2) * 0.057)
    const a: Point = [x - 0.038, y, 0.208]
    const b: Point = [x + 0.046, y, 0.191]
    const c: Point = [x - 0.052, cuff, 0.251]
    const d: Point = [x + 0.021, cuff + 0.014, 0.243]
    k.tri(a, c, b, cloth, undefined, [1.55, 0.85, 1.12])
    k.tri(b, c, d, cloth, undefined, [1.12, 0.85, 0.42])
  }
}

export function fashionRail(k: Kit, w: number, h: number, variant = 0, length?: number) {
  rail(k, w, h, palette(variant), variant % 5, length)
}

function knits(k: Kit, colour: string, count: number) {
  for (let i = 0; i < count; i++)
    k.box((i % 2) * 0.019, 0.036 + i * 0.072, 0, 0.455, 0.072, 0.345, colour, 0, 0.051 * i)
}

function looks(k: Kit, tint: Palette) {
  k.box(0, 0.05, 0, 4.53, 0.1, 2.329, oak)
  k.box(0, 0.141, 0, 4.62, 0.082, 2.393, ivory)
  for (const s of sides) {
    const height = s < 0 ? 0.157 : 0.353
    k.box(s * 0.481, 0.182 + height / 2, s * 0.217, 0.862, height, 0.974, oak)
    k.at(s * 0.481, 0.182 + height, s * 0.217, 0.29 * s, () => {
      outfit(k, tint(s + 1), s < 0 ? '#364664' : ink, s < 0 ? 'open' : 'pullover')
      if (s > 0) k.cyl(0, 0.727, 0, 0.202, 0.317, 0.553, tint(3), 10)
    })
    k.box(s * 1.583, 0.448, 0, 1.055, 0.532, 1.473, ivory)
    k.at(s * 1.583, 0.714, s * 0.312, 0.18, () => knits(k, tint(4 + s), 4))
    k.at(s * 1.583, 0.714, -s * 0.312, -s * 0.36, () => bag(k, tint(2 - s), true))
  }
}

function clothes(k: Kit, tint: Palette) {
  k.box(0, 0.04, 0, 4.486, 0.08, 2.264, ink)
  k.box(0, 0.104, 0, 4.607, 0.048, 2.336, '#ddd9d0')
  for (const s of sides) {
    k.at(0, 0.128, s * 0.729, s < 0 ? Math.PI : 0, () => rail(k, 4.185, 1.672, tint, s + 1))
    k.box(s * 1.882, 0.822, 0, 0.054, 1.388, 0.526, chrome)
  }
  k.box(0, 1.545, 0, 4.121, 0.058, 0.677, ivory)
  for (let i = -2; i <= 2; i++) k.at(i * 0.773, 1.574, 0, 0, () => knits(k, tint(4 + i), i % 2 ? 2 : 3))
}

// The same polished rim and dark dial appear on the large campaign
// behind the watch counter and the individual velvet mounts.
function watch(k: Kit, r: number, dial: string, strap: string) {
  k.box(0, 0, 0, r, 3.96 * r, 0.11 * r, strap)
  const divisions = r > 0.1 ? 12 : 8
  const p = (i: number, radius: number, z = 0.097): Point => [
    radius * r * Math.cos((Math.PI * i) / divisions),
    radius * r * Math.sin((Math.PI * i) / divisions),
    r * z,
  ]
  for (let i = 0; i < 2 * divisions; i += 2) {
    k.tri(p(i, 0), p(i, 0.857), p(i + 2, 0.857), dial, undefined, [1.53, 0.73, 0.73])
    k.tri(p(i, 0.857), p(i, 1), p(i + 2, 1), brass)
    k.tri(p(i, 0.857), p(i + 2, 1), p(i + 2, 0.857), brass)
    if (r > 0.1) {
      k.tri(p(i, 1), p(i, 1, -0.1), p(i + 2, 1), brass)
      k.tri(p(i + 2, 1), p(i, 1, -0.1), p(i + 2, 1, -0.1), brass)
      k.tri(p(i - 0.09, 0.818, 0.11), p(i + 0.09, 0.818, 0.11), p(i, 0.69, 0.11), ivory)
    }
  }
  for (const s of sides)
    k.tri(
      [-0.066 * r, 0, 0.108 * r],
      [0.066 * r, -0.056 * r, 0.108 * r],
      [s * 0.59 * r, 0.384 * r, 0.108 * r],
      light
    )
}

function watchRow(k: Kit, n: number, tint: Palette) {
  for (let i = 0; i < n; i++) {
    k.at((i + 0.5 - n / 2) * 0.605, 0, 0, 0, () => {
      k.box(0, 0.141, 0, 0.194, 0.282, 0.128, i % 2 ? ivory : ink)
      k.at(0, 0.141, 0.071, 0, () => watch(k, 0.067, tint(i), i % 2 ? '#834e3c' : chrome))
    })
  }
}

function watches(k: Kit, tint: Palette) {
  k.box(0, 0.071, 0, 4.293, 0.142, 1.936, ink)
  k.box(0, 0.469, 0, 4.496, 0.654, 2.16, oak)
  k.box(0, 0.818, 0, 4.527, 0.044, 2.185, ivory)
  k.box(0, 1.045, 0, 4.435, 0.41, 0.562, ink)
  k.box(0, 1.262, 0, 4.486, 0.04, 0.584, brass)
  k.box(0, 1.799, 0, 0.931, 1.034, 0.163, '#2e4655')
  for (const s of sides) {
    k.box(s * 2.21, 1.036, 0, 0.011, 0.392, 2.159, 'plateGlass:#aec9cd')
    k.box(s * 2.217, 1.245, 0, 0.024, 0.043, 2.184, brass)
    k.at(0, 0.84, 0, s < 0 ? Math.PI : 0, () => {
      k.at(0, 0.959, 0.106, 0, () => watch(k, 0.248, ink, brass))
      k.at(0, 0, 0.69, 0, () => watchRow(k, 7, tint))
      k.box(0, 0.394, 0.692, 4.432, 0.019, 0.815, 'plateGlass:#aec9cd')
      k.box(0, 0.198, 1.091, 4.428, 0.396, 0.011, 'plateGlass:#aec9cd')
      k.box(0, 0.38, 1.055, 4.437, 0.016, 0.015, light)
      for (const i of [-1, 0, 1]) k.box(i * 2.195, 0.198, 1.073, 0.034, 0.396, 0.055, brass)
    })
  }
}

function mirror(k: Kit) {
  k.box(0, 1.104, 0, 1.092, 2.208, 0.088, brass)
  k.box(0, 1.11, 0.046, 0.999, 2.104, 0.014, 'glass:#92acac')
  for (const s of sides) k.box(s * 0.515, 1.102, 0.046, 0.028, 2.124, 0.021, light)
}

function styling(k: Kit, tint: Palette) {
  k.box(0, 0.016, 0, 4.532, 0.032, 2.461, '#cfb69c')
  k.box(0, 0.098, -0.764, 4.412, 0.132, 0.73, oak)
  k.at(0, 0.164, -0.764, 0, () => mirror(k))
  for (const s of sides) {
    k.at(s * 1.365, 0.164, -0.764, 0, () => rail(k, 1.393, 1.794, tint, 2 + s))
    k.at(s * 1.196, 0.032, 0.372, -s * 0.761, () => {
      // Upholstered tub chairs with a curved, rising back and brass foot.
      k.cyl(0, 0.091, 0, 0.32, 0.345, 0.182, brass, 10)
      k.cyl(0, 0.307, 0, 0.403, 0.387, 0.25, tint(0), 10)
      const rim = (i: number, top: boolean): Point => {
        const a = (Math.PI * i) / 8
        const r = top ? 0.425 : 0.379
        return [r * Math.sin(a), top ? 0.678 + 0.23 * Math.cos(a) : 0.156, -r * Math.cos(a)]
      }
      for (let i = -4; i < 4; i++) {
        k.tri(rim(i, false), rim(i + 1, false), rim(i, true), tint(0))
        k.tri(rim(i, true), rim(i + 1, false), rim(i + 1, true), tint(0))
      }
    })
  }
  k.cyl(0, 0.063, 0.447, 0.269, 0.269, 0.062, brass, 10)
  k.cyl(0, 0.288, 0.447, 0.036, 0.036, 0.417, brass, 6)
  k.cyl(0, 0.521, 0.447, 0.391, 0.391, 0.059, ivory, 12)
  k.at(0, 0.55, 0.447, 0.34, () => bag(k, tint(3), false))
}

// The layout selects a department by the remainder, then changes palette
// on the next pass rather than repeating identical islands along an aisle.
export function fashion(k: Kit, kind: number) {
  const paint = [handbags, looks, clothes, watches, styling]
  paint[kind % paint.length](k, palette(kind))
}

export function fashionWall(k: Kit, kind: number) {
  const section = kind % 5
  const tint = palette(kind)
  // Teal backing and warm top light in the old Cambridge fashion niche.
  // https://www.retail-week.com/health-and-beauty/watch-inside-john-lewis-new-beauty-studio-concept/7030557.article
  k.box(0, 1.49, -0.332, 5.568, 2.98, 0.063, section === 1 ? '#217977' : '#dfc9ad')
  k.box(0, 0.169, 0, 5.584, 0.338, 0.718, ivory)
  k.box(0, 2.787, 0, 5.584, 0.393, 0.723, ivory)
  k.box(0, 2.568, 0.241, 5.433, 0.046, 0.065, light)
  const names = ['Handbags', 'Womenswear', 'Dresses', 'Watches', 'Personal Styling']
  k.sign(0, 2.787, 0.369, 2.82, 0.312, names[section], 'transparent', ink, 0, {
    font: 'Arial,sans-serif',
    weight: 500,
    tracking: 0.063,
    border: false,
  })
  for (const s of sides) k.box(s * 2.741, 1.477, 0, 0.078, 2.317, 0.683, oak)
  if (section === 0 || section === 3) {
    const bags = section === 0
    const rows = bags ? 3 : 2
    for (let j = 0; j < rows; j++) {
      const y = 0.385 + 0.666 * j
      k.box(0, y, 0.042, 5.404, 0.049, 0.605, oak)
      k.box(0, y - 0.031, 0.272, 5.371, 0.019, 0.054, light)
      if (bags) {
        for (let i = -3; i <= 3; i++)
          k.at(i * 0.771, y + 0.0245, 0.063, 0.094 * i, () => bag(k, tint(3 + i + j), (i + j) % 2 === 0))
      } else k.at(0, y + 0.0245, 0.063, 0, () => watchRow(k, 8, tint))
    }
    if (!bags) {
      for (const s of sides) {
        k.box(s * 1.337, 1.946, -0.235, 2.602, 1.034, 0.105, tint(s + 1))
        k.at(s * 1.337, 1.946, -0.157, 0, () => watch(k, 0.246, ink, brass))
      }
    }
  } else if (section === 2) {
    k.at(0, 0.332, 0.015, 0, () => rail(k, 5.239, 1.934, tint, 1))
    for (let i = -3; i <= 3; i++) k.at(i * 0.736, 0.338, 0, 0, () => knits(k, tint(i + 5), 4))
  } else {
    if (section === 4) k.at(0, 0.338, -0.165, 0, () => mirror(k))
    else k.at(0, 0.338, -0.232, 0, () => mannequin(k, 0, tint(2), true, 0))
    for (const s of sides) k.at(s * 1.647, 0.338, 0.037, 0, () => rail(k, 1.811, 1.926, tint, s + 2))
  }
}
