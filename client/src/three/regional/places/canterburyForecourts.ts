import { terrain, type Kit } from '../../kit'
import { length, yawOf } from '../../roadPlan'
import { coat } from '../homeFinish'
import { sheetSign } from '../kingStreetEast'
import type { Place } from '../placePainters'
import { gardenWall, pave } from '../placeParts'
import { cheekHeight, cheeks, deep, pole, post, signFeet, tables, yards } from './plans/canterburyForecourts'

// In front of the workshop and the public house: https://www.geograph.org.uk/photo/7796845
// and https://www.geograph.org.uk/photo/7796847, both of 27 April 2024. Stephen Craven's
// workshop view shows the concrete, iron covers and the amber board inside the south wall.
// The exact positions of the covers, pub tables and hanging sign are estimates.
const wood = 'matte:#8b6f4d',
  black = '#25282a'

function table(k: Kit, x: number, z: number) {
  k.at(x, 0, z, Math.PI / 2, () => {
    k.box(0, 0.72, 0, 1.6, 0.05, 0.7, wood)
    for (const s of [-1, 1]) {
      k.box(0, 0.44, s * 0.6, 1.6, 0.05, 0.24, wood)
      k.box(s * 0.55, 0.4, 0, 0.08, 0.08, 1.4, wood)
      for (const t of [-1, 1]) k.box(s * 0.55, 0.36, t * 0.42, 0.08, 0.78, 0.08, wood, t * 0.42)
    }
  })
}

// Craven's photograph shows the back of the grey sign. The message on
// its south face and the endpoints of the telephone wires are unknown.
function posts(k: Kit) {
  const [a, b] = signFeet,
    iron = 'metal:#929893',
    rim = 'metal:#646860',
    width = length(a, b) + 0.42
  for (const [x, z] of signFeet) {
    k.cyl(x, 1.58, z, 0.04, 0.04, 3.36, iron, 8)
    for (const y of [2.69, 3.17]) k.cyl(x, y, z, 0.052, 0.052, 0.045, rim, 8)
  }
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
    k.box(0, 2.93, -0.072, width, 0.58, 0.038, 'enamel:#757e78')
    for (const y of [2.69, 3.17]) k.box(0, y, -0.041, width - 0.04, 0.038, 0.026, iron)
  })
  const [x, z] = pole
  k.cyl(x, 3.6, z, 0.075, 0.12, 7.4, 'matte:#705f48', 9)
  k.cyl(x, 7.31, z, 0.119, 0.119, 0.1, rim, 8)
  k.box(x + 0.095, 6.43, z, 0.075, 0.35, 0.105, rim)
  k.box(x + 0.117, 1.58, z, 0.01, 0.13, 0.09, '#d2cfc1')
}

// One public footway along the open edge. The board and covers stay in
// the existing yard and the covers follow the crossfall of the concrete.
function workshop(k: Kit) {
  const [a, b] = yards[0]
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    // Joints either side of the vehicle entrance. End short of the walk.
    for (const u of [6.46, 11.48])
      k.convexGround(
        [
          [u, 0],
          [u - 0.07, 3],
          [u - 0.045, 3],
          [u + 0.025, 0],
        ],
        -0.02,
        '#4e402f'
      )
    for (const [u, v] of [
      [2.65, 0.79],
      [5.61, 1.22],
      [15.46, 1.34],
    ]) {
      for (const half of [0.34, 0.295]) {
        const rim = half === 0.34
        k.convexGround(
          [
            [u - half, v - half],
            [u - half, v + half],
            [u + half, v + half],
            [u + half, v - half],
          ],
          rim ? -0.019 : -0.012,
          rim ? '#393630' : 'metal:#756951'
        )
      }
    }
  })
  const [left, right] = cheeks[0]
  k.at((left[0] + right[0]) / 2, 0, (left[1] + right[1]) / 2, yawOf(right, left), () => {
    k.box(0, 0.92, 0.138, 2.14, 1.49, 0.043, '#2c2722')
    sheetSign(k, [0, 0.92, 0.17], 2.04, 1.39, 145, (ctx, w, h) => {
      ctx.scale(w / 300, h / 200)
      ctx.fillStyle = '#d18b29'
      ctx.fillRect(0, 0, 300, 200)
      ctx.textAlign = 'center'
      ctx.font = '900 48px Georgia,serif'
      ctx.fillStyle = '#842227'
      ctx.strokeStyle = '#fde4b5'
      ctx.lineWidth = 4
      for (const [i, name] of ['ARBURY', 'FAST-FIT'].entries()) {
        ctx.strokeText(name, 150, 45 + 44 * i, 270)
        ctx.fillText(name, 150, 45 + 44 * i, 270)
      }
      ctx.fillStyle = '#312324'
      ctx.font = '700 19px Arial,sans-serif'
      for (const [i, text] of [
        'TYRES · EXHAUSTS',
        'WHEEL BALANCING',
        'WHEEL ALIGNMENT',
        'PUNCTURE REPAIRS',
      ].entries())
        ctx.fillText(text, 150, 116 + 23 * i, 268)
    })
  })
}

export default {
  *paint(k) {
    for (const [i, [[x, z], [X, Z]]] of yards.entries()) {
      pave(
        k,
        [
          [x - 0.1, z],
          [x + deep[i], z],
          [X + deep[i], Z],
          [X - 0.1, Z],
        ],
        i ? -0.012 : -0.029,
        i ? 'aggregate:#a9a396' : 'castConcrete:#735337'
      )
      yield
    }
    for (const line of cheeks)
      gardenWall(
        k,
        line,
        cheekHeight - 0.06,
        coat('brick:#533221:#95795a:1').tint,
        'castConcrete:#52442e',
        0.24
      )
    terrain(k, () => {
      posts(k)
      workshop(k)
      for (const [x, z] of tables) table(k, x, z)
      const [x, z] = post
      k.box(x, 2.3, z, 0.12, 4.6, 0.12, black)
      k.box(x + 0.05, 4.35, z, 0.9, 0.07, 0.07, black)
      k.box(x + 0.5, 3.65, z, 0.86, 1.15, 0.06, black)
      for (const s of [-1, 1])
        k.sign(x + 0.5, 3.65, z + s * 0.036, 0.78, 1.05, 'GRAPES', '#5c2f4a', '#e8dcb5', s > 0 ? 0 : Math.PI, {
          height: 0.16,
          border: true,
        })
    })
  },
} satisfies Place
