import type { Kit } from '../../kit'
import { ospreyGarage } from '../ospreyGarages'
import type { Place } from '../placePainters'
import { plots, links, utility } from '../ploughmanGardens'
import { lowerBay, ploughHouse, utilityBuilding } from '../ploughmanHouses'
import { ploughmanFlats } from '../ploughmanFlats'
import { paintYard, rails, stand } from '../yardParts'
import { flats, hoop, low, seat, yards, studios, yaw, swing, spring, spinner } from './plans/ploughmansWay'

const homes: NonNullable<Place['homes']> = {}
for (const id of flats) homes[id] = ploughmanFlats
for (const id of studios)
  homes[id] = (k, f) => {
    const [a, b, c, d] = f.points
    ospreyGarage(k, { ...f, points: [b, c, d, a] }, true)
  }

homes[utility] = utilityBuilding
for (const plot of plots) {
  const [id, n] = plot
  const link = links.find((l) => l.n === n)
  homes[id] = (k, f) => {
    ploughHouse(k, f, plot)
    if (link) lowerBay(k, link)
  }
}

// Galvanised splayed legs, blue end clamps and two hanging seats.
// All three small play fittings sit on the rubber surface inside
// the railing. The precise designs are estimates from the far side.
function playEquipment(k: Kit) {
  const steel = 'metal:#b9bfc0'
  const blue = 'enamel:#2568aa'
  const coal = 'matte:#302e2d'
  stand(k, swing, yaw + Math.PI / 2, () => {
    k.box(0, 2.119, 0, 3.771, 0.117, 0.101, steel)
    for (const end of [-1, 1]) {
      const x = end * 1.734
      for (const s of [-1, 1]) {
        k.rod(x, -0.076, s * 1.086, x, 2.112, 0, 0.051, steel, 8)
        k.rod(x, 1.761, s * 0.174, x, 2.11, 0, 0.069, blue, 8)
      }
      k.box(x, 2.117, 0, 0.194, 0.166, 0.158, blue)
      const cx = end * 0.813
      for (const s of [-1, 1]) {
        k.cyl(cx + s * 0.383, 2.108, 0, 0.097, 0.096, 0.085, blue, 8, 0, 0, Math.PI / 2)
        k.rod(cx + s * 0.383, 2.052, 0, cx + s * 0.253, 0.477, 0, 0.013, 'metal:#55554e', 6)
        for (const line of [-1, 1])
          k.rod(cx + s * 0.253, 0.484, 0, cx + s * 0.253, 0.424, line * 0.139, 0.014, steel, 5)
      }
      k.box(cx, 0.403, 0, 0.561, 0.052, 0.331, coal)
    }
  })
  stand(k, spring, yaw + Math.PI / 2, () => {
    for (let i = 0; i < 21; i++) {
      const a = i * Math.PI * 0.32,
        b = a + Math.PI * 0.32
      k.rod(
        0.109 * Math.cos(a),
        i * 0.018,
        0.109 * Math.sin(a),
        0.109 * Math.cos(b),
        (i + 1) * 0.018,
        0.109 * Math.sin(b),
        0.023,
        'enamel:#d25536',
        6
      )
    }
    k.box(0, 0.437, 0, 0.526, 0.106, 0.303, blue)
    k.rod(0.155, 0.395, 0, 0.432, 0.719, 0, 0.162, 'enamel:#eae7df', 8)
    k.box(0.413, 0.769, 0, 0.259, 0.211, 0.245, 'enamel:#ebebe5')
    k.cyl(0.299, 0.654, 0, 0.027, 0.027, 0.411, blue, 7, Math.PI / 2)
    for (const s of [-1, 1]) k.ball(0.478, 0.769, s * 0.128, 0.029, 0.028, 0.011, coal)
  })
  stand(k, spinner, yaw, () => {
    k.cyl(0, 0.182, 0, 0.066, 0.069, 0.579, steel, 8)
    k.box(0, 0.449, 0, 0.759, 0.067, 0.457, 'enamel:#568d46')
    for (const x of [-0.313, 0.313]) k.box(x, 0.556, 0, 0.051, 0.231, 0.39, 'enamel:#509442')
  })
}

function play(k: Kit) {
  playEquipment(k)
  stand(k, seat, yaw + Math.PI / 2, () => {
    const steel = 'metal:#6f7775'
    for (const x of [-0.871, 0.871]) {
      k.box(x, 0.146, 0, 0.141, 0.553, 0.329, 'castConcrete:#c6beb1')
      k.box(x, 0.404, 0, 0.163, 0.065, 0.486, steel)
    }
    for (let i = -2; i <= 2; i++)
      k.box(0, 0.469, i * 0.104, 2.459, 0.059, 0.093, i % 2 ? 'matte:#c1b9a9' : 'matte:#b6b6b0')
  })
  stand(k, hoop, yaw, () => {
    const blue = 'enamel:#273745'
    k.cyl(0, 0.447, 0, 0.043, 0.067, 1.179, blue, 10)
    k.cyl(0, 0.059, 0, 0.136, 0.157, 0.092, 'metal:#273034', 9)
    const r = 0.538
    for (let i = 0; i < 18; i++) {
      const a = (i * Math.PI) / 9,
        b = ((i + 1) * Math.PI) / 9
      k.rod(
        r * Math.cos(a),
        0.979 + r * Math.sin(a),
        0,
        r * Math.cos(b),
        0.979 + r * Math.sin(b),
        0,
        0.03,
        blue,
        6
      )
    }
    k.rod(-r, 0.979, 0, r, 0.979, 0, 0.023, blue, 6)
    k.cyl(0, 0.979, 0, 0.077, 0.077, 0.135, 'metal:#496172', 10, Math.PI / 2)
  })
}

export default {
  homes,
  *paint(k) {
    yield* paintYard(k, yards)
    for (const { line, height, tint } of low) {
      rails(
        k,
        line,
        height,
        'castConcrete:#c1bba9',
        'castConcrete:#d8cdbb',
        0.079,
        tint.startsWith('enamel:') ? tint : undefined
      )
      yield
    }
    play(k)
  },
} satisfies Place
