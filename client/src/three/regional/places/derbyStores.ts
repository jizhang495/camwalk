import { rigid, type Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { produceStand } from '../millOddDisplays'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { cup, disc } from '../shopProps'
import { at, stands, yaw } from './plans/derbyStores'

const frame = 'metal:#1e513a',
  dark = '#222523'
const veg = ['#627d34', '#d2ae45', '#763943', '#bd4330', '#91a957', '#d3d8a3', '#e28836']

// Two open steel racks face the road. The top row of trays tips
// forward under the striped hood. Only the back edge holds cabbages.
function rack(k: Kit, n: number, seed: number) {
  const w = n * 0.625
  for (const x of [0, 0.5 * w - 0.038, 0.038 - 0.5 * w]) {
    k.box(x, 0.789, -0.343, 0.032, 1.328, 0.036, frame)
    k.box(x, 0.604, 0.341, 0.032, 0.958, 0.036, frame)
    k.box(x, 0.123, 0, 0.038, 0.052, 0.736, frame)
    k.rod(x, 1.082, 0.341, x, 1.416, -0.343, 0.019, frame, 5)
    for (const z of [-0.296, 0.296]) {
      k.box(x, 0.081, z, 0.042, 0.073, 0.036, 'metal:#757879')
      disc(k, x, 0.058, z + 0.025, 0.057, dark)
      disc(k, x, 0.058, z + 0.029, 0.019, '#aeafa8')
    }
  }
  for (let row = 0; row < 4; row++) {
    const y = 0.158 + 0.341 * row,
      z = row === 3 ? -0.094 : 0
    k.box(0, y, z, w, 0.043, row === 3 ? 0.539 : 0.733, frame)
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5 - n / 2) * 0.625,
        j = seed + i + row * 3
      k.at(x, y, z, 0, () => {
        const tilt = row === 3 ? 0.608 : 0,
          tray = !tilt && j % 7 === 1 ? '#ceb989' : j % 3 ? dark : '#31563b'
        k.box(0, 0.132, 0, 0.579, 0.194, 0.624, tray, tilt)
        if (row === 3) {
          k.box(0, 0.068, 0.293, 0.588, 0.031, 0.046, frame, tilt)
          for (const s of [-1, 1]) k.box(s * 0.273, 0.224, 0.067, 0.023, 0.036, 0.622, frame, tilt)
          if (i === 1 || (i === 2 && seed))
            k.ball(0.064, 0.425, -0.157, 0.131, 0.124, 0.129, i === 1 ? '#71813e' : '#98a568')
          if (j % 3) return
        }
        for (let q = 0; q < 6; q++) {
          const u = ((q % 3) - 1) * 0.169,
            v = q < 3 ? -0.092 : 0.135
          const top = 0.249 - v * Math.sin(tilt) + 0.013 * Math.sin(j + q)
          if (tilt) k.ball(u, top, v + 0.069, 0.081, 0.067, 0.091, veg[j % veg.length])
          else cup(k, u, top, v, 0.051, 0.086, 0.088, veg[j % veg.length], 6)
        }
        if (row !== 3) {
          panel(k, 0, 0.166, 0.316, 0.362, 0.058, j % 2 ? '#754439' : '#354970')
          panel(k, 0.122, 0.238, 0.325, 0.119, 0.07, '#eee8d9')
          panel(k, 0.122, 0.238, 0.328, 0.067, 0.012, dark)
        }
      })
    }
  }
}

export default {
  *paint(k) {
    pave(
      k,
      [
        at(-1.02, -1.19),
        at(17.8, -1.19),
        at(17.8, 0.08),
        at(1.2, 0.08),
        at(0.076, 1.16),
        at(0.076, 5.52),
        at(-1.02, 5.52),
      ],
      0.018,
      'asphalt:#7d7974'
    )
    yield
    for (const [i, [u, n, tall]] of stands.entries()) {
      const [x, z] = at(u, tall ? -0.505 : -0.7)
      rigid(k, k.ground(x, z) + 0.021, () =>
        k.at(x, 0, z, Math.PI + yaw, () => {
          if (tall) rack(k, n, 3 * i)
          else produceStand(k, n, 2, i % 2 ? '#305438' : '#355d3a')
        })
      )
      yield
    }
  },
} satisfies Place
