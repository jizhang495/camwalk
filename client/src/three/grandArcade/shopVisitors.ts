import { arcadeFloor, hallPoint } from '../arcadePlan'
import { streetClear } from '../streetPlan'
import { arcadeSeats } from './arcadeSeats'
import { arcadeHeight } from './collision'
import { departmentVisitors } from './departmentVisitors'
import { shopBrowser, shopStaff } from './retailLayout'
import { shops } from './retailPlan'
import { shopPoint, type ShopKind } from './retailTypes'
import type { Visitor } from './visitor'

const uniform: Record<ShopKind, number> = {
  fashion: 0x38333e,
  shoes: 0x363742,
  jewels: 0x243447,
  beauty: 0x302a32,
  tech: 0x2d405c,
  home: 0x6f6c57,
  food: 0x446656,
  service: 0x263956,
  cinema: 0x783039,
}
const colours: Record<string, number> = {
  'mall-apple': 0x2e66ad,
  'mall-vodafone': 0xb72d2f,
  'yard-ee': 0x148382,
  'hall-uniqlo': 0x9f282b,
  'hall-doughnuts': 0x32745a,
  'court-starbucks': 0x155542,
  'yard-tiger': 0x42778b,
  'church-boots': 0x32568a,
  'branch-lush': 0x21262a,
}

// Place the till operator and the window shopper from the measured aisle
// widths. They only appear once the actual furniture is in this view.
export const shopVisitors: Visitor[] = [...arcadeSeats, ...departmentVisitors]
for (const shop of shops) {
  const staff = shopStaff(shop)
  const browser = shopBrowser(shop)
  for (const person of [staff, browser]) {
    if (!person) continue
    const [x, s] = shopPoint(shop, person.u, person.d)
    shopVisitors.push({
      x,
      s,
      base: shop.base,
      yaw: shop.yaw + person.yaw,
      section: `shop:${shop.id}`,
      action: person === staff ? 'staff' : 'browse',
      uniform: person === staff ? (colours[shop.id] ?? uniform[shop.kind]) : undefined,
    })
  }
}

type Point = Pick<Visitor, 'x' | 's' | 'base'>
const steps = [0, 0.5, -0.5, 1, -1]

// At a doorway the gap between two players can be the safest path. Try
// the shorter steps first, without querying the deck for each candidate.
function passingGap(v: Visitor, players: Point[], distance: number, cos: number, sin: number) {
  let best = 0,
    gap = -1
  for (const fraction of steps) {
    const offset = distance * fraction
    const x = v.x + cos * offset,
      s = v.s + sin * offset
    let nearest = Infinity
    for (const p of players) {
      if (Math.abs(p.base - v.base) > 1.4) continue
      nearest = Math.min(nearest, (x - p.x) ** 2 + (s - p.s) ** 2)
    }
    if (nearest > gap + 0.001) {
      gap = nearest
      best = offset
    }
  }
  return best
}

function safe(v: Visitor, offset: number) {
  const [x, z] = hallPoint(v.x + offset * Math.cos(v.yaw), v.s + offset * Math.sin(v.yaw))
  const height = arcadeFloor + v.base
  const floor = arcadeHeight(x, z, height)
  return floor !== undefined && Math.abs(floor - height) < 0.08 && streetClear(x, z, 0.34, false, height)
}

// A small lateral step leaves a passing player room without changing the
// route clock. Recheck the destination against shelves and balcony edges.
export function passVisitor() {
  const pose = {} as Visitor
  const sidestep = { distance: 0, progress: 1 }
  let shift = 0,
    origin = 0,
    elapsed = 0,
    last = -Infinity
  return (v: Visitor, players: Point[], now: number) => {
    if (v.seat !== undefined || v.action === 'staff') return v
    const dt = now - last
    if (dt > 0.5) {
      shift = 0
      sidestep.progress = 1
    }
    last = now
    let hold = false,
      target = 0,
      nearby = 0,
      closest = 9
    const sin = Math.sin(v.yaw),
      cos = Math.cos(v.yaw)
    for (const p of players) {
      if (Math.abs(p.base - v.base) > 1.4) continue
      const dx = p.x - v.x,
        ds = p.s - v.s
      const d2 = dx * dx + ds * ds
      if (d2 < 9) nearby++
      if (d2 > closest) continue
      const along = dx * sin - ds * cos,
        across = dx * cos + ds * sin
      if (Math.abs(across) >= 0.84 || along < -0.96 || along > 1.25 + (v.pace ?? 0)) continue
      const distance = Math.min(0.65, 0.84 - Math.abs(across))
      if (d2 === closest && distance < Math.abs(target)) continue
      closest = d2
      const side = Math.abs(across) < 0.12 ? Math.sign(shift) || 1 : -Math.sign(across)
      target = side * distance
      // On the bend out of a shop, finish passing on the chosen side
      // before crossing the path of a player just behind the shoulder.
      hold = !!v.pace && along < 0 && along > -0.55 && shift * target < 0 && Math.abs(shift) > Math.abs(across)
    }
    if (target && nearby > 1) target = passingGap(v, players, Math.abs(target), cos, sin)
    else if (hold) target = shift
    if (!target && !shift && sidestep.progress === 1) return v
    if (target && !safe(v, target)) {
      // Keep a shoulder's width even at the narrower upper shop jambs.
      const narrow = Math.sign(target) * 0.56
      if (Math.abs(target) > 0.56 && safe(v, narrow)) target = narrow
      else if (nearby > 1) target = 0
      else if (Math.abs(target) >= 0.63 && safe(v, -target)) target *= -1
      else target = safe(v, target / 2) ? target / 2 : 0
    }
    if (sidestep.progress === 1 && dt <= 0.5 && v.action === 'browse' && !v.pace) {
      // Take short steps beside the display. Finish planting both feet
      // before changing direction, even if the player turns back.
      const delta = target - shift
      if (Math.abs(delta) > 0.02) {
        origin = shift
        elapsed = 0
        sidestep.distance = delta / Math.ceil(Math.abs(delta) / 0.325)
        sidestep.progress = 0
      }
    }
    if (sidestep.progress < 1) {
      elapsed += dt
      const t = Math.min(1, elapsed / (0.105 + 0.62 * Math.abs(sidestep.distance)))
      sidestep.progress = t * t * (3 - 2 * t)
      shift = origin + sidestep.distance * sidestep.progress
    } else {
      const step = (target - shift) * (1 - Math.exp(-7 * dt))
      shift += Math.max(-1.6 * dt, Math.min(1.6 * dt, step))
    }
    if ((Math.abs(shift) < 0.003 && sidestep.progress === 1) || (shift !== target && !safe(v, shift))) {
      shift = 0
      sidestep.progress = 1
      return v
    }
    Object.assign(pose, v)
    pose.sidestep = sidestep.progress < 1 ? sidestep : undefined
    pose.x += cos * shift
    pose.s += sin * shift
    return pose
  }
}
