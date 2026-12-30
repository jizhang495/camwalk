import type { Kit } from './kit'

// No. 9 as captioned on the map. Positions follow Whn64's 30 September
// 2023 view (parade-photo/9.jpg). Wrappers and souvenir prints are estimates.
const ivory = '#ede2cb',
  red = '#ab3042',
  blue = '#253455'

// The shelf labels, seams and bands share the same opaque face batch.
function band(k: Kit, x: number, y: number, z: number, w: number, h: number, ink: string) {
  const a: [number, number, number] = [x - w / 2, y - h / 2, z]
  const b: [number, number, number] = [x + w / 2, y + h / 2, z]
  k.tri(a, [b[0], a[1], z], b, ink)
  k.tri(a, b, [a[0], b[1], z], ink)
}

// Fold the coloured faces back towards the shelf. The cap and label
// sit on the flat between the two facets.
type Point = [number, number, number]
function stock(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  colour: string,
  label: string,
  jar: boolean,
  i: number
) {
  const r = w / 2
  const top = y + h * (jar ? 0.78 : 0.93)
  const dx = jar ? 0 : ((i % 3) - 1) * r * 0.19
  const half = r * (jar ? 0.62 : 0.76)
  const low = (s: number): Point => [x + s * half, y, z]
  const high = (s: number): Point => [x + dx + s * half, top, z]
  const backLow = (s: number): Point => [x + s * r, y, z - 0.019]
  const backHigh = (s: number): Point => [x + dx + s * r, top, z - 0.015]
  k.tri(low(-1), low(1), high(1), colour)
  k.tri(low(-1), high(1), high(-1), colour)
  for (const s of [-1, 1]) {
    const a = backLow(s),
      b = backHigh(s)
    k.tri(low(s), s > 0 ? a : b, s > 0 ? b : a, colour)
    k.tri(low(s), s > 0 ? b : high(s), s > 0 ? high(s) : b, colour)
  }
  k.tri(backLow(1), backLow(-1), backHigh(-1), colour)
  k.tri(backLow(1), backHigh(-1), backHigh(1), colour)
  k.tri(high(-1), high(1), backHigh(1), colour)
  k.tri(high(-1), backHigh(1), backHigh(-1), colour)
  if (jar) {
    const neck = (s: number): Point => [x + s * r * 0.57, y + h * 0.89, z - 0.005]
    k.tri([x - r, top, z - 0.015], high(-1), neck(-1), colour)
    k.tri(high(-1), high(1), neck(1), colour)
    k.tri(high(-1), neck(1), neck(-1), colour)
    k.tri(high(1), [x + r, top, z - 0.015], neck(1), colour)
    band(k, x, y + h * 0.945, z - 0.005, w * 0.7, h * 0.11, '#d2a968')
    band(k, x, y + h * 0.43, z + 0.002, w * 0.59, h * 0.38, label)
    band(k, x - w * 0.22, y + h * 0.697, z + 0.002, 0.006, h * 0.144, ivory)
  } else {
    const mid = x + dx * 0.5
    band(k, x + dx, top + h * 0.035, z, w, h * 0.07, i % 3 ? colour : ivory)
    if (i % 3 === 0) {
      band(k, mid, y + h * 0.625, z + 0.002, w * 0.704, h * 0.162, label)
      band(k, mid, y + h * 0.235, z + 0.002, w * 0.422, h * 0.087, '#efbb63')
    } else if (i % 3 === 1) {
      const a: Point = [mid - r * 0.69, y + h * 0.365, z + 0.002]
      const b: Point = [mid + r * 0.69, y + h * 0.623, z + 0.002]
      k.tri(a, [mid, y + h * 0.255, z + 0.002], b, label)
      k.tri(a, b, [mid, y + h * 0.722, z + 0.002], label)
    } else {
      band(k, mid, y + h * 0.49, z + 0.002, w * 0.687, h * 0.48, label)
      k.tri(
        [mid - r * 0.61, y + h * 0.413, z + 0.004],
        [mid + r * 0.55, y + h * 0.5, z + 0.004],
        [mid + r * 0.18, y + h * 0.605, z + 0.004],
        colour
      )
    }
  }
}

// Neighbouring packets belong to small groups of the same confectionery.
function row(
  k: Kit,
  mid: number,
  shelf: number,
  z: number,
  span: number,
  count: number,
  height: number,
  colours: string[],
  jars = false,
  ink = ivory
) {
  const pitch = span / count
  for (let i = 0; i < count; i++) {
    const x = mid + (i + 0.5 - count / 2) * pitch
    const family = Math.floor((i * colours.length) / count)
    const h = height * (jars ? 1 : 1 - ((i + count) % 4) * 0.055)
    stock(
      k,
      x,
      shelf,
      z - ((i + count) % 3) * 0.006,
      pitch * 0.86,
      h,
      colours[family],
      ink,
      jars,
      family + count
    )
  }
}

function tin(k: Kit, x: number, y: number, z: number, w: number, h: number, colour: string, print: string) {
  k.box(x, y + h / 2, z - 0.017, w, h, 0.034, colour)
  band(k, x, y + h * 0.51, z + 0.002, w * 0.75, h * 0.61, print)
  band(k, x, y + h * 0.52, z + 0.004, w * 0.45, h * 0.18, colour)
}

function sweetBags(k: Kit, w: number) {
  // Gold and white labels on the left, with grouped bags behind the totes.
  for (const dx of [-0.463, -0.258, 0.459]) k.box(dx * w, 1.426, 0.066, 0.022, 1.455, 0.112, '#805231')
  const left = -w * 0.359
  for (let i = 0; i < 5; i++) {
    const y = 1.054 + i * 0.184
    k.box(left, y - 0.008, 0.102, w * 0.198, 0.016, 0.085, '#794525')
    row(
      k,
      left,
      y,
      0.122,
      w * 0.192,
      i < 3 ? 3 : 4,
      0.146,
      ['#82574a', '#695036'],
      true,
      i < 3 ? ivory : '#ecbd26'
    )
  }
  const foil = ['#328bc1', '#4bb2ac', '#b35880', '#608ac0', '#9c699c', '#60ac49']
  const shelves: [number, number, number, string[], string][] = [
    [0.972, 13, 0.204, ['#754b92', '#399ed0', '#a83d6b', '#e0c656', '#4da7ad'], ivory],
    [1.205, 11, 0.205, ['#4386a8', '#d89940', '#c23e36', '#fead2c', '#b73a39', '#997245'], '#fae0b1'],
    [1.434, 12, 0.149, ['#912c55', '#c84c34', '#f6ab28', '#e56042', '#815193'], ivory],
    [1.617, 11, 0.15, ['#9c699c', '#86bb50', '#3e849d', '#85659c', '#a88965'], '#ede6c0'],
    [1.792, 12, 0.154, ['#57a2be', '#805486', '#558d79', '#9b4347'], '#c7dee0'],
    [1.975, 13, 0.136, ['#58404b', '#347fba', '#5aa4b3', '#ac6173', '#7e93bb'], '#b1c4ce'],
  ]
  for (const [y, count, height, colours, label] of shelves) {
    k.box(w * 0.1, y - 0.009, 0.099, w * 0.712, 0.018, 0.08, '#795230')
    row(k, w * 0.1, y, 0.121, w * 0.701, count, height, colours, false, label)
  }

  // Wood steps leave the small sweets and mint tins visible at sill level.
  for (const [x, width, y] of [
    [-0.3, 0.291, 0.89],
    [0.085, 0.259, 0.89],
    [0.351, 0.2, 0.973],
  ]) {
    k.box(w * x, (y + 0.7) / 2, 0.139, w * width, y - 0.7, 0.101, '#9b693c')
    k.box(w * x, y - 0.018, 0.143, w * width, 0.036, 0.112, '#c69662')
  }
  row(k, -w * 0.299, 0.89, 0.187, w * 0.276, 5, 0.175, ['#ba6aaf', '#db6595', '#9748a4'])
  row(k, w * 0.085, 0.89, 0.19, w * 0.251, 4, 0.215, ['#c190dc', '#cf59ac', '#fed04d'], false, '#fcf2a8')
  row(k, -w * 0.102, 0.7, 0.196, w * 0.107, 2, 0.212, ['#d04176', '#88b949'], true)
  for (let i = 0; i < 3; i++) {
    tin(k, w * (0.289 + i * 0.06), 0.7, 0.238, w * 0.057, 0.112, '#759543', ivory)
    for (let j = 0; j < 3; j++)
      tin(
        k,
        w * (0.291 + i * 0.058),
        0.812 + 0.064 * j,
        0.238,
        w * 0.055,
        0.062,
        j % 2 ? '#44a4cd' : ivory,
        j % 2 ? ivory : '#b85e58'
      )
  }
  for (let i = 0; i < 6; i++) {
    const x = w * (-0.413 + i * 0.12)
    tin(k, x, 0.7, 0.25, w * 0.116, 0.081, foil[i], ivory)
    if (i >= 3) tin(k, x + 0.014, 0.781, 0.246, w * 0.103, 0.078, ivory, foil[i - 2])
  }
  // The left tote hangs higher and further forward than its neighbour.
  for (const [x, top, z] of [
    [-w * 0.15, 2.04, 0.202],
    [w * 0.175, 1.93, 0.19],
  ]) {
    for (const s of [-1, 1]) k.rod(x + s * 0.088, top, z, x, 2.48, 0.185, 0.01, ivory)
    k.box(x, top - 0.177, z, 0.311, 0.354, 0.05, x < 0 ? '#fff4df' : '#eadfcb')
    band(k, x, top - 0.132, z + 0.028, 0.116, 0.076, blue)
    band(k, x, top - 0.132, z + 0.031, 0.115, 0.019, red)
    band(k, x, top - 0.132, z + 0.034, 0.019, 0.076, red)
  }
  k.sign(-w * 0.15, 1.824, 0.232, 0.284, 0.063, 'CAMBRIDGE', 'transparent', '#342c30', 0, {
    border: false,
    height: 0.86,
    font: 'Arial,sans-serif',
  })
  // September 2023 window lettering. Keep the two paper notices below
  // the crossbar without advertising the old vacancy.
  k.sign(0.025 * w, 1.664, 0.262, w * 0.775, 0.117, 'Vegan Sweets Available', 'transparent', '#f7eed7', 0, {
    border: false,
    weight: 500,
    pixelsPerMetre: 350,
  })
  const card = -0.14 * w
  k.box(card, 1.339, 0.248, 0.282, 0.322, 0.005, '#e5e4d8', 0, 0, -0.11)
  for (const [i, width] of [0.135, 0.197, 0.115].entries())
    k.box(card + (1 - i) * 0.008, 1.402 - i * 0.067, 0.254, width, 0.012, 0.004, '#8f8877', 0, 0, -0.11)
  k.sign(w * 0.382, 1.415, 0.258, 0.271, 0.169, '欢迎', '#eeeee3', '#312e2b', 0, {
    border: true,
    height: 0.5,
    font: 'serif',
  })
}

function coneCard(k: Kit, u: number) {
  k.box(u, 2.356, 0.183, 0.009, 0.238, 0.009, '#856345')
  k.box(u, 1.988, 0.183, 0.366, 0.506, 0.012, '#236697')
  k.tri([u - 0.119, 1.991, 0.194], [u - 0.034, 1.754, 0.194], [u + 0.063, 1.991, 0.194], '#eda675')
  // Flat graphic on the card, built from overlapping curls of ice cream.
  for (let layer = 0; layer < 4; layer++) {
    const x = u - 0.029 + layer * 0.008,
      y = 1.99 + layer * 0.05,
      z = 0.196 + layer * 0.003
    const edge = (i: number): [number, number, number] => {
      const dx = (0.135 - layer * 0.024) * Math.cos((i * Math.PI) / 5)
      return [x + dx, y + dx * 0.23 + 0.057 * Math.sin((i * Math.PI) / 5), z]
    }
    for (let i = 0; i < 10; i++) k.tri([x, y, z], edge(i), edge(i + 1), i < 5 ? '#fff3dd' : '#e9c6af')
  }
  k.box(u - 0.12, 2.156, 0.209, 0.038, 0.152, 0.006, '#a14334', 0, 0, 0.374)
}

// Shared by the small souvenir tins and the cloth under the board.
function flag(k: Kit, x: number, y: number, z: number, w: number, h: number) {
  for (const s of [-1, 1]) {
    const u = x + s * w * 0.5
    k.tri([u, y - h * 0.5, z], [u, y - h * 0.24, z], [x, y + h * 0.12, z], ivory)
    k.tri([u, y + h * 0.24, z], [u, y + h * 0.5, z], [x, y - h * 0.12, z], ivory)
  }
  band(k, x, y, z + 0.001, w, h * 0.397, ivory)
  band(k, x, y, z + 0.002, w * 0.237, h, ivory)
  band(k, x, y, z + 0.003, w, h * 0.225, red)
  band(k, x, y, z + 0.004, w * 0.143, h, red)
}

function souvenirs(k: Kit, w: number) {
  // Breathing room behind the pennants, with amber and chocolate stock at
  // the right and the lower counter behind the chalkboard.
  for (const dx of [-0.457, 0.21]) k.box(dx * w, 0.913, 0.077, 0.024, 0.431, 0.091, '#543320')
  const rack = w * 0.342
  k.box(rack, 1.5, 0.049, w * 0.226, 1.6, 0.028, '#674028')
  for (let i = 0; i < 5; i++) {
    const y = 1.289 + 0.195 * i
    k.box(rack, y - 0.009, 0.108, w * 0.228, 0.018, 0.084, '#956542')
    row(
      k,
      rack,
      y,
      0.132,
      w * 0.218,
      i === 4 ? 3 : 4,
      0.158,
      ['#89463b', '#917143'],
      true,
      i === 4 ? red : '#e8c396'
    )
  }
  k.box(-w * 0.116, 1.123, 0.092, w * 0.681, 0.037, 0.071, '#65412c')
  row(k, -w * 0.116, 1.142, 0.102, w * 0.663, 11, 0.164, ['#794840', '#533937', '#88513c'], false, '#b1917d')
  for (const side of [-1, 1]) {
    const x = w * 0.325 * side
    k.box(x, 0.882, 0.116, w * 0.298, 0.364, 0.11, '#573727')
    k.box(x, 1.061, 0.123, w * 0.308, 0.024, 0.133, '#92704a')
    row(k, x, 1.073, 0.168, w * 0.286, 4, side < 0 ? 0.185 : 0.136, ['#754438', '#b6734d', '#966d3e'], side > 0)
  }
  // Red and cream gift boxes on the left, dark chocolate and jars at right.
  const offset = w * 0.325
  tin(k, -offset - 0.104, 0.7, 0.224, 0.166, 0.171, ivory, '#a58a46')
  tin(k, -offset + 0.102, 0.7, 0.224, 0.204, 0.207, ivory, red)
  tin(k, -offset + 0.091, 0.907, 0.212, 0.197, 0.151, '#582c44', '#dfb782')
  tin(k, offset - 0.085, 0.7, 0.212, 0.209, 0.118, blue, ivory)
  tin(k, offset - 0.076, 0.818, 0.217, 0.168, 0.088, '#c89351', blue)
  tin(k, offset - 0.057, 0.906, 0.221, 0.241, 0.144, '#4c3531', '#de9b64')
  row(k, offset + 0.144, 0.801, 0.224, 0.136, 2, 0.219, ['#613c25', '#874736'], true)
  for (const [x, y] of [
    [-offset - 0.104, 0.921],
    [-offset - 0.109, 1.023],
    [offset + 0.127, 0.75],
  ]) {
    k.box(x, y, 0.205, 0.166, 0.099, 0.041, blue)
    flag(k, x, y, 0.228, 0.166, 0.099)
  }
  // Chalkboard above the red and blue drape.
  k.box(0, 0.816, 0.128, w * 0.362, 0.232, 0.137, blue)
  flag(k, 0, 0.816, 0.199, w * 0.362, 0.232)
  k.box(0, 1.178, 0.127, 0.385, 0.492, 0.043, '#273137')
  for (const [i, text] of ['OVER 30', 'TYPES OF', 'LIQUORICE'].entries())
    k.sign(0, 1.307 - i * 0.13, 0.152, 0.354, 0.096, text, 'transparent', '#fff9ed', 0, {
      border: false,
      font: 'Arial,sans-serif',
      weight: 500,
      pixelsPerMetre: 530,
    })
  coneCard(k, -w * 0.335)
  // Two strings of pennants hanging behind the glazing.
  for (const level of [1.547, 1.826]) {
    for (const s of [-1, 1]) k.rod(0, level, 0.218, s * w * 0.49, level + 0.083, 0.218, 0.006, red)
    for (let i = level > 1.7 ? -1 : -2; i <= 2; i++) {
      const x = i * w * 0.191,
        y = level + Math.abs(i) * 0.032
      k.tri([x - 0.082, y, 0.22], [x, y - 0.16, 0.22], [x + 0.082, y, 0.22], ivory)
      k.tri([x, y - 0.047, 0.222], [x - 0.062, y - 0.017, 0.222], [x - 0.033, y - 0.088, 0.222], blue)
      k.tri([x, y - 0.047, 0.222], [x + 0.033, y - 0.088, 0.222], [x + 0.062, y - 0.017, 0.222], blue)
      band(k, x, y - 0.063, 0.226, 0.018, 0.126, red)
      band(k, x, y - 0.056, 0.23, 0.101, 0.019, red)
    }
  }
}

// The recessed leaf and fanlight share the view through to the counter.
export function wilfredsDoorDisplay(k: Kit, door: number) {
  const paint = '#30443f'
  k.box(door, 0.5615, 0.049, 0.773, 0.77, 0.05, paint)
  k.box(door, 2.145, 0.049, 0.773, 0.164, 0.05, paint)
  for (const s of [-1, 1]) k.box(door + s * 0.3335, 1.505, 0.049, 0.106, 1.117, 0.05, paint)
  const handle = door + 0.323
  for (const y of [1.009, 1.227]) k.box(handle, y, -0.013, 0.028, 0.024, 0.088, 'metal:#9f7847')
  k.rod(handle, 1.009, -0.052, handle, 1.227, -0.052, 0.016, 'metal:#b58b51', 6)
  k.box(door, 1.505, 0.082, 0.561, 1.117, 0.006, 'plateGlass:#798a93')
}

export function wilfredsDisplay(k: Kit, w: number, side: 'left' | 'right') {
  // Drawers on the room side of the stall riser, with an open rack above.
  k.box(0, 0.338, -0.081, w + 0.063, 0.676, 0.286, '#4a5b52')
  k.box(0, 0.684, 0.002, w + 0.063, 0.032, 0.5, '#98643d')
  for (const dx of [-0.24, 0.24]) {
    k.box(dx * w, 0.443, -0.232, w * 0.434, 0.289, 0.025, '#31413a')
    k.box(dx * w, 0.527, -0.263, 0.141, 0.031, 0.043, 'metal:#9b7a54')
  }
  // Return the soffit across the underside of the fascia, leaving
  // the arched heads clear above the suspended brass track.
  k.box(0, 2.853, 0.072, w + 0.052, 0.093, 0.364, '#6a452d')
  k.box(0, 2.48, 0.185, w * 0.78, 0.024, 0.032, '#9b7453')
  for (const s of [-1, 1]) k.box(w * s * 0.315, 2.65, 0.185, 0.011, 0.328, 0.011, '#80634d')
  for (const x of [-w * 0.23, 0, w * 0.23]) {
    k.cyl(x, 2.425, 0.185, 0.013, 0.013, 0.104, 'metal:#ac8146', 8)
    k.cyl(x, 2.37, 0.185, 0.034, 0.034, 0.049, 'metal:#bc9766', 8)
    k.cyl(x, 2.343, 0.185, 0.026, 0.026, 0.009, '!#ffd991', 8)
  }
  if (side === 'left') sweetBags(k, w)
  else souvenirs(k, w)
}
