import type { Kit } from '../../kit'
import { bench } from '../girtonGarden'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { paintYard, stand, stripe, yellow } from '../yardParts'
import { edge, seats, signs, yard, yaw } from './plans/vetSchoolLawn'

// The hospital still directs clients to park at the front. Complete the
// gap between w164348421 / w164348423 and w129857444. The outline, white
// ticks and low blue markers are estimates from the 2009 photograph.
// https://www.geograph.org.uk/photo/1290016
function bays(k: Kit) {
  pave(k, [edge(-18.28, 0), edge(18.28, 0), edge(18.28, 7.92), edge(-18.28, 7.92)], -0.018, 'asphalt:#ada8a3')
  for (const s of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      const u = s * (1.2 + i * 2.44)
      stripe(k, [edge(u, 0.132), edge(u, 1.66)], [0, 1.528], 0, { wide: 0.079 })
    }
  }
  // The facing row ends against grass w164348491. Keep the hatching on
  // the parking side of the running lane, well short of path w367477636.
  pave(
    k,
    [edge(-18.28, 10.3), edge(18.28, 10.3), edge(18.28, 19.73), edge(-18.28, 19.73)],
    -0.018,
    'asphalt:#ada8a3'
  )
  const start = -15.86,
    end = 15.86,
    back = 11.58,
    front = 12.91
  for (const v of [back, front])
    stripe(k, [edge(start, v), edge(end, v)], [0, end - start], 0, { wide: 0.074, finish: yellow })
  for (let u = start; u < end - 1.4; u += 2.44) {
    stripe(k, [edge(u, back), edge(u + 1.39, front)], [0, 1.925], 0, { wide: 0.074, finish: yellow })
  }
  for (let u = start; u < end + 0.1; u += 2.44)
    stripe(k, [edge(u, front), edge(u, front + 4.9)], [0, 4.9], 0, { wide: 0.082 })
  for (const p of signs) {
    stand(k, p, yaw, () => {
      k.box(0, 0.372, 0, 0.045, 0.804, 0.04, 'metal:#c4c5bd')
      k.box(0, 0.745, 0.043, 0.368, 0.241, 0.055, 'enamel:#274c78')
      k.sign(0, 0.745, 0.079, 0.124, 0.177, 'P', 'transparent', '#f4f6fa')
    })
  }
}

// The two private step ways converge at the teaching block. Keep the
// flagging below both mapped approaches and the turning circle w776772048.
export default {
  *paint(k) {
    pave(
      k,
      [
        [-1960.13, -845.51],
        [-1957.74, -845.39],
        [-1955.27, -849.24],
        [-1955.33, -834.51],
        [-1958.39, -838.46],
        [-1960.81, -838.67],
      ],
      -0.022,
      'flags:#c9c1b3'
    )
    yield
    bays(k)
    yield
    for (const [p, a] of seats) stand(k, p, a, () => bench(k, 'matte:#92886e'))
    yield* paintYard(k, yard)
  },
} satisfies Place
