import type { Kit } from '../kit'
import { plate, type Pt } from './bodleyMasonry'
import { coat, face } from './homeFinish'

// John Sutton, 28 April 2026: https://www.geograph.org.uk/photo/8306526
// Seen from the east, the high shutter and overlapping repairs are clear
// in https://www.geograph.org.uk/photo/5972139 and the worn front door
// in https://www.geograph.org.uk/photo/6982577. TL4055 resolves the
// unequal pitches. The wall on Coton Road is the high eave.
const length = 21.54,
  depth = 7.29,
  peak = 2.817
const eaves = 5.226,
  rear = 2.87,
  top = 6.974
const black = 'weatheredOak:#282326'
const edge = 'metal:#353439'
const boards = ['#322f30', '#343236', '#3a393b', '#2c2a2d', '#484342', '#383433', '#353238']
const roof = coat('mossyClay:#564938')

function hatch(k: Kit, x: number, width: number, height: number) {
  k.box(x, height / 2 - 0.124, 0.054, width + 0.124, height + 0.263, 0.097, black)
  const n = Math.ceil(width / 0.148)
  for (let i = 0; i < n; i++)
    k.box(
      x + width * ((i + 0.5) / n - 0.5),
      height / 2 - 0.085,
      0.115,
      width / n - 0.011,
      height + 0.111,
      0.037,
      'weatheredOak:' + ['#534c48', '#484546', '#434043', '#5f5857'][i % 4]
    )
  for (const s of [-1, 1]) {
    const u = x + s * width * 0.5
    k.box(u, height / 2 - 0.119, 0.105, 0.071, height + 0.211, 0.074, 'weatheredOak:#443a36')
    for (const y of [0.38, height - 0.391]) k.box(u - s * 0.187, y, 0.151, 0.389, 0.041, 0.019, edge)
  }
  k.box(x, height + 0.042, 0.117, width + 0.239, 0.096, 0.156, 'weatheredOak:#4a403b')
  k.box(x - 0.092, 1.112, 0.158, 0.169, 0.031, 0.033, 'metal:#897f6e')
}

function side(k: Kit, east: boolean) {
  const dir = east ? 1 : -1
  const view = (u: number) => dir * u
  const rim: Pt[] = [
    [0, -0.415],
    [view(depth), -0.415],
    [view(depth), rear],
    [view(peak), top],
    [0, eaves],
  ]
  plate(k, rim, [], 0, coat('board:#242222'))
  const rise = (base: number) => Math.max(0, ((base - eaves) * peak) / (top - eaves))
  const drop = (base: number) => depth - Math.max(0, ((base - rear) * (depth - peak)) / (top - rear))
  for (let j = 0; j < 36; j++) {
    const y = top - 0.116 - j * 0.206,
      a = rise(y),
      b = drop(y)
    k.box(
      view((a + b) / 2),
      y,
      0.022,
      b - a,
      0.199,
      0.073,
      'weatheredOak:' +
        (east
          ? boards[(j * 5 + Math.floor(j / 4)) % boards.length]
          : ['#524d4b', '#3f3c3c', '#464448', '#696468', '#443f42'][j % 5]),
      -0.061
    )
    if (j % 7 === 1 && j > 5)
      k.box(view((a + b) / 2), y + 0.028, 0.073, (b - a) * 0.396, 0.137, 0.022, 'weatheredOak:#645a51')
  }
  for (const [x, h] of [
    [0, eaves],
    [view(depth), rear],
  ]) {
    k.rod(view(peak), top - 0.025, 0.074, x, h - 0.021, 0.074, 0.091, black, 6)
    k.box(x, h / 2 - 0.114, 0.043, 0.119, h + 0.271, 0.117, black)
  }
  if (east) {
    k.box(4.099, 4.642, 0.109, 1.066, 0.718, 0.111, black, -0.095)
    for (let j = 0; j < 4; j++)
      k.box(4.099, 4.398 + j * 0.16, 0.194, 0.994, 0.143, 0.068, 'weatheredOak:#554c43', -0.17)
    for (const u of [3.583, 4.617]) k.box(u, 4.671, 0.221, 0.063, 0.786, 0.091, black, -0.095)
  } else hatch(k, -4.212, 2.004, 2.341)
}

function road(k: Kit) {
  k.box(length / 2, eaves / 2 - 0.274, -0.103, length, eaves + 0.552, 0.198, black)
  for (let j = 0; j < 29; j++) {
    const y = eaves - 0.094 - 0.202 * j
    let a = 0
    // Stagger board ends, occasionally retaining a silvery replacement.
    for (let i = 0; a < length - 0.02; i++) {
      const b = Math.min(length, a + 2.411 + ((j * 13 + i * 5) % 11) * 0.291)
      const n = (j * 3 + i + Math.floor(j / 3)) % 7
      // Pale repairs gather above the plinth and below the left
      // eaves. A single row of bright boards reads as a stripe.
      const light =
        (j >= 16 && j <= 19 && b > 4 && b < 11.7) ||
        (j >= 7 && j <= 9 && a > 12.8 && b < 19.1) ||
        ((j * 17 + i * 29) % 19 === 1 && j > 1)
      k.box(
        (a + b) / 2,
        y,
        0.033,
        b - a - 0.011,
        0.191,
        0.065,
        'weatheredOak:' + (light ? ['#5f5e60', '#534f4e', '#64696b'][n % 3] : boards[n]),
        -0.095
      )
      a = b
    }
  }
  hatch(k, 12.409, 2.046, 2.502)
  k.rod(-0.098, eaves - 0.043, 0.135, length + 0.096, eaves - 0.043, 0.135, 0.079, edge, 8)
  for (const x of [0.187, length - 0.151]) {
    k.rod(x, -0.213, 0.125, x, eaves - 0.049, 0.125, 0.061, edge, 8)
    for (const y of [0.54, 2.42, 4.38]) k.box(x, y, 0.103, 0.18, 0.049, 0.171, edge)
  }
}

export function laciesBarn(k: Kit) {
  road(k)
  k.at(0, 0, 0, -Math.PI / 2, () => side(k, false))
  k.at(length, 0, 0, Math.PI / 2, () => side(k, true))
  k.box(length / 2, rear / 2 - 0.22, -depth + 0.081, length, rear + 0.447, 0.161, black)
  for (let j = 0; j < 17; j++)
    k.box(
      length / 2,
      rear - 0.104 - j * 0.197,
      -depth,
      length,
      0.183,
      0.06,
      'weatheredOak:' + boards[(j + 3) % 7]
    )
  // The ridge is off-centre towards Coton Road, with the low aisle at the rear.
  for (const [z, h] of [
    [0.153, eaves],
    [-depth - 0.111, rear],
  ]) {
    const l = z > 0 ? -0.092 : length + 0.092,
      r = length - l
    const d = Math.hypot(z + peak, top - h)
    face(
      k,
      [
        [l, h, z],
        [r, h, z],
        [r, top, -peak],
        [l, top, -peak],
      ],
      roof,
      [
        [0, 0],
        [length, 0],
        [length, d],
        [0, d],
      ]
    )
    for (const x of [l, r]) k.rod(x, h, z, x, top, -peak, 0.074, black, 6)
  }
  k.rod(-0.138, top, -peak, length + 0.138, top, -peak, 0.082, '#746A57', 7)
}
