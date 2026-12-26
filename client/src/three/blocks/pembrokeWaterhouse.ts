import type { Kit } from '../kit'
import { arch, panel, rakes, roundel } from './pembrokeCourts'

export const brick = 'brick:#c38a70'
export const stone = 'portland:#dbc49e'
export const worn = 'portland:#ae997c'
export const sill = 'portland:#e4d1b1'
export const slate = 'slate:#86928e'
export const iron = 'metal:#423e39'

// The larger lights on the library have two transoms and fine lead. The
// Red Buildings have black joinery under labels and elliptical hood moulds.
export function mullions(
  k: Kit,
  x: number,
  bottom: number,
  top: number,
  width: number,
  count: number,
  head: 'round' | 'square' | 'label',
  bars: number[],
  library = false
) {
  const h = top - bottom
  const glass = library ? 'leaded:#5d676c' : bottom > 4 ? 'glass:#595e5f' : 'glass:#403e3a'
  const joinery = library ? stone : 'enamel:#544638'
  k.box(x, (top + bottom) / 2, 0.049, width + 0.4, h + 0.29, 0.124, stone)
  panel(k, x, (bottom + top) / 2, 0.119, width + 0.11, h + 0.07, '#514435')
  panel(k, x, (bottom + top) / 2 - 0.084, 0.128, width, h - 0.168, glass)
  if (head === 'round') {
    arch(k, x, top, 0.072, width + 0.64, 0.71, worn)
    arch(k, x, top, 0.096, width + 0.53, 0.64, sill)
    arch(k, x, top, 0.116, width + 0.14, 0.49, '#514435')
    arch(k, x, top, 0.128, width, 0.4, glass)
    panel(k, x, top - 0.09, 0.13, width, 0.19, glass)
  } else {
    for (let i = 0; i < count; i++)
      arch(k, x + width * ((i + 0.5) / count - 0.5), top - 0.17, 0.129, width / count, 0.17, glass, 5)
  }
  if (head === 'label') {
    k.box(x, top + 0.15, 0.135, width + 0.61, 0.082, 0.115, sill)
    for (const s of [-1, 1]) k.box(x + s * (width / 2 + 0.256), top - 0.03, 0.128, 0.088, 0.39, 0.11, worn)
  }
  for (let j = 1; j < count; j++) {
    const extra = head === 'round' ? 0.44 : 0
    k.box(x + width * (j / count - 0.5), bottom + (h + extra) / 2, 0.157, 0.104, h + extra, 0.105, stone)
  }
  for (const h of bars) {
    k.box(x, h, 0.154, width + 0.04, library ? 0.105 : 0.082, 0.085, joinery)
  }
  k.box(x, bottom - 0.088, 0.112, width + 0.52, 0.146, 0.221, sill)
}

// Open diagonal fret between gables. Each cross is a pair of thin ribbons.
export function fret(k: Kit, left: number, right: number, y: number, z = 0.112) {
  const w = right - left
  if (w < 0.14) return
  const x = (right + left) / 2
  k.box(x, y + 0.262, z, w, 0.091, 0.206, sill)
  k.box(x, y - 0.243, z, w, 0.087, 0.201, worn)
  const n = Math.max(1, Math.round(w / 0.52))
  for (let i = 0; i < n; i++) {
    const l = left + (i * w) / n,
      r = left + ((i + 1) * w) / n
    for (const s of [-1, 1]) {
      const a = y + s * 0.209,
        b = y - s * 0.209
      k.tri([l, a - 0.051, z], [r, b - 0.051, z], [r, b + 0.051, z], stone)
      k.tri([l, a - 0.051, z], [r, b + 0.051, z], [l, a + 0.051, z], stone)
    }
  }
}

export function gablet(k: Kit, x: number, base: number, w: number, rise: number, rose: boolean) {
  const depth = 2.18
  k.tri([x - w / 2, base, 0.07], [x + w / 2, base, 0.07], [x, base + rise, 0.07], rose ? stone : brick)
  rakes(k, x, base, w, rise, depth, -depth / 2 + 0.065, 0.13, slate)
  rakes(k, x, base, w, rise, 0.225, 0.153, 0.136, sill)
  if (rose) {
    const y = base + rise * 0.352,
      r = Math.min(w * 0.153, rise * 0.238)
    roundel(k, x, y, 0.121, r, worn)
    roundel(k, x, y, 0.142, r * 0.73, iron)
    roundel(k, x, y, 0.163, r * 0.33, stone)
  } else {
    panel(k, x, base + rise * 0.25, 0.081, w * 0.72, 0.136, stone)
    panel(k, x, base + rise * 0.57, 0.082, w * 0.395, 0.154, stone)
  }
  k.box(x, base + rise + 0.102, 0.128, 0.151, 0.297, 0.166, sill)
  k.ball(x, base + rise + 0.29, 0.128, 0.128, 0.148, 0.128, worn)
}

// The porch on the clock tower and the three stair doors opposite it.
export function oak(k: Kit, x: number, w: number, top: number) {
  const brown = '#594132'
  k.box(x, top / 2, 0.063, w + 0.51, top, 0.134, stone)
  arch(k, x, top, 0.126, w + 0.51, 0.62, stone)
  panel(k, x, top / 2, 0.142, w + 0.17, top, '#262221')
  arch(k, x, top, 0.143, w + 0.17, 0.459, '#262221')
  panel(k, x, top / 2, 0.153, w, top, brown)
  arch(k, x, top, 0.153, w, 0.358, brown)
  for (const s of [-1, 1]) {
    const u = x + s * w * 0.247
    for (const y of [0.58, 1.59]) {
      panel(k, u, y, 0.165, w * 0.38, 0.815, '#382c25')
      panel(k, u, y, 0.175, w * 0.31, 0.703, '#503b2e')
    }
  }
  k.box(x, top / 2, 0.187, 0.045, top + 0.183, 0.048, '#392a23')
  k.ball(x + 0.127, 1.028, 0.218, 0.048, 0.049, 0.036, 'metal:#b9985a')
  k.box(x, 0.045, 0.121, w + 0.416, 0.09, 0.257, worn)
}

export function drain(k: Kit, x: number, h: number) {
  k.cyl(x, h / 2, 0.173, 0.051, 0.051, h, iron, 8)
  k.box(x, h - 0.114, 0.146, 0.23, 0.275, 0.196, iron)
  k.box(x, h - 0.014, 0.14, 0.284, 0.06, 0.24, iron)
}
