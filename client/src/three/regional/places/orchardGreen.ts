import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { bench } from '../girtonGarden'
import { column, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { cycleStand } from '../stEdmundsCycles'
import { at, benches, bins, columns, posts, racks, yaw } from './plans/orchardGreen'

function litter(k: Kit) {
  const green = 'enamel:#215c4d'
  k.cyl(0, 0.346, 0, 0.268, 0.243, 0.817, green, 10)
  k.cyl(0, 0.844, 0, 0.254, 0.263, 0.215, '#1c2420', 10)
  for (const s of [-1, 1]) k.box(s * 0.221, 0.891, 0, 0.052, 0.332, 0.218, green)
  k.ball(0, 1.018, 0, 0.271, 0.251, 0.271, green)
  k.ball(0, 0.951, 0.154, 0.156, 0.173, 0.124, '#161d1a')
  k.cyl(0, 0.526, 0.261, 0.049, 0.049, 0.022, 'metal:#d0ac58', 8, Math.PI / 2)
}

function post(k: Kit) {
  const blue = 'enamel:#2a4573'
  k.cyl(0, 0.37, 0, 0.093, 0.096, 0.907, blue, 8)
  k.cyl(0, 0.826, 0, 0.087, 0.096, 0.089, '#dfd9c8', 8)
  k.cyl(0, 0.905, 0, 0.019, 0.093, 0.101, blue, 8)
}

function bed(k: Kit, l: number, r: number, d: number, size: number) {
  const n = Math.ceil((r - l) / size)
  for (let j = 0; j < n; j++) {
    const u = l + ((j + 0.5) * (r - l)) / n
    const tint = ['#687f3f', '#a2a053', '#596d32', '#838942', '#797551'][j % 5]
    stand(k, at(u, d), yaw, () =>
      leafyShrub(k, [0, 0.015, 0], size * 1.115, 0.539 + (j % 4) * 0.072, foliage(tint), {
        seed: Math.round(37 * u),
        cards: 31,
        size: 0.187,
      })
    )
  }
}

// The apron meets the brick service wing beside the east stair. The
// light landing stops well short of the road around Spindle Close.
// https://www.rightmove.co.uk/house-prices/details/8abd5579-a4e3-40fd-9d00-5a194c27dc5c
function rearApron(k: Kit) {
  pave(
    k,
    [
      at(56.73, -14.05),
      at(56.73, -21.27),
      at(62.82, -24.46),
      at(73.67, -24.71),
      at(97.42, -25.38),
      at(97.42, -12.89),
      at(92.33, -12.89),
      at(92.33, -14.05),
    ],
    -0.014,
    'asphalt:#898688'
  )
  pave(
    k,
    [at(84.52, -14.14), at(84.52, -15.59), at(90.99, -15.59), at(90.99, -14.14)],
    0.012,
    'castConcrete:#b8b0a2'
  )
}

export default {
  *paint(k) {
    // Stone flags below the arcade are behind both service lanes.
    pave(
      k,
      [
        at(15.537, 0.021),
        at(84.167, 0.021),
        at(84.167, 2.281),
        at(78.826, 2.253),
        at(71.553, 5.401),
        at(64.052, 10.312),
        at(58.867, 7.462),
        at(38.521, 7.462),
        at(31.549, 10.472),
        at(18.821, 2.935),
        at(15.537, 2.935),
      ],
      -0.007,
      'flags:#d1b893'
    )
    for (const [i, { point, bikes }] of racks.entries())
      stand(k, point, yaw + Math.PI / 2, () => cycleStand(k, i + 2, bikes))
    for (const p of bins) stand(k, p, yaw, () => litter(k))
    yield
    // The low beds fill the recesses at the ends of the shops. Leave
    // the private flat doors and the passing pavement in front clear.
    bed(k, 1.243, 11.395, 0.368, 1.091)
    bed(k, 88.611, 96.742, 0.257, 1.052)
    bed(k, 7.721, 11.794, 11.478, 0.914)
    rearApron(k)
    yield
    for (const { point, angle } of benches) stand(k, point, angle, () => bench(k, 'enamel:#e3e0d7'))
    for (const p of posts) stand(k, p, yaw, () => post(k))
    for (const [i, p] of columns.entries())
      column(k, p, yaw + ((i ? 1 : -1) * Math.PI) / 2, 6.744, 'metal:#606776')
    yield
    bed(k, 40.185, 44.657, 37.132, 0.86)
    bed(k, 51.693, 56.686, 37.132, 0.867)
  },
} satisfies Place
