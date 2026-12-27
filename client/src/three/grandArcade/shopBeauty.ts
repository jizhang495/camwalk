import type { Kit } from '../kit'
import type { ShopFixture } from './retailLayout'
import type { Shop } from './retailTypes'
import { shopTill } from './shopTill'

type Point = [number, number, number]
type Finish = [body: string, inset: string, edge: string, stock: string[]]
const sides = [-1, 1]
const ink = '#211f25'
const pearl = '#fff7ea'
const light = '!#fff4d9'
const gilt = 'metal:#e9bc73'
const silver = 'metal:#c1cccf'
const glass = 'plateGlass:#cedfe1'
const gems = ['#3d6d84', '#7ebfb9', '#842f4a', '#38455f', '#ddb69c']
const polish = ['#842648', '#ce425d', '#ef837a', '#ebbaa3', '#b68084', '#713558']
const powders = ['#6a3835', '#8b5249', '#ae6a55', '#d09473', '#e6af93', '#facdb3', '#f4dbbd']
const liner = ['#1e1e24', '#3e3641', '#716c74', '#908392', '#705461', '#b8a195']
const fragrance = ['#b37d57', '#dcac6c', '#a94958', '#facdc8', '#77a6b7', '#474253']
const skincare = ['#95aeab', '#f2ead6', '#c1b5a9', '#a9bccc', '#c8977c']

// Estimated joinery, continuing the finishes of the Cambridge shopfronts.
// https://www.grandarcade.co.uk/stores/swarovski-cambridge/
// https://www.grandarcade.co.uk/stores/tag-heuer-boutique/
// https://www.grandarcade.co.uk/stores/townhouse/
// https://kiko-stores.kikocosmetics.com/en-gb/united-kingdom/cambridge
const finishes: Record<string, Finish> = {
  'hall-pandora': ['#f9eae5', '#9b4f62', gilt, gems],
  'mall-swarovski': ['#f8c0bc', '#c77c83', '#ffe1c9', gems],
  'mall-tag': ['#332f30', '#701e2a', silver, gems],
  'mall-beaverbrooks': [pearl, '#1c3046', silver, gems],
  'court-fraser': ['#eedbc2', '#244f53', gilt, gems],
  'yard-ernest': ['#ddc7ae', '#554842', gilt, gems],
  'yard-sabo': [ink, '#51494b', silver, gems],
  'branch-hinds': ['#aa7758', '#652633', gilt, gems],
  'branch-samuel': [pearl, '#ae3238', '#be976b', gems],
  'hall-kiko': ['#f3eff6', '#8f7aaf', silver, polish],
  'hall-rituals': ['#86573f', '#312b2a', gilt, ['#335b52', '#c0895e', '#903931', '#e6ddcd', '#655070']],
  'upper-townhouse': ['#e5c9b0', '#af8371', gilt, polish],
  'upper-elem': ['#29423e', '#152b29', silver, skincare],
  'upper-face': ['#c7a790', ink, ink, ['#b6aba4', '#d7b587', '#524d4f', '#ede8d9']],
  'upper-clinic': ['#eeeae5', '#343748', silver, skincare],
  'branch-lush': ['#825537', ink, '#c79564', ['#d95f9d', '#8fb649', '#ffbe36', '#5dbdcb', '#ba87de']],
  'branch-perfume': ['#efd7d7', '#35272b', ink, fragrance],
}

function quad(k: Kit, a: Point, b: Point, c: Point, d: Point, tint: string, shade = 1) {
  k.tri(a, b, c, tint, undefined, [shade, shade, 1])
  k.tri(a, c, d, tint, undefined, [shade, 1, 1])
}

function panel(k: Kit, x: number, y: number, z: number, w: number, h: number, tint: string, shade = 1) {
  const l = x - w / 2,
    r = x + w / 2,
    b = y - h / 2,
    t = y + h / 2
  quad(k, [l, b, z], [r, b, z], [r, t, z], [l, t, z], tint, shade)
}

// Both the pendant drops and the larger cut stones on the lightboxes
// share this pattern. Two crowns of facets meet at the girdle.
function jewel(k: Kit, x: number, y: number, z: number, r: number, tint: string) {
  const p = (u: number, v: number): Point => [x + u * r, y + v * r, z]
  for (const s of sides) {
    const a = p(s, 0.18),
      b = p(s * 0.46, 0.18),
      c = p(0, -0.93),
      d = p(s * 0.67, 0.6)
    k.tri(c, a, b, tint, undefined, [0.32, 0.97, 1.75])
    k.tri(d, b, a, s < 0 ? pearl : tint)
    k.tri(d, p(0, 0.6), b, tint, undefined, [1.55, 0.9, 0.42])
    k.tri(b, p(0, 0.6), p(0, 0.18), s < 0 ? tint : light)
  }
  k.tri(p(0, -0.93), p(0.46, 0.18), p(-0.46, 0.18), tint, undefined, [1.63, 0.81, 0.37])
}

// Velvet shoulders taper into the foot. The chain follows the bust and
// meets just above the coloured stone, without separate links.
function necklace(k: Kit, x: number, y: number, z: number, h: number, velvet: string, stone: string) {
  const p = (u: number, v: number, t = 0.16): Point => [x + h * u, y + h * v, z + h * t]
  const profile = [
    [0, 0.24],
    [0.68, 0.45],
    [0.84, 0.209],
    [1, 0.192],
  ]
  for (let i = 1; i < profile.length; i++) {
    const [b, r] = profile[i - 1],
      [t, q] = profile[i]
    for (const s of sides) {
      quad(k, p(s * r, b), p(s * r, b, -0.16), p(s * q, t, -0.16), p(s * q, t), velvet)
      quad(k, p(-r, b, s * 0.16), p(r, b, s * 0.16), p(q, t, s * 0.16), p(-q, t, s * 0.16), velvet, 0.64)
    }
  }
  quad(k, p(-0.192, 1), p(0.192, 1), p(0.192, 1, -0.16), p(-0.192, 1, -0.16), velvet)
  for (const s of sides) {
    const a = p(s * 0.247, 0.813, 0.175),
      b = p(s * 0.123, 0.481, 0.175)
    const c = p(s * 0.103, 0.481, 0.175)
    quad(k, a, b, c, p(s * 0.22, 0.83, 0.175), gilt)
    quad(k, b, p(0, 0.373, 0.175), p(0, 0.407, 0.175), c, gilt)
  }
  jewel(k, x, y + h * 0.327, z + h * 0.19, h * 0.108, stone)
}

function watch(k: Kit, x: number, y: number, z: number, h: number, tint: string, metal: string) {
  k.box(x, y, z - h * 0.128, h * 0.266, h, h * 0.25, metal)
  panel(k, x, y, z, h * 0.154, h * 0.996, ink)
  for (let j = 0; j <= 1; j++) {
    const rim = (i: number): Point => {
      const a = (i * Math.PI) / 6,
        r = h * (j ? 0.214 : 0.25)
      return [x + r * Math.cos(a), y + r * Math.sin(a), z + 0.004 * j + 0.003]
    }
    for (let i = 1; i < 11; i++) k.tri(rim(0), rim(i), rim(i + 1), j ? tint : metal)
  }
  for (const s of sides) {
    const r = s < 0 ? 0.104 : 0.157
    const p = (u: number, v: number): Point => [x + h * s * u, y + h * v, z + 0.011]
    quad(k, p(0, -0.017), p(r, r * 0.67 - 0.012), p(r, r * 0.67 + 0.012), p(0, 0.017), light)
  }
  if (h > 0.8) {
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6
      const p = (r: number, w: number): Point => [
        x + h * (r * Math.cos(a) - w * Math.sin(a)),
        y + h * (r * Math.sin(a) + w * Math.cos(a)),
        z + 0.009,
      ]
      const t = i % 3 ? 0.003 : 0.008
      quad(k, p(0.179, -t), p(0.203, -t), p(0.203, t), p(0.179, t), pearl)
    }
    k.tri(
      [x - 0.017, y + 0.019, z + 0.014],
      [x - 0.006, y + 0.023, z + 0.014],
      [x + 0.082, y - 0.202, z + 0.014],
      '#f6503b'
    )
  }
}

function gift(k: Kit, x: number, y: number, z: number, w: number, tint: string) {
  k.box(x, y + w * 0.269, z, w, w * 0.538, w * 0.8, tint)
  panel(k, x, y + 0.264 * w, z + w * 0.4 + 0.002, w * 0.142, w * 0.528, gilt)
  panel(k, x, y + 0.382 * w, z + w * 0.4 + 0.004, w, w * 0.037, pearl)
  const p = (u: number, v: number): Point => [x + w * u, y + w * 0.538 + 0.002, z + w * v]
  quad(k, p(-0.071, 0.4), p(0.071, 0.4), p(0.071, -0.4), p(-0.071, -0.4), gilt)
}

function timepieces(id: string, i: number) {
  return (
    id === 'mall-tag' ||
    (i % 2 === 0 &&
      ['court-fraser', 'yard-ernest', 'branch-hinds', 'mall-beaverbrooks', 'branch-samuel'].includes(id))
  )
}

// The same small displays sit on the risers in the walls and back to
// back in the low cases. The latter must also read well from above.
function jewellery(k: Kit, id: string, span: number, y: number, z: number, h: number, i: number) {
  const [, inset, edge] = finishes[id]
  const tint = gems[i % gems.length],
    velvet = i % 2 ? ink : inset
  const w = Math.min(h * 0.62, span * 0.212)
  if (timepieces(id, i)) {
    watch(k, 0, y + h * 0.5, z + h * 0.1, h, tint, edge)
  } else necklace(k, 0, y, z, h, velvet, i % 2 ? tint : '#9adcea')
  for (const s of sides) {
    const x = s * span * 0.325
    gift(k, x, y, z, w, s < 0 ? inset : velvet)
    if (h <= 0.3) continue
    const top = y + w * 0.538
    if (s < 0 && i % 3 && id !== 'mall-tag') {
      // Hanging pair of earrings above a small ribboned box.
      panel(k, x, top + 0.098, z, 0.013, 0.196, edge)
      panel(k, x, top + 0.192, z + 0.002, 0.172, 0.013, edge)
      for (const sign of sides) {
        const u = x + sign * 0.063
        panel(k, u, top + 0.166, z + 0.004, 0.008, 0.059, gilt)
        jewel(k, u, top + 0.117, z + 0.006, 0.034, tint)
      }
    } else gift(k, x + 0.038 * s, top, z, w * 0.587, s > 0 ? inset : ink)
  }
}

function bottle(k: Kit, id: string, x: number, y: number, z: number, h: number, i: number) {
  const [, inset, edge, colours] = finishes[id]
  const polish = id === 'upper-townhouse'
  const pump = id === 'upper-elem' || id === 'upper-face' || id === 'upper-clinic'
  const r = h * (polish ? 0.524 : pump ? 0.312 : 0.642)
  const t = h * (polish ? 0.43 : pump ? 0.793 : 0.71)
  const cap = polish ? ink : pump ? inset : edge
  k.box(x, y + t / 2, z, r, t, r * 0.684, colours[i % colours.length])
  k.box(x, y + (h + t) / 2, z, r * (polish ? 0.62 : pump ? 0.43 : 0.52), h - t, r * 0.38, cap)
  panel(k, x, y + t * 0.51, z + r * 0.342 + 0.002, r * 0.66, t * 0.4, pearl)
  if (pump) panel(k, x + r * 0.274, y + h - 0.008, z + r * 0.19 + 0.002, r * 0.923, 0.014, cap)
}

// A single solid strip for the refills. The paper sleeves and labels
// share one pair of triangles each, even on the longest walls.
function cartons(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  colours: string[],
  row: number
) {
  const n = Math.ceil(w / 0.142),
    step = w / n
  k.box(x, y + h / 2, z, w, h, 0.134, ink)
  for (let i = 0; i < n; i++) {
    const u = x + (i - (n - 1) / 2) * step
    const tint = colours[(row + Math.floor(i / 2)) % colours.length]
    panel(k, u, y + h / 2, z + 0.069, step * 0.955, h, tint, 0.53)
    panel(k, u, y + h * 0.57, z + 0.072, step * 0.61, h * 0.3, pearl)
  }
}

// Cambridge's bath-bomb stacks, chalk cards and low timber bins.
// https://www.lush.com/uk/en/shops/lush-cambridge?id=UK030
// https://pbs.twimg.com/media/DLtVEQoW0AUQDOy.jpg
function bathBomb(k: Kit, x: number, y: number, r: number, tint: string) {
  const p = (a: number, b: number, c: number): Point => [
    x + a * r,
    y + (b * 0.9 - c * 0.436) * r,
    0.021 + (b * 0.436 + c * 0.9) * r,
  ]
  const ring = (i: number, s: number): Point => {
    const a = ((i * 2 + (s > 0 ? 1 : 0)) * Math.PI) / 5
    return p(0.895 * Math.sin(a), 0.447 * s, 0.895 * Math.cos(a))
  }
  for (let j = 0; j < 5; j++) {
    const a = ring(j, -1),
      b = ring(j + 1, -1),
      c = ring(j, 1),
      d = ring(j + 1, 1)
    k.tri(p(0, -1, 0), b, a, tint, undefined, [0.192, 0.57, 0.57])
    k.tri(a, b, c, tint, undefined, [0.57, 0.57, 1.14])
    k.tri(c, b, d, tint, undefined, [1.14, 0.57, 1.14])
    k.tri(c, d, p(0, 1, 0), tint, undefined, [1.14, 1.14, 1.63])
  }
}

function blackPot(k: Kit, x: number, y: number, r: number) {
  k.cyl(x, y + r * 0.743, 0, r, 0.793 * r, 1.486 * r, ink, 6)
  panel(k, x, y + r * 1.312, r + 0.002, r * 1.658, r * 0.084, '#786e70')
  panel(k, x, y + r * 0.775, r + 0.004, r * 1.011, r * 0.348, pearl)
  panel(k, x, y + r * 0.38, r + 0.004, r * 0.782, r * 0.106, pearl)
}

function lushTray(k: Kit, w: number, y: number, i: number) {
  const [body, , edge, colours] = finishes['branch-lush']
  const t = y + 0.058
  k.box(0, y + 0.029, 0, w, 0.058, 0.296, body)
  panel(k, 0, y + 0.049, 0.151, w, 0.012, edge)
  if (i % 3 === 0) {
    for (let j = -2; j <= 2; j++) blackPot(k, j * w * 0.178, t, j === 0 ? 0.109 : 0.089)
  } else if (i % 3 === 1) {
    const r = 0.094
    for (const s of sides) {
      const x = s * w * 0.239,
        tint = colours[(i + s) % colours.length]
      for (const j of sides) bathBomb(k, x + j * r * 0.846, t + r * 0.9, r, tint)
      bathBomb(k, x, t + 2.342 * r, r, tint)
    }
  } else {
    // Angled cuts through a loaf of two-colour soap.
    for (let j = 0; j < 7; j++) {
      const x = (j - 3) * w * 0.137,
        h = 0.172 + 0.022 * ((i + j) % 4)
      const tint = colours[(i + Math.floor(j / 3)) % colours.length]
      const p = (s: number, d: number, v: number): Point => [
        x + s * w * 0.059,
        t + v * (h - d * 0.037 + s * 0.015),
        0.124 * d,
      ]
      for (const s of sides) quad(k, p(s, 1, 0), p(s, -1, 0), p(s, -1, 1), p(s, 1, 1), tint, 0.412)
      quad(k, p(-1, 1, 0), p(1, 1, 0), p(1, 1, 1), p(-1, 1, 1), tint, 0.64)
      quad(k, p(-1, 1, 1), p(1, 1, 1), p(1, -1, 1), p(-1, -1, 1), tint, 1.45)
      panel(k, x, t + 0.061, 0.126, w * 0.117, 0.021, '#fbe4b4')
    }
  }
  for (const s of sides) {
    const x = s * w * 0.264
    panel(k, x, t + 0.002, 0.157, 0.202, 0.125, ink)
    panel(k, x, t + 0.028, 0.16, s < 0 ? 0.132 : 0.105, 0.019, pearl)
    panel(k, x, t - 0.013, 0.16, 0.085, 0.009, pearl)
    panel(k, x, t - 0.029, 0.16, 0.069, 0.006, pearl)
  }
}

function lushPoster(k: Kit, side: number) {
  const [body, , edge, colours] = finishes['branch-lush']
  const title = side === 1 ? 'BATH BOMBS' : side === -1 ? 'SKINCARE' : 'FRESH SOAP'
  panel(k, 0, 1.376, -0.137, 0.983, 1.29, edge)
  panel(k, 0, 1.376, -0.131, 0.952, 1.257, ink)
  k.sign(0, 1.812, -0.126, 0.855, 0.158, title, 'transparent', pearl, 0, {
    font: 'Arial,sans-serif',
    weight: 900,
  })
  for (const s of sides) {
    const x = s * 0.383
    quad(k, [x, 1.641, -0.125], [0, 1.677, -0.125], [0, 1.685, -0.125], [x, 1.659, -0.125], pearl)
  }
  k.box(0, 0.744, 0, 0.918, 0.208, 0.247, body)
  for (let j = 0; j < 3; j++) {
    panel(k, 0, 0.668 + j * 0.071, 0.126, 0.912, 0.011, edge)
    const r = 0.146
    for (let b = 0; b < 3 - j; b++) {
      const x = (b - 1 + j * 0.5) * r * 2
      if (side === 1) bathBomb(k, x * 0.846, 0.848 + 0.9 * r + j * r * 1.442, r, colours[3 - j])
      else if (side === -1) blackPot(k, x, 0.848 + j * r * 1.486, r)
      else {
        k.box(x, 0.951 + j * 0.206, 0, 0.28, 0.206, 0.212, colours[j])
        panel(k, x, 0.94 + j * 0.206, 0.108, 0.28, 0.041, pearl)
      }
    }
  }
}

function beautyShelf(k: Kit, id: string, span: number, y: number, i: number) {
  const [, , edge, colours] = finishes[id]
  if (id === 'hall-kiko') {
    // In the Cambridge branch the raked powder palettes sit alongside
    // much taller testers and upright tubes with metallic collars.
    const w = span * 0.932
    if (i % 4 === 0) {
      k.box(0, y + 0.029, 0, w, 0.058, 0.267, ink)
      for (let j = 0; j < 8; j++) {
        const x = (j - 3.5) * 0.116 * w
        k.box(x, y + 0.124, 0, 0.077, 0.132, 0.079, ink)
        panel(k, x, y + 0.173, 0.042, 0.076, 0.034, silver)
        const p = (a: number, h: number): Point => [x + a * 0.026, y + h, 0.023]
        quad(k, p(-1, 0.19), p(1, 0.19), p(1, 0.274), p(-1, 0.245), colours[(i + j) % colours.length], 0.48)
      }
      return
    }
    if (i % 4 === 1) {
      k.box(0, y + 0.032, 0, w, 0.064, 0.276, '#eadfec')
      for (let j = -2; j <= 2; j++) bottle(k, id, j * 0.188 * w, y + 0.064, 0.012, j % 2 ? 0.156 : 0.217, i + j)
      return
    }
    const palette = i % 4 === 2 ? powders : i % 3 ? colours : liner
    const slope = (u: number, t: number, lift = 0): Point => [
      u * w,
      y + 0.035 + t * 0.197 + lift,
      0.149 - t * 0.214,
    ]
    panel(k, 0, y + 0.116, -0.065, w * 1.04, 0.232, ink)
    for (const s of sides) {
      const u = s * 0.52
      quad(k, slope(u, 0, -0.035), slope(u, 0), slope(u, 1), slope(u, 1, -0.232), ink)
    }
    quad(k, slope(-0.52, 0), slope(0.52, 0), slope(0.52, 1), slope(-0.52, 1), ink)
    for (let j = 0; j < 10; j++) {
      const l = (j - 4.91) * 0.1,
        r = l + 0.082
      for (let row = 0; row < 2; row++) {
        const a = row * 0.47 + 0.062,
          b = a + 0.382
        quad(
          k,
          slope(l, a, 0.004),
          slope(r, a, 0.004),
          slope(r, b, 0.004),
          slope(l, b, 0.004),
          palette[(row + j) % palette.length]
        )
      }
    }
    panel(k, 0, y + 0.018, 0.149, w * 1.04, 0.036, edge)
  } else if (id === 'upper-townhouse') {
    for (let j = -2; j <= 2; j++) bottle(k, id, j * span * 0.137, y, 0.035, 0.133, i + j + 3)
  } else if (id === 'branch-lush') {
    lushTray(k, span, y, i)
  } else {
    cartons(k, 0, y, -0.077, span * 0.923, 0.213 + (i % 2) * 0.059, colours, i)
    for (const s of sides) bottle(k, id, s * span * 0.216, y, 0.082, 0.179 + (s + 1) * 0.019, i + s + 1)
  }
}

// A shallow ceramic basin, with the rolled rim and inside picked out by
// the strip lights. Room for a pump bottle at either end of the vanity.
function basin(k: Kit) {
  const round = (i: number, r: number, h: number): Point => {
    const a = (i * Math.PI) / 6
    return [Math.sin(a) * r, 0.9 + h, 0.032 + Math.cos(a) * r * 0.65]
  }
  for (let i = 0; i < 12; i++) {
    const p = round(i, 0.198, 0.107),
      q = round(i + 1, 0.198, 0.107)
    quad(k, round(i, 0.14, 0), round(i + 1, 0.14, 0), q, p, pearl, 0.53)
    quad(k, p, q, round(i + 1, 0.171, 0.107), round(i, 0.171, 0.107), pearl)
    k.tri(
      round(i, 0.171, 0.107),
      round(i + 1, 0.171, 0.107),
      round(0, 0, 0.017),
      '#ced7d7',
      undefined,
      [1, 1, 0.264]
    )
  }
  k.box(0, 1.006, -0.109, 0.029, 0.213, 0.028, silver)
  k.box(0, 1.112, -0.057, 0.029, 0.023, 0.128, silver)
}

function mirror(k: Kit, w: number, id: string) {
  const [, inset, edge] = finishes[id]
  const m = Math.min(w * 0.811, 1.156)
  panel(k, 0, 1.463, -0.13, m, 1.129, edge)
  panel(k, 0, 1.463, -0.126, m - 0.031, 1.096, light)
  panel(k, 0, 1.463, -0.122, m - 0.091, 1.036, '#c1d1d5', 0.216)
  const sheen = (x: number, dy: number): Point => [x * m, 1.389 + x * 0.739 + dy, -0.118]
  for (const h of [0, 0.166])
    quad(
      k,
      sheen(-0.409, h),
      sheen(0.409, h),
      sheen(0.409, h + 0.081),
      sheen(-0.409, h + 0.081),
      '#cedbda',
      0.647
    )
  k.box(0, 0.876, 0, m, 0.047, 0.36, inset)
  for (const s of sides) bottle(k, id, s * m * 0.299, 0.9, 0.027, 0.234, s + 2)
  if (id === 'upper-elem' || id === 'upper-clinic') basin(k)
}

function campaign(k: Kit, id: string, w: number, jewels: boolean, i: number, side: number) {
  const [body, inset, edge, colours] = finishes[id]
  if (id === 'branch-lush') return lushPoster(k, side)
  if (id === 'hall-kiko' && side) return mirror(k, w, id)
  if (id.startsWith('upper-') && id !== 'upper-townhouse') return mirror(k, w, id)
  const r = Math.min(w * 0.454, 0.607)
  const tint = colours[i % colours.length]
  panel(k, 0, 1.377, -0.144, r * 2, 1.276, edge)
  panel(k, 0, 1.377, -0.139, 2 * r - 0.041, 1.234, inset, 0.262)
  for (const s of sides)
    for (let j = 0; j < 6; j++) {
      const p: Point = [s * r * 0.953, 0.781 + j * 0.206, -0.135]
      k.tri([0, 1.314, -0.135], p, [p[0], p[1] + 0.148, p[2]], body, undefined, [1.216, 0.19, 0.27])
    }
  if (jewels) {
    if (timepieces(id, i)) watch(k, 0, 1.38, 0.129, 1.184, tint, edge)
    else if (side) {
      const metal = id === 'yard-sabo' ? silver : gilt
      for (const s of sides) {
        const p = (u: number, v: number): Point => [u * s * r, v, -0.129]
        quad(k, p(0.81, 1.99), p(0.036, 1.359), p(0, 1.389), p(0.759, 1.99), metal)
      }
      jewel(k, 0, 1.249, -0.124, r * 0.472, side < 0 ? '#86d8d6' : '#ffc6c4')
    } else jewel(k, 0, 1.454, -0.129, r * 0.78, id === 'mall-swarovski' ? '#f7c0d3' : '#bce9f5')
  } else if (id === 'hall-kiko') {
    k.box(0, 0.765, 0, 0.586, 0.251, 0.256, body)
    k.box(0, 1.111, 0.008, 0.343, 0.441, 0.143, ink)
    k.box(0, 1.418, 0.008, 0.268, 0.175, 0.121, gilt)
    panel(k, 0, 1.638, 0.028, 0.212, 0.268, tint, 0.524)
    k.tri([-0.106, 1.772, 0.028], [0.106, 1.772, 0.028], [0.106, 1.918, 0.028], tint)
    panel(k, -0.064, 1.641, 0.032, 0.012, 0.247, pearl, 0.227)
  } else if (id === 'hall-rituals') {
    // Reed diffusers on brass stands against the dark walnut backing.
    for (let j = -1; j <= 1; j++) {
      const x = j * 0.304
      const y = j ? 0.861 : 1.142
      k.box(x, (y + 0.64) / 2, 0, 0.282, y - 0.64, 0.27, edge)
      k.cyl(x, y + 0.14, 0, 0.096, 0.123, 0.28, colours[(i + j) % colours.length], 8)
      k.box(x, y + 0.301, 0, 0.097, 0.053, 0.103, ink)
      panel(k, x, y + 0.138, 0.118, 0.123, 0.087, pearl)
      for (let b = -3; b <= 3; b++) {
        const u = x + b * 0.05
        k.tri(
          [x, y + 0.321, 0],
          [u + 0.013, y + 0.766 - Math.abs(b) * 0.021, 0.001],
          [u, y + 0.769 - Math.abs(b) * 0.021, 0.001],
          '#c19360'
        )
      }
    }
  } else {
    const cap = id === 'upper-townhouse' ? ink : gilt
    panel(k, 0, 1.255, -0.126, r * 1.116, 0.541, tint, 0.26)
    panel(k, 0, 1.244, -0.121, r * 0.734, 0.259, pearl)
    panel(k, 0, 1.247, -0.116, r * 0.48, 0.047, inset)
    panel(k, 0, 1.688, -0.123, r * 0.589, 0.327, cap, 0.379)
    panel(k, -0.458 * r, 1.235, -0.121, 0.022, 0.448, light, 0.315)
  }
}

function cabinet(k: Kit, f: ShopFixture, finish: Finish, y: number) {
  const [body, inset, edge] = finish
  const w = f.width,
    d = f.depth
  k.box(0, 0.043, 0, w - 0.104, 0.086, d - 0.106, inset)
  k.box(0, y / 2 + 0.012, 0, w - 0.042, y - 0.148, d - 0.041, body)
  k.box(0, y - 0.031, 0, w - 0.008, 0.062, d - 0.008, edge)
  panel(k, 0, y - 0.034, d / 2 - 0.002, w - 0.096, 0.015, light)
}

function wall(k: Kit, id: string, f: ShopFixture, jewels: boolean, i: number) {
  const [body, inset, edge] = finishes[id]
  const w = f.width
  const n = w > 9 ? 7 : w > 5.9 ? 5 : 3
  const bay = (w - 0.084) / n
  const h = f.height - 0.008
  cabinet(k, f, finishes[id], 0.64)
  if (id === 'hall-kiko') {
    k.box(0, 0.061, 0.176, w - 0.11, 0.049, 0.036, '!#edeeff')
    panel(k, 0, h - 0.012, 0.213, w - 0.041, 0.017, '!#edeeff')
  }
  k.box(0, (h + 0.64) / 2, -0.184, w - 0.028, h - 0.64, 0.051, body)
  k.box(0, h - 0.051, 0, w - 0.017, 0.102, 0.421, inset)
  panel(k, 0, h - 0.083, 0.213, w - 0.071, 0.016, light)
  for (let j = 0; j <= n; j++) {
    const x = (j - n / 2) * bay
    k.box(x, (h + 0.538) / 2, 0.016, 0.066, h - 0.742, 0.354, body)
    panel(k, x, 1.363, 0.195, 0.014, 1.4, edge)
    if (j > 0 && j < n) panel(k, x, 0.331, 0.198, 0.008, 0.491, inset)
  }
  for (let j = 0; j < n; j++)
    k.at((j - (n - 1) / 2) * bay, 0, 0, 0, () => {
      const w = bay - 0.074
      const seed = i * 3 + j
      if (id === 'branch-lush') {
        for (const y of [0.237, 0.408]) panel(k, 0, y, 0.197, bay - 0.012, 0.011, '#5d3929')
        panel(k, 0, 0.499, 0.197, 0.236, 0.038, inset)
      }
      if (id === 'hall-kiko') panel(k, 0, 0.529, 0.197, w * 0.53, 0.023, edge)
      if (j === (n - 1) / 2) {
        campaign(k, id, w, jewels, i, f.face ?? 0)
      } else {
        const salon = id === 'upper-elem' || id === 'upper-clinic' || id === 'upper-face'
        if (salon && !f.face && j % 2 === 0) return mirror(k, w, id)
        panel(k, 0, 1.357, -0.152, w, 1.418, id === 'upper-townhouse' ? '!#ffeede' : body, 0.431)
        const rows = jewels ? 2 : salon || id === 'branch-lush' ? 3 : 4
        for (let b = 0; b < rows; b++) {
          const y = 0.64 + (1.426 * b) / rows
          if (b) {
            k.box(0, y - 0.023, 0.011, w, 0.046, 0.332, edge)
            panel(k, 0, y - 0.022, 0.179, w - 0.027, 0.017, light)
          }
          if (jewels) {
            const r = (seed + b) % 3
            const slab = 0.075 + r * 0.031
            k.box(0, y + slab / 2, 0.012, w * 0.876, slab, 0.279, r === 1 ? body : pearl)
            jewellery(k, id, w, y + slab, 0.018, 0.434 - r * 0.019, seed + b)
          } else beautyShelf(k, id, w * 0.954, y, seed + b)
        }
      }
      if (jewels) panel(k, 0, 1.363, 0.189, w, 1.444, glass)
    })
}

function checkout(k: Kit, id: string, f: ShopFixture, jewels: boolean) {
  const top = f.height - 0.29
  const [, inset, edge] = finishes[id]
  cabinet(k, f, finishes[id], top)
  const z = f.depth * 0.5 - 0.018
  panel(k, 0, 0.512, z, f.width * 0.834, 0.636, edge)
  panel(k, 0, 0.512, z + 0.003, f.width * 0.834 - 0.023, 0.61, inset, 0.492)
  if (jewels) jewel(k, 0, 0.545, z + 0.006, 0.186, '#adcdd4')
  else for (let j = -9; j <= 9; j++) panel(k, j * f.width * 0.041, 0.511, z + 0.004, 0.009, 0.59, edge)
  shopTill(k, f)
  for (const s of sides) {
    const x = s * f.width * 0.322
    k.box(x, top + 0.014, 0, 0.298, 0.028, 0.373, inset)
    if (jewels) {
      gift(k, x, top + 0.028, 0, 0.238, s < 0 ? ink : inset)
      gift(k, x + 0.021, top + 0.156, 0, 0.149, s < 0 ? inset : ink)
    } else if (id === 'branch-lush') {
      blackPot(k, x - s * 0.07, top + 0.028, 0.073)
      bathBomb(k, x + s * 0.074, top + 0.095, 0.074, s < 0 ? '#5dbdcb' : '#d95f9d')
    } else
      for (let j = -1; j <= 1; j++)
        bottle(k, id, x + j * 0.09, top + 0.028, j ? 0 : 0.076, 0.137 + (j ? 0 : 0.041), j + 1)
  }
}

function vitrine(k: Kit, id: string, f: ShopFixture, index: number) {
  const [, inset, edge] = finishes[id]
  const w = f.width - 0.059,
    d = f.depth - 0.059
  cabinet(k, f, finishes[id], 0.616)
  k.box(0, 0.637, 0, w, 0.042, d, pearl)
  for (const s of sides) {
    for (const t of sides) k.box((s * w) / 2, 0.824, (t * d) / 2, 0.016, 0.332, 0.016, edge)
    k.at(0, 0, 0, s < 0 ? Math.PI : 0, () => {
      panel(k, 0, 0.824, d / 2, w, 0.332, glass)
      panel(k, 0, 0.974, d / 2 + 0.002, w, 0.026, edge)
      panel(k, 0, 0.451, d / 2 + 0.012, w * 0.626, 0.114, inset)
      jewellery(k, id, w, 0.658, d * 0.241, 0.26, index + s + 1)
    })
    k.at((s * w) / 2, 0, 0, (s * Math.PI) / 2, () => {
      panel(k, 0, 0.824, 0, d, 0.332, glass)
      panel(k, 0, 0.974, 0.002, d, 0.026, edge)
    })
  }
  const p = (x: number, z: number): Point => [(x * w) / 2, 0.989, (z * d) / 2]
  quad(k, p(-1, 1), p(1, 1), p(1, -1), p(-1, -1), glass)
}

function manicure(k: Kit, f: ShopFixture) {
  const w = f.width * 0.975,
    d = f.depth
  k.box(0, 0.717, 0, w, 0.067, d * 0.375, pearl)
  for (const s of sides) {
    k.box(s * w * 0.426, 0.342, 0, 0.061, 0.684, d * 0.322, gilt)
    const z = d * 0.347 * s
    k.cyl(0, 0.026, z, 0.146, 0.176, 0.052, gilt, 8)
    k.cyl(0, 0.232, z, 0.042, 0.042, 0.37, gilt, 8)
    k.cyl(0, 0.469, z, 0.191, 0.176, 0.109, '#debeac', 10)
    k.box(0, 0.622, s * d * 0.473, 0.334, 0.269, 0.05, '#e9d2c6', 0.068 * s)
  }
  k.box(0, 0.782, 0.113, 0.411, 0.062, 0.115, '#edd5c6')
  for (let i = -1; i <= 1; i++) bottle(k, 'upper-townhouse', i * 0.078, 0.751, -0.085, 0.103, i + 2)
  k.box(-w * 0.39, 0.859, 0, 0.022, 0.218, 0.022, gilt)
  k.box(-w * 0.25, 0.968, 0, 0.261, 0.03, 0.046, light)
}

function chair(k: Kit, f: ShopFixture, id: string) {
  const salon = id === 'upper-elem'
  const tint = salon ? ink : id === 'upper-face' ? '#cf9276' : '#e4dbcb'
  const w = f.width * 0.7,
    d = f.depth
  k.cyl(0, 0.032, 0, 0.261, 0.312, 0.064, silver, 10)
  k.cyl(0, 0.248, 0, 0.086, 0.102, 0.402, silver, 8)
  k.box(0, 0.49, 0, w, 0.138, d * 0.416, tint)
  k.box(0, 0.683, -d * 0.244, w, 0.49, 0.117, tint, salon ? -0.181 : -0.71)
  for (const s of sides) {
    k.box(s * w * 0.52, 0.559, 0, 0.037, 0.227, d * 0.286, silver)
    k.box(s * w * 0.52, 0.673, 0, 0.094, 0.061, d * 0.375, tint)
  }
  if (salon) {
    for (const s of sides) k.box(s * w * 0.33, 0.349, d * 0.276, 0.026, 0.419, 0.03, silver, -0.652)
    k.box(0, 0.184, d * 0.363, w * 0.887, 0.043, d * 0.124, silver)
  } else {
    k.box(0, 0.429, d * 0.328, w * 0.947, 0.122, d * 0.291, tint, 0.306)
    k.box(0, 0.852, -d * 0.356, w * 0.75, 0.159, 0.169, pearl, -0.71)
  }
}

function testers(k: Kit, id: string, f: ShopFixture, i: number) {
  const [body, inset, edge] = finishes[id]
  cabinet(k, f, finishes[id], 0.683)
  k.box(0, 0.723, 0, f.width * 0.36, 0.08, f.depth * 0.917, inset)
  for (const s of sides)
    k.at(0, 0, 0, (s * Math.PI) / 2, () => {
      const span = f.depth * 0.823
      k.box(0, 0.706, f.width * 0.317, span, 0.046, 0.194, body)
      panel(k, 0, 0.707, f.width * 0.317 + 0.099, span, 0.023, edge)
      for (let j = -2; j <= 2; j++) {
        const x = j * span * 0.189
        bottle(k, id, x, 0.729, f.width * 0.32, 0.152, j + 2 + i)
        bottle(k, id, x, 0.763, f.width * 0.089, 0.194, j + 3 + i)
      }
    })
}

export function shopBeauty(k: Kit, shop: Shop, f: ShopFixture, index: number) {
  const id = shop.id,
    jewels = shop.kind === 'jewels'
  if (f.kind === 'wall') return wall(k, id, f, jewels, index)
  if (f.kind === 'counter') return checkout(k, id, f, jewels)
  if (f.kind !== 'island') return
  if (jewels) return vitrine(k, id, f, index)
  if (id === 'upper-townhouse') return manicure(k, f)
  if (id === 'upper-elem' || id === 'upper-clinic' || id === 'upper-face') return chair(k, f, id)
  testers(k, id, f, index)
}
