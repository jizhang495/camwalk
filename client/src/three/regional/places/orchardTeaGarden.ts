import { Mesh, MeshStandardMaterial, PlaneGeometry } from 'three'
import { rng } from '../../../art/pixel'
import { paintedSheet, rigid, type Kit } from '../../kit'
import { tuft } from '../newnhamPlanting'
import type { Place } from '../placePainters'
import { gravelUV, hedge, pave, sheet, shrub } from '../placeParts'
import { bead, cup } from '../shopProps'
import { apples, belt, chairs, tables } from './plans/orchardTeaGarden'

const oak = '#b98c60',
  canvas = '#356049',
  green = 'matte:#23443a'

// The two facing slings in the 2023 photograph carry a small cream
// oval. Draw the lettering once and follow the slope of each canvas.
function slingPrint() {
  const { map, onBeforeRender } = paintedSheet(384, 192, (ctx) => {
    ctx.strokeStyle = ctx.fillStyle = '#f5e7d3'
    ctx.lineWidth = 3
    for (const d of [0, 7]) {
      ctx.beginPath()
      ctx.ellipse(192, 96, 185 - d, 91 - d, 0, 0, Math.PI * 2)
      ctx.stroke()
    }
    ctx.textAlign = 'center'
    ctx.font = 'bold 29px Georgia, serif'
    ctx.fillText('THE ORCHARD', 192, 81)
    ctx.font = 'italic 28px Georgia, serif'
    ctx.fillText('Tea Garden', 192, 115)
    ctx.font = 'bold 16px Georgia, serif'
    ctx.fillText('GRANTCHESTER', 192, 143)
  })
  const material = new MeshStandardMaterial({ map, roughness: 0.91, alphaTest: 0.35 })
  material.onBeforeRender = onBeforeRender
  return material
}

function printedBack(k: Kit, ink: MeshStandardMaterial, upright: boolean) {
  const mark = new Mesh(new PlaneGeometry(0.263, 0.139), ink)
  if (upright) {
    mark.rotation.x = -0.045
    mark.position.set(0, 0.792, -0.209)
  } else {
    mark.rotation.x = -Math.atan2(0.386, 0.682)
    mark.position.set(0, 0.825, -0.296)
  }
  k.mountSign(mark)
}

function deckchair(k: Kit, sling: string) {
  // The two trestles cross at the hips. The fabric dips between the
  // forward stretcher and high back without filling in the space below.
  for (const x of [-0.264, 0.264]) {
    k.box(x, 0.524, 0.012, 0.036, 0.044, 1.33, oak, 0.856)
    k.box(x * 0.86, 0.22, -0.035, 0.033, 0.044, 0.87, oak, -0.487)
    k.box(x, 0.336, -0.266, 0.028, 0.033, 0.674, oak, -1.094)
  }
  for (const [z, y] of [
    [0.445, 0.026],
    [-0.414, 0.026],
    [-0.412, 1.019],
    [0.347, 0.414],
  ])
    k.box(0, y, z, 0.53, 0.037, 0.03, oak)
  k.box(0, 1.017, -0.41, 0.474, 0.057, 0.052, sling, -0.515)
  const cloth = [
    [0.347, 0.433],
    [0.078, 0.326],
    [-0.034, 0.355],
    [-0.42, 1.037],
  ]
  for (let i = 1; i < cloth.length; i++) {
    const [z, y] = cloth[i - 1],
      [v, h] = cloth[i]
    sheet(
      k,
      [
        [-0.232, y, z],
        [0.232, y, z],
        [0.232, h, v],
        [-0.232, h, v],
      ],
      sling
    )
  }
}

function foldingChair(k: Kit) {
  for (const side of [-1, 1]) {
    const x = side * 0.253
    k.box(x, 0.458, -0.205, 0.035, 0.924, 0.04, oak, -0.045)
    k.box(x, 0.326, 0.181, 0.035, 0.654, 0.04, oak)
    k.box(x, 0.648, 0, 0.059, 0.031, 0.455, oak)
    k.box(0, 0.244, 0.169 * side, 0.034, 0.637, 0.03, oak, 0, 0, side * 0.82)
  }
  k.box(0, 0.433, 0, 0.501, 0.026, 0.399, canvas)
  k.box(0, 0.792, -0.223, 0.514, 0.213, 0.021, canvas, -0.045)
}

// A return tray, two cups and saucers and a plate of scones.
function tray(k: Kit) {
  k.box(0, 0.72, 0, 0.514, 0.019, 0.332, '#57493c')
  for (const x of [-0.139, 0.139]) {
    cup(k, x, 0.737, -0.066, 0.077, 0.051, 0.018, '#f6eee5', 8)
    cup(k, x, 0.783, -0.066, 0.048, 0.033, 0.078, '#f3eee7', 8)
    cup(k, x, 0.823, -0.066, 0.041, 0.041, 0.003, '#8c4c20', 8)
    k.box(x + 0.052, 0.791, -0.066, 0.028, 0.032, 0.018, '#f3eee7')
  }
  cup(k, 0, 0.739, 0.07, 0.104, 0.086, 0.022, '#faf1d9', 9)
  for (const x of [-0.041, 0.041]) cup(k, x, 0.772, 0.07, 0.036, 0.04, 0.047, '#cf9050', 7)
}

function table(k: Kit, laid: boolean) {
  for (const x of [-0.334, 0.334]) {
    for (const z of [-0.334, 0.334]) k.box(x, 0.34, z, 0.047, 0.68, 0.047, green)
    k.box(x, 0.64, 0, 0.051, 0.069, 0.752, green)
  }
  for (let j = -3; j <= 3; j++) k.box(0, 0.692, j * 0.11, 0.78, 0.036, 0.103, green)
  if (laid) tray(k)
}

export default {
  *paint(k) {
    // The footway itself keeps the standard gravel. Broaden just the
    // apron where it meets the open doors and the service hatch.
    pave(
      k,
      [
        [-1434.69, 2939.14],
        [-1432.95, 2938.93],
        [-1430.67, 2939.11],
        [-1429.72, 2938.94],
        [-1429.09, 2938.56],
        [-1428.73, 2937.81],
        [-1428.46, 2936.28],
        [-1427.09, 2936.21],
        [-1426.78, 2938.57],
        [-1426.13, 2940.69],
        [-1425.93, 2942.81],
        [-1425.79, 2946.91],
        [-1426.32, 2949.07],
        [-1428.58, 2948.75],
        [-1428.6, 2947.7],
        [-1434.1, 2948.1],
      ],
      0.015,
      'aggregate:#baa382',
      gravelUV
    )
    // The exit-only door is level with the turn toward the car park.
    pave(
      k,
      [
        [-1428.31, 2950.71],
        [-1425.47, 2950.4],
        [-1425.2, 2951.87],
        [-1428.13, 2952.23],
      ],
      0.018,
      'flags:#cec5ae'
    )
    yield
    const ink = slingPrint()
    for (const [i, group] of tables.entries()) {
      const [x, z, yaw, seats] = group
      const laid = Array.isArray(seats) || (i < 5 && i % 2 === 0)
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, () => table(k, laid)))
      for (const chair of chairs(group)) {
        rigid(k, k.ground(chair.x, chair.z), () =>
          k.at(chair.x, 0, chair.z, chair.yaw, () => {
            if (chair.upright) foldingChair(k)
            else deckchair(k, i % 3 ? canvas : '#447258')
            if (chair.printed) printedBack(k, ink, !!chair.upright)
          })
        )
      }
      yield
    }
    const r = rng(1897)
    hedge(k, belt, 1.78, 1.4, '#506b39')
    for (const [x, z] of belt) shrub(k, x - 0.4, z + 0.55, 2.41, '#516f3b')
    yield
    for (const [x, z] of apples.slice(0, 12)) {
      for (let j = 0; j < 8; j++) {
        const a = j * 0.785,
          d = 0.18 + r(0.24)
        const u = x + d * Math.sin(a),
          v = z + d * Math.cos(a)
        tuft(k, r, u, v, 0.12 + r(0.19), 0.194, '#597d42', undefined, 9)
        if (j % 3 === 0)
          rigid(k, k.ground(u, v), () => {
            const h = 0.215 + r(0.18)
            k.tri([u - 0.009, 0, v], [u + 0.009, 0, v], [u, h, v], '#628148')
            bead(k, u, h, v, 0.044, 0.021, 0.046, '#f4f0d7')
          })
      }
      yield
    }
  },
} satisfies Place
