import { rng } from '../../../art/pixel'
import { absolute, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { sheetSign } from '../kingStreetEast'
import type { Place } from '../placePainters'
import { sheet, type P3 } from '../placeParts'
import { corners, side } from './plans/chestertonPillbox'

// North and south from the Chisholm Trail, John Sutton, June 2022.
// https://www.geograph.org.uk/photo/7196658
// https://www.geograph.org.uk/photo/7189888
const concrete = 'castConcrete:#948974'
const lip = 4.5,
  radius = 0.45,
  half = side / 2

// The marks had changed by March 2025. Use the later colour distribution
// for an original pattern on the river face. Leave the real recess clear.
// https://www.geograph.org.uk/photo/7989823
function paintMarks(k: Kit, slit: number) {
  sheetSign(
    k,
    [0, lip - 0.91, 0.014],
    side,
    1.82,
    136,
    (ctx, w, h) => {
      const rand = rng(7989823)
      ctx.scale(w / side, h / 1.82)
      ctx.lineJoin = ctx.lineCap = 'round'
      const arc = (x: number, y: number, r: number, tint: string) => {
        ctx.beginPath()
        ctx.arc(x, y, r, 0, 2 * Math.PI)
        ctx.fillStyle = tint
        ctx.fill()
      }
      for (let i = 0; i < 34; i++) {
        arc(rand(side), 0.39 + rand(1.03), 0.15 + rand(0.26), i < 19 ? '#924968' : '#243347')
      }
      for (let i = 0; i < 5; i++) {
        const x = 0.15 + i * 0.64
        ctx.beginPath()
        ctx.moveTo(x, 1.16 + rand(0.38))
        ctx.bezierCurveTo(x + 1, 1.04, x - 0.46, 0.85, x + 0.37, 0.33)
        ctx.lineWidth = 0.36
        ctx.strokeStyle = '#152640'
        ctx.stroke()
        ctx.lineWidth = 0.25
        ctx.strokeStyle = i % 2 ? '#cfac3a' : '#397d99'
        ctx.stroke()
        for (let j = 0; j < 7; j++) {
          arc(x + rand(0.52), 0.18 + rand(1.24), 0.018 + rand(0.03), '#e4ddbc')
        }
      }
      for (let i = 0; i < 410; i++) {
        ctx.clearRect(rand(side), rand(1.82), 0.005 + rand(0.017), rand(0.017))
      }
      ctx.clearRect(half + slit - 0.28, 0.64, 0.56, 0.22)
    },
    { clear: true, roughness: 0.94 }
  )
}

// Each face has its own local frame. The narrow timber shuttering bands
// stop at the reveal. The opening towards the ramp has pale brick infill.
function wall(k: Kit, face: number) {
  const slit = face === 0 ? -0.46 : -0.22
  const run = (l: number, b: number, r: number, t: number, tint: string, z = 0) =>
    sheet(k, [[l, b, z], [r, b, z], [r, t, z], [l, t, z]], tint)
  const main = face === 5 ? 'castConcrete:#756e5e' : concrete
  run(-half, 1.05, half, 2.23, 'castConcrete:#746d5e')
  if (face === 5) {
    // Blind landward face. No public doorway or interior.
    run(-half, 2.23, half, lip, main)
  } else {
    const l = slit - 0.27,
      r = slit + 0.27
    run(-half, 2.23, half, 3.65, main)
    run(-half, 3.85, half, lip, main)
    run(-half, 3.65, l, 3.85, main)
    run(r, 3.65, half, 3.85, main)
    const reveal = (u: number, v: number, d: number): P3[] => [
      [slit - u, 3.75 - v, -d],
      [slit + u, 3.75 - v, -d],
      [slit + u, 3.75 + v, -d],
      [slit - u, 3.75 + v, -d],
    ]
    const mouth = reveal(0.27, 0.1, 0),
      back = reveal(0.235, 0.079, face === 0 ? 0.067 : 0.24)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      sheet(k, [mouth[i], mouth[j], back[j], back[i]], i ? 'castConcrete:#494438' : main)
    }
    sheet(k, back, face === 0 ? 'brick:#ae8b68' : '#1d191c')
  }
  const rand = rng(7196658 + face)
  for (let y = 2.39; y < lip; y += 0.28) {
    const left = -half + rand(0.78)
    if (y < 3.63 || y > 3.86) run(left, y, half - rand(0.23), y + 0.008, '#61594c', 0.004)
  }
  for (let i = 0; i < 16; i++) {
    const x = -half + rand(side - 0.05)
    k.tri([x, lip - 0.13 - rand(0.53), 0.005], [x + 0.04, lip, 0.005], [x, lip, 0.005], '#736953')
  }
  if (face === 2) paintMarks(k, slit)
}

// Roll the shoulders up to the roof, shortening each successive edge to
// meet the adjacent cast without filling over the hexagonal corners.
function roof(k: Kit) {
  const edge = (x: number, i: number): P3 => {
    const a = (i * Math.PI) / 10,
      d = radius * (1 - Math.cos(a))
    return [x * (half - d / Math.sqrt(3)), lip + radius * Math.sin(a), -d]
  }
  for (let i = 0; i < 5; i++) {
    sheet(k, [edge(-1, i), edge(1, i), edge(1, i + 1), edge(-1, i + 1)], concrete)
  }
  sheet(k, [edge(-1, 5), edge(1, 5), [0, lip + radius, -half * Math.sqrt(3)]], 'castConcrete:#9b8f7b')
}

export default {
  *paint(k) {
    for (let i = 0; i < corners.length; i++) {
      const [x, z] = corners[i],
        [u, v] = corners[(i + 5) % 6]
      absolute(k, () =>
        k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () => {
          wall(k, i)
          roof(k)
        })
      )
      yield
    }

    // Scrub at the railway edge, then younger growth where pale tree
    // guards stood in 2022. Keep the intervening bridge wall unobstructed.
    const rand = rng(5071069)
    for (let i = 0; i < 18; i++) {
      const west = i < 6
      const x = west ? 2680.65 + rand(0.98) : 2683.75 + rand(6.3)
      const z = west ? -1837.3 + i * 1.71 : -1837.15 - rand(6.3)
      absolute(k, () => {
        leafyShrub(
          k,
          [x, k.ground(x, z) - 0.05, z],
          west ? 2.2 : 1.1 + rand(0.66),
          west ? 1.82 + rand(1.18) : 0.65 + rand(0.62),
          foliage(i % 3 ? '#61763e' : '#798946'),
          { seed: rand(6.28), cards: west ? 54 : 28 }
        )
        for (let j = 0; j < 7; j++) {
          const u = x + rand(2.5) - 1.25,
            v = z + rand(1.95) - 0.975
          clump(k, [u, k.ground(u, v) - 0.055, v], 0.23 + rand(0.26), 0.6, '#778747', {
            seed: rand(6.28),
            cards: 2,
          })
        }
      })
      yield
    }
  },
} satisfies Place
