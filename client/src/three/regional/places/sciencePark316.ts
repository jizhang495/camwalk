import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { cycleStand, pave, shrub } from '../placeParts'
import { entry316, hoops, posts, saplings, seats } from './plans/sciencePark316'

const iron = 'metal:#50555b',
  silver = 'metal:#b0b3af'

function furniture(k: Kit) {
  for (const [x, z] of posts)
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 0.444, z, 0.059, 0.061, 1.123, iron, 9)
      for (const y of [0.681, 0.806]) k.cyl(x, y, z, 0.063, 0.063, 0.059, 'enamel:#eaa537', 8)
    })
  for (const [x, z] of hoops)
    rigid(k, k.ground(x, z), () => {
      k.at(x, 0, z, Math.PI / 2, () => cycleStand(k, 0, 0, silver))
    })
  for (const [x, z] of seats)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, -0.299, () => {
        k.box(0, 0.199, 0, 1.461, 0.438, 0.559, iron)
        for (let i = -3; i <= 3; i++) k.box(0, 0.444, i * 0.083, 1.472, 0.054, 0.076, 'wood:#936c49')
      })
    )
}

export default {
  *paint(k) {
    k.at(...entry316, () => {
      pave(
        k,
        [
          [18.245, -0.051],
          [17.974, -13.482],
          [22.013, -15.219],
          [25.973, -18.729],
          [27.714, -22.951],
          [39.786, -22.804],
          [40.763, -10.269],
          [44.613, -6.612],
          [38.008, 0.986],
          [25.437, 3.228],
        ],
        0.036,
        'flags:#cbc6bb'
      )
      furniture(k)
    })
    yield
    k.at(...entry316, () => {
      for (const [x, z] of saplings) {
        const bed = Array.from({ length: 12 }, (_, i): [number, number] => [
          x + 0.967 * Math.cos((i * Math.PI) / 6),
          z + 0.715 * Math.sin((i * Math.PI) / 6),
        ])
        pave(k, bed, 0.058, 'aggregate:#665442')
        for (let i = 0; i < 6; i++)
          shrub(
            k,
            x + 0.627 * Math.sin(i * 1.047),
            z + 0.465 * Math.cos(i * 1.047),
            i % 2 ? 0.373 : 0.323,
            i % 3 ? '#74854d' : '#ad9b65'
          )
      }
      for (let i = 0; i < 23; i++)
        shrub(k, 28.448 + i * 0.511, -21.992 + 0.158 * Math.sin(i), 0.456 + 0.077 * Math.cos(i), '#7c8b53')
    })
  },
} satisfies Place
