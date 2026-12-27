import type { Shop, ShopKind } from './retailTypes'

export type FixtureKind = 'counter' | 'wall' | 'island' | 'display'
export type ShopFixture = {
  kind: FixtureKind
  u: number
  d: number
  // Physical dimensions in shop space, even for a side wall.
  width: number
  depth: number
  height: number
  face?: -1 | 0 | 1 // 0 faces the entrance, +1 looks across from the left wall.
}
type Position = { u: number; d: number; yaw: number }
type Layout = { fixtures: ShopFixture[]; staff?: Position; browser?: Position }

// Approximate stock footprints, including the height of the goods.
// Short vitrines, clothes rails and double-sided sofas need different bays.
const stock: Record<ShopKind, [width: number, depth: number, height: number]> = {
  fashion: [1.05, 1.56, 1.42],
  shoes: [1.28, 1.1, 1.42],
  jewels: [1.18, 0.82, 1.0],
  beauty: [0.88, 1.38, 1.0],
  tech: [1.18, 1.48, 1.33],
  home: [1.32, 1.18, 1.5],
  food: [1.12, 1.34, 1.32],
  service: [1.44, 0.94, 1.3],
  cinema: [2.68, 1.48, 1.0],
}

function furnish(shop: Shop): Layout {
  const { id, kind, width, depth, door, opening } = shop
  const half = width / 2
  const apple = id === 'mall-apple'
  const cafe = id === 'court-starbucks'
  const fixtures: ShopFixture[] = []
  const plan: Layout = { fixtures }
  const sides = [-1, 1] as const
  const rear = depth - 0.5
  const edge = half - 0.5
  const wallHeight = kind === 'tech' ? 2.5 : 2.2

  // Existing frontage painters own these displays. Reserve their plinths
  // only up to the inside edges of the jambs. Apple's sidelights are clear.
  for (const side of sides) {
    const span = half - side * door - opening / 2
    const end = apple ? 0.14 : 1.35
    if (span > 0.06)
      fixtures.push({
        kind: 'display',
        u: side * (half - span / 2),
        d: (0.06 + end) / 2,
        width: span - 0.05,
        depth: end - 0.06,
        height: id === 'hall-uniqlo' ? 3.11 : id === 'hall-kuoni' ? 2.61 : 2.2,
      })
  }
  fixtures.push({ kind: 'wall', u: 0, d: rear + 0.215, width: width - 0.14, depth: 0.43, height: wallHeight })
  // The Mobilise booth is just deep enough for the rear display.
  if (depth < 4) return plan

  // Keep the till on the wider side of an off-centre entrance. In narrow
  // units it replaces the end of the wall run instead.
  const side = door > 0 ? -1 : 1
  const narrow = width < 4.3
  const outer = narrow ? half - 0.07 : edge - 0.03
  const space = outer - side * door - (narrow ? 0.49 : 0.68)
  const tillWidth = apple ? 2.84 : Math.min(space, 2.65, width * 0.34)
  const tillEdge = space - tillWidth < 1 ? outer : side * door + 0.68 + tillWidth
  const till = {
    kind: 'counter' as const,
    u: apple ? 0 : side * (tillEdge - tillWidth / 2),
    d: rear - 1.48,
    width: tillWidth,
    depth: 0.72,
    height: kind === 'food' ? 1.32 : 1.31,
  }
  fixtures.push(till)
  plan.staff = { u: till.u, d: rear - 0.56, yaw: 0 }
  for (const face of sides) {
    if (cafe && face === 1) continue
    const end = narrow && face === -side ? till.d - 0.4 : rear - 0.06
    fixtures.push({
      kind: 'wall',
      face,
      u: -face * (edge + 0.215),
      d: (1.41 + end) / 2,
      width: 0.43,
      depth: end - 1.41,
      height: wallHeight,
    })
  }

  function island(u: number, d: number, width: number, depth: number, height: number) {
    fixtures.push({ kind: 'island', u, d, width, depth, height })
  }

  if (apple) {
    // Two lines of maple tables leading to a central service counter.
    // https://www.apple.com/uk/retail/grandarcade/
    for (const side of sides)
      for (let row = 0; row < 3; row++) island(side * 1.27, 2.6 + row * 2.85, 1.04, 1.85, 1.33)
  } else if (cafe) {
    // In the shallow Starbucks bay sit against the wall opposite the bar.
    island(-half + 0.695, 3.45, 1.25, 1.35, 0.98)
  } else {
    const [w, length, h] = stock[kind]
    const passage = kind === 'service' ? 0.49 : width < 6 ? 0.56 : 0.68
    const gap = kind === 'service' ? 0.96 : 1
    const maxRows = kind === 'cinema' || id === 'court-castle' ? 1 : 2
    // Leave a continuous aisle through the door and metre-wide cross
    // aisles between the stock, the windows and the side shelving.
    for (const side of sides) {
      const span = edge - side * door - passage
      const columns = Math.min(3, Math.max(1, Math.floor(span / (w + gap))))
      const bay = span / columns
      const size = Math.min(w, bay - gap)
      if (size < (kind === 'service' ? 1.4 : 0.76)) continue
      for (let i = 0; i < columns; i++) {
        const u = door + side * (passage + (i + 0.5) * bay - gap / 2)
        const beside = Math.abs(u - till.u) >= (size + till.width) / 2 + 1
        const end = beside ? rear : till.d - till.depth / 2
        const room = end - 2.35
        const rows = Math.min(maxRows, Math.max(1, Math.floor(room / (length + 1))))
        const pitch = room / rows
        const run = Math.min(length, pitch - 1)
        if (run < 0.78) continue
        for (let j = 0; j < rows; j++)
          island(u, 2.35 + (j + 0.5) * pitch - 0.5, size, run, id === 'court-castle' ? 1.58 : h)
      }
    }
  }

  // Stand facing stock, away from the through aisle and the till queue.
  for (const wall of [-side, side]) {
    const u = wall * (edge - 0.47)
    if (Math.abs(u - door) < 1.03) continue
    if (cafe && wall < 0) continue
    for (const d of [depth * 0.54, depth * 0.38, depth * 0.68, rear - 0.56]) {
      if (
        fixtures.some(
          (f) =>
            f.face !== -wall &&
            Math.hypot(
              Math.max(0, Math.abs(u - f.u) - f.width / 2),
              Math.max(0, Math.abs(d - f.d) - f.depth / 2)
            ) < 0.96
        )
      )
        continue
      plan.browser = { u, d, yaw: (wall * Math.PI) / 2 }
      return plan
    }
  }
  return plan
}

const layouts = new WeakMap<Shop, Layout>()
function layout(shop: Shop) {
  let result = layouts.get(shop)
  if (!result) {
    result = furnish(shop)
    layouts.set(shop, result)
  }
  return result
}

export function shopFixtures(shop: Shop) {
  return layout(shop).fixtures
}

export function shopStaff(shop: Shop) {
  return layout(shop).staff
}

export function shopBrowser(shop: Shop) {
  return layout(shop).browser
}
