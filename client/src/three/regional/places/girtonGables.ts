import { rng } from '../../../art/pixel'
import { absolute, rigid, type Kit } from '../../kit'
import { foliage, leafCard, leafyShrub } from '../../plants'
import { house } from '../girtonPair'
import type { Place } from '../placePainters'
import { boardFence, gravelUV, pave } from '../placeParts'
import { thicket } from '../ruralParts'
import { at, boards, clipped, cypress, verge } from './plans/girtonGables'

// Geograph 6963262, 12 September 2021. The gravel opens at the south
// end of the hedge. Keep a second mouth by the north door and room for
// a turn into either garage. The first five corners follow the survey.
function gravel(k: Kit) {
  pave(
    k,
    [
      at(5.85, 0.05),
      [-2018.7, -2572.8],
      [-2016.5, -2572.4],
      [-2017.2, -2568.9],
      [-2017.7, -2565.9],
      [-2019.9, -2566.3],
      at(18.12, 0.01),
      at(18.12, 0.87),
      at(22.82, 0.87),
      at(22.82, 0.01),
      at(26.63, 0.01),
      verge(26.63),
      verge(23.82),
      at(23.14, 13.96),
      at(23.14, 8.74),
      at(12.58, 8.74),
      verge(12.58),
      verge(5.85),
    ],
    -0.01,
    'looseGravel:#c2a680',
    gravelUV
  )
}

// The narrow tree has long, hanging sprays. Bring the tips down in
// overlapping strands from the shared crown, clear of the drive below.
function trailingTips(k: Kit) {
  const [x, z] = cypress
  const { tints } = foliage('#435833')
  rigid(k, k.ground(x, z), () => {
    for (let i = 0; i < 26; i++) {
      const t = i / 26
      const angle = i * 2.4
      const c = Math.cos(angle),
        s = Math.sin(angle)
      const height = 4.8 + t * 4.53
      const radius = (1.38 - t * 1.01) * (1 + 0.14 * Math.sin(4.2 * i))
      const spray = (from: number, y: number, out: number, drop: number, offset: number) =>
        leafCard(
          k,
          (u, v) => {
            const reach = radius * (from + out * v),
              across = offset + 0.19 * u
            return [x + c * reach - s * across, y - drop * v, z + s * reach + c * across]
          },
          tints[i % tints.length]
        )
      spray(0, height, 0.79, 0.18, 0)
      for (const side of [-1, 1]) {
        const fall = 0.61 + 0.14 * Math.sin(i * 3.7 + side)
        spray(0.5, height - 0.09, 0.43, fall, side * 0.09)
        spray(0.8, height - 0.78 * fall, 0.19, fall + 0.07, side * 0.16)
        spray(0.95, height - 1.54 * fall, 0.11, fall - 0.08, side * 0.2)
      }
    }
  })
}

// The clipped crown rolls over towards the road and small shoots hang
// just over the paling. Keep them within the verge behind the pavement.
function hedgeTips(k: Kit) {
  const rand = rng(6963262)
  const { tints } = foliage('#5d7636')
  absolute(k, () => {
    for (let i = 0; i < 110; i++) {
      const along = 12.95 + (9.73 * (i + rand())) / 110
      const base = k.ground(...verge(along, 6.07))
      const tip = (height: number, out: number, rise: number, reach: number, light: number) => {
        const yaw = rand(0.37) - 0.185
        const offset = rand(0.14) - 0.07
        leafCard(
          k,
          (u, v) => {
            const [x, z] = verge(along + offset + yaw * v + 0.071 * u, 6.07 - out - reach * v)
            return [x, base + height + rise * v - 0.04 * u, z]
          },
          tints[i % tints.length],
          [light * 0.68, light]
        )
      }
      tip(2.57 + rand(0.11), 0.18, 0.17 + rand(0.15), 0.17, 1.22)
      tip(1.84 + rand(0.26), 0.36, 0.18 + rand(0.23), 0.18, 0.98)
      tip(1.4 + rand(0.21), 0.38, -0.28 - rand(0.23), 0.25, 0.84)
    }
  })
}

export default {
  homes: { w925168462: house, w925168460: house },
  *paint(k) {
    gravel(k)
    yield
    boardFence(k, boards, 1.21, '#523424')
    thicket(k, clipped, 0.97, 2.8, {
      core: ['#46612b', '#496329'],
      tints: foliage('#60763b').tints,
      sprays: 9,
      rough: 0.023,
      size: 0.32,
    })
    hedgeTips(k)
    trailingTips(k)
    yield
    for (const [i, h] of [0.81, 0.55, 0.42, 0.54, 0.69, 0.99, 0.89].entries()) {
      const [x, z] = at(18.52 + 0.649 * i, 0.42)
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.025, z], 0.91, h, foliage(i % 3 ? '#4b602d' : '#6c7f32'), {
          seed: i,
          cards: 48,
          size: 0.287,
        })
      )
    }
  },
} satisfies Place
