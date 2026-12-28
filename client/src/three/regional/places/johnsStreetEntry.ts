import type { Kit } from '../../kit'
import { sheetSign } from '../kingStreetEast'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { cabinet, control, lamp, posts, sleeve, upstream, warning, zone } from './plans/johnsStreetEntry'

// St John's Street, looking south. Lettering and symbols redrawn from the
// July 2023 photograph in the plan. The small secondary notices are indistinct.
const black = 'enamel:#202326',
  bronze = 'enamel:#674337',
  white = '#f5f4ef',
  blue = '#204d9e',
  ink = '#11161b',
  red = '#ad2026'

/** One print per panel. The drawing is centred on X and 100 units wide. */
function panel(
  k: Kit,
  y: number,
  z: number,
  w: number,
  h: number,
  paint: (c: CanvasRenderingContext2D) => void
) {
  k.box(0, y, z, w, h, 0.022, black)
  sheetSign(k, [0, y, z + 0.013], w, h, 520, (c, width) => {
    c.scale(width / 100, width / 100)
    c.translate(50, 0)
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillStyle = white
    c.fillRect(-50, 0, 100, (100 * h) / w)
    paint(c)
  })
}

function lettering(c: CanvasRenderingContext2D, text: string, y: number, size: number, tint = ink) {
  c.fillStyle = tint
  c.font = 'bold ' + size + 'px Arial, sans-serif'
  c.fillText(text, 0, y, 90)
}

function zoneNotice(c: CanvasRenderingContext2D) {
  c.strokeStyle = ink
  c.lineWidth = 3
  c.strokeRect(-48.5, 1.5, 97, 247)
  lettering(c, 'PEDESTRIAN', 12, 14)
  lettering(c, 'ZONE', 29, 19)
  c.fillRect(-50, 99, 100, 3)
  // Red ring enclosing a motorcycle above a car.
  const disc = (x: number, y: number, r: number, colour: string) => {
    c.fillStyle = colour
    c.beginPath()
    c.arc(x, y, r, 0, 2 * Math.PI)
    c.fill()
  }
  disc(0, 69, 28, red)
  disc(0, 69, 23, white)
  for (const x of [-8, 8]) {
    disc(x, 60, 4.5, ink)
    disc(x, 60, 2, white)
    c.fillStyle = ink
    c.fillRect(x - 1.8, 82, 3.6, 5)
  }
  c.lineWidth = 2.6
  c.beginPath()
  c.moveTo(-8, 60)
  c.lineTo(-3, 54)
  c.lineTo(4, 54)
  c.lineTo(8, 60)
  c.moveTo(-3, 54)
  c.lineTo(0, 60)
  c.lineTo(-8, 60)
  c.moveTo(4, 54)
  c.lineTo(3, 50)
  c.stroke()
  disc(-2, 50, 2.8, ink)
  c.fillRect(-10, 72, 20, 7)
  c.fillRect(-12, 77, 24, 7)
  c.fillStyle = white
  c.fillRect(-7, 73, 14, 4)
  for (const x of [-8, 8]) disc(x, 80, 1.6, white)
  for (const [i, text] of [
    'Except for',
    'loading',
    'Mon - Sat',
    'Midnight - 10 am',
    '4 pm - Midnight',
    'Sunday',
    'At any time',
    'and',
    'permit holders',
    'Mon - Sat',
    '10 am - 4 pm',
  ].entries())
    lettering(c, text, 112 + 12.9 * i, 12.6)
}

function warningPlates(k: Kit) {
  k.cyl(0, 1.18, 0, 0.043, 0.052, 2.5, black, 10)
  k.rod(0, 2.4, 0, 0.495, 2.4, 0.46, 0.031, black, 8)
  k.at(0.495, 0, 0.46, 0, () => {
    k.cyl(0, 3.08, 0, 0.029, 0.029, 1.45, black, 8)
    for (const y of [2.37, 2.7, 3.13, 3.61]) k.box(0, y, 0.03, 0.14, 0.038, 0.05, black)
    k.cyl(0, 3.6, 0.06, 0.42, 0.42, 0.022, red, 3, -Math.PI / 2)
    k.cyl(0, 3.6, 0.074, 0.3, 0.3, 0.01, white, 3, -Math.PI / 2)
    k.box(0, 3.66, 0.084, 0.056, 0.215, 0.012, ink)
    k.cyl(0, 3.49, 0.086, 0.04, 0.04, 0.012, ink, 12, Math.PI / 2)
    panel(k, 3.13, 0.06, 0.76, 0.45, (c) => {
      c.strokeStyle = ink
      c.lineWidth = 4
      c.strokeRect(-48, 2, 96, 55)
      lettering(c, 'Rising', 18, 21)
      lettering(c, 'bollards', 41, 21)
    })
    panel(k, 2.69, 0.06, 0.41, 0.41, (c) => {
      c.fillStyle = blue
      c.fillRect(-48, 2, 96, 96)
      lettering(c, 'PEDESTRIAN', 11, 11, white)
      lettering(c, 'ZONE', 24, 13, white)
      c.fillRect(-4, 42, 8, 21)
      c.beginPath()
      c.arc(0, 36, 5.5, 0, 2 * Math.PI)
      c.fill()
      for (const side of [-1, 1]) {
        c.strokeStyle = white
        c.lineWidth = 4
        c.beginPath()
        c.moveTo(0, 44)
        c.lineTo(side * 12, 57)
        c.moveTo(0, 59)
        c.lineTo(side * 8, 72)
        c.stroke()
      }
      lettering(c, 'Drivers & cyclists', 81, 10, white)
      lettering(c, 'consider pedestrians', 91, 10, white)
    })
    k.cyl(0, 2.31, 0.06, 0.17, 0.17, 0.024, red, 20, Math.PI / 2)
    k.cyl(0, 2.31, 0.076, 0.133, 0.133, 0.01, white, 20, Math.PI / 2)
    k.sign(0, 2.31, 0.084, 0.19, 0.155, '20', white, ink, 0, {
      font: 'Arial, sans-serif',
      border: false,
      height: 1,
    })
  })
}

function column(k: Kit) {
  k.cyl(0, 1.68, 0, 0.033, 0.05, 3.49, bronze, 12)
  for (const y of [1.9, 2.28]) k.box(0, y, 0.044, 0.11, 0.035, 0.042, bronze)
  k.cyl(0, 3.91, 0, 0.066, 0.066, 0.94, white, 12)
  for (const y of [3.41, 4.41]) {
    k.cyl(0, y, 0, 0.085, 0.085, 0.07, bronze, 12)
    k.cyl(0, y, 0, 0.099, 0.099, 0.015, '#95715b', 12)
  }
  panel(k, 2.085, 0.07, 0.18, 0.56, (c) => {
    c.fillStyle = blue
    c.fillRect(-46, 4, 92, 142)
    c.fillStyle = white
    c.fillRect(-10, 34, 20, 101)
    c.beginPath()
    c.moveTo(-33, 55)
    c.lineTo(0, 20)
    c.lineTo(33, 55)
    c.strokeStyle = white
    c.lineWidth = 18
    c.stroke()
    c.fillStyle = '#e5bc33'
    c.fillRect(-50, 151, 100, 107)
    lettering(c, 'Restricted', 164, 16)
    lettering(c, 'Parking', 180, 16)
    lettering(c, 'Zone', 197, 16)
    c.fillStyle = blue
    c.beginPath()
    c.arc(0, 218, 13, 0, 2 * Math.PI)
    c.fill()
    c.strokeStyle = red
    c.lineWidth = 4
    c.stroke()
    c.beginPath()
    c.moveTo(-9, 209)
    c.lineTo(9, 227)
    c.stroke()
    lettering(c, 'At any time', 248, 15)
    lettering(c, 'No loading', 269, 16)
    lettering(c, 'Mon - Sat', 286, 15)
    lettering(c, '10 am - 4 pm', 301, 14)
  })
}

function* paint(k: Kit) {
  stand(k, zone, upstream, () => {
    for (const x of [-0.1, 0.1]) k.cyl(x, 1.59, 0, 0.024, 0.025, 3.28, black, 10)
    panel(k, 2.74, 0.035, 0.48, 1.2, zoneNotice)
    // Smaller black plaque under the sign. Only its white margin and
    // the lines of pale print are distinct in the dated view.
    k.box(-0.04, 2.06, 0.035, 0.34, 0.145, 0.022, black)
    k.box(-0.188, 2.06, 0.047, 0.04, 0.14, 0.004, white)
    for (const y of [2.105, 2.073, 2.054, 2.02])
      k.box(-0.025, y, 0.047, y > 2.1 ? 0.25 : 0.21, 0.004, 0.004, '#a4a3a0')
  })
  stand(k, warning, upstream, () => warningPlates(k))
  yield
  stand(k, lamp, upstream, () => column(k))
  stand(k, cabinet, upstream, () => {
    k.box(0, 0.745, 0, 0.44, 1.57, 0.46, '#35383c')
    for (const x of [-0.1, 0.1]) {
      k.box(x, 0.79, 0.234, 0.194, 1.43, 0.016, '#2a2c2f')
      for (let j = 0; j < 6; j++) k.box(x, 1.47 - j * 0.021, 0.245, 0.16, 0.009, 0.01, black)
      k.box(x * 0.35, 0.92, 0.25, 0.022, 0.047, 0.022, 'metal:#939292')
    }
  })
  stand(k, control, upstream, () => {
    k.cyl(0, 0.64, 0, 0.061, 0.065, 1.39, black, 12)
    k.ball(0, 1.33, 0, 0.061, 0.079, 0.061, black)
    for (const [y, tint] of [
      [1.25, '#531e21'],
      [1.15, '#16352c'],
    ] as const)
      k.cyl(0, y, 0.06, 0.027, 0.027, 0.01, tint, 8, Math.PI / 2)
  })
  yield
  for (const at of posts)
    stand(k, at, upstream, () => {
      k.cyl(0, 0.36, 0, 0.057, 0.074, 0.8, black, 10)
      k.cyl(0, 0.7, 0, 0.07, 0.07, 0.03, black, 10)
      k.ball(0, 0.76, 0, 0.065, 0.06, 0.065, black)
    })
  // The photographed rising bollard stays down for through traffic.
  stand(k, sleeve, upstream, () => {
    k.cyl(0, 0.01, 0, 0.17, 0.17, 0.036, 'metal:#727375', 16)
    k.cyl(0, 0.023, 0, 0.122, 0.122, 0.018, black, 16)
  })
}

export default { paint } satisfies Place
