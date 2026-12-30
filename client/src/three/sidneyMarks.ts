import type { Kit } from './kit'
import { masonry, opening, panel, sheet, type Opening } from './blocks/botolphMasonry'
import { dressForm } from './blocks/displayForms'
import { counter, lining } from './blocks/displayJoinery'
import { marksShop } from './sidneyShopPlan'
import { windowGlass } from './wallPanel'

// 6–11 Sidney Street, w229676052. From Next to Foster’s Bank. The original
// shell ends at z=0. Keep the glass in front of it and the reveals behind
// the brick face. N Chadwick, https://www.geograph.org.uk/photo/4162153
// and https://www.geograph.org.uk/photo/5410307 show both entrances.
const red = 'brick:#eeb9b2:#bb9d8e:0.78',
  header = 'brick:#dc988e:#a06c5b:0.61',
  grey = 'stock:#918c9e:#797679:0.76',
  stone = 'portland:#f1eeeb',
  shade = 'stone:#beb7b3',
  coping = 'stone:#a6a1a0',
  joinery = '#f3efea',
  iron = 'enamel:#3e393c',
  metal = 'metal:#cfcbc2',
  face = 0.154

// Three panes across each sash. Keep the thin bars inset behind the
// projecting meeting rail. A few lower lights have drawn office blinds.
function light(k: Kit, o: Opening, seed: number, lower: boolean) {
  const { x, w, sill, head, depth } = o,
    h = head - sill,
    y = (head + sill) / 2,
    z = face - depth
  const glass = ['#bac4c7', '#a5afb7', '#bcc8d0', '#c4bcac', '#b1bcc2'][seed % 5]
  windowGlass(k, x, y, z, w, h, seed, lower, 'glass:' + glass)
  if (lower && seed % 4 === 0) {
    panel(k, x, head - 0.237, z + 0.007, w, 0.474, '#cfc7b7', 0.96, 0.69)
    panel(k, x, head - 0.475, z + 0.01, w, 0.022, joinery)
  }
  for (const s of [-1, 1]) {
    panel(k, x + s * (w / 2 - 0.032), y, z + 0.033, 0.064, h, joinery)
    panel(k, x, y + s * (h / 2 - 0.037), z + 0.033, w - 0.128, 0.074, joinery)
    panel(k, x + (s * (w - 0.128)) / 6, y, z + 0.021, 0.03, h - 0.141, joinery)
    panel(k, x, y + (s * (h - 0.14)) / 4, z + 0.024, w - 0.128, 0.03, joinery)
  }
  k.box(x, y, z + 0.038, w - 0.103, 0.061, 0.051, joinery)
  k.box(x, sill - 0.052, 0.148, w + 0.16, 0.104, 0.248, stone)
}

// The narrow red bricks over the sashes stand on end. Let the joints
// fan out slightly towards the top, either side of the projecting key.
function head(k: Kit, { x, w, head: y }: Opening, h: number) {
  const z = face + 0.012
  panel(k, x, y + h / 2, z - 0.006, w + 0.26, h, '#804736')
  for (let i = -6; i < 6; i++) {
    const side = i < 0 ? -0.066 : 0.066
    const l = x + side + i * ((w + 0.128) / 12) + 0.005
    const r = x + side + (i + 1) * ((w + 0.128) / 12) - 0.005
    sheet(
      k,
      [l, y, z],
      [r, y, z],
      [r + (i + 1) * 0.014, y + h, z],
      [l + i * 0.014, y + h, z],
      ['#a74c38', '#994234', '#b3543a', '#a74b36'][(i + 6) % 4],
      0.83,
      1
    )
  }
  k.box(x, y + h / 2, 0.183, 0.135, h + 0.025, 0.071, stone)
}

// Mr Ignavy’s two near elevations, https://www.geograph.org.uk/photo/5293055
// and https://www.geograph.org.uk/photo/5293054. The narrower grey end has
// its own cornice, red dressings, stepped parapet and rusticated corners.
function upper(k: Kit, w: number, bankEnd: boolean) {
  const n = bankEnd ? 5 : 9,
    step = (w - (bankEnd ? 1.02 : 0.83)) / n,
    base = bankEnd ? 5.43 : 5.85,
    top = bankEnd ? 11.52 : 12,
    width = bankEnd ? 1.019 : 1.16,
    row = (i: number) => (i - (n - 1) / 2) * step
  const openings = Array.from({ length: n }, (_, i) => [
    opening(row(i), width, base + 0.18, 7.827, 0.124),
    opening(row(i), width, 8.86, 10.55, 0.124),
  ])
  k.at(0, 0, face, 0, () => masonry(k, w, base, top, bankEnd ? grey : red, openings.flat(), '#94877e'))
  for (const [i, pair] of openings.entries()) {
    const x = pair[0].x
    const surround = !bankEnd && (i === 2 || i === 6)
    for (const [j, o] of pair.entries()) {
      light(k, o, i + j * n + (bankEnd ? 4 : 0), !j)
      if (surround) continue
      head(k, o, bankEnd ? 0.244 : 0.313)
      if (bankEnd)
        for (const s of [-1, 1])
          panel(
            k,
            x + s * (width / 2 + 0.074),
            (o.head + o.sill) / 2,
            face + 0.009,
            0.148,
            o.head - o.sill,
            header
          )
    }
    if (surround) {
      for (const s of [-1, 1]) k.box(x + s * (width / 2 + 0.109), 8.45, 0.192, 0.218, 5.091, 0.108, stone)
      k.box(x, 8.301, 0.19, width, 0.947, 0.117, stone)
      panel(k, x, 8.309, 0.254, width - 0.128, 0.469, shade)
      panel(k, x, 8.3, 0.258, width - 0.197, 0.378, stone)
      k.box(x, 10.753, 0.192, width, 0.406, 0.109, stone)
    } else if (!bankEnd) {
      for (const s of [-1, 1]) panel(k, x + s * 0.859, 5.992, 0.178, 0.493, 0.284, stone)
    }
  }
  // The small wall ties are offset from the window axes on both ranges.
  const ties = row(2) + step * 0.5
  for (const y of [8.48, 9.786, 10.31]) {
    panel(k, ties, y, face + 0.02, 0.248, 0.241, '#a7a5a0')
    panel(k, ties, y, face + 0.025, 0.044, 0.096, iron)
  }
  if (!bankEnd) {
    for (const i of [0, 3, 4, 7]) {
      const x = row(i) + step / 2
      k.box(x, 8.439, 0.179, 0.347, 4.898, 0.081, red)
      k.box(x, 5.979, 0.198, 0.466, 0.256, 0.16, stone)
    }
  }
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - 0.193)
    k.box(x, (base + top) / 2, 0.098, 0.386, top - base, 0.211, bankEnd ? grey : stone)
    for (let i = 0; i < 14; i++)
      k.box(x, base + 0.198 + i * 0.41, 0.214, 0.379, bankEnd ? 0.309 : 0.19, 0.063, bankEnd ? grey : stone)
  }
  if (bankEnd) {
    panel(k, 0, 11.76, 0.033, w, 0.48, grey, 0.73, 0.94)
    for (const s of [-1, 0, 1]) k.box(s * w * 0.421, 11.7, 0.113, s ? 1.47 : 0.914, 0.35, 0.227, grey)
  } else {
    k.box(0, 11.143, 0.16, w, 0.432, 0.221, stone)
    k.box(0, 10.926, 0.197, w, 0.092, 0.304, shade)
  }
  const y = bankEnd ? 11.25 : 11.52
  k.box(0, y + 0.094, 0.166, w, 0.195, 0.52, coping)
  k.box(0, y - 0.114, 0.132, w, 0.231, 0.263, bankEnd ? grey : stone)
  const count = n * 4
  for (let i = 0; i < count; i++)
    k.box(((i + 0.5) / count - 0.5) * w, y - 0.082, 0.321, 0.178, 0.158, 0.167, bankEnd ? shade : stone)
  k.box(0, top - 0.063, 0.118, w, 0.126, 0.296, coping)
}

// A short rail of clothes behind either end of the display. The shoulders
// and staggered hems remain visible through the moving glass reflections.
function rail(k: Kit, x: number, y: number, w: number, colours: string[]) {
  k.box(x, y, 0.169, w, 0.036, 0.041, metal)
  for (const s of [-1, 1]) {
    const u = x + s * (w / 2 - 0.035)
    k.box(u, y, 0.091, 0.036, 0.042, 0.184, metal)
    k.box(u, y / 2, 0.014, 0.033, y, 0.035, metal)
  }
  const step = (w - 0.12) / colours.length
  for (const [i, fabric] of colours.entries()) {
    const cx = x + (i + 0.5 - colours.length / 2) * step
    const drop = 0.824 + ((i * 3) % 4) * 0.091
    const shoulder = y - 0.218
    const hem = shoulder - drop
    // Face each sleeve towards the street, with a darker fold under
    // the shoulder and the cuff ending short of the garment's hem.
    panel(k, cx, y - 0.064, 0.176, 0.014, 0.128, metal)
    k.box(cx, shoulder - drop / 2, 0.158, step * 0.9, drop, 0.237, fabric, 0, -0.216)
    k.box(cx, y - 0.199, 0.17, step * 0.904, 0.135, 0.306, fabric, 0.284, -0.216)
    sheet(
      k,
      [cx - step * 0.44, hem + 0.11, 0.296],
      [cx + step * 0.18, hem + 0.114, 0.31],
      [cx + step * 0.39, shoulder, 0.331],
      [cx - step * 0.25, shoulder, 0.315],
      fabric,
      0.55,
      1.17
    )
    panel(k, cx - 0.018, hem + 0.138, 0.316, step * 0.46, 0.021, fabric, 0.57, 0.88)
    if (i % 3 === 1) panel(k, cx, shoulder - 0.104, 0.332, 0.041, 0.074, '#e0d5c5')
  }
}

function display(k: Kit, w: number, small: boolean) {
  // Retain the lit dividers from 5410307 and leave a sightline behind
  // the forms to the rest of the department.
  const width = small ? w * 0.515 : w * 0.442
  const centre = small ? -0.757 : 0
  for (const s of [-1, 1]) {
    const x = centre + (s * width) / 2
    k.box(x, 1.693, 0.091, 0.041, 2.669, 0.113, iron)
    panel(k, x, 1.682, 0.159, 0.019, 2.578, small ? '!#dfebef' : '!#f1c5a1')
  }
  panel(k, 0, 3.535, 0.035, w, 0.99, small ? 'glass:#303842' : '#672d2c', 1.21, 0.45)
  k.box(0, 0.13, 0.284, w, 0.316, 0.557, iron)
  k.box(0, 0.323, 0.272, w, 0.075, 0.527, '#989796')
  k.box(0, 3.045, 0.218, w, 0.069, 0.391, iron)
  panel(k, 0, 3.004, 0.192, w - 0.32, 0.047, '!#ffefc6')
  for (const s of [-1, 1]) {
    k.box(s * (w / 2 - 0.034), 2.031, 0.286, 0.068, 4.047, 0.58, iron)
    k.box((s * w) / 6, 2.119, 0.57, 0.046, 3.787, 0.072, iron)
  }
  if (small) {
    rail(k, -0.757, 2.44, 2.56, ['#ac3244', '#ddd3c4', '#323c51', '#588288', '#36465a', '#eceade', '#ad6453'])
    for (const s of [-1, 1]) k.box(1.267 + s * 0.563, 1.359, 0.152, 0.035, 1.999, 0.272, iron)
    for (let i = 0; i < 4; i++) {
      const y = 0.53 + i * 0.467
      k.box(1.267, y, 0.214, 1.183, 0.06, 0.35, '#9a9995')
      for (let j = 0; j < 3; j++)
        k.box(
          1.269,
          y + 0.076 + j * 0.087,
          0.215,
          0.904 - j * 0.07,
          0.084,
          0.294,
          ['#404e65', '#acb6bc', '#845344'][(j + i) % 3]
        )
    }
  } else {
    const knit = ['#557675', '#e0d5c5', '#344962', '#ccb781', '#983347']
    rail(k, -w * 0.364, 2.35, 1.219, knit)
    rail(k, w * 0.364, 2.338, 1.227, ['#9f2a3e', '#d79333', '#e4dece', '#375465'])
    for (const s of [-1, 1]) {
      const x = w * 0.364 * s
      k.box(x, 0.51, 0.241, 1.251, 0.302, 0.431, '#43444a')
      k.box(x, 0.676, 0.241, 1.284, 0.041, 0.46, '#d4c5ae')
      for (const t of [-1, 1])
        for (let i = 0; i < (s === t ? 2 : 3); i++)
          k.box(x + t * 0.289, 0.736 + i * 0.079, 0.27, 0.475 - i * 0.019, 0.076, 0.303, knit[i + t + 1])
    }
    k.box(0, 0.439, 0.29, 2.773, 0.165, 0.487, '#a5a5a3')
    // The central window has a pair of low red panels as in Geograph
    // 4162153. Stop below the stock so the long sightline stays clear.
    for (const s of [-1, 1]) {
      k.box(s * 0.686, 0.44, 0.544, 1.326, 0.182, 0.021, '#a22a36')
      panel(k, s * 0.686, 0.503, 0.556, 1.246, 0.009, '#eed6af')
    }
    k.at(0, 0.52, 0.114, 0, () => {
      dressForm(k, -0.562, 0, '#365b70', 'breton')
      dressForm(k, 0.547, 0, '#e2ab39', 'skirt')
    })
  }
  for (let i = 0; i < 5; i++) {
    const x = w * ((i + 0.5) / 5 - 0.5)
    k.box(x, 2.949, 0.289, 0.096, 0.17, 0.12, iron, -0.452)
    k.box(x, 2.865, 0.331, 0.088, 0.023, 0.11, '!#ffefcd', -0.452)
  }
  panel(k, 0, 2.162, 0.56, w - 0.097, 3.674, small ? 'plateGlass:#97b4c2' : 'plateGlass:#a8b1b7')
}

function entrance(k: Kit, x: number, w: number, bay: 0 | 1 | 2) {
  panel(k, x, 3.462, 0.027, w, 1.164, 'glass:#313a44', 1.04, 0.55)
  k.box(x, 0.016, 0.213, w, 0.195, 0.408, coping)
  k.box(x, 3.717, 0.118, w - 0.25, 0.034, 0.085, '!#b9b7a6')
  for (const s of [-1, 1]) {
    const leaf = x + s * w * 0.121
    panel(k, leaf, 0.267, 0.197, w * 0.241, 0.174, '#58585a', 0.76, 1.31)
    panel(k, leaf, 2.291, 0.052, w * 0.105, 0.028, bay === 1 ? '!#c4d0d6' : '!#efe2c6')
  }
  // The short rack seen through the south door in Geograph 7375663
  // stands off the entrance mat, behind the right sidelight.
  if (bay === 2) {
    k.at(x + w * 0.329, 0.112, -1.738, 1.047, () =>
      rail(k, 0, 1.841, 1.418, ['#aa8854', '#6d4a45', '#373e4c', '#b39870', '#663530'])
    )
  }
  k.box(x, 0.119, -0.742, w * 0.557, 0.014, 1.53, '#484645')
  for (const s of [-1, 1]) {
    const jamb = x + s * w * 0.243
    k.box(jamb, 1.524, 0.193, 0.078, 2.812, 0.077, metal)
    for (const y of [0.353, 2.327]) k.box(x + s * w * 0.121, y, 0.207, w * 0.242, 0.069, 0.054, metal)
  }
  // Keep the shallow shelves behind the sidelights, clear of the doors.
  for (const t of [-1, 0, 1]) {
    k.box(x + t * w * 0.29, 2.584, 0.106, w * 0.184, 0.043, 0.092, '!#ffe3af')
    panel(k, x + t * w * 0.29, 2.431, 0.058, 0.035, 0.258, metal)
  }
  for (const s of [-1, 1]) {
    const side = x + s * w * 0.333
    for (const t of [-1, 1]) k.box(side + t * w * 0.08, 1.18, 0.048, 0.024, 2.14, 0.034, metal)
    for (let j = 0; j < 4; j++) {
      const y = 0.43 + j * 0.472
      k.box(side, y, 0.106, w * 0.164, 0.046, 0.14, '#9e9e98')
      panel(k, side, y - 0.037, 0.142, w * 0.15, 0.018, '!#f6db9c')
      for (const t of [-1, 1])
        panel(
          k,
          side + t * w * 0.036,
          y + 0.124,
          0.136,
          w * 0.065,
          0.206,
          ['#9b3843', '#ccc1ae', '#485864', '#708c86'][(j + t + 1 + bay) % 4]
        )
    }
    k.box(x + s * (w / 2 - 0.06), 2.018, 0.21, 0.12, 4.036, 0.402, iron)
    k.box(x + s * (w / 2 - 0.287), 1.44, 0.085, 0.058, 2.715, 0.077, '#73747b')
    k.box(x + s * (w / 2 - 0.238), 1.443, 0.098, 0.024, 2.373, 0.088, '!#ffe0a5')
    k.box(x + s * w * 0.476, 1.512, 0.209, 0.062, 2.82, 0.073, metal)
    k.box(x + s * 0.153, 1.318, 0.329, 0.034, 0.864, 0.052, metal)
    for (const y of [0.901, 1.735]) k.box(x + s * 0.153, y, 0.266, 0.044, 0.041, 0.154, metal)
    for (const y of [1.216, 1.418]) panel(k, x + s * w * 0.245, y, 0.201, w * 0.44, 0.027, '#c4c6bf')
  }
  panel(k, x, 2.068, 0.192, w - 0.161, 3.895, 'plateGlass:#a4b6c0')
  k.box(x, 2.037, 0.213, 0.061, 3.867, 0.079, metal)
  for (const y of [0.192, 2.88]) k.box(x, y, 0.213, w - 0.11, 0.114, 0.095, metal)
}

function service(k: Kit, x: number, w: number, greyDoors: boolean) {
  if (greyDoors) panel(k, x, 2.029, 0.024, w, 4.079, '#332f32')
  else panel(k, x, 3.539, 0.024, w, 1.059, '#332f32')
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.065), 2.024, 0.205, 0.13, 4.093, 0.421, iron)
    if (greyDoors) {
      k.box(x + s * w * 0.236, 1.444, 0.084, w * 0.464, 3.015, 0.097, '#716d6c')
      k.box(x + s * 0.098, 1.352, 0.17, 0.029, 0.531, 0.074, metal)
    }
  }
  if (!greyDoors) {
    rail(k, x, 2.168, w - 0.68, ['#536274', '#c9aa7a', '#ab7658', '#ecdec3', '#734945', '#395450'])
    panel(k, x, 1.587, 0.414, w - 0.22, 2.804, 'plateGlass:#919ba4')
    k.box(x, 0.084, 0.215, w, 0.224, 0.419, iron)
    k.box(x, 2.655, 0.274, w - 0.53, 0.045, 0.071, '!#ffefd9')
  }
  k.box(x, 3.008, 0.148, w - 0.21, 0.126, 0.086, iron)
  panel(k, x, 3.426, 0.083, w - 0.28, 0.614, 'glass:#716958')
}

// The long raised shop name, grained grey fascia and wall light remain
// visible in Malcolm Neal's oblique view, https://www.geograph.org.uk/photo/7375663.
function fascia(k: Kit, w: number, redWidth: number) {
  const granite = 'castConcrete:#aca9a9'
  for (const [x, width, top] of [
    [redWidth / 2, redWidth, 5.85],
    [(redWidth + w) / 2, w - redWidth, 5.43],
  ]) {
    k.box(x, (4.04 + top) / 2, 0.148, width, top - 4.04, 0.322, granite)
    k.box(x, 4.057, 0.243, width, 0.105, 0.502, metal)
    k.box(x, 4.191, 0.284, width, 0.079, 0.121, coping)
    k.box(x, top - 0.239, 0.197, width, 0.089, 0.312, shade)
    k.box(x, top - 0.153, 0.221, width, 0.092, 0.437, stone)
    k.box(x, top - 0.049, 0.182, width, 0.117, 0.354, coping)
  }
  k.sign(redWidth / 2, 4.907, 0.373, redWidth * 0.49, 1.084, 'MARKS & SPENCER', 'transparent', '#191819', 0, {
    font: 'Arial',
    weight: 400,
    tracking: 0.019,
    height: 0.936,
    pixelsPerMetre: 145,
    raised: true,
    border: false,
  })
  for (const x of [0.201, redWidth - 0.201]) {
    k.box(x, 4.981, 0.314, 0.356, 1.807, 0.242, shade)
    for (const s of [-1, 0, 1]) panel(k, x + s * 0.088, 4.893, 0.439, 0.041, 1.169, '#72685c')
    k.box(x, 5.627, 0.354, 0.401, 0.367, 0.208, coping)
  }
  const lightX = redWidth / 2 - (redWidth - 0.83) / 18
  k.box(lightX, 9.674, 0.2, 0.084, 0.459, 0.152, iron)
  k.rod(lightX, 9.869, 0.19, lightX, 9.869, 0.789, 0.033, iron)
  k.rod(lightX, 9.5, 0.226, lightX, 9.858, 0.656, 0.021, iron)
  k.cyl(lightX, 9.772, 0.737, 0.092, 0.205, 0.169, iron)
  k.ball(lightX, 9.681, 0.737, 0.157, 0.101, 0.157, '#d9e0df')
}

// One sales floor behind all three door sets. Keep the cash point as
// a solid pier, and finish the room short of the grey service doors.
function clothingFloor(k: Kit, w: number) {
  const cream = '#eee8d8'
  const oak = '#ad845a'
  const knit = ['#353d52', '#b84747', '#e3c78e', '#647c7e', '#736475', '#d7cebd', '#757f91']
  k.at(0.422 * w, 0.112, 0.031, 0, () => lining(k, 0.833 * w, 2.982, 6.41, cream, '#b3a18c'))
  for (const [i, x] of [1.85, 5.35, 8.85, 12.35, 15.85, 19.35, 22.85, 26.35].entries()) {
    const clothes = [...knit.slice(i), ...knit.slice(0, i)]
    // Group hanging sizes by colour, leaving the lower central aisle
    // open to the tills and the illuminated rear rails.
    const sizes = clothes.flatMap((fabric) => [fabric, fabric])
    k.at(x, 0.112, -6.161, 0, () => {
      k.box(0, 1.277, -0.122, 3.267, 2.554, 0.063, i % 2 ? '#b6a896' : '#938b83')
      rail(k, 0, 1.96, 3.175, sizes)
      k.box(0, 2.154, 0.117, 3.276, 0.116, 0.506, oak)
      k.box(0, 2.085, 0.345, 3.107, 0.018, 0.037, 'light:#ffe7bd')
    })
    if (i !== 1 && i !== 5)
      k.at(x, 0.112, -3.496, i % 2 ? 0.387 : -0.238, () => rail(k, 0, 1.636, 2.236, clothes))
  }
  for (const [i, x] of [2.391, 11.066, 16.026, 24.73].entries()) {
    k.box(x, 0.474, -1.579, 2.214, 0.72, 0.971, oak)
    k.box(x, 0.858, -1.579, 2.32, 0.069, 1.044, cream)
    for (let j = 0; j < 4; j++) {
      panel(k, x + (j - 1.5) * 0.528, 0.73, -1.087, 0.393, 0.135, '#89684b')
      panel(k, x + (j - 1.5) * 0.528, 0.76, -1.082, 0.124, 0.023, metal)
      for (let n = 0; n < 3 + ((i + j) % 3); n++) {
        k.box(
          x + (j - 1.5) * 0.528,
          0.932 + n * 0.08,
          -1.481,
          0.471 - n * 0.012,
          0.078,
          0.494,
          knit[(i + j) % knit.length]
        )
      }
    }
  }
  for (const x of [5.35, 19.35]) {
    k.at(x, 0.112, -4.583, 0, () => counter(k, 3.41, iron, cream))
    // A suspended marker identifies each till from the entrances.
    for (const s of [-1, 1]) k.box(x + s * 0.489, 2.89, -4.584, 0.013, 0.424, 0.013, metal)
    k.box(x, 2.48, -4.584, 1.314, 0.408, 0.059, '#263934')
    k.sign(x, 2.48, -4.55, 0.78, 0.293, 'PAY HERE', 'transparent', cream, 0, {
      font: 'Arial',
      weight: 400,
      border: false,
    })
  }
  k.box(15.44, 2.615, -2.399, 2.445, 0.597, 0.044, '#812f39')
  for (const s of [-1, 1]) k.box(15.44 + s * 0.98, 3.006, -2.399, 0.012, 0.201, 0.012, metal)
  k.sign(15.44, 2.615, -2.367, 1.669, 0.476, 'M&S', 'transparent', cream, 0, {
    font: 'Arial',
    weight: 400,
    border: false,
  })
}

export function sidneyMarks(k: Kit, w: number) {
  clothingFloor(k, w)
  const { slim, north, second, cash, main, south, small, service: greyEnd } = marksShop(w)
  const end = small.left
  k.at(end / 2, 0, 0, 0, () => upper(k, end, false))
  k.at((end + w) / 2, 0, 0, 0, () => upper(k, w - end, true))
  fascia(k, w, end)

  k.box(w / 2, -0.068, 0.062, w, 0.287, 0.167, iron)
  service(k, slim.x, slim.width, false)
  entrance(k, north.x, north.width, 0)
  entrance(k, second.x, second.width, 1)
  // Dark cash-point panel between the northern doors and the main case.
  const x = cash.x
  k.box(x, 2.008, 0.183, cash.width, 4.089, 0.381, '#2d2929')
  k.sign(x, 2.574, 0.397, 1.018, 0.368, 'CASH', 'transparent', '#deca8f', 0, {
    font: 'Arial',
    weight: 400,
    tracking: 0.048,
    border: false,
  })
  k.box(x, 1.962, 0.423, 1.025, 0.086, 0.234, iron)
  panel(k, x, 1.91, 0.496, 0.819, 0.042, '!#fff1cb')
  k.box(x, 1.302, 0.397, 0.93, 1.055, 0.087, iron)
  panel(k, x, 1.429, 0.444, 0.551, 0.382, 'glass:#587777')
  k.box(x, 1.021, 0.463, 0.793, 0.123, 0.152, metal)
  panel(k, x, 1.035, 0.543, 0.397, 0.034, '#292826')
  k.at(main.x, 0, 0, 0, () => display(k, main.width, false))
  entrance(k, south.x, south.width, 2)
  k.at(small.x, 0, 0, 0, () => display(k, small.width, true))
  service(k, greyEnd.x, greyEnd.width, true)
  for (const post of [0.008 * w, north.right, main.left, main.right, small.left, small.right, 0.992 * w])
    k.box(post, 2.007, 0.241, post === end ? 0.474 : 0.258, 4.114, 0.496, iron)
}
