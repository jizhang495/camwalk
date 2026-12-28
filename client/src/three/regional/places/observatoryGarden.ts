import { absolute, type Kit } from '../../kit'
import { foliage, leafCard } from '../../plants'
import type { Place } from '../placePainters'
import { hedge, type P3 } from '../placeParts'
import plan, { palms } from './plans/observatoryGarden'

// The two palms retain their old brown fans almost to the ground-floor heads.
// Use the shared blade texture for both sets of leaves. They lean out over
// the drive and flatten against the wall behind the crown.
function palm(k: Kit, x: number, z: number, crown: number) {
  const foot = k.ground(x, z),
    top = foot + crown
  k.rod(x, foot - 0.1, z, x, top, z + 0.1, 0.2, 'bark:#856346', 9)
  for (let i = 0; i < 80; i++) {
    const a = i * 2.4 + crown,
      c = Math.cos(a),
      s = Math.sin(a),
      dry = i >= 54,
      tilt = dry ? 2.7 + (i % 5) * 0.074 : 0.12 + i * 0.043,
      reach = (dry ? crown - 4.87 : 2.28) + (i % 4) * 0.11,
      // Stagger the leaf bases and twist the fans around their stems.
      root = 0.31 * (Math.sin(i * 1.79) - 1),
      roll = dry ? 0 : 0.57 * Math.sin(tilt) * Math.cos(i * 1.37)
    const fan = (v: number, u: number): P3 => {
      const r = (dry ? 0.17 : 0.06) + v * reach * Math.sin(tilt) * 0.84
      return [
        x + c * r - s * u,
        top + (1 - v) * root + v * reach * Math.cos(tilt) + u * roll - Math.abs(u) * 0.14,
        z + Math.max(0.04, 0.1 + v * 0.38 + s * r + c * u),
      ]
    }
    const width = dry ? 0.65 : 1.08
    k.tri(
      fan(0, 0),
      fan(1, width),
      fan(1, -width),
      'blades:' + (dry ? '#b39269' : i < 34 ? '#98ae4d' : '#958c42'),
      [
        [0.25, 0],
        [0.5, 1],
        [0, 1],
      ],
      [0.58, 1, 0.85]
    )
  }
}

// A narrow clipped evergreen below the north return window. Keep the rounded
// ends and visible tips inside the strip left by the service lane.
function clipped(k: Kit, x: number, z: number, depth: number, width: number, height: number) {
  const y = k.ground(x, z) + height * 0.5,
    { core, tints, light = 1 } = foliage('#a5b86c')
  k.ball(x, y, z, depth * 0.47, height * 0.54, width * 0.49, core)
  for (let i = 0; i < 100; i++) {
    const v = (i / 100 - 0.5) * 1.78,
      u = ((1 + i * 0.618 + 0.06 * Math.sin(i * 8.17)) % 1) * 2 - 1,
      lean = 0.22 * Math.sin(i * 1.77),
      radius = Math.sqrt(1 - v * v)
    leafCard(
      k,
      (side, up) => [
        x + depth * 0.48 * radius * Math.sqrt(1 - u * u) + 0.05 * up,
        y + v * height * 0.48 + (up - 0.3) * 0.43,
        z + u * radius * width * 0.49 + side * 0.16 + (up - 0.3) * lean,
      ],
      tints[i % tints.length],
      [0.78 * light, 1.19 * light]
    )
  }
}

function* paint(k: Kit) {
  for (const at of palms) {
    absolute(k, () => palm(k, ...at))
    yield
  }
  for (const [name, line, depth, height] of plan.walls) {
    if (name === 'west-fork') hedge(k, line, height, depth, '#587841')
    else {
      const [[x, a], [, b]] = line
      absolute(k, () => clipped(k, x, (a + b) / 2, depth, a - b, height))
    }
    yield
  }
}
export default { paint } satisfies Place
