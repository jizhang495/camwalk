import { rigid, type Kit } from '../../kit'
import { yawOf } from '../../roadPlan'
import type { Place } from '../placePainters'
import type { P3 } from '../placeParts'
import { left, post, right, span } from './plans/knott'

// The Knott. Cambridge 23/02696/FUL §§10.69 and 10.171 retain the
// boundary wall and the two access points. Stephen Craven, 25 August 2025,
// https://www.geograph.org.uk/photo/8138634. Estimate the wall steps,
// stone caps and lime staining. Omit the construction screens.
const brick = 'brick:#aeabb6:#9a8979:0.86'
const plinth = 'paintedStock:#d9c9b1'
const course = 'brick:#938b94:#7e7164:0.84'
const coping = 'tooledStone:#8f836f'
const ledge = 'honedStone:#716658'

function gatepost(k: Kit, x: number, ground: number, high: number) {
  const y = ground + high
  k.box(x, ground - 0.025, 0, post, 0.35, post, plinth)
  k.box(x, (y + ground - 0.15) / 2, 0, post, high - 0.45, post, brick)
  k.box(x, y - 0.26, 0, post + 0.036, 0.08, post + 0.036, course)
  k.box(x, y - 0.19, 0, 0.69, 0.06, 0.69, ledge)
  const corners: P3[] = [
    [x - 0.345, y - 0.16, 0.345],
    [x + 0.345, y - 0.16, 0.345],
    [x + 0.345, y - 0.16, -0.345],
    [x - 0.345, y - 0.16, -0.345],
  ]
  for (let i = 0; i < 4; i++) k.tri(corners[i], corners[(i + 1) % 4], [x, y, 0], coping)
}

// The open timber lattice follows the four wall steps in Craven's view.
// Its survival after the works is unknown. Set it on the garden half
// of the coping, stopping inside both gateposts.
function trellis(k: Kit, l: number, r: number, y: number) {
  const n = Math.round((r - l) / 0.132)
  const height = 0.54
  for (let i = 0; i <= n; i++) {
    const end = i === 0 || i === n
    k.box(
      l + (i * (r - l)) / n,
      y + height / 2,
      -0.092,
      end ? 0.046 : 0.027,
      height,
      0.032,
      end ? '#927656' : '#b99770'
    )
  }
  for (let i = 0; i <= 4; i++)
    k.box((l + r) / 2, y + 0.015 + (i * (height - 0.03)) / 4, -0.121, r - l, 0.03, 0.026, '#9e805f')
}

function wall(k: Kit) {
  // Four recessed panels. Keep each run of brick level and climb by a
  // course or two over the projecting pier, as the pavement rises north.
  const centres = [0, 2.04, 4.24, 6.5, span]
  const pier = 0.34
  const rise = [0, 0.075, 0.225, 0.3]
  const grade = k.ground(span, 0) - k.ground(0, 0)
  gatepost(k, 0, 0, 2.06)
  gatepost(k, span, grade, 2.24)
  for (let i = 0; i < rise.length; i++) {
    const l = centres[i] + (i ? pier : post) / 2
    const r = centres[i + 1] - (i === rise.length - 1 ? post : pier) / 2
    const x = (l + r) / 2
    const y = rise[i]
    const width = r - l
    // The pale deposits break up about three courses above the pavement.
    k.box(x, y - 0.005, 0, width, 0.45, 0.32, plinth)
    k.box(x, y + 0.285, 0, width, 0.13, 0.32, 'brick:#c4bdbe:#b7aa99:0.9')
    k.box(x, y + 0.39, 0, width, 0.08, 0.324, ledge)
    k.box(x, y + 0.99, 0, width, 1.12, 0.214, brick)
    k.box(x, y + 1.575, 0, width, 0.05, 0.28, ledge)
    k.box(x, y + 1.65, 0, width, 0.1, 0.31, course)
    k.box(x, y + 1.752, 0, width, 0.104, 0.4, coping)
    trellis(k, l - (i ? pier : 0) + 0.04, r - 0.04, y + 1.804)
    if (!i) continue
    const u = centres[i]
    const step = y - rise[i - 1]
    k.box(u, y - 0.04, 0, pier, 0.38, 0.36, plinth)
    // Rake the brickwork up to the sloping underside of the coping.
    const top: P3[] = [
      [u - pier / 2, y + 1.7 - step, 0.18],
      [u + pier / 2, y + 1.7, 0.18],
      [u + pier / 2, y + 1.7, -0.18],
      [u - pier / 2, y + 1.7 - step, -0.18],
    ]
    const base = ([x, , z]: P3): P3 => [x, y + 0.15, z]
    for (let j = 0; j < 4; j++) {
      const a = top[j],
        b = top[(j + 1) % 4]
      k.groundWall(a, base(a), base(b), b, brick)
    }
    const angle = Math.atan2(step, pier)
    k.box(u, y + 1.752 - step / 2, 0, Math.hypot(pier, step) + 0.05, 0.104, 0.4, coping, 0, 0, angle)
  }
}

export default {
  paint(k) {
    rigid(k, k.ground(...left), () => k.at(left[0], 0, left[1], yawOf(left, right), () => wall(k)))
  },
} satisfies Place
