import { Mesh, MeshStandardMaterial, PlaneGeometry } from 'three'
import type { Feature } from '../../geo'
import { foundationLevel } from '../foundations'
import { paintedSheet, type Kit } from '../kit'
import { glazed, houseDoor, sheet } from '../regional/placeParts'
import { at, yaw } from '../regional/places/plans/derbyStores'
import { disc } from '../regional/shopProps'
import { panel } from '../wallPanel'
import { chiller, grocery } from './brookfieldsGroceries'
import { counter, lining } from './displayJoinery'
import { shedRoof } from './sheepsGreen'
import type { BuildingDetail } from './types'

// The high former pub faces Derby Street. The low shop continues
// east along Newnham Croft Street. February and August 2024, Mr Ignavy.
const wall = 'render:#efe5c9',
  white = '#f3f1ea',
  ink = '#28282a',
  roof = 'slate:#504d4c',
  green = '#105042',
  red = '#a92530'
const eave = 5.63,
  rise = 2.67

// The lower lights are screened on both streets. Keep the white
// transoms, tile plinth and projecting cills in front of the prints.
function poster(k: Kit, fruit: boolean) {
  const { map, onBeforeRender } = paintedSheet(640, 480, (ctx) => {
    ctx.fillStyle = fruit ? '#e1dfd2' : '#d7dad6'
    ctx.fillRect(0, 0, 640, 480)
    ctx.textAlign = 'center'
    if (fruit) {
      const tints = ['#8f3b2b', '#d58624', '#708740', '#5b4040', '#e8b83e', '#adb641']
      for (let i = 0; i < 21; i++) {
        const x = 556 - 74 * (i % 5) - (i % 2) * 13,
          y = 46 + 73 * Math.floor(i / 5)
        if (x + y < 470) continue
        ctx.fillStyle = tints[(i + Math.floor(i / 4)) % tints.length]
        ctx.beginPath()
        ctx.ellipse(x, y, 49, 43, i * 0.72, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#526a37'
        ctx.beginPath()
        ctx.ellipse(x + 13, y - 38, 19, 7, -0.5, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.fillStyle = green
      ctx.fillRect(0, 302, 640, 178)
      ctx.fillStyle = white
      ctx.font = '34px Arial'
      ctx.fillText('Off Licence, Newsagent', 320, 373)
      ctx.fillText('Delicatessen, Fine Food Store', 320, 419)
    } else {
      ctx.fillStyle = ink
      ctx.font = 'bold 72px Georgia,serif'
      ctx.fillText('CRESTA', 186, 99, 315)
      ctx.font = '44px Arial'
      ctx.fillText('QUALITY', 186, 166)
      ctx.fillText('CLEANING', 186, 225)
      ctx.lineWidth = 5
      ctx.strokeStyle = '#323d4b'
      for (const [i, tint] of ['#f4f0e5', '#8eabbd', '#f5f3ef'].entries()) {
        ctx.save()
        ctx.translate(410 + i * 74, 78)
        ctx.fillStyle = tint
        ctx.beginPath()
        ctx.moveTo(-28, 12)
        ctx.lineTo(-41, 55)
        ctx.lineTo(-25, 61)
        ctx.lineTo(-25, 153)
        ctx.lineTo(25, 153)
        ctx.lineTo(25, 61)
        ctx.lineTo(41, 55)
        ctx.lineTo(28, 12)
        ctx.lineTo(0, 0)
        ctx.closePath()
        ctx.fill()
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(0, -15, 15, Math.PI / 2, 2 * Math.PI)
        ctx.stroke()
        ctx.restore()
      }
      ctx.fillStyle = '#465154'
      ctx.fillRect(0, 273, 640, 207)
      ctx.fillStyle = white
      ctx.font = '36px Arial'
      for (const [i, line] of [
        'Laundering',
        'Bedding, Duvets, Curtains',
        'Dry Cleaning',
        'Ball Gowns, Wedding Dresses',
      ].entries())
        ctx.fillText(line, 320, 319 + 46 * i, 593)
    }
  })
  const paint = new MeshStandardMaterial({ map, roughness: 0.53 })
  paint.onBeforeRender = onBeforeRender
  const print = new Mesh(new PlaneGeometry(2.37, 1.77), paint)
  print.position.set(0, 1.824, 0.062)
  k.mountSign(print)
  k.box(0, 0.267, 0.017, 2.69, 1.086, 0.088, 'brick:#562c2d:#957c70')
  k.box(0, 0.84, 0.086, 2.69, 0.079, 0.222, white)
  k.box(0, 2.898, 0.023, 2.416, 0.324, 0.052, 'glass:#282f31')
  for (const x of [-1.279, 1.279]) {
    k.box(x, 1.54, 0.051, 0.169, 3.112, 0.162, white)
    k.box(x, 0.291, 0.056, 0.189, 0.574, 0.194, white)
    k.box(x, 0.054, 0.068, 0.194, 0.353, 0.201, ink)
  }
  for (const x of [-0.408, 0.408]) k.box(x, 2.897, 0.061, 0.043, 0.343, 0.044, white)
  for (const y of [0.903, 2.724, 3.05]) k.box(0, y, 0.061, 2.418, 0.058, 0.077, white)
  if (!fruit) {
    panel(k, 0, 0.473, 0.064, 0.23, 0.24, '#765346')
    disc(k, 0, 0.473, 0.066, 0.096, ink, 12)
    disc(k, 0, 0.473, 0.068, 0.046, '#5b4f45')
  }
}

function notices(k: Kit) {
  k.box(0, 1.4, -0.045, 1.53, 3.41, 0.118, white)
  k.box(0, 0.042, 0.023, 1.533, 0.372, 0.096, ink)
  const papers = [white, '#cedad9', '#e7d5ad', '#8ea7b6', '#c89072', '#c5cdc5']
  for (const [i, y] of [1.024, 1.808].entries()) {
    k.box(0, y, 0.042, 0.973, 0.751, 0.063, '#783d3a')
    for (const s of [-1, 1]) {
      k.box(s * 0.481, y, 0.085, 0.054, 0.774, 0.06, white)
      k.box(0, y + s * 0.357, 0.084, 0.95, 0.042, 0.061, white)
    }
    for (let j = 0; j < 15; j++) {
      const x = ((j % 5) - 2) * 0.169,
        v = y + 0.21 * (Math.floor(j / 5) - 1) + 0.018 * Math.sin(j)
      const w = j % 4 === 1 ? 0.111 : 0.153
      panel(k, x, v, 0.076, w, 0.145 + 0.034 * (j % 2), papers[(3 * i + 5 * j) % papers.length])
      for (const t of [0, 1, 2])
        panel(
          k,
          x,
          v + 0.041 - t * 0.036,
          0.078,
          w * (t === 2 ? 0.42 : 0.78),
          t ? 0.009 : 0.021,
          t ? '#8a7d71' : j % 3 ? ink : red
        )
    }
    panel(k, 0, y, 0.092, 0.9, 0.679, 'plateGlass:#a4a9a3')
  }
  k.box(0, 2.273, 0.049, 1.046, 0.062, 0.124, 'metal:#a6a5a0')
}

function fascia(k: Kit, side: number) {
  k.box(side * 1.859, 3.261, 0.069, 3.991, 0.394, 0.146, green)
  k.box(side * 1.859, 3.487, 0.051, 4.023, 0.059, 0.226, 'stone:#b1a992')
  k.box(side * 1.859, 3.046, 0.062, 4.008, 0.04, 0.182, white)
  sheet(
    k,
    [
      [-side * 0.146, 3.064, 0.145],
      [side * 1.184, 3.064, 0.145],
      [side * 1.026, 3.307, 0.145],
      [side * 0.849, 3.46, 0.145],
      [-side * 0.146, 3.46, 0.145],
    ],
    white
  )
  k.sign(side * 2.545, 3.264, 0.147, 2.153, 0.294, 'POST OFFICE', green, white, 0, {
    font: 'Arial, sans-serif',
    weight: 500,
    height: 0.82,
  })
}

function projecting(k: Kit, x: number, y: number) {
  k.box(x, y, 0.372, 0.13, 0.645, 0.736, white)
  for (const s of [-1, 1])
    k.at(x, y, 0.372, (s * Math.PI) / 2, () => {
      panel(k, 0, -0.239, 0.068, 0.674, 0.124, red)
      disc(k, 0, 0.069, 0.069, 0.196, red, 20)
      for (const [i, label] of ['POST', 'OFFICE'].entries())
        k.sign(0, 0.112 - i * 0.086, 0.072, 0.269, 0.088, label, red, white, 0, { height: 0.895 })
    })
}

// Quarter-round canvas ends. Each strip continues down to a scallop.
function awning(k: Kit, centre: number, width: number) {
  const side = width / 2,
    count = 2 * Math.round(width / 0.213)
  const profile = (i: number): [number, number] => [
    2.224 + 0.669 * Math.cos((i * Math.PI) / 12),
    0.078 + 1.341 * Math.sin((i * Math.PI) / 12),
  ]
  k.at(centre, 0, 0, 0, () => {
    for (let j = 0; j < count; j++) {
      const l = -side + (width * j) / count,
        r = l + width / count,
        colour = j % 2 ? white : '#1d5f47'
      for (let i = 0; i < 6; i++) {
        const a = profile(i),
          b = profile(i + 1)
        sheet(
          k,
          [
            [l, ...a],
            [r, ...a],
            [r, ...b],
            [l, ...b],
          ],
          colour
        )
      }
      // A rounded scallop spans two green and two cream bands.
      const hem = (t: number) => 2.071 - 0.049 * Math.sin((Math.PI * (j + t)) / 2)
      const mid = (l + r) / 2
      for (const [a, b, t] of [
        [l, mid, 0],
        [mid, r, 0.5],
      ])
        sheet(
          k,
          [
            [a, ...profile(6)],
            [b, ...profile(6)],
            [b, hem(t + 0.5), 1.429],
            [a, hem(t), 1.429],
          ],
          colour
        )
    }
    for (const x of [-side, side]) {
      for (let i = 0; i < 6; i++) {
        const a = profile(i),
          b = profile(i + 1)
        sheet(
          k,
          [
            [x, 2.224, 0.078],
            [x, ...a],
            [x, ...b],
          ],
          i % 2 ? white : green
        )
        k.rod(x, ...a, x, ...b, 0.015, ink, 5)
      }
      k.rod(x, 2.216, 0.02, x, 2.216, 1.436, 0.017, ink, 6)
    }
    k.box(0, 2.911, 0.077, width + 0.04, 0.071, 0.145, ink)
    k.box(0, 2.222, 1.422, width, 0.019, 0.022, ink)
  })
}

function sideShop(k: Kit) {
  // Recess the entrance and show the first aisle only. The formerly
  // diagonal pub door and the door to 26A are both separate from it.
  lining(k, 2.542, 2.437, 4.142, '#e8dfc7', '#aa9983')
  k.at(-0.429, 0, -3.749, 0, () => chiller(k, green))
  k.at(0.703, 0, -3.811, 0, () => grocery(k, 0.709, green))
  k.at(-1.013, 0, -1.414, Math.PI / 2, () => grocery(k, 1.76, green))
  k.at(0.817, 0, -1.611, -Math.PI / 2, () => counter(k, 1.586, '#8b5c43', '#baa07f'))
  for (const x of [-1.223, -0.602, 0.602, 1.223]) k.box(x, 1.219, 0.004, 0.083, 2.441, 0.115, '#4e392d')
  for (const y of [0.067, 2.121, 2.386]) k.box(0, y, 0.004, 2.45, 0.111, 0.122, '#523b2e')
  panel(k, 0, 1.222, 0.009, 2.45, 2.336, 'plateGlass:#a1b7be')
  k.box(0, 0.287, 0.023, 2.437, 0.353, 0.056, '#603c2b')
  k.box(0.467, 1.183, 0.083, 0.048, 0.387, 0.048, 'metal:#ccbe97')
  for (const s of [-1, 1]) {
    const x = s * 0.903
    panel(k, x, 1.631, 0.066, 0.411, 0.617, white)
    panel(k, x, 1.829, 0.069, 0.389, 0.113, red)
    for (let j = 0; j < 4; j++) panel(k, x, 1.706 - j * 0.062, 0.069, 0.268, 0.015, '#7b7772')
  }
}

function croftStreet(k: Kit) {
  // Empty pub sign bracket on the gable arris.
  k.rod(-0.048, 4.562, 0.022, -0.048, 4.562, 0.657, 0.019, ink, 7)
  k.rod(-0.048, 4.823, 0.022, -0.048, 4.562, 0.357, 0.012, ink, 6)
  k.rod(-0.048, 4.562, 0.489, -0.048, 4.276, 0.489, 0.008, ink, 5)
  k.at(-2.432, 0, 0, 0, () => poster(k, true))
  fascia(k, -1)
  projecting(k, -7.45, 4.016)
  k.box(-3.901, 3.184, 0.181, 0.244, 0.193, 0.194, '#476069')
  k.box(-3.901, 3.191, 0.282, 0.193, 0.128, 0.013, '#d6e0d6')
  awning(k, -6.055, 3.94)
  awning(k, -10.439, 4.752)
  k.at(-9.545, 0.021, 0, 0, () => sideShop(k))
  k.box(-14.292, 0.091, 0.013, 6.935, 0.373, 0.035, 'brick:#632f2c')
  for (let j = 0; j < 3; j++)
    glazed(k, -13.845 - j * 1.491, 0.83, 1.348, 1.431, { frame: '#575246', lights: 1, glass: 'glass:#394349' })
  k.box(-15.291, 2.51, 0.109, 4.912, 0.491, 0.236, green)
  k.sign(-15.291, 2.51, 0.231, 4.146, 0.397, 'DERBY STORES', green, white, 0, { height: 0.861 })
  k.sign(-7.403, 1.581, 0.012, 0.43, 0.528, 'POST OFFICE', white, red)
}

function derbyStreet(k: Kit) {
  k.at(2.432, 0, 0, 0, () => poster(k, false))
  fascia(k, 1)
  projecting(k, 0.442, 4.353)
  for (const x of [2.453, 4.506]) {
    glazed(k, x, 3.635, 0.948, 1.637, {
      frame: white,
      lights: 1,
      transom: 0.516,
      glass: x > 3 ? 'glass:#869392' : 'glass:#414851',
      sill: 'stone:#d1c8ad',
    })
    // The top lights are propped open in the summer view.
    k.box(x, 4.867, 0.174, 0.786, 0.679, 0.024, 'glass:#5e6974', -0.301)
    for (const s of [-1, 1]) {
      k.box(x + s * 0.417, 4.867, 0.174, 0.05, 0.746, 0.053, white, -0.301)
      k.box(x, 4.867 + s * 0.333, 0.174 - s * 0.104, 0.871, 0.05, 0.062, white, -0.301)
    }
  }
  k.box(4.644, 0.031, 0.008, 1.732, 0.451, 0.037, ink)
  houseDoor(k, 4.947, 0.087, '#191a1c', '#c3b99f', false)
  k.sign(4.947, 1.686, 0.101, 0.179, 0.083, '26A', '#191a1c', white, 0, {})
  k.box(4.947, 0.926, 0.088, 0.233, 0.074, 0.028, 'metal:#a8a497')
  k.box(2.712, 5.616, 0.024, 5.687, 0.136, 0.154, ink)
  k.rod(-0.139, 5.632, 0.137, 5.521, 5.632, 0.137, 0.074, 'enamel:#28282a', 9)
}

function mass(k: Kit, site: Feature) {
  if (site.points.length !== 4) return false
  const floor = k.scope === 'building' ? 0 : k.ground(...at(9.545, 0)) - foundationLevel(site)
  const [x, z] = at(0, 0)
  k.at(x, floor, z, yaw, () => {
    // Two returns and a diagonal case below the square overhang.
    k.box(4.033, (eave + 3.025) / 2, 2.753, 8.066, eave - 3.025, 5.506, wall)
    k.box(4.568, 1.366, 2.75, 6.982, 3.321, 5.5, wall)
    k.box(0.546, 1.365, 3.289, 1.092, 3.322, 4.422, wall)
    k.at(0.542, 0, 0.542, -Math.PI * 0.75, () => notices(k))
    k.at(0, 0, 0, -Math.PI / 2, () => derbyStreet(k))
    k.at(0, 0, 0, Math.PI, () => croftStreet(k))
    shedRoof(
      k,
      [
        [0, 0],
        [0, 5.506],
        [8.066, 5.506],
        [8.066, 0],
      ],
      eave,
      rise,
      roof,
      wall,
      ink
    )
    // Leave a true opening in the low range behind the closed doors.
    k.box(8.155, 1.237, 2.758, 0.251, 3.064, 5.496, wall)
    k.box(14.307, 1.237, 2.756, 6.985, 3.064, 5.494, wall)
    k.box(9.546, 1.237, 4.815, 2.559, 3.064, 1.356, wall)
    k.box(9.546, 2.619, 2.755, 2.559, 0.3, 5.484, wall)
    k.box(12.912, 2.785, 2.753, 9.743, 0.085, 5.527, '#524b46')
    k.box(12.912, 2.838, -0.001, 9.743, 0.136, 0.184, 'stone:#c7b9a0')
  })
  return true
}

export default {
  id: 'w504711992',
  name: 'Derby Stores',
  aliases: ['Newnham Post Office'],
  view: [-544.83, 881.12, -535.5, 888.5, 2.986],
  wall,
  roof,
  eaves: eave,
  roofRise: rise,
  mass,
} satisfies BuildingDetail
