import type { Kit } from '../kit'
import { churchFronts } from './churchRetail'
import { liftDepth, liftDoor, liftHead, liftWidth } from './liftPlan'
import { ernest, lionBay, print, specsavers, type LionBay } from './lionShops'
import { church, rise } from './plan'
import { churchLift } from './upperChurch'

const steel = 'metal:#bfbcb4'
const dark = 'metal:#303136'
const light = '!#fff5df'

// The blue and red lettering faces both Church Walk on the ground floor
// and the central court on the bridge above.
// https://www.geograph.org.uk/photo/7009260
// https://www.thelionyard.co.uk/wp-content/uploads/2018/05/Lion_Yard_Interactive.pdf#page=6
export function sportsSign(k: Kit, width = 4.95) {
  const height = width * 0.126
  const style = { font: 'Arial,sans-serif', weight: 900, border: false, height: 1, tracking: -0.05 }
  k.box(0, 0, -0.01, width, height, 0.036, '!#fffcf3')
  k.sign(-width * 0.275, 0, 0.015, width * 0.45, height, 'SPORTS', 'transparent', '#1541a1', 0, style)
  k.sign(width * 0.145, 0, 0.015, width * 0.4, height, 'DIRECT', 'transparent', '#d00f19', 0, style)
  k.sign(
    width * 0.415,
    -height * 0.15,
    0.015,
    width * 0.16,
    height * 0.51,
    '.COM',
    'transparent',
    '#1541a1',
    0,
    style
  )
}

// Football tops on a rail in the outer window, with their sleeves turned
// towards the glass. All of the cloth uses the same diffuse finish.
export function kitRail(k: Kit, w: number) {
  const colours = ['#e63b35', '#e7e6e2', '#2d60a3', '#2b323e', '#f3b22d']
  const upper = w < 6
  const count = upper ? 2 : 4
  k.box(0, 2.12, -0.52, w - 0.22, 0.042, 0.04, steel)
  // Skirt follows through the falling floor at the Church Walk entrance.
  k.box(0, upper ? 0.37 : 0.28, -0.48, w - 0.22, upper ? 0.74 : 0.92, 0.62, dark)
  k.box(0, 0.75, -0.48, w - 0.2, 0.038, 0.65, steel)
  for (let i = -count; i <= count; i++) {
    const x = i * (upper ? 0.92 : w * 0.102)
    const cloth = colours[(i + 4) % colours.length]
    const trim = cloth === '#e7e6e2' ? '#2d60a3' : '#fef5e6'
    k.box(x, 1.99, -0.52, 0.016, 0.26, 0.016, steel)
    k.box(x, 1.51, -0.52, 0.454, 0.746, 0.094, cloth)
    k.box(x, 1.877, -0.52, 0.198, 0.037, 0.107, trim)
    print(k, x + 0.109, 1.741, -0.47, 0.057, 0.066, trim)
    for (const s of [-1, 1]) k.box(x + 0.268 * s, 1.716, -0.52, 0.186, 0.295, 0.075, cloth, 0, 0, s * 0.51)
  }
  if (upper) return
  // From the street the illuminated name appears just past the poster,
  // still beneath the low lobby ceiling.
  const poster = w / 2 - 0.78
  k.at(w / 2 - 4.22, 2.73, 0.078, 0, () => sportsSign(k, 4.04))
  k.box(poster, 1.32, -0.114, 1.26, 2.06, 0.021, '#fff7ee')
  k.sign(poster, 1.65, -0.097, 1.16, 0.72, 'SALE', 'transparent', '#be162a', 0, {
    font: 'Arial,sans-serif',
    weight: 900,
    border: false,
  })
  for (const y of [1.18, 1.08]) print(k, poster, y, -0.097, 0.98, 0.047, '#be162a')
}

function sports(k: Kit, w: number, door: number) {
  // The white dump bins flank a dark recessed entrance below the fascia.
  for (const s of [-1, 1]) {
    const span = w / 2 - door - 0.28
    const x = ((w / 2 + door) * s) / 2
    k.box(x, 0.51, -0.451, span, 0.98, 0.55, '#ebe6d9')
    k.box(x, 1.01, -0.451, span + 0.05, 0.08, 0.6, steel)
    for (let i = -3; i <= 3; i++) {
      const y = 1.093 + Math.cos(i * 5) * 0.036
      k.box(
        x + i * span * 0.13,
        y,
        -0.451,
        span * 0.124,
        0.15,
        0.411,
        i % 2 ? '#d36722' : '#fdbf20',
        0,
        0,
        i * 0.1
      )
    }
    for (let row = 0; row < 3; row++) {
      const y = 1.44 + row * 0.39
      k.box(x, y, -0.682, span, 0.04, 0.36, steel)
      for (let i = -2; i <= 2; i++)
        k.box(
          x + i * span * 0.19,
          y + 0.136,
          -0.684,
          span * 0.179,
          0.219,
          0.286,
          (row + s * i) % 3 ? '#aa241b' : '#ece8d4'
        )
    }
  }
}

// Twin display boxes in the former GAME unit. Keep the backlit panels
// and the deep blue and pink of the entrance photograph without a name.
function entranceDisplay(k: Kit, w: number, door: number) {
  const [west, start] = church[3]
  const centre = start + w / 2
  const edge = churchFronts.gifts.plan.width / 2
  const half = (edge + door) / 2
  for (const side of [-1, 1]) {
    const x = side * half
    const span = edge - door - 0.27
    const offset = rise(west, centre + x) - rise(west, centre)
    print(k, x, 2.714, 0.059, span, 0.378, '#e1d4c8')
    k.box(x, 0.369 + offset, -0.456, span, 0.917, 0.54, '#261f2c')
    for (let j = 0; j < 4; j++) {
      const y = 0.846 + j * 0.344 + offset
      k.box(x, y, -0.473, span, 0.044, 0.533, steel)
      print(k, x, y - 0.014, -0.197, span - 0.06, 0.019, light)
      for (let i = -3; i <= 3; i++) {
        const u = x + (i * span) / 7.3
        const hue = ['#753774', '#208397', '#e74a70', '#25355b'][(i + j + 3) % 4]
        k.box(u, y + 0.153, -0.491, 0.29, 0.26, 0.27, hue)
        print(k, u, y + 0.212, -0.352, 0.208, 0.028, '#fff2de')
      }
    }
    for (const end of [-1, 1]) k.box(x + (end * span) / 2, 1.514, -0.289, 0.026, 1.72, 0.027, steel)
  }
  const x = -edge + 0.586
  print(k, x, 1.222, -0.175, 0.998, 2.25, '#1a2c59')
  k.tri([x - 0.499, 0.941, -0.167], [x + 0.499, 2.347, -0.167], [x - 0.499, 2.347, -0.167], '#3474a2')
  for (let i = -1; i <= 1; i++)
    k.box(x, 1.615 + i * 0.235, -0.149, 0.85 - 0.093 * i, 0.17, 0.012, '#d92c6a', 0, 0, 0.368)
  for (const y of [0.5, 0.632]) print(k, x, y, -0.167, 0.713, 0.056, light)
}

function cookies(k: Kit, w: number, door: number) {
  // Two narrow pastry cases and menu cards flank the open shop.
  const span = w / 2 - door - 0.23
  for (const side of [-1, 1]) {
    const centre = side * (door + 0.05 + span / 2)
    k.box(centre, 0.379, -0.487, span, 0.86, 0.673, '#da5080')
    for (const y of [0.84, 1.18]) {
      k.box(centre, y, -0.47, span, 0.048, 0.645, steel)
      print(k, centre, y + 0.008, -0.141, span - 0.02, 0.02, light)
      for (const i of [-1, 1]) {
        const x = centre + (i * span) / 4
        k.cyl(x, y + 0.09, -0.335, 0.094, 0.094, 0.044, i === side ? '#9d5935' : '#e7ac6d', 8, 0.78)
        for (const d of [-1, 1]) {
          const u = x + d * 0.034,
            v = y + 0.11 + d * 0.02,
            z = -0.315 - d * 0.02
          k.tri(
            [u - 0.02, v, z],
            [u + 0.014, v - 0.014, z + 0.014],
            [u + 0.015, v + 0.015, z - 0.015],
            '#542b24'
          )
        }
      }
    }
    k.box(centre, 1.977, -0.781, span, 0.63, 0.064, '#733139')
    for (let j = -2; j <= 2; j++) print(k, centre, 1.98 + j * 0.09, -0.744, span * 0.7, 0.013, light)
  }
}

function bureau(k: Kit, w: number, door: number) {
  const blue = '#143b74'
  const span = w / 2 - door - 0.27
  const centre = door + 0.08 + span / 2
  for (const x of [-centre, centre]) {
    k.box(x, 0.507, -0.427, span, 0.994, 0.54, blue)
    k.box(x, 1.02, -0.42, span + 0.02, 0.061, 0.566, steel)
    print(k, x, 0.915, -0.151, span, 0.083, '#f5ab21')
  }
  k.box(-centre, 1.071, -0.268, 0.43, 0.057, 0.228, dark)
  k.box(-centre, 1.265, -0.64, 0.476, 0.418, 0.077, dark)
  k.box(centre, 1.819, -0.292, 0.881, 1.303, 0.063, blue)
  for (let i = 0; i < 8; i++) {
    const y = 2.335 - i * 0.149
    print(k, centre - 0.218, y, -0.247, 0.267, 0.078, ['#dd6658', '#81ccd8', '#feb835'][i % 3])
    for (const x of [0.06, 0.27]) print(k, centre + x, y, -0.247, 0.164, 0.037, light)
  }
}

// OSM n14028797775 sits between Mobilise and the bureau. Set the ground
// lobby back to put both doors on the same line as the upper promenade.
export function churchLanding(k: Kit, level: 0 | 1) {
  const { x, s, stops, yaw } = churchLift
  const height = level ? 3.63 : stops[1] - stops[0]
  const span = 2.08
  const jamb = (span - liftDoor) / 2
  const stone = '#e1d8ca'
  k.at(x, stops[level], -s, yaw, () => {
    for (const side of [-1, 1]) {
      k.box((side * (span - jamb)) / 2, height / 2, 0.007, jamb, height, 0.014, stone)
      k.box(side * (liftDoor / 2 + 0.062), liftHead / 2, 0.023, 0.124, liftHead, 0.022, steel)
    }
    k.box(0, (height + liftHead) / 2, 0.007, liftDoor, height - liftHead, 0.014, stone)
    k.box(0, liftHead + 0.028, 0.023, liftDoor + 0.248, 0.056, 0.022, steel)
    k.sign(0, 2.699, 0.035, 1.43, 0.268, 'LIFT', 'transparent', '#413c37', 0, {
      font: 'Arial,sans-serif',
      tracking: 0.21,
      border: false,
    })
    if (level) return
    const length = church[0][0] - x
    const shaft = height + 3.63
    const lining = '#2f2b2a'
    k.box(0, shaft / 2, -liftDepth - 0.047, span, shaft, 0.09, lining)
    for (const y of [-0.123, shaft]) k.box(0, y, -liftDepth / 2, span, 0.1, liftDepth, lining)
    for (const side of [-1, 1]) {
      k.box(side * (liftWidth / 2 + 0.046), shaft / 2, -liftDepth / 2, 0.09, shaft, liftDepth, lining)
      k.box(side * (span / 2 + 0.046), 1.89, length / 2, 0.092, 3.78, length, stone)
      k.box(side * (span / 2 - 0.011), 0.088, length / 2, 0.027, 0.183, length, dark)
      k.box(side * (span / 2 - 0.031), 0.934, length / 2, 0.066, 0.057, length - 0.264, steel)
    }
    k.box(0, -0.052, length / 2, span, 0.104, length, 'enamel:#cdb397')
    k.box(0, 0.003, 0.059, liftDoor, 0.01, 0.118, steel)
    k.box(0, 3.317, length / 2, span, 0.924, length, stone)
    k.box(0, 2.844, length / 2, 1.419, 0.029, 0.477, light)
  })
}

// Bay widths from w375384960, fitted to the two chamfers at the court.
// https://www.thelionyard.co.uk/stores/
// https://www.thelionyard.co.uk/food-and-drink/
export function churchShops(k: Kit, _night: boolean, _rain: boolean) {
  const [[west, court], [east], [, street]] = church
  const unit = (key: keyof typeof churchFronts, bay: Omit<LionBay, 'name'> & { name?: string }) => {
    const { a, b, plan } = churchFronts[key]
    lionBay(k, [plan.x, a], [plan.x, b], { name: plan.name, ...bay, plan })
  }
  unit('gifts', {
    fascia: '#342739',
    back: '#211924',
    frame: dark,
    dress: entranceDisplay,
    head: 2.47,
  })
  unit('cookies', {
    fascia: '#bb3559',
    back: '#fae4cc',
    serif: true,
    head: 2.47,
    dress: cookies,
  })
  // The public stair branches here, opposite Sports Direct.
  unit('mobilise', { fascia: '#141c28', back: '#eeebe6', goods: 'phones' })
  churchLanding(k, 0)
  unit('bureau', { fascia: '#143b74', back: '#ccd3df', dress: bureau })
  const start = churchFronts.bureau.b
  const w = (court - start) / 3
  for (let i = 0; i < 3; i++) {
    lionBay(k, [west, start + i * w], [west, start + (i + 1) * w], ernest)
  }

  unit('specs', specsavers)
  unit('boots', { fascia: '#183c86', back: '#bbd2d8', goods: 'optical' })
  unit('hotter', { fascia: '#293b4c', back: '#e7ccc0', serif: true, goods: 'shoes' })
  const { a: left, b: right, plan } = churchFronts.sports
  const end = churchFronts.hotter.b
  lionBay(k, [east, end], [east, left], {
    name: '',
    fascia: dark,
    back: '#323e50',
    side: plan,
    goods: 'shoes',
  })
  unit('sports', { name: '', fascia: dark, back: '#22252d', dress: sports })
  // Thin bands carry the two colours past the entrance to the shoe wall.
  for (const [a, b] of [
    [end, left],
    [left, right],
  ]) {
    const s = (a + b) / 2
    k.at(east, rise(east, s), -s, -Math.PI / 2, () => {
      print(k, 0, 3.05, 0.063, a - b - 0.18, 0.068, '#2454aa')
      print(k, 0, 2.978, 0.063, a - b - 0.18, 0.031, '#cb3341')
    })
  }
  lionBay(k, [east, right], [east, street], {
    name: '',
    fascia: dark,
    back: '#d4d1c7',
    head: 2.47,
    side: plan,
    dress: kitRail,
  })
}
