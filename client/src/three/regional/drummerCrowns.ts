import { rng } from '../../art/pixel'
import { rigid, type Kit } from '../kit'
import { foliage, leafCard } from '../plants'
import { crowns } from './drummerTrees'

// N Chadwick's view across the station shows broad, open forks above the
// shelter. Keep the instanced trunks and add only the shaded inner sprays.
const green = ['#486036', '#556c42', '#475e39', '#526344']

export function drummerCrowns(k: Kit) {
  for (const [x, z, h, d, leanX, leanZ] of crowns) {
    const rand = rng(Math.round(x * 97 + z * 51))
    const start = rand(2 * Math.PI)
    rigid(k, k.ground(x, z), () => {
      for (let i = 0; i < 6; i++) {
        const f = (i + rand(0.65)) / 6
        const turn = start + i * 2.4 + rand(0.38)
        const y = h * (0.34 + 0.35 * f)
        const u = x + y * leanX,
          v = z + y * leanZ
        const reach = d * (0.235 + rand(0.07)) * (1 - 0.28 * f * f)
        const dx = Math.cos(turn) * reach,
          dz = Math.sin(turn) * reach
        const dy = h * (0.11 + rand(0.055))
        k.rod(u, y, v, u + dx, y + dy, v + dz, 0.13 - f * 0.055, '#584a3d', 4)

        // Vary the roll and pitch of each offshoot. Leave sky between the
        // forks and keep the lowest foliage well above the park footways.
        const { tints, light = 1 } = foliage(green[Math.floor(rand(green.length))])
        for (let j = 0; j < 20; j++) {
          const t = 0.37 + 0.63 * Math.sqrt(rand())
          const a = turn + j * 2.4 + rand(0.4)
          const c = Math.cos(a),
            s = Math.sin(a)
          const up = rand(1.38) - 0.54,
            flat = Math.sqrt(1 - up * up)
          const length = Math.min(d * (0.17 + rand(0.104)), 0.66 * (h - y - t * dy))
          const roll = rand(2.4) - 1.2
          const wide = length * 0.31 * Math.cos(roll),
            lift = length * 0.31 * Math.sin(roll)
          leafCard(
            k,
            (across, along) => [
              u + t * dx + c * flat * length * along - (s * wide + c * up * lift) * across,
              y + t * dy + up * length * along + flat * lift * across,
              v + t * dz + s * flat * length * along + (c * wide - s * up * lift) * across,
            ],
            tints[j % tints.length],
            [0.64 * light, (0.94 + 0.24 * f) * light]
          )
        }
      }
    })
  }
}
