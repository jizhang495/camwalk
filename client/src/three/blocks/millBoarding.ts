import type { Kit } from '../kit'
import type { P3 } from '../regional/placeParts'

// Tarred, overlapping boards on the Mill Way outbuildings. Return the dark
// bottom lip of each board and run the oak grain horizontally along its face.
const tarred = ['#4c4943', '#544f47', '#4a4845']
export function millBoarding(k: Kit, half: number, low: number, eaves: number, ridge = eaves, wood = tarred) {
  const n = Math.round((ridge - low) / 0.135)
  const step = (ridge - low) / n
  const width = (y: number) =>
    ridge === eaves || y <= eaves ? half : half * Math.max(0, (ridge - y) / (ridge - eaves))
  for (let i = 0; i < n; i++) {
    const y = low + i * step,
      t = y + step
    const l = width(y),
      u = width(t)
    const a: P3 = [-l, y, 0.036],
      b: P3 = [l, y, 0.036],
      c: P3 = [u, t, 0.011],
      d: P3 = [-u, t, 0.011]
    const finish = 'weatheredOak:' + wood[i % wood.length]
    k.tri(a, b, c, finish, [
      [y, -l],
      [y, l],
      [t, u],
    ])
    if (u > 0.001)
      k.tri(a, c, d, finish, [
        [y, -l],
        [t, u],
        [t, -u],
      ])
    k.tri([-l, y - 0.015, 0.016], [l, y - 0.015, 0.016], b, '#282622')
    k.tri([-l, y - 0.015, 0.016], b, a, '#282622')
  }
}
