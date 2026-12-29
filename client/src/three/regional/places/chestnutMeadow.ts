import { rng } from '../../../art/pixel'
import { region } from '../../../geo/region'
import { absolute, type Kit } from '../../kit'
import { length, nearest } from '../../roadPlan'
import type { Place } from '../placePainters'
import { offset } from '../yardPlan'

// Hugh Venables, 6 May 2022, https://www.geograph.org.uk/photo/7395660
// Looking across w1178636690 from the Ridgeway. Green growth gives way
// to a bank of taller dry stems, then shorter grass across the meadow.
// The EA 1 m terrain dips about 20 cm between the cycleway and the field.
const path = region.roads.find((f) => f.id === 'w1234933086')!.points
const link = region.roads.find((f) => f.id === 'w1234933084')!.points
const bend = path.slice(3, 9)
const green = ['#78934b', '#8aa159', '#688443', '#899e59']
const straw = ['#c4ad81', '#d6c69d', '#b5a777', '#c7be93']

// Leave the 1.64 m walking strips clear, including where the link meets
// both arms of the path. The Ridgeway centre stays at least 2.2 m away.
function clear(x: number, z: number) {
  if (nearest(x, z, link[0], link[1]) < 1.45 ** 2) return false
  for (let i = 2; i <= 8; i++) if (nearest(x, z, path[i], path[i + 1]) < 1.45 ** 2) return false
  return true
}

function* paint(k: Kit) {
  const random = rng(7395660)
  // Keep the planting locations independent of the variation within
  // each patch. Scatter individual stems instead of crossing whole fans
  // at one root. Only the fine, tapering ends of the blades show.
  const vary = rng(1178636690)
  const patch = (
    x: number,
    z: number,
    h: number,
    spread: number,
    angle: number,
    count: number,
    dry: boolean,
    tint: number
  ) => {
    for (let i = 0; i < count; i++) {
      const turn = angle + i * 2.4
      const d = i ? spread * (0.5 + vary(0.5)) : 0
      const px = x + Math.cos(turn) * d,
        pz = z + Math.sin(turn) * d
      if (i && (pz > -1493.7 || !clear(px, pz))) continue
      const y = k.ground(px, pz) - 0.08
      const pale = dry && i > 0
      const rise = h * (dry && !pale ? 0.46 : 0.72 + vary(0.36))
      const lean = vary(0.2) - 0.07
      const half = pale ? 0.07 + vary(0.08) : 0.16 + vary(0.11)
      const a = vary(Math.PI),
        dx = half * Math.cos(a),
        dz = half * Math.sin(a)
      const colour = (pale ? straw : green)[tint]
      k.tri(
        [px - lean, y - rise, pz],
        [px + lean + dx, y + rise, pz + dz],
        [px + lean - dx, y + rise, pz - dz],
        'blades:' + colour,
        [
          [0.25, 0],
          [0.49, 1],
          [0.01, 1],
        ],
        [0.86, 1.32, 1.32]
      )
    }
  }

  // The stalks follow the shallow hollow, well back from the tarmac.
  for (let x = -1537; x < -1519; x += 2) {
    absolute(k, () => {
      for (let i = 0; i < 48; i++) {
        const px = x + random(2),
          depth = 2.2 + random(8.5),
          z = -1491.5 - depth
        if (!clear(px, z)) continue
        const crest = depth - 7.1 - Math.sin(px * 0.76)
        const dry = Math.abs(crest) < 0.6 + random(2.2)
        const tint = Math.floor(random(4))
        const h = (dry ? 0.68 : 0.34) + random(0.35)
        const spread = 0.26 + random(0.29)
        const angle = random(6.28)
        // The dry bank thins out towards the walking link on the right.
        const pale = (dry || random() < 0.045) && px < -1528 + vary(4)
        patch(px, z, h, spread, angle, 5, pale, tint)
      }
    })
    yield
  }

  // Low broken tussocks along the two worn margins. Thin out towards
  // the open field on the right, leaving the avenue on the left alone.
  const end = bend.slice(1).reduce((d, p, i) => d + length(bend[i], p), 0)
  for (let start = 0; start < end; start += 4) {
    absolute(k, () => {
      for (let i = 0; i < 30; i++) {
        const edge = i < 16
        const r = edge ? (i % 2 ? -1 : 1) * (1.49 + random(0.66)) : 2.2 + random(20)
        const [x, z] = offset(bend, start + random(Math.min(4, end - start)), r)
        if (!clear(x, z)) continue
        const h = (edge ? 0.22 : 0.18) + random(0.18)
        const dry = random() < 0.16
        const tint = Math.floor(random(4))
        const spread = 0.29 + random(0.26)
        patch(x, z, h, spread, random(6.28), edge ? 3 : 2, dry, tint)
      }
    })
    yield
  }
}

export default { paint } satisfies Place
