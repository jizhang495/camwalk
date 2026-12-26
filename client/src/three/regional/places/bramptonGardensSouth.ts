import { rigid, type Kit } from '../../kit'
import { pickets, shrubs } from '../bramptonGarden'
import type { Place } from '../placePainters'
import { along, glazed, pave } from '../placeParts'
import { apron, back, front, gates, hydrant, lattice, pales, piers, window, yaw } from './plans/bramptonGardensSouth'

const red = 'matte:#6b2f28',
  green = 'matte:#2f6b52',
  iron = 'enamel:#8f4a36'

/** Upright red boards, a green rail, a lattice over it and red balls on the posts. */
function latticed(k: Kit, i: number) {
  along(k, lattice[i], 1.06, (size, _, last) => {
    k.box(0, 0.33, 0, size, 0.6, 0.02, red)
    const n = Math.round(size / 0.1)
    for (let j = 1; j < n; j++) k.box((j / n - 0.5) * size, 0.33, 0, 0.012, 0.58, 0.028, 'matte:#4c201c')
    for (const y of [0.05, 0.66, 0.99]) k.box(0, y, 0, size, 0.06, 0.05, green)
    // Two layers of thin laths that cross.
    const laths = Math.round(size / 0.105)
    for (let j = 0; j < laths; j++)
      for (const s of [-1, 1])
        k.box(((j + 0.5) / laths - 0.5) * (size - 0.18), 0.825, s * 0.006, 0.018, 0.36, 0.008, green, 0, 0, s * 0.72)
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) {
      k.box(x, 0.53, 0, 0.085, 1.06, 0.085, green)
      k.ball(x, 1.12, 0, 0.065, 0.065, 0.065, 'matte:#8a3a30')
    }
  })
}
function leaf(k: Kit, i: number) {
  along(k, gates[i], 4, (size) => {
    for (const y of [0.12, 0.5, 0.94]) k.box(0, y, 0, size, 0.03, 0.016, iron)
    const n = Math.round(size / 0.1)
    for (let j = 0; j <= n; j++) k.box((j / n - 0.5) * size, 0.53, 0, 0.014, 0.86, 0.014, iron)
    for (const x of [-1, 1]) k.box((x * size) / 2, 0.52, 0, 0.032, 0.96, 0.032, iron)
  })
}

const place: Place = {
  *paint(k) {
    yield* pickets(k, pales)
    for (let i = 0; i < lattice.length; i++) latticed(k, i)
    yield
    pave(k, apron, 0.012, 'flags:#cfc8ba')
    for (const [x, z] of piers)
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0, z, yaw, () => {
          k.box(0, 0.5, 0, 0.44, 1.2, 0.44, 'brick:#a5714f')
          k.box(0, 1.13, 0, 0.54, 0.09, 0.54, 'stone:#b9b19f')
        })
      )
    for (let i = 0; i < gates.length; i++) leaf(k, i)
    rigid(k, k.ground(...window), () =>
      k.at(window[0], 0, window[1], yaw, () => glazed(k, 0, 4, 1.6, 1.15, { frame: '#f0eee6' }))
    )
    // Cream post with a white plate and a black H.
    rigid(k, k.ground(...hydrant), () =>
      k.at(hydrant[0], 0, hydrant[1], yaw, () => {
        k.box(0, 0.2, 0, 0.15, 0.5, 0.09, 'matte:#d9c68c')
        k.box(0, 0.47, 0, 0.21, 0.27, 0.1, 'matte:#d9c68c')
        k.box(0, 0.475, 0.052, 0.17, 0.22, 0.006, 'matte:#eceae0')
        for (const s of [-1, 1]) k.box(s * 0.045, 0.475, 0.058, 0.028, 0.15, 0.006, 'matte:#1f2022')
        k.box(0, 0.475, 0.0582, 0.07, 0.028, 0.006, 'matte:#1f2022')
      })
    )
    yield
    yield* shrubs(k, front, 90)
    yield* shrubs(k, back, 46)
  },
}
export default place
