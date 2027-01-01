import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { at, bollards, postbox } from './plans/hazelwood'

// Low grooved concrete posts and a rectangular box on a black pedestal.
// https://www.locaji.co.uk/cambridgeshire/cambridge/londis/95688/
function concretePost(k: Kit) {
  const cement = 'castConcrete:#aba69c'
  k.box(0, -0.021, 0, 0.362, 0.047, 0.369, cement)
  k.cyl(0, 0.39, 0, 0.114, 0.114, 0.79, cement, 12)
  for (let i = 1; i <= 4; i++) k.cyl(0, i * 0.163, 0, 0.116, 0.116, 0.019, 'castConcrete:#585449', 12)
  k.cyl(0, 0.79, 0, 0.061, 0.115, 0.041, cement, 12)
}

function letterBox(k: Kit) {
  const red = 'enamel:#b42230',
    iron = 'enamel:#211f23'
  k.cyl(0, 0.416, 0, 0.156, 0.156, 0.93, iron, 12)
  k.cyl(0, 0.221, 0, 0.161, 0.161, 0.019, 'metal:#776f73', 12)
  k.box(0, 1.199, 0, 0.484, 0.679, 0.559, red)
  for (const y of [0.864, 1.517]) k.box(0, y, 0, 0.529, 0.049, 0.584, red)
  k.box(0, 1.549, 0, 0.565, 0.04, 0.634, red)
  k.box(0, 1.177, 0.288, 0.414, 0.549, 0.021, '#96202c')
  k.box(0, 1.177, 0.301, 0.395, 0.535, 0.016, red)
  k.box(0, 1.343, 0.312, 0.319, 0.061, 0.012, iron)
  k.box(0, 1.389, 0.332, 0.347, 0.024, 0.084, red, 0.21)
  k.box(0, 1.126, 0.311, 0.166, 0.223, 0.013, '#efeadc')
  for (let i = 0; i < 5; i++) k.box(0, 1.19 - i * 0.027, 0.319, 0.124, 0.009, 0.006, '#7d7874')
}

export default {
  *paint(k) {
    // Laid below the raised pavement at the turn around the east end.
    pave(k, [at(-2.36, -21.2), at(0.19, -21.2), at(0.19, 0), at(-2.36, 0)], -0.029, 'flags:#c7baa8')
    pave(
      k,
      [
        at(-2.36, 0),
        at(8.51, 0),
        at(8.51, 1.97),
        at(8.32, 2.47),
        at(7.96, 2.83),
        at(7.43, 3.083),
        at(-2.36, 3.083),
      ],
      -0.026,
      'pavers:#9391a2'
    )
    yield
    for (const p of bollards) onGround(k, p, 0, () => concretePost(k))
    onGround(k, postbox, -Math.PI / 2, () => letterBox(k))
  },
} satisfies Place
