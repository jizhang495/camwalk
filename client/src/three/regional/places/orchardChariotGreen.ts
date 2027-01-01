import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import { panel } from '../homeFinish'
import { casement, frame } from '../orchardAsterParts'
import {
  bench,
  buff,
  chalk,
  coping,
  corner,
  guard,
  hip,
  lobby,
  peach,
  stairLight,
  vent,
} from '../orchardChariotParts'
import { door, pipe, slate } from '../orchardFacades'
import { boards, mullions } from '../orchardFoxgloveParts'
import { at, bentRoof } from '../orchardSweetpeaBends'
import type { Place } from '../placePainters'
import { lampColumn, sheet, walls } from '../placeParts'
import { paintYard, rails as ironwork } from '../yardParts'
import {
  blade,
  bladeYaw,
  block,
  garden,
  lamp,
  pole,
  posts,
  rails,
  rear,
  seat,
  seatYaw,
  stair,
  yaw,
} from './plans/orchardChariotGreen'

function main(k: Kit, site: Feature) {
  const h = 8.793
  hip(k, [block[7], block[0], block[5], block[6]], h, 11.416, 0.347)
  walls(
    k,
    site,
    h,
    ({ w }, base, j) => {
      const l = -w / 2,
        r = w / 2
      if (j === 6) return
      if (j === 1 || j === 2 || j === 3) {
        panel(k, l, r, base, 2.851, 0, buff)
        boards(k, 0, w, 5.822, h - 2.851)
        if (j !== 2) return
        mullions(k, 0, 1.442, 1.876, 2.146, 2)
        for (const y of [4.293, 7.221]) {
          casement(k, 0, y, 1.721, 2.058, 2, 'none')
          guard(k, 0, y - 1.108, 2.311, 0.248)
        }
        // The eaves over the timber have their own shorter hip.
        const a = at([l - 0.146, 0.532], h),
          b = at([r + 0.146, 0.532], h),
          c = at([0, -1.367], 9.918)
        sheet(k, [a, b, c], slate)
        sheet(k, [at([l - 0.146, -1.313], h), a, c], slate)
        sheet(k, [b, at([r + 0.146, -1.313], h), c], slate)
        k.box(0, h - 0.055, 0.158, w + 0.332, 0.125, 0.731, 'enamel:#eee8db')
        k.box(0, h, 0.553, w + 0.369, 0.111, 0.104, frame)
        pipe(k, l + 0.146, h)
        pipe(k, r - 0.111, h)
        return
      }
      if (j === 0) {
        panel(k, l, r, base, h, 0, chalk)
        for (const y of [1.423, 4.364, 7.377]) mullions(k, 0.135, y, 0.929, 1.418, 1)
        vent(k, 0.135, 4.917, 0.851, 0.422)
        return
      }
      panel(k, l, r, base, h, 0, buff)
      if (j === 4) k.at(r, 0, 0, 0, () => corner(k, 1.671, 1.779, true))
      if (j === 5) {
        for (const y of [1.424, 4.376, 7.359]) mullions(k, r - 1.883, y, 0.942, 1.363, 1)
        vent(k, r - 1.883, 4.89, 0.868, 0.367)
        pipe(k, r - 0.538, h)
      } else if (j === 7) {
        for (const y of [1.414, 4.383, 7.331]) casement(k, -0.594, y, 1.12, 1.331)
      }
    },
    block
  )
}

function lower(k: Kit, site: Feature) {
  const h = 9.205
  walls(
    k,
    site,
    h,
    ({ w }, base, j) => {
      const l = -w / 2,
        r = w / 2
      if (j === 3) return
      panel(k, l, r, base, h, 0, peach)
      k.box(0, h + 0.017, 0.023, w + 0.046, 0.091, 0.136, coping)
      if (j === 0) {
        lobby(k, 1.769, 1.249)
        mullions(k, -0.387, 4.477, 0.921, 2.059, 2)
        stairLight(k, 1.013, 4.751)
        for (const u of [-0.863, 0.879]) stairLight(k, u, 8.162)
        k.box(l + 0.133, 1.159, 0.13, 0.227, 2.318, 0.394, peach.tint)
      } else if (j === 1) {
        stairLight(k, l + 1.066, 7.975)
        stairLight(k, r - 1.067, 7.975)
      }
    },
    stair
  )
  sheet(
    k,
    stair.map((a) => at(a, h + 0.039)),
    'metal:#777267'
  )
  bentRoof(k, rear, 5.677, 8.095, chalk.tint, slate, 'right')
  walls(
    k,
    site,
    5.677,
    ({ w }, base, j) => {
      if (j === 3) return
      const l = -w / 2,
        r = w / 2
      panel(k, l, r, base, 2.56, 0, buff)
      panel(k, l, r, 2.56, 5.677, 0, chalk)
      if (j === 1) return
      for (const x of [l + 1.292, l + 4.731, r - 1.772]) {
        mullions(k, x, 4.103, 1.221, 1.356)
        mullions(k, x, 1.369, 1.516, 1.991)
      }
      door(k, 0.911, 'enamel:#333334', 'single', false)
      pipe(k, r - 0.164, 5.661)
      k.box(0, 5.601, 0.089, w, 0.135, 0.222, 'enamel:#eae2d9')
    },
    rear
  )
}

function home(k: Kit, site: Feature) {
  main(k, site)
  lower(k, site)
}
export default {
  homes: { w262206623: home },
  *paint(k) {
    yield* paintYard(k, garden)
    for (const side of rails) {
      ironwork(k, side, 1.088, coping, 'stone:#bcafa1', 0.078)
      yield
    }
    onGround(k, seat, seatYaw, () => bench(k))
    for (const p of posts)
      onGround(k, p, 0, () => {
        k.cyl(0, 0.313, 0, 0.063, 0.088, 0.863, frame, 8)
        k.cyl(0, 0.757, 0, 0.105, 0.101, 0.115, frame, 8)
        k.cyl(0, 0.836, 0, 0.067, 0.102, 0.06, frame, 8)
      })
    onGround(k, blade, bladeYaw, () => {
      for (const s of [-1, 1]) k.box(s * 0.619, 0.304, 0, 0.079, 0.987, 0.079, frame)
      k.box(0, 0.708, 0, 1.327, 0.221, 0.071, frame)
      k.box(0, 0.708, 0.052, 1.162, 0.126, 0.04, 'enamel:#deded4')
    })
    lampColumn(k, ...pole, yaw, 6.064, 'metal:#8d9696')
    lampColumn(k, ...lamp, bladeYaw, 6.531, 'enamel:#315075')
  },
} satisfies Place
