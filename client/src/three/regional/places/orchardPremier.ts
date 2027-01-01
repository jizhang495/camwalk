import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { accessiblePairs } from '../orchardHotelBays'
import { ironFence, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { thicket } from '../ruralParts'
import plan, {
  bayPitch,
  deck,
  east,
  eastYaw,
  garden,
  lamp,
  lobby,
  signs,
  west,
  westYaw,
} from './plans/orchardPremier'

// Ten accessible spaces on w262264248. Follow the splay towards the
// timber screen without running the chevrons into the central aisle.
function parking(k: Kit) {
  const front = (u: number) => 1.532 + Math.max(0, u - 11.944) * 0.168
  pave(
    k,
    [
      east(0.382, -0.251),
      east(33.854, -0.263),
      deck(16.012, -4.985),
      deck(11.411, -5.084),
      east(12.167, 7.522),
      east(0.574, 7.432),
    ],
    -0.008,
    'herringbone:#d4b991'
  )
  accessiblePairs(k, 5, bayPitch, (u, v) => east(1.013 + u, front(1.013 + u) + v))
  for (const x of signs)
    stand(k, east(x, 1.272), eastYaw, () => {
      k.cyl(0, 0.653, 0, 0.024, 0.029, 1.512, 'metal:#8f9293', 6)
      k.box(0, 1.286, 0, 0.284, 0.357, 0.033, '#eeeae1')
      k.box(0, 1.342, 0.021, 0.218, 0.196, 0.014, '#334d78')
      k.sign(0, 1.358, 0.037, 0.151, 0.16, 'P', 'transparent', '#f9f3df', 0, { border: false, height: 0.884 })
      for (let j = 0; j < 2; j++) k.box(0, 1.151 + j * 0.039, 0.023, 0.191, 0.016, 0.011, '#777370')
    })
  for (const [name, bed, w, h] of plan.walls) {
    if (name !== 'court') thicket(k, bed, w, h, { size: 0.236, rough: 0.141, sprays: 13 })
  }
  // A short planted strip ends the last paired bay at the timber screens.
  stand(k, deck(15.351, -17.616), eastYaw, () => {
    for (let i = 0; i < 3; i++)
      leafyShrub(k, [0, 0.169, (i - 1) * 0.756], 1.157, i === 1 ? 1.881 : 1.166, foliage('#6b743f'), {
        seed: 7 * i,
        cards: 98,
        size: 0.277,
      })
  })
  stand(k, lamp, eastYaw, () => {
    k.cyl(0, 2.268, 0, 0.042, 0.068, 4.824, 'metal:#8e8e82', 7)
    k.box(0, 4.628, 0.218, 0.121, 0.093, 0.497, 'metal:#8c8b88')
    k.box(0, 4.584, 0.353, 0.118, 0.033, 0.263, '#e9e4d5')
  })
}

function court(k: Kit) {
  // Retain the raised Ring Fort pavement. The flatter customer entrance
  // starts at the garden and continues towards the accessible bays.
  pave(
    k,
    [
      west(-2.016, 4.451),
      west(-1.203, -0.916),
      lobby(5.316, -2.891),
      lobby(14.692, -6.961),
      lobby(17.513, 1.582),
      lobby(10.362, 3.547),
      lobby(1.921, 7.474),
    ],
    -0.012,
    'flags:#d3b994'
  )
  pave(
    k,
    [west(-25.663, -1.432), west(-17.966, -1.445), west(-17.968, 4.721), west(-25.224, 2.133)],
    -0.008,
    'flags:#c6af91'
  )
  pave(k, garden, -0.006, 'soil:#654e3a')
  ironFence(k, garden, 0.986)
  for (let i = 0; i < 16; i++) {
    const x = -16.934 + i * 0.874
    stand(k, west(x, 0.429 + 0.175 * Math.sin(i)), westYaw, () => {
      leafyShrub(
        k,
        [0, 0.015, 0],
        0.958,
        0.532 + 0.087 * Math.sin(i * 3),
        foliage(i % 2 ? '#64743e' : '#536337'),
        { seed: i, cards: 39, size: 0.246 }
      )
    })
  }
}
export default {
  *paint(k) {
    court(k)
    yield
    parking(k)
  },
} satisfies Place
