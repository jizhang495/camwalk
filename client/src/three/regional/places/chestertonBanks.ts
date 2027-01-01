import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute, rigid, type Kit } from '../../kit'
import { clump, foliage, leafSprays, leafyShrub } from '../../plants'
import { fringe } from '../grantchesterFringe'
import { sheetSign } from '../kingStreetEast'
import type { Place } from '../placePainters'
import { alongParts } from '../placeParts'
import plan, { fork, north, south } from './plans/chestertonBanks'

// August 2024, looking downstream along Cambridge FP 13.
// https://www.geograph.org.uk/photo/7854549
// https://www.geograph.org.uk/photo/7854023
// March 2025, the bank between the two bridges.
// https://www.geograph.org.uk/photo/7989823
const zinc = 'metal:#83898b'
const blue = 'enamel:#1d5790'
const white = '#f4f4ec'

// The upper blade points up w13262169 to Fen Road, the lower along
// w586715859. Only the nearest blade has legible distances.
function blade(k: Kit, upper: boolean) {
  const names = upper
    ? ['Cambridge North', 'Kings Hedges', 'Milton', 'St Ives']
    : ['Abbey', 'Cambridge', "Addenbrooke's"]
  const width = upper ? 0.957 : 0.846,
    height = upper ? 0.315 : 0.232
  const tip = height * 0.27,
    y = height / 2
  k.cyl(0, 0, 0, 0.05, 0.05, height - 0.042, zinc, 8)
  k.box(-width / 2 - 0.041 + tip / 2, 0, 0, width - tip, height, 0.031, blue)
  for (const z of [-0.016, 0.016])
    k.tri([-0.041 - width + tip, -y, z], [-0.041 - width, 0, z], [-0.041 - width + tip, y, z], blue)
  for (const back of [false, true]) {
    sheetSign(
      k,
      [-width / 2 - 0.041, 0, 0.019],
      width,
      height,
      485,
      (ctx, w, h) => {
        ctx.scale(w / width, h / height)
        ctx.save()
        if (back) {
          ctx.translate(width, 0)
          ctx.scale(-1, 1)
        }
        ctx.lineJoin = 'round'
        ctx.strokeStyle = ctx.fillStyle = white
        ctx.lineWidth = 0.011
        ctx.beginPath()
        ctx.moveTo(0.008, y)
        ctx.lineTo(tip + 0.003, 0.009)
        ctx.lineTo(width - 0.009, 0.009)
        ctx.lineTo(width - 0.009, height - 0.009)
        ctx.lineTo(tip + 0.003, height - 0.009)
        ctx.closePath()
        ctx.stroke()
        ctx.lineWidth = 0.034
        ctx.beginPath()
        ctx.moveTo(tip + 0.016, 0.02)
        ctx.lineTo(0.028, y)
        ctx.lineTo(tip + 0.016, height - 0.02)
        ctx.stroke()
        ctx.restore()
        ctx.scale(0.001, 0.001)
        ctx.fillStyle = white
        ctx.font = 'bold 53px Arial'
        const left = back ? 45 : tip * 1000 + 56
        names.forEach((name, i) => {
          const baseline = 71 + i * 69
          ctx.fillText(name, left + (upper && i === 3 ? 74 : 0), baseline, 440)
          if (upper) ctx.fillText(['¼', '1¼', '1½', '13'][i], left + 559, baseline, 60)
        })
        if (upper) {
          ctx.fillStyle = '#c5353c'
          ctx.fillRect(left, 232, 65, 52)
          ctx.fillRect(left + 451, 28, 93, 47)
          ctx.fillStyle = white
          ctx.font = 'bold 41px Arial'
          ctx.fillText('51', left + 9, 273)
          // The station marker and small cycle symbol share the blue face.
          ctx.translate(left + 456, 33)
          ctx.fill(new Path2D('M0 7h32L20 0h12l25 14H0z M83 30H51l12 7H51L26 23h57z'))
          ctx.translate(196, 134)
          ctx.strokeStyle = white
          ctx.lineWidth = 7
          ctx.stroke(new Path2D('M0 0l18-27h36L35 0H0 M35 0l-16-39h-14 M70 0L48-48h16'))
          for (const x of [0, 70]) {
            ctx.beginPath()
            ctx.arc(x, 0, 22, 0, Math.PI * 2)
            ctx.stroke()
          }
        }
      },
      { clear: true, yaws: [back ? Math.PI : 0] }
    )
  }
}

function fingerpost(k: Kit) {
  k.cyl(0, 1.29, 0, 0.043, 0.043, 2.752, zinc, 9)
  k.cyl(0, 2.662, 0, 0.05, 0.05, 0.025, 'metal:#666f72', 9)
  k.at(0, 2.485, 0, -1.18, () => blade(k, true))
  k.at(0, 2.19, 0, -2.75, () => blade(k, false))
  k.at(0, 1.843, 0, -1.75, () => {
    k.box(0, 0, 0.046, 0.33, 0.411, 0.014, 'enamel:#192e51')
    k.sign(0, 0, 0.055, 0.212, 0.054, 'NOTICE', 'transparent', white, 0, { font: 'Arial', border: false })
    for (const y of [-0.041, 0.04]) k.box(0, y, 0.055, 0.246, 0.004, 0.002, white)
  })
}

// A straw-coloured strip against the paving. The closest plants to the
// water are taller. Keep the turn onto the Fen Road link unobstructed.
function* verge(k: Kit, line: Vec2[], edge: number) {
  const rand = rng(7854549)
  yield* alongParts(k, line, 1.2, (w) => {
    for (let i = 0; i < 27; i++) {
      const x = rand(w) - w / 2,
        n = rand(1.85),
        z = edge + n
      const spike = n > 0.87 && rand() < 0.055
      const height = spike ? 0.44 + rand(0.18) : 0.14 + n * 0.123 + rand(0.13)
      const tint = n < 0.48 ? '#ad9d68' : spike ? '#97814e' : '#84904c'
      rigid(k, k.ground(x, z), () =>
        clump(k, [x, -0.055, z], height, 0.21 + rand(0.22), tint, {
          seed: rand(6.28),
          cards: 1,
          spikes: spike,
        })
      )
    }
  })
}

export default {
  *paint(k) {
    rigid(k, k.ground(...fork), () => k.at(fork[0], 0, fork[1], 0, () => fingerpost(k)))
    yield
    yield* fringe(k, north.slice(0, 4), false)
    yield* fringe(k, north.slice(3), true)
    yield* fringe(k, south, true)
    // The raised lip ends among low sedges at both ends of the reach.
    for (const [x, z] of [north[0], north.at(-1)!]) {
      rigid(k, k.ground(x, z), () => {
        for (let i = -4; i <= 4; i++) {
          clump(k, [x - i * 0.035, -0.18, z + i * 0.092], 0.52, 0.33, '#889746', {
            seed: i * 2.3,
            cards: 4,
          })
        }
      })
    }
    yield* verge(
      k,
      [
        [2578, -1791],
        [2588.6, -1795.28],
      ],
      1.85
    )
    yield* verge(
      k,
      [
        [2588.6, -1795.28],
        [2610, -1804.1],
        [2627.8, -1809.9],
      ],
      2.06
    )
    // The inland thicket runs along the towpath edge, swallowing the
    // bases of the trees. Keep both sides of the turn by the post free.
    const rand = rng(7854023)
    yield* alongParts(
      k,
      [
        [2593.6, -1797.33],
        [2610, -1804.1],
        [2627.8, -1809.9],
        [2639.3, -1812.4],
        [2659, -1815.39],
      ],
      1.31,
      () => {
        const z = -3.48 - rand(0.6),
          h = 1.74 + rand(1.25)
        const leaves = foliage(rand() < 0.5 ? '#536c35' : '#6c8046')
        rigid(k, k.ground(0, z), () => {
          leafyShrub(k, [0, -0.19, z], 2.84, h, leaves, { seed: rand(6.28), cards: 35 })
          leafSprays(k, [0, 0.76 * h, z], 0.84, leaves, rand, 14)
        })
      }
    )
    // The isolated tree above the north path and the more distant
    // clusters behind the jetty have breaks between the shrubs.
    for (const [x, z] of plan.trees.slice(10)) {
      absolute(k, () => {
        for (let i = -1; i <= 1; i++) {
          const u = x + i * 0.89,
            v = z + rand(0.47) - 0.23
          leafyShrub(
            k,
            [u, k.ground(u, v) - 0.07, v],
            1.51 + rand(0.66),
            0.87 + rand(0.98),
            foliage(i ? '#5a733c' : '#708947'),
            { seed: rand(6.28), cards: 42 }
          )
        }
      })
      yield
    }
  },
} satisfies Place
