import { rigid, type Kit } from '../../kit'
import { gatewayCourt, gatewayEnds, gatewayFront } from '../gatewayFlats'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { paintYard, rails as fence } from '../yardParts'
import { hoops, rails, seatYaw, shade, shadeYaw, stoneSeat, trees, yards } from './plans/ospreyGateway'

function support(k: Kit, x: number, z: number) {
  stand(k, [x, z], -0.242, () => {
    for (const s of [-0.344, 0.344]) {
      k.cyl(s, 0.349, 0, 0.041, 0.045, 1.038, 'matte:#b79867', 7)
      k.box(s, 0.763, 0.035, 0.04, 0.086, 0.093, 'matte:#56514c')
    }
    k.box(0, 0.751, 0.078, 0.807, 0.106, 0.047, 'matte:#c4a874')
    k.box(0, 0.754, 0.111, 0.042, 0.112, 0.047, 'matte:#393530')
  })
}

// The seat at the edge of the frame faces the path. Its other
// end and the extent of the shallow roof are estimates.
// https://www.rightmove.co.uk/properties/96625137
function shelter(k: Kit) {
  const timber = 'matte:#785737'
  const steel = 'metal:#333837'
  for (const s of [-1, 1]) {
    k.box(1.383 * s, 1.207, -0.207, 0.137, 2.718, 0.137, timber)
    k.box(1.383 * s, 2.376, 0.046, 0.11, 0.132, 1.375, timber)
    k.box(1.383 * s, 0.15, -0.204, 0.146, 0.462, 0.146, steel)
    k.box(1.248 * s, 0.166, 0.238, 0.093, 0.582, 0.097, timber)
    k.box(1.248 * s, 0.414, 0.022, 0.093, 0.093, 0.652, steel)
    k.box(1.244 * s, 0.613, 0.259, 0.048, 0.356, 0.057, steel)
    k.box(1.244 * s, 0.776, 0.025, 0.078, 0.056, 0.507, timber)
  }
  k.box(0, 2.518, 0, 3.154, 0.107, 1.443, 'metal:#686f70')
  k.box(0, 2.438, 0.682, 3.146, 0.094, 0.075, 'metal:#4e5150')
  for (let i = 0; i < 6; i++) k.box(0, 0.477, 0.333 - i * 0.086, 2.544, 0.044, 0.078, timber)
  for (let i = 0; i < 23; i++) k.box((i - 11) * 0.109, 0.759, -0.181, 0.066, 0.603, 0.055, timber)
  k.box(0, 0.524, -0.205, 2.667, 0.084, 0.077, steel)
  k.box(0, 1.039, -0.193, 2.667, 0.082, 0.081, timber)
}

function hoop(k: Kit) {
  const finish = 'metal:#8f9396'
  for (const s of [-1, 1]) {
    const x = 0.409 * s
    k.cyl(x, 0.32, 0, 0.028, 0.028, 0.808, finish, 6)
    k.rod(x, 0.718, 0, 0.342 * s, 0.798, 0, 0.028, finish, 6)
  }
  k.rod(-0.343, 0.798, 0, 0.343, 0.798, 0, 0.028, finish, 6)
}

export default {
  *paint(k) {
    const y = k.ground(-767.043, 4328.781) + 0.086
    rigid(k, y, () => gatewayFront(k))
    yield
    rigid(k, y, () => gatewayEnds(k))
    yield
    rigid(k, y, () => gatewayCourt(k))
    yield
    yield* paintYard(k, yards)
    for (const { line, height, tint } of rails) {
      fence(k, line, height, 'castConcrete:#bcb29f', 'castConcrete:#c6bbad', 0.104, tint)
      yield
    }
    for (const [x, z] of trees) support(k, x, z)
    yield
    stand(k, shade, shadeYaw, () => shelter(k))
    stand(k, stoneSeat, seatYaw, () => {
      k.box(0, 0.18, 0, 2.393, 0.518, 0.548, 'castConcrete:#b9ad96')
      k.box(0, 0.446, 0, 2.452, 0.069, 0.578, 'castConcrete:#d8cbb2')
    })
    for (const p of hoops) stand(k, p, -0.227, () => hoop(k))
  },
} satisfies Place
