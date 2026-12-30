import { bar, breweryMirror, cornerRoom, glass, pendant, roundTable, settle } from './petersfieldBars'
import { length, yawOf } from '../streetPlan'
import type { Kit } from '../kit'
import { arch, band, cut, reveal, ring } from '../regional/tenisonMasonry'
import { sheetSign } from '../regional/kingStreetEast'
import { basket, swanNeck } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// 33 Kingston Street. Outer doors flank the three bar windows. The
// pitch of the openings, applied lettering and sign details are estimates.
// https://commons.wikimedia.org/wiki/File:Kingston_Arms_-_geograph.org.uk_-_7845178.jpg
const ivory = '#f4efe6',
  black = '#202125',
  brass = 'metal:#b99650'
const serif = { font: 'Georgia,serif', border: false, height: 0.88 }

function archedBay(k: Kit, door: boolean, numbered: boolean) {
  // Turn the rectangular wall cut into a deep round head. Leave a
  // clear view of the bar above the low bands of etched glass.
  const opening = { x: 0, w: 1.2, sill: 0.03, head: 2.72, rise: 0.6 }
  const outline = ring(opening)
  const z = door ? -0.15 : -0.075
  cut(
    k,
    [
      [-0.62, 0.01],
      [0.62, 0.01],
      [0.62, 2.74],
      [-0.62, 2.74],
    ],
    [outline],
    black,
    0.005
  )
  arch(k, opening, 0.18, ivory, 0.075)
  reveal(k, outline, 0, z, black)
  band(k, ring(opening, -0.072), outline, z + 0.024, black, 2)
  for (const side of [-1, 1]) k.box(side * 0.56, 1.075, z + 0.028, 0.08, 2.09, 0.06, black)
  k.box(0, 2.115, z + 0.031, 1.12, 0.105, 0.08, black)
  cut(k, ring({ ...opening, sill: 0.8 }), [], glass, z)
  k.box(0, 0.43, z + 0.02, 1.14, 0.8, 0.085, black)
  k.box(0, 0.83, z + 0.04, 1.16, 0.052, 0.1, '#343439')
  const frosted = door ? 0.88 : 1.02
  k.box(0, 1.062, z + 0.014, frosted, 0.37, 0.016, '#b4b5ad')
  if (door) {
    for (const side of [-1, 1]) {
      k.box(side * 0.478, 1.45, z + 0.039, 0.09, 1.21, 0.067, black)
      k.box(side * 0.235, 0.378, z + 0.071, 0.407, 0.42, 0.036, '#35363a')
      k.box(side * 0.235, 0.378, z + 0.092, 0.351, 0.358, 0.026, black)
    }
    k.box(0, 0.744, z + 0.073, 0.29, 0.086, 0.024, brass)
    k.box(0, 0.751, z + 0.09, 0.23, 0.018, 0.011, black)
    k.ball(-0.476, 1.145, z + 0.108, 0.044, 0.044, 0.054, brass)
    if (numbered) k.sign(0.357, 0.738, z + 0.076, 0.16, 0.102, '33', 'transparent', '#d5b066', 0, serif)
    k.box(0, -0.009, 0.065, 1.25, 0.16, 0.5, 'stone:#847c70')
  } else {
    k.box(0, 0.795, 0.038, 1.28, 0.09, 0.258, black)
    for (const s of [-1, 1]) {
      k.box(0, 1.062 + s * 0.158, z + 0.027, 0.96, 0.013, 0.006, black)
      k.box(s * 0.48, 1.062, z + 0.027, 0.013, 0.318, 0.006, black)
    }
  }
}

function projectingSign(k: Kit) {
  k.box(0, 4.82, 0.546, 0.049, 0.05, 1.1, black)
  k.rod(0, 4.5, 0, 0, 4.825, 0.72, 0.022, black, 5)
  for (const s of [-1, 1]) k.box(0, 4.715, 0.63 + s * 0.24, 0.026, 0.207, 0.026, black)
  k.box(0, 4.142, 0.63, 0.086, 0.982, 0.74, black)
  for (const s of [-1, 1])
    k.at(s * 0.043, 4.142, 0.63, (s * Math.PI) / 2, () => {
      k.box(0, 0, 0.006, 0.681, 0.92, 0.018, '#bb8a45')
      k.box(0, 0, 0.018, 0.594, 0.61, 0.012, black)
      k.sign(0, 0.379, 0.028, 0.63, 0.095, 'KINGSTON ARMS', 'transparent', black, 0, serif)
      // A simplified rampant lion picked out in gold on the dark field.
      cut(
        k,
        [
          [-0.125, 0.22],
          [-0.086, 0.255],
          [0.004, 0.234],
          [0, 0.129],
          [0.091, 0.012],
          [0.17, 0.083],
          [0.115, 0.194],
          [0.205, 0.251],
          [0.161, 0.18],
          [0.216, 0.068],
          [0.135, -0.046],
          [0.168, -0.196],
          [0.068, -0.223],
          [0.111, -0.176],
          [0.036, -0.095],
          [-0.071, -0.197],
          [-0.176, -0.186],
          [-0.102, -0.146],
          [-0.021, -0.046],
          [-0.08, 0.02],
          [-0.187, -0.004],
          [-0.227, 0.081],
          [-0.161, 0.053],
          [-0.077, 0.104],
          [-0.194, 0.147],
          [-0.23, 0.23],
          [-0.167, 0.192],
          [-0.075, 0.162],
        ],
        [],
        '#d2a156',
        0.034
      )
      k.box(0, -0.38, 0.028, 0.46, 0.017, 0.009, black)
    })
}

const pub: BuildingDetail = {
  id: 'w134125339',
  name: 'The Kingston Arms',
  view: [1531.4, 406.7, 1524.1, 404.65, 3.05],
  extra(k, site) {
    const a = site.points[2],
      b = site.points[3],
      w = length(a, b)
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      // The southern bay backs onto the yard. Keep the beer engines
      // under the deeper north range. Set the south bench across the return.
      k.at(0, 0.07, 0, 0, () => {
        cornerRoom(
          k,
          [
            [0.05, -0.025],
            [w - 0.04, -0.025],
            [8.63, -8.04],
            [2.36, -8.04],
            [2.36, -3.54],
            [0.05, -3.54],
          ],
          1,
          2.95,
          '#ac946c',
          '#856346'
        )
        k.at(5.54, 0, -7.88, 0, () => bar(k, 4.4, '#653c29', 8, 'GUEST ALES'))
        k.at(1.2, 0, -3.4, 0, () => settle(k, 1.98, '#762f33'))
        k.at(1.27, 0, -2.22, 0, () => roundTable(k, '#6d4034'))
        k.at(8.48, 0, -2.78, -Math.PI / 2, () => settle(k, 2.52, '#762f33'))
        k.at(7.21, 0, -2.78, Math.PI / 2, () => roundTable(k, '#6d4034'))
        k.at(4.62, 0, -2.71, -0.17, () => roundTable(k, '#762f33'))
        for (const x of [1.2, 4.52, 7.4]) pendant(k, x, -2.38, 2.95, '#b68142')
        k.at(1.2, 1.81, -3.48, 0, () => breweryMirror(k, 1.78, 'BAILEY & TEBBUTTS'))
        // Three coloured festival posters along the north wall.
        for (const [i, tint] of ['#913b30', '#b78436', '#587167'].entries()) {
          k.at(8.51, 1.83, -3.3 - i * 0.79, -Math.PI / 2, () => {
            k.box(0, 0, 0, 0.7, 0.97, 0.055, black)
            k.box(0, 0, 0.03, 0.61, 0.89, 0.015, tint)
            k.cyl(0, 0.09, 0.045, 0.202, 0.202, 0.013, ivory, 10, Math.PI / 2)
            k.box(0, -0.27, 0.044, 0.44, 0.065, 0.013, ivory)
          })
        }
      })
      const pitch = w / 5
      for (let i = 0; i < 5; i++) {
        const x = (i + 0.5) * pitch
        k.at(x, 0, 0, 0, () => archedBay(k, i === 0 || i === 4, i === 4))
        if (i > 0 && i < 4) {
          k.box(x, 4.74, -0.024, 0.836, 0.068, 0.092, ivory)
          swanNeck(k, x - 0.37, 3.63, 0.5, brass)
        }
      }
      // The centre fanlight carries a pale beer advert with a red
      // triangle. Keep the other four fanlights clear.
      k.at(w / 2, 2.12, -0.063, 0, () => {
        cut(k, ring({ x: 0, w: 1.052, sill: -0.028, head: 0.526, rise: 0.526 }), [], '#b5b6ab')
        k.tri([-0.114, 0.303, 0.01], [0.114, 0.303, 0.01], [0, 0.484, 0.01], '#bb302a')
        k.sign(0, 0.192, 0.018, 0.413, 0.183, 'Bass', 'transparent', black, 0, serif)
      })
      for (const [i, text] of [
        [2, 'WORLD BEERS'],
        [3, 'HEATED GARDEN'],
      ] as const) {
        const x = pitch * i
        k.box(x, 1.504, 0.036, 0.544, 0.862, 0.067, '#16191c')
        k.sign(x, 1.674, 0.079, 0.5, 0.103, text, 'transparent', ivory, 0, serif)
        for (const [j, width] of [0.354, 0.419, 0.272, 0.403].entries())
          k.box(x, 1.546 - j * 0.096, 0.077, width, 0.018, 0.01, '#c7c2ae')
      }
      for (const i of [1, 4]) {
        const x = i * pitch
        k.box(x, 2.12, 0.22, 0.062, 0.064, 0.45, brass)
        k.cyl(x, 2.205, 0.41, 0.062, 0.041, 0.196, brass, 6)
        k.cyl(x, 2.422, 0.41, 0.168, 0.096, 0.294, 'glass:#f4dfad', 6)
        for (const s of [-1, 1])
          k.rod(x + s * 0.054, 2.269, 0.496, x + s * 0.086, 2.571, 0.556, 0.012, brass, 5)
        k.cyl(x, 2.636, 0.41, 0.037, 0.211, 0.139, brass, 6)
        k.cyl(x, 2.732, 0.41, 0.012, 0.041, 0.091, brass, 6)
      }
      for (const x of [0.215, 2 * pitch, 3 * pitch, w - 0.215])
        basket(k, x, 2.15, 0.394, ['#cc4552', '#efddc3', '#ba5266', '#e5bc57'])
      k.box(w / 2, 3.237, 0.072, w - 0.04, 0.568, 0.143, black)
      for (const y of [2.959, 3.515]) k.box(w / 2, y, 0.156, w - 0.04, 0.035, 0.042, '#d6cdb8')
      k.sign(w / 2, 3.237, 0.155, 4.19, 0.392, 'KINGSTON ARMS', 'transparent', '#c6b79d', 0, {
        ...serif,
        tracking: 0.06,
      })
      k.at(0.32, 0, 0, 0, () => projectingSign(k))
      // The old painted brewery lettering survives between two sashes.
      sheetSign(
        k,
        [pitch * 3, 4.77, 0.012],
        0.828,
        1.422,
        380,
        (ctx, width, height) => {
          ctx.fillStyle = black
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          for (const [label, y, size] of [
            ['BAILEY &', 0.191, 0.178],
            ['TEBBUTTS', 0.391, 0.172],
            ['CAMBRIDGE', 0.558, 0.087],
            ['ALES', 0.679, 0.131],
            ['& STOUT', 0.805, 0.106],
          ] as const) {
            ctx.font = 'italic ' + size * height + 'px Georgia,serif'
            ctx.fillText(label, width / 2, y * height, width * 0.975)
          }
          ctx.strokeStyle = black
          ctx.lineWidth = 1.85
          ctx.beginPath()
          ctx.moveTo(width * 0.41, height * 0.095)
          ctx.bezierCurveTo(
            width * 0.516,
            -height * 0.145,
            width * 0.894,
            height * 0.251,
            width * 0.902,
            height * 0.03
          )
          ctx.stroke()
        },
        { clear: true }
      )
    })
  },
}
export default pub
