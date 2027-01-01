import { Mesh, MeshStandardMaterial, PlaneGeometry } from 'three'
import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { paintedSheet, rigid, type Kit } from '../../kit'
import { clump } from '../../plants'
import { onGround as stand } from '../brickWalls'
import type { Place } from '../placePainters'
import { alongParts, cycleStand, hedge, lampColumn, pave, sheet, shrub } from '../placeParts'
import { frameAt } from '../solidSpans'
import { beds, board, gate, half, lamp, north, shelter, south } from './plans/orchardSchool'

// The Orchard Park Wildlife Project photographed the school gate and
// new board on 29 November 2018. See w8066472 for the paired pictures.
const iron = 'enamel:#1e252b',
  steel = 'metal:#9dabad',
  timber = 'weatheredOak:#94573d'
const east = Math.PI / 2
const flowers = [
  ['Wild carrot', '#e5dbb7'],
  ['Common knapweed', '#b45089'],
  ['Field scabious', '#9995c3'],
  ['Lady’s bedstraw', '#d4ac43'],
  ['Tufted vetch', '#7262a5'],
  ['Cowslip', '#dd862c'],
]

// A small original field guide, keeping the sloping white face,
// coloured border and right-hand flower key of the public lectern.
function fieldGuide(k: Kit) {
  const { map, onBeforeRender } = paintedSheet(768, 384, (c) => {
    c.fillStyle = '#f8f6eb'
    c.fillRect(0, 0, 768, 384)
    const petal = (x: number, y: number, r: number, paint: string) => {
      c.fillStyle = paint
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3
        c.beginPath()
        c.arc(x + r * Math.cos(a), y + r * Math.sin(a), r * 0.66, 0, 2 * Math.PI)
        c.fill()
      }
      c.fillStyle = '#93723a'
      c.beginPath()
      c.arc(x, y, r * 0.51, 0, 2 * Math.PI)
      c.fill()
    }
    for (let i = 0; i < 24; i++)
      for (const y of [16, 368]) {
        c.strokeStyle = y === 16 ? '#9db66f' : '#d9b94a'
        c.lineWidth = 2
        c.strokeRect(32 * i, y - 16, 32, 32)
        petal(32 * i + 16, y, 5, flowers[(i * 5 + y) % 6][1])
      }
    c.fillStyle = '#443a30'
    c.font = 'italic 36px Georgia, serif'
    c.fillText('Wildlife of the Wildflower Bank', 26, 88, 500)
    c.font = '18px sans-serif'
    c.fillText('Wildflower guide', 556, 77)
    c.fillStyle = '#517042'
    c.font = '20px sans-serif'
    c.fillText('Orchard Park', 28, 129)
    c.font = '16px sans-serif'
    for (const [i, line] of [
      'A strip of meadow on Ring Fort Road',
      'offers food and shelter for insects.',
      'Look for bees among the flowers',
      'and butterflies in the tall grasses.',
    ].entries())
      c.fillText(line, 28, 168 + 24 * i)
    c.fillRect(27, 289, 239, 3)
    c.fillText('Orchard Park Wildlife Project', 28, 321)
    for (const [i, [name, color]] of flowers.entries()) {
      c.fillStyle = '#4a573d'
      c.fillText(name, 584, 116 + 41 * i)
      petal(557, 111 + 41 * i, 8, color)
      const x = 339 + i * 32,
        y = 155 + ((i * 47) % 81)
      c.strokeStyle = '#749450'
      c.lineWidth = 4
      c.beginPath()
      c.moveTo(x - 17, 317)
      c.lineTo(x, y)
      c.stroke()
      petal(x, y, 13, color)
    }
  })
  const ink = new MeshStandardMaterial({ map, roughness: 0.74 })
  ink.onBeforeRender = onBeforeRender
  const sign = new Mesh(new PlaneGeometry(1.116, 0.558), ink)
  sign.rotation.x = 0.303 - east
  sign.position.set(0, 0.884, 0.007)
  k.mountSign(sign)
  k.box(0, 0.862, 0, 1.128, 0.038, 0.568, steel, 0.303)
  for (const side of [-1, 1]) {
    k.box(side * 0.456, 0.34, 0, 0.104, 0.988, 0.115, timber)
    k.box(side * 0.456, 0.809, -0.022, 0.136, 0.078, 0.423, timber, 0.303)
  }
}

function railing(k: Kit, w: number, last: boolean, h: number) {
  for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, h * 0.478, 0, 0.071, h + 0.091, 0.071, iron)
  for (const y of [0.132, h - 0.166]) k.box(0, y, 0, w, 0.038, 0.049, iron)
  const n = Math.round(w / 0.135)
  for (let j = 1; j < n; j++) k.box(w * (j / n - 0.5), h * 0.519, 0, 0.019, h * 0.968, 0.021, iron)
}

// Paired flower stems rise above the low bars of the shut gate.
function schoolGate(k: Kit) {
  for (const s of [-1, 1]) k.box(s * half, 1.039, 0, 0.213, 2.269, 0.217, iron)
  for (const y of [0.116, 2.141]) k.box(0, y, 0, 2 * half, 0.052, 0.078, iron)
  for (let i = 0; i < 11; i++) {
    const x = (i - 5) * 0.143,
      lean = i % 2 ? 0.099 : -0.117,
      h = 1.222 + ((i * 7) % 11) * 0.078
    k.rod(x, 0.124, 0.014, x + lean, h * 0.654, 0.014, 0.017, iron, 5)
    k.rod(x + lean, h * 0.654, 0.014, x, h, 0.014, 0.018, iron, 5)
    k.cyl(x, h, 0.023, 0.096, 0.096, 0.038, iron, 7, east)
    k.cyl(x, h, 0.05, 0.034, 0.034, 0.027, i % 2 ? '#776032' : '#553955', 7, east)
  }
  k.box(half + 0.29, 1.434, 0.05, 0.564, 0.619, 0.062, '#eceee8')
  for (let i = 0; i < 3; i++) {
    k.box(half + 0.29, 1.629 - 0.194 * i, 0.087, 0.531, 0.171, 0.02, 'enamel:#172d56')
    for (const y of [-0.026, 0.024])
      k.box(half + 0.29, 1.629 - 0.194 * i + y, 0.101, i === 1 ? 0.394 : 0.316, 0.015, 0.007, '#d6e2de')
  }
}

function cycleShelter(k: Kit) {
  const w = 7.42
  const top = (z: number) => 2.317 - 0.227 * z * z
  for (const x of [-w / 2, 0, w / 2])
    for (const z of [-0.914, 0.914]) k.box(x, 1.01, z, 0.064, 2.228, 0.064, steel)
  for (let i = 0; i < 6; i++) {
    const a = (i - 3) * 0.318,
      b = (i - 2) * 0.318
    sheet(
      k,
      [
        [-w / 2, top(a), a],
        [-w / 2, top(b), b],
        [w / 2, top(b), b],
        [w / 2, top(a), a],
      ],
      'plateGlass:#c8c7b3'
    )
    for (const x of [-w / 2, 0, w / 2]) k.rod(x, top(a), a, x, top(b), b, 0.027, steel, 6)
  }
  for (const z of [-0.954, 0.954]) k.box(0, 2.094, z, w, 0.067, 0.067, steel)
  for (let i = -3; i <= 3; i++) cycleStand(k, i * 0.973, 0, steel)
}

function* garden(k: Kit) {
  // Keep the mapped footway and approach in place. The flush pavers
  // extend on either side of the spur and stop at the iron gate.
  pave(
    k,
    [[-68.54, -3312.04], north[5], north[6], south[0], south[1], [-68.47, -3301.6]],
    -0.023,
    'herringbone:#d9bf93'
  )
  pave(
    k,
    [
      north[5],
      [-79.1, -3324.1],
      [-86.7, -3323.4],
      [-86.6, -3315.43],
      [-109.6, -3317.2],
      [-110.3, -3293.36],
      [-101.39, -3290.12],
      [-100.68, -3281.91],
      [-93.77, -3281.22],
      [-93.13, -3289.38],
      [-90.13, -3291.42],
      [-84.5, -3302.71],
      south[1],
      south[0],
      north[6],
    ],
    -0.028,
    'asphalt:#aeaaa2'
  )
  yield
  for (const [p, a] of beds) {
    stand(k, p, a, () => {
      for (const s of [-1, 1]) {
        k.box(0, 0.157, s * 1.046, 5.925, 0.464, 0.078, 'weatheredOak:#977858')
        k.box(s * 2.916, 0.157, 0, 0.089, 0.464, 2.131, 'weatheredOak:#906f51')
      }
      k.box(0, 0.264, 0, 5.772, 0.139, 2.03, '#665139')
      // Low outdoor seats along the timber planting beds.
      for (const s of [-1, 1]) {
        for (const x of [-1.034, 1.034]) k.box(x, 0.133, 1.441 * s, 0.132, 0.448, 0.458, 'weatheredOak:#8a7056')
        for (const z of [1.321, 1.469, 1.617])
          k.box(0, 0.388, s * z, 2.677, 0.071, 0.136, 'weatheredOak:#a18662')
      }
    })
    const at = frameAt(p, a)
    for (let i = 0; i < 5; i++)
      shrub(
        k,
        ...at((i - 2) * 1.072, ((i % 2) - 0.5) * 0.435),
        i % 2 ? 1.174 : 0.942,
        i % 2 ? '#6e7e3f' : '#655d36'
      )
    yield
  }
  stand(k, shelter, east, () => cycleShelter(k))
  lampColumn(k, ...lamp, -east, 5.45)
  yield
}

// Both banks have uncut summer grass, with the mown area around the
// sign left low. Scatter the seed heads between the path and fence.
function* meadow(k: Kit, line: Vec2[], random: (range?: number) => number) {
  for (let j = 1; j < line.length; j++) {
    const [a, b] = line[j - 1],
      [u, v] = line[j]
    const n = Math.ceil((v - b) * 21)
    for (let i = 0; i < n; i++) {
      const t = (i + random()) / n
      const x = a + (u - a) * t + random(7.36) + 0.63,
        z = b + (v - b) * t
      if (Math.hypot(x - board[0], z - board[1]) < 2.52) continue
      const tint = ['#91894e', '#afb06b', '#938e65', '#a89b66', '#769142'][i % 5]
      const h = 0.112 + random(0.269)
      rigid(k, k.ground(x, z), () => {
        clump(k, [x, -0.029, z], h, 0.419, tint, { seed: i, cards: 3, spikes: i % 3 === 0 })
        if (i % 6 === 0)
          clump(k, [x + 0.051, -0.028, z], h + 0.106, 0.178, i % 12 ? '#d9cdb2' : '#b08075', {
            seed: j,
            cards: 3,
            spikes: true,
          })
      })
      if (i % 160 === 0) yield
    }
    yield
  }
}

export default {
  *paint(k) {
    yield* garden(k)
    for (const [line, h] of [
      [north, 1.86],
      [south, 1.795],
    ] as const)
      yield* alongParts(k, line, 2.327, (w, _, last) => railing(k, w, last, h))
    stand(k, gate, east, () => schoolGate(k))
    yield
    stand(k, board, east, () => fieldGuide(k))
    yield
    const inside = (p: Vec2): Vec2 => [p[0] - 0.57, p[1]]
    hedge(k, [...north.slice(1, 5).map(inside), [-79.66, -3318.45]], 1.96, 1.042, '#635934')
    hedge(k, south.slice(1).map(inside), 1.184, 0.995, '#4e693c')
    yield
    const random = rng(594643454)
    yield* meadow(k, north.slice(1, 6), random)
    yield* meadow(k, south.slice(1), random)
    yield
  },
} satisfies Place
