import type { Kit } from '../kit'
import type { Shop } from './retailTypes'

const strips = new Set([
  'mall-jd',
  'mall-skechers',
  'hall-miele',
  'church-sports',
  'yard-upper-sports',
  'branch-miniso',
])
// The wall lining has a vertex at this distance below the ceiling.
export const wallDrop = 1.64
const railDepth = 0.075

// The ceiling grids and aiming angles are estimates. Bright panels at Apple
// and Three, black tracks at Mango and paired pinspots at Swarovski.
// https://www.apple.com/uk/retail/grandarcade/
// https://www.grandarcade.co.uk/stores/mango-cambridge/
// https://www.grandarcade.co.uk/stores/swarovski-cambridge/
function fitting({ id, kind }: Shop) {
  if (id === 'mall-apple' || id === 'mall-three') return 'panel'
  if (strips.has(id)) return 'strip'
  if (kind === 'cinema' || (kind === 'food' && id !== 'yard-holland')) return 'pendant'
  if (kind === 'fashion' || kind === 'shoes' || kind === 'home' || id === 'hall-rituals') return 'track'
  return 'recessed'
}

function layout(shop: Shop) {
  const style = fitting(shop)
  const panels = style === 'panel'
  const pitch = shop.kind === 'cinema' ? 3.3 : shop.kind === 'jewels' ? 2.05 : 2.52
  const cols = panels ? 1 : Math.max(1, Math.round(shop.width / pitch))
  const rows = Math.max(1, Math.round(shop.depth / (panels ? 1.9 : pitch)))
  return { style, cols, rows, dx: shop.width / cols, dd: shop.depth / rows }
}

// The shell samples this same grid at existing vertices. A smooth peak
// below each lens lights the floor and a tighter halo lifts the ceiling.
// Grazing beams scallop the walls, spreading as they descend. No extra
// layer over the floor or transparent cones in front of the stock.
export function shopLight(shop: Shop, night: boolean) {
  const { style, dx, dd, cols, rows } = layout(shop)
  const { width, height, depth } = shop
  const apple = shop.id === 'mall-apple'
  const kiko = shop.id === 'hall-kiko'
  const half = width / 2
  const fx = (2 * Math.PI) / dx
  const fd = (2 * Math.PI) / dd
  const ambient = shop.kind === 'cinema' ? 0.71 : night ? 0.64 : 1
  const wash = style === 'track' ? 0.89 : style === 'panel' ? 0.36 : 0.61
  function pool(u: number, d: number) {
    const across = 0.5 - 0.5 * Math.cos((u + half) * fx)
    const along = 0.5 - 0.5 * Math.cos(d * fd)
    if (style === 'panel') return across * (0.8 + 0.2 * along)
    if (style === 'strip') return along * (0.75 + 0.25 * across)
    return across * along
  }
  return {
    cols,
    rows,
    floor(u: number, d: number) {
      const spill = Math.max(0, 1 - d / 2.2)
      const light = 0.84 * ambient + (night ? 0.55 : 0.46) * pool(u, d) + (night ? 0.17 : 0.23) * spill
      if (!apple && !kiko) return light
      // The cases start behind the shop window. Apple has a projecting
      // shelf and KIKO a luminous plinth in the same position.
      const edge = Math.min(half - Math.abs(u), depth - d)
      const under = Math.min(1, Math.max(0, (d - 1.05) / 0.4))
      const poolAtBase = under / (1 + (kiko ? 32 : 7) * (edge - 0.55) ** 2)
      return light + (kiko ? 1.58 : -0.23) * poolAtBase
    },
    ceiling(u: number, d: number) {
      const edge = Math.min(1, half - Math.abs(u), d, depth - d)
      const light = pool(u, d)
      if (apple || kiko) return ambient * (0.68 + 0.17 * edge) + 0.23 * light
      return ambient * (0.78 + 0.14 * edge) + 0.46 * light * light
    },
    wall(u: number, y: number, d: number) {
      const rear = depth - d < half - Math.abs(u)
      const phase = rear ? (u + half) * fx : d * fd
      const drop = height - y
      // Apple's shallow pelmet picks up a broad wash just below the
      // shadow gap. KIKO's downlights meet the cove over the cosmetics.
      // https://kiko-stores.kikocosmetics.com/en-gb/united-kingdom/cambridge
      if (apple) {
        const gap = Math.min(1, drop / 0.23)
        const beam = (0.95 - 0.17 * Math.cos(phase)) / (1 + 11 * (drop - 0.31) ** 2)
        return 0.59 * ambient + (0.31 + 0.69 * gap) * beam
      }
      if (kiko) {
        const beam = (0.86 - 0.47 * Math.cos(phase)) / (1 + 5 * (drop - 0.51) ** 2)
        const cove = 0.74 / (1 + 16 * (y - 2.18) ** 2)
        return 0.54 * ambient + beam + cove
      }
      const beam = 1 / (1 + (drop - wallDrop) ** 2 + (1.4 + 1.4 * Math.cos(phase)) / (0.42 + drop))
      return ambient * (0.61 + (0.2 * y) / height) + wash * beam
    },
  }
}

type Point = [number, number, number]
const graphite = '#302d2e'

// A flush bezel or diffuser. Only its underside is visible.
function panel(k: Kit, x: number, y: number, z: number, w: number, d: number, tint: string, power = 0) {
  const l = x - w / 2,
    r = x + w / 2
  const a = z - d / 2,
    b = z + d / 2
  if (!power) {
    k.convexGround(
      [
        [l, a],
        [r, a],
        [r, b],
        [l, b],
      ],
      y,
      tint
    )
    return
  }
  // A broad opal panel needs to read brighter than its own reflection.
  const rim: Point[] = [
    [l, y, a],
    [r, y, a],
    [r, y, b],
    [l, y, b],
  ]
  const shade: Point = [power, 0.7 * power, 0.7 * power]
  for (let i = 0; i < 4; i++) k.tri([x, y, z], rim[i], rim[(i + 1) % 4], tint, undefined, shade)
}

function lens(k: Kit, x: number, y: number, z: number, radius: number, tint: string, tilt = 0, power = 1) {
  const c = radius * Math.cos(tilt),
    s = radius * Math.sin(tilt)
  const ring = (i: number): Point => {
    const a = (i * Math.PI) / 4
    return [x + c * Math.cos(a), y + s * Math.cos(a), z + radius * Math.sin(a)]
  }
  const first = ring(0)
  const shade: Point | undefined = power === 1 ? undefined : [power, power, power]
  for (let i = 1; i < 7; i++) k.tri(first, ring(i), ring(i + 1), tint, undefined, shade)
}

// The top sits inside the rail and the lens tilts towards the merchandise.
function spot(k: Kit, u: number, y: number, z: number, tilt: number, lamp: string, frame: string) {
  const x = Math.sin(tilt),
    h = Math.cos(tilt)
  k.cyl(u + 0.09 * x, y - 0.09 * h, z, 0.076, 0.076, 0.18, frame, 8, 0, 0, tilt)
  lens(k, u + 0.184 * x, y - 0.184 * h, z, 0.06, lamp, tilt)
}

// Everyman's red velvet lounge has a run of half-brass globe pendants.
// https://www.everymancinema.com/venues-list/g02am-everyman-cambridge/
function globe(k: Kit, x: number, head: number, z: number, lamp: string) {
  const drop = Math.min(0.86, head - 2.86)
  const y = head - drop
  k.box(x, head - drop / 2, z, 0.018, drop, 0.018, graphite)
  for (const side of [-1, 1]) {
    const tint = side > 0 ? 'metal:#bc8648' : lamp
    const pole: Point = [x, y + side * 0.166, z]
    const ring = (i: number, r: number, h: number): Point => {
      const angle = (i * Math.PI) / 4
      return [x + r * Math.cos(angle), y + side * h, z + r * Math.sin(angle)]
    }
    for (let i = 0; i < 8; i++) {
      const a = ring(i, 0.166, 0),
        b = ring(i + 1, 0.166, 0)
      const p = ring(i, 0.118, 0.118),
        q = ring(i + 1, 0.118, 0.118)
      k.tri(a, b, q, tint, undefined, [0.72, 0.72, 1.05])
      k.tri(a, q, p, tint, undefined, [0.72, 1.05, 1.05])
      k.tri(p, q, pole, tint, undefined, [1.05, 1.05, 1.22])
    }
  }
}

export function shopIllumination(k: Kit, shop: Shop, night: boolean) {
  const { style, cols, rows, dx, dd } = layout(shop)
  const { width, depth, height: h, kind, id } = shop
  const white = style === 'strip' || kind === 'tech' || id === 'hall-uniqlo' || id === 'hall-kiko'
  const warm = style === 'pendant' || id === 'hall-hollister' || id === 'hall-rituals'
  const lamps = night ? ['!#dbe8ff', '!#ffcc89', '!#ffe7be'] : ['!#fcfdff', '!#ffdda4', '!#fff5df']
  const lamp = lamps[white ? 0 : warm ? 1 : 2]
  const frame = id === 'hall-uniqlo' || id === 'court-white' ? '#d9d6d2' : graphite
  if (style === 'panel') {
    // Shallow shadow gaps and white side washes above the wall stock.
    for (const side of [-1, 1]) {
      panel(k, side * (width / 2 - 0.15), h - 0.011, -depth / 2, 0.16, depth - 0.8, graphite)
      panel(k, side * (width / 2 - 0.105), h - 0.018, -depth / 2, 0.056, depth - 0.8, lamp)
    }
    for (let j = 0; j < rows; j++) {
      const z = -(j + 0.5) * dd
      panel(k, 0, h - 0.015, z, width * 0.31, dd * 0.57, lamp, night ? 1.78 : 2.24)
      for (const s of [-1, 1]) panel(k, 0, h - 0.009, z + (s * dd) / 4, width - 0.46, 0.019, '!#6e6b68')
    }
    return
  }
  for (let i = 0; i < cols; i++) {
    const u = (i + 0.5) * dx - width / 2
    const outer = i === 0 || i === cols - 1
    const track = style === 'track' && outer
    if (track) k.box(u, h - railDepth / 2, -depth / 2, 0.079, railDepth, depth - 0.78, frame)
    for (let j = 0; j < rows; j++) {
      const z = -(j + 0.5) * dd
      if (style === 'strip') {
        panel(k, u, h - 0.012, z, dx - 0.11, 0.148, graphite)
        panel(k, u, h - 0.019, z, dx - 0.24, 0.086, lamp)
      } else if (track) {
        const aim = Math.atan2((Math.sign(u) * dx) / 2, wallDrop - railDepth)
        spot(k, u, h - railDepth, z, aim, lamp, frame)
        // A second lamp picks out a foreground rail or plinth.
        if (id === 'mall-mango' || id === 'mall-levis' || id === 'hall-uniqlo')
          spot(k, u, h - railDepth, z - 0.257, -aim * 0.4, lamp, frame)
      } else if (style === 'pendant' && (cols <= 2 || !outer) && j % 2 === 1) {
        globe(k, u, h, z, lamp)
      } else if (kind === 'jewels') {
        panel(k, u, h - 0.012, z, 0.325, 0.163, '!#9f8976')
        for (const sign of [-1, 1]) lens(k, u + sign * 0.082, h - 0.018, z, 0.064, lamp)
      } else {
        lens(k, u, h - 0.012, z, 0.104, '!#736c65')
        lens(k, u, h - 0.019, z, 0.079, lamp, 0, id === 'hall-kiko' ? 1.85 : 1)
      }
    }
  }
}
