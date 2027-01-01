import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { paintYard, stripe } from '../yardParts'
import { at, yard } from './plans/arburyOffices'

export default {
  *paint(k) {
    const tarmac = 'asphalt:#b6aaa2'
    const stone = 'flags:#cdc0b0'
    // Both paved areas remain on the office side. Wrap the brick
    // utility hut w916409836 and stop short of the library approach.
    pave(
      k,
      [
        at(-2.616, -9.178),
        at(16.178, -12.255),
        at(16.103, -2.835),
        at(23.447, -2.02),
        at(23.462, 0.176),
        at(0.049, 0.176),
        at(0.029, 12.664),
        at(-3.206, 12.664),
      ],
      -0.017,
      tarmac
    )
    // The first crown stands in the hardstanding next to the substation.
    pave(
      k,
      [at(11.413, -7.477), at(12.799, -7.477), at(12.799, -6.089), at(11.413, -6.089)],
      -0.009,
      'aggregate:#877455'
    )
    pave(k, [at(-2.998, 12.533), at(23.174, 12.533), at(23.047, 19.703), at(-2.998, 20.326)], -0.015, tarmac)
    pave(
      k,
      [
        at(23.044, 4.988),
        at(25.635, 5.641),
        at(27.916, 8.637),
        at(27.155, 10.019),
        at(24.265, 7.549),
        at(23.044, 7.465),
      ],
      -0.011,
      stone
    )
    yield
    for (let i = 0; i <= 9; i++) {
      const x = 2.041 + i * 2.487
      stripe(k, [at(x, 13.089), at(x, 17.985)], [0, 4.896], 0, { wide: 0.069 })
    }
    yield* paintYard(k, yard)
  },
} satisfies Place
