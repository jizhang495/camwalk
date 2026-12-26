import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import {
  common,
  commonLines,
  dwarfHigh,
  dwarfs,
  frameOfRow,
  porch,
  doorsteps,
  screen,
  screenLines,
  shrubAt,
  shrubs,
  small,
  walkWall,
  white,
} from '../brunswickPlan'
import { along, gardenWall, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'

// The ground before 1 to 10 Brunswick Walk, after the photographs cited in brunswickWalk.ts: a
// walk of worn flagstones, dwarf walls of old brick, narrow beds with roses and box, black
// posts with ball tops and three rails along Midsummer Common, and the high wall before No 1 with
// ivy over its coping and a door of flaking green paint. The planting is an estimate except
// before the white houses.
const iron = 'enamel:#1d2023',
  brickwork = 'stock:#c3b594',
  cope = 'stone:#a59b86',
  at = frameOfRow('walk')

function posts(k: Kit, line: Vec2[]) {
  const { high } = common
  along(k, line, 3, (size, _, last) => {
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) {
      k.box(x, high / 2 - 0.05, 0, 0.09, high + 0.1, 0.09, iron)
      k.box(x, high + 0.02, 0, 0.12, 0.05, 0.12, iron)
      k.ball(x, high + 0.1, 0, 0.06, 0.07, 0.06, iron)
    }
    for (const y of [0.32, 0.58, 0.84]) k.rod(-size / 2, y, 0, size / 2, y, 0, 0.014, iron, 5)
  })
}
const place: Place = {
  *paint(k) {
    // Flagstones from the dwarf walls to the fence, in pieces which follow the ground.
    for (let x = -1.4; x < 66.6; x += 4) {
      const end = Math.min(x + 4, 66.8)
      pave(k, [at(x, walkWall + 0.08), at(end, walkWall + 0.08), at(end, common.out - 0.12), at(x, common.out - 0.12)], 0.012, 'flags:#bdb2a0') // prettier-ignore
      if (Math.round(x) % 3 === 0) yield
    }
    for (const [l, r] of dwarfs) {
      gardenWall(k, [at(l, walkWall), at(r, walkWall)], dwarfHigh - 0.06, brickwork, cope, 0.24)
      pave(k, [at(l + 0.1, 0.06), at(r - 0.1, 0.06), at(r - 0.1, walkWall - 0.14), at(l + 0.1, walkWall - 0.14)], 0.01, 'soil:#6b6046') // prettier-ignore
      yield
    }
    const paths: [number, number][] = [
      ...white.map((h): [number, number] => [h.l + h.door, porch.out + porch.steps * porch.going - 0.04]),
      ...doorsteps.map((d): [number, number] => [d.x, d.out - 0.04]),
    ]
    for (const [x, near] of paths) pave(k, [at(x - 0.6, near), at(x + 0.6, near), at(x + 0.6, walkWall + 0.1), at(x - 0.6, walkWall + 0.1)], 0.016, 'flags:#b9ad94') // prettier-ignore
    yield
    // A low wall divides the white houses from No 8.
    for (const l of [small[0].l, ...small.slice(1, 8).map((h) => h.l)]) gardenWall(k, [at(l, 0.08), at(l, walkWall - 0.14)], 0.5, brickwork, cope, 0.2) // prettier-ignore
    for (const s of shrubs) {
      if (s[0] !== 'walk') continue
      const [x, z] = shrubAt(s)
      shrub(k, x, z, s[3], s[4])
    }
    yield
    for (const line of screenLines) gardenWall(k, line, screen.high - 0.1, 'stock:#c2ab7e', 'stock:#a08c66', 0.25)
    // Ivy hangs over the wall on both sides.
    const [d0, d1] = screen.door
    for (let i = 0; i < 22; i++) {
      const x = screen.from + 0.1 + i * 0.27,
        [u, v] = at(x, walkWall + (i % 2 ? 0.12 : -0.02)),
        drop = 0.32 + 0.5 * Math.max(0, 1 - i / 9) + 0.1 * ((i * 7) % 3)
      along(k, [[u - 0.1, v], [u + 0.1, v]], 1, () => k.ball(0, screen.high + 0.12 - drop * 0.6, 0, 0.3, drop, 0.27, i % 3 ? 'foliage:#3f5f2e' : 'foliage:#4c6d36')) // prettier-ignore
    }
    yield
    along(k, [at(d0, walkWall), at(d1, walkWall)], 2, (size) => {
      k.box(0, 1.02, 0, size - 0.12, 2.04, 0.06, 'enamel:#4c6b52')
      for (let i = -2; i <= 2; i++) k.box((i * size) / 6, 1.02, 0.034, 0.014, 2, 0.01, '#33463a')
      for (const s of [-1, 1]) k.box(s * (size / 2 - 0.04), 1.05, 0, 0.09, 2.1, 0.16, '#2c332d')
      k.box(0, 2.12, 0, size + 0.02, 0.1, 0.18, '#2c332d')
      k.box(0, 2.27, 0, size + 0.1, 0.24, 0.24, 'stock:#c2ab7e')
      k.ball(size / 2 - 0.2, 1, 0.06, 0.03, 0.03, 0.03, 'metal:#8a7a4e')
    })
    for (const line of commonLines) {
      posts(k, line)
      yield
    }
  },
}
export default place
