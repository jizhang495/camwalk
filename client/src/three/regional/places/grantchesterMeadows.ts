import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { fieldGate, gridAndGate, stockFence } from '../grantchesterGates'
import type { Place } from '../placePainters'
import { gravelUV, pave } from '../placeParts'
import { strip, thicket, tuft } from '../ruralParts'
import { east, field, grid, thorn, west, wire } from './plans/grantchesterMeadows'

// Looking towards Newnham, 11 February 2024, Geograph 7753757. The eastern
// hedge is low beside the foot gate. Leave the meadow and Cam visible over it.
// Keep the churned shoulders but omit standing water from the winter floods.
const { at } = grid
const bramble = ['#536935', '#65753e', '#586c3a']

export default {
  // Cambridge FP 32 has a mapped 1.5 m surface. Estimate much the same
  // south across FP 1, with a ragged edge as in Geograph 7639885. The
  // whole 2.9 m including the firm turf stays level for passing cyclists.
  ribbon(k, _way, _index, section) {
    const steps = Math.ceil(section.d / 2.1)
    strip(k, section, -0.63, 0.63, 'asphalt:#ad9b90', -0.017)
    for (const side of [-1, 1]) {
      const edge = (t: number) => {
        const [x, , z] = section.point(t, 0, 0)
        return side * (0.735 + Math.sin(x * 3.9 + z * 7.2 + side) * 0.071)
      }
      for (let i = 0; i < steps; i++) {
        const t = i / steps,
          u = (i + 1) / steps
        const rim: Vec2 = [edge(t), edge(u)]
        const worn = (v: number) => v + side * (0.09 + 0.069 * Math.sin(v * 120))
        strip(k, section, side * 0.63, rim, 'asphalt:#a69485', -0.017, t, u)
        strip(k, section, rim, [worn(rim[0]), worn(rim[1])], 'aggregate:#82735a', [-0.017, -0.039], t, u)
      }
    }
  },
  *paint(k) {
    pave(
      k,
      [
        at(-5.22, -0.74),
        at(-2.2, -2.1),
        at(-0.7, -3.2),
        at(1.6, -2.9),
        at(3.36, -0.75),
        at(3.66, 1.17),
        at(3.16, 1.88),
        at(2.85, 3.31),
        at(2.62, 4.7),
        at(2.31, 5.8),
        at(2.1, 8.6),
        at(1.55, 10.54),
        at(0.56, 7.65),
        at(-0.27, 9.7),
        at(-0.81, 9.25),
        at(-2.3, 6.4),
        at(-3.9, 5.45),
        at(-5.41, 2.21),
      ],
      -0.024,
      'aggregate:#82705b',
      gravelUV
    )
    gridAndGate(k, grid)
    fieldGate(k, field)
    yield
    yield* stockFence(k, wire)
    yield* stockFence(k, west)
    thicket(k, west.slice(0, 3), 1.7, 1.58, { core: bramble, sprays: 3.7, rough: 0.29 })
    yield
    thicket(k, thorn, 2.55, 2.9, { sprays: 4.6, rough: 0.27 })
    yield
    thicket(k, east, 1.9, 1.14, { core: bramble, sprays: 4.6, size: 0.7 })
    yield
    const rand = rng(4159699)
    absolute(k, () => {
      for (const [u, v, w] of [
        [-6.4, 3.4, 1.6],
        [-5.6, -2, 1.1],
        [5.9, 0.2, 1.46],
        [9.4, -0.6, 2.7],
        [12.4, -0.3, 3.1],
      ]) {
        const [x, z] = at(u, v)
        leafyShrub(k, [x, k.ground(x, z) - 0.04, z], w, w, foliage('#637b3a'), { seed: u, cards: 136 })
      }
      for (let i = 0; i < 65; i++) {
        const [x, z] = i < 35 ? at(3.44 + rand(7), rand(1.12) + 0.45) : at(-5.3 - rand(1.16), rand(6) - 0.7)
        clump(k, [x, k.ground(x, z) - 0.067, z], 0.16 + rand(0.27), 0.19, i % 3 ? '#98a459' : '#d4bd81', {
          seed: i,
          cards: 5,
          spikes: !(i % 3),
        })
      }
    })
    yield
    // Scuffed earth and small surviving grass tufts break up the apron.
    for (let i = 0; i < 78; i++) {
      const v = rand(10.5),
        side = i % 2 ? 1 : -1
      const u = Math.max(0, v - 4.65) * 0.16 + side * (0.88 + rand(3.4))
      const d = 0.043 + rand(0.093)
      const tint = i % 3 ? 'aggregate:#82765d' : 'grass:#8a944f'
      const ring = Array.from({ length: 7 }, (_, j) => {
        const a = (j * Math.PI * 2) / 7
        return at(u + d * Math.sin(a) * (0.53 + rand(0.6)), v + d * Math.cos(a) * (1 + rand(0.57)))
      })
      pave(k, ring, -0.018, tint)
      if (i % 3 === 0) tuft(k, ...at(u, v), 0.09 + rand(0.093), '#788642')
      if (i % 26 === 25) yield
    }
  },
} satisfies Place
