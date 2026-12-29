import type { Kit } from './kit'
import { mannequin } from './blocks/shopDisplays'
import { flat, panel as wall } from './regional/homeFinish'
import { ellipse, panel, strip } from './regional/millPanels'

// 6–11 Market Hill, w229680560. Smb1001's photograph of No. 12
// (9 October 2022) shows the cash machine. Mr Ignavy's view of No. 5
// (4 August 2022) shows the opposite end of the same shopfront.
const stone = 'honedStone:#e6dbcb',
  plinth = 'honedStone:#c1b6a8',
  frame = 'enamel:#262829',
  steel = 'metal:#b2b1ac',
  black = '#202123',
  cream = '#f7f5eb'
const head = 2.449

function pier(k: Kit, x: number, w: number) {
  k.box(x, 1.451, 0.141, w, 3.006, 0.273, stone)
  k.box(x, 0.088, 0.143, w + 0.026, 0.229, 0.303, plinth)
  k.box(x, 0.225, 0.161, w + 0.066, 0.06, 0.327, stone)
  k.box(x, 2.946, 0.154, w + 0.058, 0.096, 0.319, plinth)
  k.box(x, 3.054, 0.16, w + 0.103, 0.136, 0.334, stone)
}

// The black surround is set back between the stone pier and the first
// display. Only the north half is in the photograph. Widths are estimates.
function cashMachine(k: Kit, x: number, w: number) {
  k.box(x, 1.19, 0.051, w, 2.52, 0.092, 'enamel:#4c4d48')
  k.box(x, 0.097, 0.082, w, 0.253, 0.131, frame)
  k.box(x, 1.42, 0.116, 1.063, 1.436, 0.062, 'enamel:#161719')
  k.box(x, 1.241, 0.154, 0.893, 0.98, 0.057, '#bcb7ae')
  k.box(x, 1.662, 0.202, 0.873, 0.092, 0.13, steel)
  k.box(x, 1.617, 0.195, 0.735, 0.014, 0.082, 'light:#fff2d0')
  k.sign(x, 1.988, 0.154, 0.456, 0.175, 'M&S', 'transparent', cream, 0, {
    font: 'Arial,sans-serif',
    border: false,
    weight: 500,
    height: 0.98,
  })
  k.sign(x, 1.821, 0.154, 0.619, 0.093, 'FREE CASH', 'transparent', cream, 0, {
    font: 'Arial,sans-serif',
    border: false,
    tracking: 0.048,
  })
  k.box(x - 0.062, 1.375, 0.188, 0.548, 0.389, 0.048, '#45464b')
  panel(k, x - 0.062, 1.375, 0.214, 0.495, 0.329, 'glass:#685e88')
  for (let i = 0; i < 4; i++) {
    for (const s of [-1, 1]) k.box(x - 0.062 + s * 0.306, 1.261 + i * 0.075, 0.202, 0.04, 0.032, 0.046, steel)
    panel(k, x - 0.065, 1.452 - 0.048 * i, 0.217, i ? 0.236 : 0.337, 0.013, '#f4e4ba')
  }
  k.box(x + 0.344, 1.264, 0.207, 0.119, 0.064, 0.06, '#1f3026')
  panel(k, x + 0.344, 1.277, 0.24, 0.082, 0.01, '#96d551')
  for (const y of [0.829, 1.088]) {
    k.box(x, y, 0.196, 0.679, 0.069, 0.071, steel)
    panel(k, x, y + 0.012, 0.233, 0.584, 0.02, black)
  }
  k.box(x, 0.981, 0.218, 0.398, 0.069, 0.172, '#807c73', 0.19)
  for (const s of [-1, 1]) k.box(x + s * 0.19, 1.023, 0.231, 0.025, 0.109, 0.156, steel)
  for (let i = -1; i <= 1; i++)
    for (let j = -1; j <= 1; j++)
      k.box(x + i * 0.072, 1.02 - j * 0.009, 0.224 + j * 0.048, 0.055, 0.011, 0.033, '#d4cfc2', 0.19)
}

// Two short exposed tubes return to round fixings on the last stone pier.
function southRails(k: Kit, w: number) {
  for (const y of [0.919, 1.779]) {
    for (const x of [w - 0.426, w - 0.136]) {
      k.cyl(x, y, 0.292, 0.052, 0.052, 0.037, steel, 10, Math.PI / 2)
      k.rod(x, y, 0.306, x, y, 0.394, 0.021, steel)
    }
    k.rod(w - 0.446, y, 0.392, w - 0.116, y, 0.392, 0.023, steel)
  }
}

function fascia(k: Kit, section: number, w: number) {
  const tint = section === 1 ? '#d6cfc2' : stone
  const a = section === 0 ? 0.49 : 0,
    b = section === 2 ? w - 0.54 : w,
    mid = (a + b) / 2
  k.box(w / 2, 3.388, 0.112, w, 0.624, 0.219, tint)
  k.box(mid, 2.907, 0.149, b - a, 0.923, 0.246, 'enamel:#303433')
  k.box(mid, 3.376, 0.167, b - a, 0.067, 0.277, black)
  k.box(mid, head, 0.164, b - a, 0.072, 0.314, 'metal:#d8d5c8')
  k.box(mid, head - 0.033, 0.157, b - a, 0.029, 0.289, black)
  if (section !== 2)
    k.sign(w / 2, 2.911, 0.28, 2.328, 0.748, 'M&S', 'transparent', '#ffffff', 0, {
      font: 'Arial,sans-serif',
      weight: 600,
      border: false,
      tracking: 0.035,
      height: 1.046,
      raised: true,
    })
}

const cloth = ['#3d627e', '#fff4d9', '#d74457', '#d8be9a', '#71a99b', '#f3b448', '#834360']

function knitwear(k: Kit, x: number, w: number, colour: number) {
  const span = w * 0.806
  for (const s of [-1, 1]) k.box(x + s * span * 0.443, 0.531, 0.148, 0.041, 0.551, 0.233, steel)
  k.box(x, 0.384, 0.148, span, 0.044, 0.216, '#a37859')
  k.box(x, 0.822, 0.158, span + 0.042, 0.045, 0.244, '#e1c7a7')
  for (let i = -1; i <= 1; i++) {
    const u = x + (i * span) / 3
    k.box(u, 0.524, 0.157, 0.464, 0.236, 0.201, cloth[colour + i])
    k.box(u, 0.637, 0.152, 0.484, 0.035, 0.237, '#f0d2a5')
    panel(k, u, 0.509, 0.261, 0.123, 0.062, cream)
    for (let j = 0; j < 3 + ((i + colour) % 3); j++) {
      const y = 0.879 + j * 0.074
      k.box(u + j * 0.005, y, 0.158, 0.437, 0.07, 0.208, cloth[(i + j + colour) % cloth.length])
      panel(k, u + 0.087, y, 0.264, 0.062, 0.028, cream)
    }
  }
  k.box(x, 2.147, 0.164, span, 0.032, 0.033, steel)
  for (const s of [-1, 1]) k.box(x + s * span * 0.478, 2.263, 0.164, 0.02, 0.257, 0.025, steel)
  for (let i = 0; i < 9; i++) {
    const u = x + (span * (i - 4)) / 10,
      h = 0.592 + (i % 3) * 0.07,
      tint = cloth[(colour + Math.floor(i / 2)) % cloth.length]
    k.box(u, 2.085, 0.166, 0.016, 0.118, 0.015, steel)
    k.box(u, 2.017 - h / 2, 0.153, 0.173, h, 0.157, tint, 0, 0.17)
    k.box(u + 0.049, 1.999 - h / 2, 0.236, 0.077, h - 0.042, 0.065, tint, 0, 0.21, 0.085)
  }
}

function figures(k: Kit, x: number, w: number, dark: boolean) {
  for (const s of [-1, 1]) {
    const u = x + s * w * (dark ? 0.157 : 0.187),
      base = s < 0 ? 0.372 : 0.469,
      dress = s > 0 === dark
    k.box(u, (base + 0.254) / 2, 0.155, 0.806, base - 0.254, 0.272, dark ? '#98785e' : '#dac6ab')
    const outfit = dress ? (dark ? '#de4062' : '#6ab3ae') : dark ? '#364b61' : '#ce935c'
    k.at(0, 0, -0.066, 0, () => mannequin(k, u, outfit, dress, base))
    const shade = dress ? '#395158' : dark ? '#9b9d8b' : '#5d4338'
    wall(k, u - 0.428, u + 0.428, 0.259, 2.285, 0.038, flat(shade), 0, 0.53, 1.74)
    for (const side of [-1, 1]) panel(k, u + side * 0.423, 1.271, 0.041, 0.021, 2.025, '#d6c091')
  }
}

// Raised bags and folded goods, set well back from the glazing. Keep
// the centre clear of signs and handles where the entrance is uncertain.
function bags(k: Kit, x: number, w: number, centreHigh: boolean) {
  for (let i = -1; i <= 1; i++) {
    const u = x + i * w * 0.283,
      top = (i === 0) === centreHigh ? 1.343 : 0.829 + i * 0.159,
      span = w * 0.236,
      shade = cloth[(centreHigh ? 1 : 5) + i],
      facing = i ? '#715342' : '#715b4a'
    k.box(u, (top + 0.255) / 2, 0.159, span, top - 0.255, 0.235, facing)
    k.box(u, top, 0.167, span + 0.043, 0.046, 0.253, '#f0ca95')
    for (let row = 0; row < 2; row++) {
      const y = 0.264 + (top - 0.279) * row * 0.5,
        level = (top - 0.279) * 0.5
      panel(k, u, y + level / 2, 0.278, span - 0.072, level - 0.044, '#3c302c')
      for (let j = 0; j < 2; j++)
        panel(k, u, y + 0.059 + j * 0.071, 0.281, span * (0.678 - 0.09 * j), 0.061, j ? shade : cream)
    }
    const h = i ? 0.294 : 0.358,
      y = top + 0.023
    k.box(u, y + h / 2, 0.161, 0.448, h, 0.155, shade)
    k.box(u, y + h * 0.892, 0.246, 0.443, h * 0.193, 0.02, shade)
    panel(k, u, y + h * 0.79, 0.261, 0.055, 0.046, '#ddb464')
    for (const s of [-1, 1])
      k.rod(u + s * 0.124, y + h - 0.013, 0.181, u + s * 0.081, y + h + 0.142, 0.158, 0.014, facing, 6)
    k.rod(u - 0.089, y + h + 0.142, 0.158, u + 0.089, y + h + 0.142, 0.158, 0.014, facing, 6)
  }
}

function preserves(k: Kit, x: number, w: number) {
  const span = w * 0.85
  for (const s of [-1, 1]) k.box(x + s * span * 0.47, 1.189, 0.16, 0.037, 1.908, 0.196, '#c8b08c')
  for (let j = 0; j < 3; j++) {
    const y = 0.403 + 0.571 * j
    k.box(x, y - 0.031, 0.157, span, 0.062, 0.243, '#c7955f')
    k.box(x, y - 0.062, 0.215, span * 0.917, 0.013, 0.046, 'light:#ffe5ad')
    for (let i = -4; i <= 4; i++) {
      const u = x + (span * i) / 10,
        h = 0.246 + ((i + 4 + j) % 3) * 0.065,
        shade = ['#873233', '#c28645', '#46614f', '#623f44'][Math.floor((i + 4) / 3) + (j % 2)]
      k.cyl(u, y + h / 2, 0.157, 0.086, 0.086, h, shade, 8)
      k.cyl(u, y + h + 0.013, 0.157, 0.082, 0.082, 0.032, '#e1bd79', 8)
      panel(k, u, y + 0.143, 0.245, 0.115, 0.14, cream)
      ellipse(k, u, y + 0.163, 0.249, 0.039, 0.041, shade, 8)
      panel(k, u, y + 0.097, 0.249, 0.094, 0.012, frame)
    }
  }
}

// The southern photograph crops a dark M&S food display. A serving
// platter and jars stand in for it without reproducing the seasonal print.
function food(k: Kit, x: number, w: number) {
  const oak = '#96603a'
  k.box(x, 0.48, 0.148, w * 0.891, 0.448, 0.221, oak)
  k.box(x, 0.724, 0.151, w * 0.94, 0.041, 0.23, '#d3b38b')
  k.box(x, 1.487, 0.077, 1.097, 1.484, 0.079, '#f7e2be')
  k.box(x, 1.487, 0.121, 1.023, 1.406, 0.026, '#193f36')
  ellipse(k, x, 1.602, 0.143, 0.431, 0.421, '#ead2b1', 24)
  ellipse(k, x, 1.602, 0.149, 0.38, 0.373, '#723331', 24)
  for (let i = 0; i < 12; i++) {
    const a = (Math.PI * i) / 6,
      u = x + 0.285 * Math.cos(a),
      y = 1.602 + 0.285 * Math.sin(a)
    ellipse(k, u, y, 0.158, 0.069, 0.069, i % 2 ? '#e7343c' : '#f8b348', 8)
    strip(k, u, y, u + 0.044, y + 0.072, 0.163, 0.018, '#9fbd68')
    ellipse(k, x + 0.156 * Math.cos(a), 1.602 + 0.156 * Math.sin(a), 0.161, 0.042, 0.04, '#f7dfba', 7)
  }
  ellipse(k, x, 1.602, 0.166, 0.103, 0.102, '#ea5057', 10)
  k.sign(x, 0.975, 0.146, 0.812, 0.179, 'M&S FOOD', 'transparent', cream, 0, {
    border: false,
    font: 'Arial,sans-serif',
    weight: 500,
    height: 0.98,
  })
  for (const s of [-1, 1]) {
    const edge = x + s * 0.807
    for (const j of [0, 1]) {
      const level = 1.231 + j * 0.397
      k.box(edge, level - 0.019, 0.157, 0.476, 0.038, 0.209, '#ceb18d')
      for (const t of [-1, 1]) {
        const u = edge + t * 0.107
        k.box(u, level + 0.148, 0.147, 0.187, 0.296, 0.149, s === t ? '#ae4938' : '#496758')
        panel(k, u, level + 0.157, 0.223, 0.137, 0.113, cream)
        panel(k, u, level + 0.157, 0.225, 0.094, 0.023, '#854332')
      }
    }
    for (let i = 0; i < 3; i++) {
      const u = x + s * (0.656 + i * 0.147),
        h = 0.223 + ((i + (s > 0 ? 1 : 0)) % 3) * 0.059
      k.cyl(u, 0.744 + h / 2, 0.168, 0.066, 0.066, h, s > 0 ? '#912e37' : '#c77c2e', 8)
      k.cyl(u, 0.757 + h, 0.168, 0.063, 0.063, 0.032, '#d1ad6d', 8)
      panel(k, u, 0.857, 0.236, 0.092, 0.103, cream)
      panel(k, u, 0.869, 0.24, 0.071, 0.022, '#564d36')
    }
  }
}

function display(k: Kit, left: number, right: number, section: number, i: number) {
  const x = (left + right) / 2,
    w = right - left
  const tint = section === 2 ? '#656555' : section === 0 ? '#cdb79e' : '#a6b8b7'
  wall(k, left, right, 0.208, head, 0.028, flat(tint), 0, 0.482, 1.869)
  k.box(x, 0.086, 0.142, w, 0.296, 0.275, frame)
  k.box(x, 0.237, 0.161, w, 0.036, 0.323, 'metal:#dedbd0')
  k.box(x, 2.357, 0.142, w, 0.124, 0.276, black)
  k.box(x, 2.286, 0.141, w * 0.873, 0.029, 0.064, 'light:#ffedcc')
  for (const s of [-1, 1]) {
    const u = x + s * (w / 2 - 0.033)
    k.box(u, 1.278, 0.183, 0.061, 2.044, 0.269, '#47453e')
    k.box(u - s * 0.043, 1.278, 0.251, 0.015, 2.044, 0.023, '#d9caac')
  }
  if (section === 2) {
    if (i === 1) food(k, x, w)
    else preserves(k, x, w)
  } else if (i === 1) figures(k, x, w, section === 1)
  else if ((section === 0 && i === 2) || i === 0) bags(k, x, w, section === 0)
  else knitwear(k, x, w, section === 1 ? 5 : 2)
  panel(k, x, 1.33, 0.32, w, 2.154, 'plateGlass:#c9d6dc')
}

// Market awnings obscure the middle of the shop in the dated views.
// Keep the existing 4 / 3 / 2 bay rhythm and the two fascia signs.
// The stock is illustrative. No entrance is mapped on these three edges.
export function marketHillDisplays(k: Kit, section: number, w: number) {
  fascia(k, section, w)
  const count = 4 - section
  for (let i = 0; i < count; i++) {
    const left = (w * i) / count,
      right = (w * (i + 1)) / count
    const first = section === 0 && i === 0,
      last = section === 2 && i === count - 1
    const a = left + (first ? 0.531 : 0.063),
      b = right - (last ? 0.581 : 0.063)
    if (first) {
      pier(k, 0.264, 0.478)
      k.box(a - 0.026, 1.198, 0.109, 0.055, 2.454, 0.203, frame)
      cashMachine(k, (a + b) / 2, b - a)
    } else {
      display(k, a, b, section, i)
    }
    if (last) {
      pier(k, w - 0.292, 0.523)
      k.box(b + 0.017, 1.198, 0.109, 0.043, 2.454, 0.203, frame)
      southRails(k, w)
    } else {
      k.box(right, 1.189, 0.164, 0.133, 2.495, 0.33, frame)
      k.box(right, 1.316, 0.331, 0.042, 2.181, 0.016, 'metal:#c0beb8')
    }
  }
}
