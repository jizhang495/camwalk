import { absolute, type Kit } from '../../kit'
import { foliage, leafCard, leafyShrub } from '../../plants'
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

// Hurn, 21 March 2007, https://www.geograph.org.uk/photo/372511.
// The clipped return has straight sides with rounded shoulders. Only
// this recess leaves room for the shrub beside service lane w23428781.
function clipped(k: Kit, x: number, z: number, depth: number, width: number, height: number) {
  const y = k.ground(x, z) + height * 0.5,
    { core, tints, light = 1 } = foliage('#a5ba65')
  // The branches spread along the recess beyond the clipped body.
  // Keep the trunk and the centre of the crown inside the hedge guard.
  const spread = width + 0.57
  for (const rise of [-0.203, 0, 0.195])
    k.ball(x, y + height * rise, z, depth * 0.44, height * 0.302, spread * 0.47, core)
  for (let i = 0; i < 144; i++) {
    const v = (i / 144 - 0.5) * 1.86,
      u = ((1 + i * 0.618 + 0.06 * Math.sin(i * 8.17)) % 1) * 2 - 1,
      lean = 0.123 * Math.sin(i * 1.77),
      radius = Math.sqrt(1 - (Math.max(0, Math.abs(v) - 0.34) / 0.68) ** 2)
    leafCard(
      k,
      (side, up) => [
        x + depth * (0.49 * radius * Math.sqrt(1 - u * u) + 0.072 * up),
        y + v * height * 0.45 + (up - 0.4) * 0.335,
        z + spread * (u * radius * 0.48 + (1 - Math.abs(u)) * (side * 0.103 + (up - 0.3) * lean)),
      ],
      tints[i % tints.length],
      [0.78 * light, 1.19 * light]
    )
  }
}

// The two drives meet at the south corner. Fit the small round bush
// between the return and w137226491. Along the service lane keep just
// sprays against the plinth within the projection of the stone jambs.
function eastBorder(k: Kit) {
  const look = foliage('#b8bd78')
  leafyShrub(k, [-1491.45, k.ground(-1491.45, -1172.98), -1172.98], 0.57, 0.94, look, { cards: 34 })
  for (const [z, width, height] of [
    [-1174.7, 1.55, 0.92],
    [-1178.76, 0.55, 1.09],
    [-1182.29, 0.73, 0.86],
    [-1186.31, 1.62, 0.56],
  ]) {
    const x = -1491 + (-1173.3 - z) / 142
    const y = k.ground(x, z)
    const { tints, light = 1 } = z > -1176 ? look : foliage('#95a65d')
    const count = Math.ceil(width * 18)
    for (let i = 0; i < count; i++) {
      const u = (i + 0.5) / count - 0.5
      const h = height * (0.78 + 0.21 * Math.cos(i * 2.4) - u * u)
      leafCard(
        k,
        (side, up) => [
          x + 0.117 + (0.092 + 0.053 * Math.sin(i * 3.8)) * up,
          y - 0.034 + h * up,
          z + width * u * (0.68 + 0.32 * up) + 0.17 * side,
        ],
        tints[i % tints.length],
        [0.68 * light, 1.18 * light]
      )
    }
  }
}

function* paint(k: Kit) {
  absolute(k, () => eastBorder(k))
  yield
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
