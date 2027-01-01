import { bicycle } from '../../furniture'
import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import { clippedHedge } from '../clippedHedge'
import { bench } from '../girtonGarden'
import type { Place } from '../placePainters'
import { along, cycleStand, lampColumn, pave } from '../placeParts'
import { angle, at, benches, east, hedges, lamp, racks, rail, yaw } from './plans/brownsFieldCentre'

function fence(k: Kit) {
  const oak = 'weatheredOak:#897f70'
  along(k, rail, 1.861, (w, _i, last) => {
    k.box(-w / 2, 0.397, 0, 0.112, 1.112, 0.112, oak)
    if (last) k.box(w / 2, 0.397, 0, 0.112, 1.112, 0.112, oak)
    for (const y of [0.392, 0.898]) k.box(0, y, 0.049, w, 0.099, 0.053, oak)
  })
}

export default {
  *paint(k) {
    // The entrance walk flares into w223420888. Its asphalt, and the
    // separate vehicle access on w223420890, remain in their existing runs.
    const flags = 'flags:#d1bca2'
    pave(
      k,
      [
        at(-7.793, -1.079),
        at(-4.263, 1.931),
        at(-0.434, 2.893),
        at(1.338, 4.594),
        at(0.041, 14.185),
        at(2.612, 15.646),
        at(4.022, 7.947),
        at(5.143, 6.294),
        at(7.594, 4.113),
        at(9.889, 5.421),
        at(10.326, -0.074),
        at(-0.025, -0.074),
      ],
      0.009,
      flags
    )
    pave(
      k,
      [at(-6.142, 4.961), at(-6.142, 7.671), at(1.238, 7.671), at(1.238, 4.961)],
      0.01,
      'aggregate:#bbb4ac'
    )
    pave(k, [east(-0.1, 0), east(-0.1, 0.961), east(14.429, 0.961), east(14.429, 0)], 0.01, 'aggregate:#d7c3a5')
    pave(k, [east(14.399, -7.531), east(14.399, 0.94), east(16.672, 0.94), east(16.938, -7.531)], 0.011, flags)
    for (const { line, h, d } of hedges) clippedHedge(k, line, h, d, h > 0.88 ? '#757844' : '#829453')
    yield
    onGround(k, racks, yaw, () => {
      for (let i = -2; i <= 2; i++) {
        cycleStand(k, i, 0, 'metal:#898c8b')
        if (Math.abs(i) === 1)
          k.at(i + 0.157, 0, 0, 0.037, () => bicycle(k, i < 0 ? '#334961' : '#555152', i < 0))
      }
    })
    for (const seat of benches) onGround(k, seat, angle, () => bench(k, 'metal:#545a57'))
    yield
    fence(k)
    lampColumn(k, lamp[0], lamp[1], angle, 5.473)
  },
} satisfies Place
