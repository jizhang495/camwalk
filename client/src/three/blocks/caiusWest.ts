import type { Kit } from '../kit'
import { block, curve, disc, face, punched, rect, ring, soffit, spandrel, sweep } from '../regional/judgeParts'
import { figure } from '../regional/johnsChapelStone'
import { polygon, spire } from '../regional/leysParts'
import { downpipe, laneFooting } from './caiusLane'
import { collegeGlazing } from './collegeGlazing'
import type { Elevation } from './types'

// West end of the Waterhouse range at Tree Court, looking east along
// Senate House Passage. Two views by Txllxt TxllxT, 12 September 2010.
// https://commons.wikimedia.org/?curid=71351213
// https://commons.wikimedia.org/?curid=71351217
// Set the two oriels over the ends of the joined survey edge. The low
// brick wall in front of the niche belongs to the bicycle shed.
const wall = 'stone:#ebdfc8',
  pale = 'portland:#ecd3a5',
  dress = 'portland:#d9bb8b',
  shade = 'portland:#826a51',
  dark = 'matte:#382c22',
  lead = 'metal:#5a5851',
  sides = [-1, 1]

function light(k: Kit, low: number, height: number, width: number, seed: number, drawn = false) {
  const transom = low + height * (height > 2 ? 0.682 : 0.62)
  for (const upper of [false, true]) {
    const bottom = upper ? transom : low,
      top = upper ? low + height : transom
    collegeGlazing(k, 0, (bottom + top) / 2, -0.105, width, top - bottom, {
      style: 'sash',
      rail: upper ? 0 : 1,
      seed,
      curtain: !upper && drawn ? 'drawn' : seed % 3 === 1 ? 'open' : 'parted',
    })
  }
  for (const s of sides)
    block(
      k,
      [(s * width) / 2 - 0.022, (s * width) / 2 + 0.022],
      [low, low + height],
      [-0.118, -0.065],
      '#cabea7',
      'flr'
    )
  block(k, [-width / 2, width / 2], [transom - 0.059, transom + 0.059], [-0.115, 0.022], dress, 'ftu')
  block(k, [-width / 2 - 0.027, width / 2 + 0.027], [low - 0.04, low + 0.008], [-0.125, 0.018], pale, 'flrtu')
  block(
    k,
    [-width / 2 - 0.033, width / 2 + 0.033],
    [low + height - 0.035, low + height + 0.011],
    [-0.125, 0.014],
    shade,
    'flrtu'
  )
}

function lattice(k: Kit) {
  rect(k, -0.32, 0.32, -0.233, 0.233, 0.009, shade)
  block(k, [-0.322, 0.322], [-0.237, -0.205], [0.002, 0.048], dress, 'flt')
  for (const s of sides) {
    for (const t of sides) k.box(0.137 * t, 0, 0.029, 0.023, 0.423, 0.022, pale, 0, 0, s * 0.78)
    ring(k, s * 0.228, 0, 0.05, 0.057, 0.076, dress, 8)
  }
  ring(k, 0, 0, 0.054, 0.082, 0.1, pale, 10)
}

// Round pierced grilles below the first lights, a diamond band between
// the two main storeys, then paired blind arches below the upper lights.
function panels(k: Kit) {
  const y = 4.715
  rect(k, -0.29, 0.29, y - 0.24, y + 0.24, 0.009, shade)
  disc(k, 0, y, 0.019, 0.204, dark, 12)
  ring(k, 0, y, 0.026, 0.185, 0.215, pale, 12)
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 4
    k.box(0, y, 0.032, 0.36, 0.019, 0.014, dress, 0, 0, a)
  }
  k.at(0, 8.51, 0, 0, () => lattice(k))
  for (const s of sides) {
    const u = s * 0.18
    rect(k, u - 0.14, u + 0.14, 12.54, 12.715, 0.009, shade)
    disc(k, u, 12.715, 0.012, 0.14, shade, 10)
    ring(k, u, 12.715, 0.022, 0.14, 0.178, pale, 6, Math.PI)
  }
}

function oriel(k: Kit, x: number, s: number) {
  const angle = Math.PI / 8,
    radius = 0.996,
    depth = radius * Math.cos(angle),
    half = radius * Math.sin(angle)
  k.at(x, 0, 0.06, 0, () => {
    const ledge = (from: number, to: number, r: number, R: number, tint: string) =>
      k.cyl(0, (from + to) / 2, 0, R, r, to - from, tint, 8, 0, angle)
    // Above the coping of the adjacent shed the two corbels flare to
    // octagons. Keep the whole projection clear of head height.
    ledge(3.96, 4.31, 0.42, 0.97, wall)
    ledge(4.31, 4.425, 0.97, 1.07, dress)
    const panes = [
      { y: 5.18, h: 2.802, w: 0.497 },
      { y: 9.08, h: 2.663, w: 0.497 },
      { y: 13.19, h: 1.286, w: 0.436 },
    ]
    for (let i = -2; i < 6; i++) {
      const a = (s * i * Math.PI) / 4
      k.at(depth * Math.sin(a), 0, depth * Math.cos(a), a, () => {
        // In both views the inward cheek beside the flue has a plain
        // stone face. The pierced bands continue around the octagon.
        if (i < 0 || i > 3) {
          rect(k, -half, half, 4.425, 14.81, 0, i === -1 ? dress : wall)
          if (i === -1) panels(k)
          return
        }
        punched(k, [-half, half], [4.425, 14.81], 0, 0, panes, dress, 0.13, shade)
        for (const [j, p] of panes.entries()) light(k, p.y, p.h, p.w, 11 + i + 3 * j + s, i === 0 && j < 2)
        panels(k)
      })
    }
    for (const [y, r] of [
      [4.415, 1.075],
      [5.01, 1.054],
      [8.12, 1.064],
      [8.875, 1.074],
      [12.361, 1.045],
      [13.015, 1.048],
    ])
      ledge(y, y + 0.1, r, r, pale)
    ledge(14.73, 14.82, 1.005, 1.11, dress)
    ledge(14.82, 14.91, 1.11, 1.124, shade)
    ledge(14.91, 15.03, 1.124, 1.18, lead)
    spire(k, polygon(0, 0, 1.15), [0, 0], 15.03, 18.47, 'slate:#b4d9c7')
    k.cyl(0, 18.88, 0, 0.014, 0.044, 1.14, lead, 7)
    for (const [y, r] of [
      [18.43, 0.127],
      [18.64, 0.085],
      [19.429, 0.043],
    ])
      k.ball(0, y, 0, r, r, r, lead)
    for (const t of sides) k.box(t * 0.068, 18.894, 0, 0.194, 0.032, 0.039, lead, 0, 0, t * 0.48)
  })
}

// Tall blind panels under the arcaded head of the chimney, and a run
// of short pots. The other stacks farther east belong to the long range.
function stack(k: Kit, x: number) {
  k.at(x, 0, 0, 0, () => {
    block(k, [-1.035, 1.035], [13.11, 16.41], [-0.88, 0.246], dress, 'flrbt')
    block(k, [-0.98, 0.98], [16.41, 18.48], [-0.83, 0.18], wall, 'flrbt')
    for (let i = -2; i <= 2; i++) {
      const u = 0.38 * i
      rect(k, u - 0.153, u + 0.153, 16.51, 17.937, 0.186, dress)
      block(k, [u - 0.19, u - 0.153], [16.475, 17.98], [0.17, 0.244], pale, 'flr')
    }
    block(k, [0.948, 0.98], [16.47, 17.98], [0.17, 0.244], pale, 'flr')
    for (let i = -4; i <= 4; i++) {
      const u = i * 0.21
      rect(k, u - 0.071, u + 0.071, 18.055, 18.186, 0.19, shade)
      disc(k, u, 18.18, 0.194, 0.075, shade, 8)
      ring(k, u, 18.18, 0.206, 0.068, 0.104, pale, 6, Math.PI)
    }
    for (const y of [16.36, 17.98, 18.37, 18.53]) k.box(0, y, -0.32, 2.136, 0.116, 1.215, pale)
    for (let i = -3; i <= 3; i++) k.cyl(i * 0.281, 18.677, -0.29, 0.095, 0.118, 0.198, dress, 8)
  })
}

function niche(k: Kit, x: number) {
  k.at(x, 0, 0.192, 0, () => {
    block(k, [-0.461, 0.461], [5.31, 7.81], [-0.018, 0.025], shade)
    const arch = curve(0, 7.289, 0.393, 0.39, 12)
    spandrel(k, arch, 7.83, 0.348, dress)
    soffit(k, arch, 0.348, 0.033, shade)
    rect(k, -0.4, 0.4, 5.31, 7.31, 0.033, dark)
    disc(k, 0, 7.273, 0.04, 0.395, dark)
    ring(k, 0, 7.289, 0.356, 0.393, 0.446, pale, 12, Math.PI)
    for (const s of sides) {
      const u = 0.453 * s
      block(k, [u - 0.071, u + 0.071], [5.21, 7.813], [0, 0.312], wall)
      k.cyl(u, 6.21, 0.318, 0.052, 0.059, 1.98, pale, 8)
      k.box(u, 7.235, 0.308, 0.175, 0.108, 0.19, dress)
    }
    block(k, [-0.581, 0.581], [5.14, 5.355], [0, 0.504], pale, 'flrtu')
    figure(k, 0, 5.349, 0.161, 1.999)
    // The figure stands in deep shade, with the sleeves folding across
    // its chest. Retain the visible drapery without guessing the sitter.
    k.ball(0, 7.207, 0.213, 0.14, 0.168, 0.157, dress)
    k.ball(0, 7.194, 0.317, 0.091, 0.111, 0.08, pale)
    for (const s of sides) {
      k.rod(s * 0.225, 6.856, 0.239, s * 0.27, 6.607, 0.348, 0.084, dress, 8)
      k.rod(s * 0.27, 6.607, 0.348, s * 0.051, 6.674, 0.458, 0.062, pale, 8)
      k.rod(s * 0.126, 6.502, 0.32, s * 0.206, 5.369, 0.301, 0.045, dress, 6)
      block(k, [s * 0.453 - 0.092, s * 0.453 + 0.092], [7.318, 7.735], [0.24, 0.416], dress, 'flrtu')
    }
    block(k, [-0.598, 0.598], [7.795, 7.94], [-0.02, 0.528], pale, 'flrtu')
    for (let i = 0; i < 4; i++) {
      const w = 0.544 - i * 0.044
      block(k, [-w, w], [7.94 + 0.095 * i, 8.035 + 0.095 * i], [0, 0.461 - i * 0.063], i === 0 ? shade : dress)
    }
  })
}

// Small openings backed by slate above the larger blind arcade. They
// end where the octagons interrupt the two short runs of parapet.
function parapet(k: Kit, start: number, end: number) {
  const count = Math.max(1, Math.round((end - start) / 0.18))
  const step = (end - start) / count
  const opening = { y: 13.148, w: step * 0.68, h: 0.18, rise: 0.061, steps: 4 }
  for (let i = 0; i < count; i++) {
    const l = start + i * step
    punched(k, [l, l + step], [13.148, 13.367], 0.347, l + step / 2, [opening], pale, 0.067, shade)
  }
  block(k, [start, end], [13.148, 13.367], [0.236, 0.347], pale, 'lr')
  block(k, [start, end], [13.367, 13.426], [0.236, 0.368], dress, 'flrtu')
}

export function caiusWest(k: Kit, front: Elevation) {
  const w = front.w / 2,
    centre = -0.15,
    low = laneFooting(k, 'w13864058', front)
  block(k, [-w, w], [low, front.h], [-0.035, 0.067], wall)
  block(k, [centre - 0.99, centre + 0.99], [4.448, 13.11], [0.026, 0.182], wall)
  // Alternate darker beds and pale courses on both sides of the flue.
  for (const [y, h, tint] of [
    [4.448, 0.128, pale],
    [6.375, 0.224, dress],
    [7.827, 0.312, pale],
    [8.654, 0.133, dress],
    [9.114, 0.106, pale],
    [10.044, 0.169, dress],
    [11.124, 0.289, pale],
    [12.232, 0.163, dress],
    [12.511, 0.129, shade],
    [13.122, 0.152, pale],
  ] as const) {
    block(k, [-w, w], [y, y + h], [0.058, 0.116], tint, 'flrtu')
    block(k, [centre - 1.014, centre + 1.014], [y, y + h], [0.066, 0.23], tint, 'flrtu')
  }
  niche(k, centre)
  // The two moulded string courses step round the raised flue just
  // above the hood. Mitre the returns and clear the rainwater pipe.
  for (const y of [8.41, 8.934]) {
    const course = (l: number, r: number, z: number, returns: [number, number]) =>
      sweep(
        k,
        l,
        r,
        [
          [z, y],
          [z + 0.054, y + 0.038],
          [z + 0.054, y + 0.093],
          [z, y + 0.121],
        ],
        pale,
        returns
      )
    course(-w, centre - 0.99, 0.067, [0, -1])
    k.at(centre - 0.99, 0, 0, -Math.PI / 2, () => course(0.067, 0.182, 0, [-1, 1]))
    course(centre - 0.99, centre + 0.99, 0.182, [1, 1])
    k.at(centre + 0.99, 0, 0, Math.PI / 2, () => course(-0.182, -0.067, 0, [1, -1]))
    course(centre + 0.99, w, 0.067, [-1, 0])
  }
  for (let i = -6; i <= 6; i++) arcade(k, i * 0.293, 12.87, Math.abs(i * 0.293 - centre) < 1 ? 0.249 : 0.133)
  block(k, [-w, w], [13.018, 13.148], [0.039, 0.347], dress, 'flrtu')
  parapet(k, -w + 0.868, centre - 1.035)
  parapet(k, centre + 1.035, w - 0.868)
  // Short slate returns flank the chimney above the arcaded cornice.
  for (const [l, r] of [
    [-w, centre - 1.035],
    [centre + 1.035, w],
  ])
    face(
      k,
      [
        [l, 13.141, 0.316],
        [r, 13.141, 0.316],
        [r, front.h, 0.072],
        [l, front.h, 0.072],
      ],
      'slate:#bacac0'
    )
  stack(k, centre)
  downpipe(k, centre + 1.123, 13.05, low)
  for (const side of sides) oriel(k, side * w, side)
}

function arcade(k: Kit, x: number, y: number, z: number) {
  rect(k, x - 0.124, x + 0.124, y - 0.215, y + 0.002, z, shade)
  disc(k, x, y, z + 0.006, 0.122, dark, 10)
  ring(k, x, y, z + 0.023, 0.122, 0.149, dress, 6, Math.PI)
  block(k, [x - 0.159, x - 0.097], [y - 0.206, y - 0.02], [z - 0.079, z + 0.053], pale, 'flrtu')
}

// Three bays from the west oriel to the gate tower. The first and third
// have paired lights, the centre opening has a broad stone pier. Aligned
// with the existing ground-floor survey and rainwater pipes in SenateHill.
// N Chadwick, https://www.geograph.org.uk/photo/4290446
export function caiusPassage(k: Kit, end: number) {
  const front = 0.162
  const openings = [
    { y: 5.035, h: 2.988 },
    { y: 9.854, h: 2.802 },
  ]
  for (const [i, [l, r, x, w, pier]] of [
    [0, 2.726, 1.724, 1.29, 0.122],
    [2.726, 5.695, 4.22, 2.095, 0.528],
    [5.695, end, 6.94, 1.61, 0.116],
  ].entries()) {
    punched(
      k,
      [l, r],
      [4.511, 14.56],
      front,
      x,
      openings.map((o) => ({ ...o, w })),
      dress,
      0.13,
      shade
    )
    k.at(x, 0, front, 0, () => {
      const pane = (w - pier) / 2
      for (const [j, { y, h }] of openings.entries()) {
        for (const s of sides) {
          k.at((s * (pane + pier)) / 2, 0, 0, 0, () =>
            light(k, y, h, pane, 17 + i * 2 + j + s, i === 2 && s < 0 && j === 1)
          )
          const edge = s * (w / 2 + 0.057)
          block(k, [edge - 0.067, edge + 0.067], [y - 0.06, y + h + 0.062], [-0.018, 0.059], pale, 'flrtu')
        }
        block(k, [-pier / 2, pier / 2], [y, y + h], [-0.132, 0.079], dress, 'flr')
        block(k, [-w / 2 - 0.164, w / 2 + 0.164], [y - 0.15, y], [-0.01, 0.131], pale, 'flrtu')
        block(k, [-w / 2 - 0.16, w / 2 + 0.16], [y + h, y + h + 0.111], [-0.01, 0.111], pale, 'flrtu')
      }
      for (let j = -1; j <= 1; j++) k.at(j * 0.66, 9.342, 0, 0, () => lattice(k))
    })
  }
  block(k, [end - 0.05, end], [4.511, 14.56], [0.03, front], dress, 'r')
  for (const [y, h, out, tint] of [
    [4.617, 0.102, 0.249, wall],
    [8.227, 0.104, 0.24, pale],
    [8.742, 0.08, 0.228, shade],
    [9.698, 0.089, 0.226, dress],
    [13.365, 0.22, 0.211, dress],
    [13.669, 0.084, 0.237, pale],
    [14.185, 0.11, 0.281, pale],
  ] as const)
    block(k, [0, end], [y, y + h], [0.133, out], tint, 'flrtu')
  for (let i = 0; i < 25; i++) arcade(k, 1.103 + i * 0.296, 14.024, front + 0.025)
}
