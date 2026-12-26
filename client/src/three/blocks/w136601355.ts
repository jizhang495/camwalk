import type { BuildingDetail } from './types'
import { panel } from './pembrokeCourts'

// Low building at the north end of the cycle shelters, reached by the
// private service lane behind Orchard. Its short end carries an outdoor unit.
// https://www.accessable.co.uk/pembroke-college/access-guides/buttery
const brick = 'stock:#bbae99'
const zinc = 'metal:#686b63'
const trim = 'metal:#454443'

export default {
  id: 'w136601355',
  name: 'Pembroke College service building, Tennis Court Road',
  view: [238.724, 177.002, 229.388, 173.445, 1.812],
  wall: brick,
  roofRise: 0,
  eaves: 2.598,
  roof: zinc,
  facade(k, { x, w, h }) {
    if (w < 4 && x < 229) return true
    const road = x > 229 && w > 4
    const lift = road ? 0.286 : 0
    k.box(0, 0.146, 0.023, w, 0.329, 0.111, 'stock:#978979')
    k.box(0, h + lift - 0.078, 0.038, w + 0.08, 0.138, 0.188, zinc)
    k.box(0, h + lift - 0.199, 0.041, w + 0.075, 0.109, 0.209, trim)
    if (road) {
      k.box(0, h + 0.086, -0.062, w, 0.417, 0.121, brick)
      // Plain wall on the road side, with weathered piers and coping.
      for (const u of [-w / 2 + 0.211, -1.824, 1.796, w / 2 - 0.205]) {
        k.box(u, 1.338, 0.048, 0.409, 2.737, 0.146, 'stock:#c4b59b')
        k.box(u, 2.647, 0.077, 0.458, 0.104, 0.213, 'stone:#b7aa90')
      }
    } else if (w < 4) {
      // The fascia climbs with the shallow roof.
      k.tri([-w / 2, h - 0.008, 0.012], [w / 2, h - 0.008, 0.012], [w / 2, h + 0.282, 0.012], brick)
      k.box(0, h + 0.082, -0.048, w + 0.032, 0.173, 0.182, zinc, 0, 0, Math.atan2(0.286, w))
      k.box(-0.35, 1.723, 0.083, 1.081, 0.914, 0.205, 'metal:#aba798')
      k.cyl(-0.466, 1.732, 0.198, 0.349, 0.349, 0.06, trim, 16, Math.PI / 2)
      for (let j = -4; j <= 4; j++) {
        const y = j * 0.068
        panel(k, -0.466, 1.732 + y, 0.234, 2 * Math.sqrt(0.342 ** 2 - y ** 2), 0.021, '#918c80')
      }
      k.box(0.091, 1.714, 0.196, 0.049, 0.376, 0.034, trim)
      k.cyl(-w / 2 + 0.155, 1.24, 0.111, 0.057, 0.057, 2.502, trim, 8)
      k.box(-0.957, 1.018, 0.086, 0.203, 1.977, 0.154, 'metal:#777773')
    } else {
      // Service access only, on the yard side.
      k.box(2.943, 1.132, 0.039, 1.744, 2.291, 0.128, trim)
      for (const s of [-1, 1]) {
        const a = 2.943 + s * 0.397
        panel(k, a, 1.125, 0.111, 0.759, 2.114, 'enamel:#57594e')
        for (let j = 0; j < 9; j++) panel(k, a, 1.371 + j * 0.068, 0.119, 0.621, 0.031, '#32362e')
      }
      k.box(2.943, 0.992, 0.144, 0.238, 0.043, 0.09, zinc)
      for (const a of [-3.834, -1.778, 0.512]) {
        k.box(a, 1.923, 0.027, 1.193, 0.668, 0.116, trim)
        for (let j = -3; j <= 3; j++) k.box(a, 1.923 + 0.079 * j, 0.112, 1.107, 0.041, 0.086, zinc, 0.234)
      }
      k.cyl(-4.943, h / 2, 0.128, 0.052, 0.052, h, trim, 8)
    }
    return true
  },
  extra(k, _, h) {
    // Plan tapers by 0.7 m along this roof.
    const a: [number, number, number] = [224.46, h, 169.8]
    const b: [number, number, number] = [228.67, h, 179.54]
    const c: [number, number, number] = [231.25, h + 0.286, 178.49]
    const d: [number, number, number] = [227.64, h + 0.286, 168.36]
    k.tri(a, b, c, zinc)
    k.tri(a, c, d, zinc)
  },
} satisfies BuildingDetail
