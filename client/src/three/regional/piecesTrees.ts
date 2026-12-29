import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { later, rigid, type Kit } from '../kit'
import { foliage, leafCard } from '../plants'

// Three distinctive crowns in N Chadwick's July 2023 view of Christ's Pieces.
// The trees at the edges of the photograph are about 45 and 55 m away. Use
// small sprays around substantial boughs to keep the same silhouette at zoom.
type Point = [number, number, number]
type Crown = {
  at: Vec2
  height: number
  radius: number
  clear: number
  girth: number
  lean?: Vec2
  colours: string[]
}

// Spray a branch in several directions. Keep the long leaves inside the
// crown, then split each shoot into smaller twigs at its outer end. Looking
// up through the low canopy should reveal gaps between the branches.
function tuft(k: Kit, p: Point, r: number, h: number, colour: string, rand: ReturnType<typeof rng>) {
  const { tints, light = 1 } = foliage(colour)
  const start = rand(2 * Math.PI)
  const count = Math.max(26, Math.min(42, Math.round(r * h * 2.6)))

  function shoot(root: Point, turn: number, up: number, reach: number, half: number, bright: number): Point {
    const c = Math.cos(turn)
    const s = Math.sin(turn)
    const flat = Math.sqrt(1 - up * up)
    const dx = c * flat * reach * r
    const dy = up * reach * h
    const dz = s * flat * reach * r
    // Roll each twig independently to break up the even outline at eye level.
    const roll = rand(2.6) - 1.3
    const across = half * Math.cos(roll)
    const lift = half * Math.sin(roll)
    const tint = tints[Math.floor(rand(tints.length))]
    leafCard(
      k,
      (u, v) => [
        root[0] + dx * v - (s * across + c * up * lift) * u,
        root[1] + dy * v + flat * lift * u,
        root[2] + dz * v + (c * across - s * up * lift) * u,
      ],
      tint,
      [bright * 0.76, bright * 1.14]
    )
    return [root[0] + dx, root[1] + dy, root[2] + dz]
  }

  for (let i = 0; i < count; i++) {
    const a = start + i * 2.39996 + rand(0.27)
    const up = (2 * (i + 0.5)) / count - 1
    const reach = 0.46 + rand(0.17)
    const bright = light * (1.14 + up * 0.19 + rand(0.26))
    const bud = shoot(p, a, up, reach, r * (0.12 + rand(0.05)), bright * 0.85)
    for (const side of [-1, 1]) {
      const angle = a + side * (0.16 + rand(0.93))
      const tilt = 0.6 * up + rand(0.68) - 0.3
      const length = (1 - reach) * (0.67 + rand(0.39))
      shoot(bud, angle, tilt, length, r * length * (0.19 + rand(0.09)), bright)
    }
  }
}

export function piecesTree(k: Kit, tree: Crown) {
  const {
    at: [x, z],
    height,
    radius,
    clear,
    girth,
    colours,
    lean = [0, 0],
  } = tree
  const rand = rng(Math.round(x * 97 + z * 51))
  const rise = height - clear
  const bark = '#483d33'
  const on = (y: number): Point => {
    const f = Math.min(1, y / (clear + 1.5))
    return [x + f * lean[0], y, z + f * lean[1]]
  }
  later(k, () =>
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 0.1, z, girth * 0.98, girth * 1.5, 0.36, bark, 8)
      const fork = on(clear)
      k.rod(x, -0.04, z, ...fork, girth, bark, 9)
      const stem = on(clear + rise * 0.61)
      k.rod(...fork, ...stem, girth * 0.69, bark, 7)
      tuft(k, on(clear + rise * 0.48), radius * 0.58, rise * 0.37, colours[0], rand)
      const turn = rand(6)
      for (let i = 0; i < 16; i++) {
        const f = i / 15
        const a = turn + i * 2.4 + rand(0.4)
        const reach = radius * (0.55 + rand(0.11)) * Math.sqrt(1 - f ** 3)
        const y = clear + rise * (0.21 + 0.58 * f + rand(0.045))
        const root: Point = [
          fork[0] + (stem[0] - fork[0]) * f,
          fork[1] + (stem[1] - fork[1]) * f,
          fork[2] + (stem[2] - fork[2]) * f,
        ]
        const tip: Point = [x + lean[0] + reach * Math.cos(a), y, z + lean[1] + reach * Math.sin(a)]
        const elbow: Point = [
          root[0] * 0.61 + tip[0] * 0.39,
          root[1] * 0.4 + y * 0.6,
          root[2] * 0.61 + tip[2] * 0.39,
        ]
        k.rod(...root, ...elbow, girth * 0.41, bark, 5)
        k.rod(...elbow, ...tip, girth * 0.21, bark, 4)
        const h = Math.min(y - clear, rise * (0.2 + rand(0.065)))
        tuft(k, tip, radius * (0.4 + rand(0.13)), h, colours[i % colours.length], rand)
      }
    })
  )
}
