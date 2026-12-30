import { chimneyPot, opening, panel, sheet, stroke, type Opening } from './blocks/botolphMasonry'
import type { Kit } from './kit'
import { head, sash, wall } from './regional/trumpingtonRowParts'

// No. 9 turns into Rose Crescent. Smb1001's 2022 photograph gives the
// joinery and Magnus Manske's view past No. 10 gives the roof outline.
// The shop changed hands since then. See the site record for the refit.
const paint = '#fce1d6',
  bead = '#fff1e3',
  white = '#efeae2',
  iron = 'enamel:#242329',
  lead = 'metal:#777782',
  plate = 'plateGlass:#929dad',
  brass = 'metal:#e9bd78',
  stock = 'stock:#baa691:#827361:0.86',
  highStock = 'stock:#d4b591:#a08a73:0.9',
  shaded = 'stock:#a39991:#887d76:0.76'

const frontTurn = Math.atan2(7.28, -1.88) - Math.atan2(1.82, 1.23)
const turn = Math.atan2(7.28, -1.88) - Math.atan2(1.35, 11.39)
const mitre = Math.tan(turn / 2)
const face = 0.124
const shop = 3.72
const soffit = 2.93

function light(k: Kit, o: Opening, i: number, high: boolean, side: boolean) {
  const { x, w, sill, head: lintel, depth } = o
  const mid = (sill + lintel) / 2
  // Sky in the short upper lights, warm brick opposite in the tall ones.
  // Keep one thin reflective layer in front of the stepped sash backings.
  const room = side ? '#756b62' : ['#86745f', '#b58b66', '#a16040', '#ae7250'][i]
  const sky = side ? '#83868e' : ['#9ba7bd', '#8c98ad', '#8997b8', '#7185a5'][i]
  sash(k, o, {
    across: high ? 2 : 3,
    up: high ? 1 : 2,
    frame: side ? '#e3e0dc' : white,
    glass: high ? sky : i === 2 ? '#765642' : room,
    lowerGlass: high ? (side ? '#515666' : ['#657089', '#728196', '#8091ad', '#647896'][i]) : room,
    sill: 'honedStone:#d7d0c4',
  })
  if (!side) {
    // Cloth gathers at the sides of the warm rooms. The front of each
    // fold stays behind the single sheet of glass and the meeting rail.
    for (const t of [-1, 1]) {
      const width = high
        ? t < 0
          ? [0.154, 0.106, 0.058, 0.018][i]
          : 0
        : (t < 0 ? [0.092, 0.198, 0.232, 0.16] : [0.27, 0.108, 0.052, 0.031])[i]
      const edge = x + t * (w / 2 - 0.062)
      const n = Math.ceil(width / 0.047)
      for (let j = 0; j < n; j++) {
        const a = edge - t * ((j * width) / n),
          b = edge - t * (((j + 1) * width) / n)
        const z = -depth + 0.026
        const flare = (v: number) => edge + (v - edge) * (i === 1 ? 1.38 : 0.72)
        sheet(
          k,
          [a, sill + 0.081, z],
          [b, sill + 0.081, z],
          [flare(b), lintel - 0.068, z],
          [flare(a), lintel - 0.068, z],
          j % 2 ? '#b9a996' : '#f5e1c5',
          0.99,
          0.51
        )
      }
      k.box(x + t * (w / 2 - 0.07), mid, -depth + 0.077, 0.022, lintel - sill - 0.12, 0.028, '#d3ccbf')
    }
    // Thin painted nosing over the weathered stone, with small areas
    // of bare stone showing unevenly along its leading edge.
    for (let j = 0; j < (high ? 3 : 6); j++) {
      const u = x + 0.543 * Math.sin(2.3 * j + i * 1.67)
      const h = 0.011 + 0.019 * (0.5 + 0.5 * Math.cos(i + 5 * j))
      k.tri(
        [u, sill - 0.031, 0.126],
        [u + 0.042, sill - 0.031, 0.126],
        [u + 0.031, sill - 0.031 + h, 0.126],
        '#9d8f77'
      )
    }
    k.box(x, sill - 0.087, 0.02, w + 0.17, 0.025, 0.156, '#776c61')
    k.box(x, sill - 0.016, 0.064, w + 0.18, 0.033, 0.12, white)
    head(k, o, high ? 0.212 : 0.252, high ? stock : 'stock:#a09080:#827569:0.65')
  }
  panel(k, x, mid, -depth + 0.03, w - 0.127, lintel - sill - 0.128, plate)
}

// A pair of continuous walls above the splayed entrance. Every projecting
// course has its own mitre, including the underside of the shop cornice.
function upper(k: Kit, w: number, top: number, side: boolean) {
  const left = (z: number) => (side ? -z * mitre : 0)
  const right = (z: number) => (side ? w : w + z * mitre)
  const band = (a: number, b: number, z: number, tint: string, back = face, cap = face) => {
    const l = left(z),
      r = right(z),
      u = left(back),
      v = right(back)
    panel(k, (l + r) / 2, (a + b) / 2, z, r - l, b - a, tint)
    if (back < z) sheet(k, [u, a, back], [v, a, back], [r, a, z], [l, a, z], tint)
    if (cap < z) sheet(k, [l, b, z], [r, b, z], [right(cap), b, cap], [left(cap), b, cap], tint)
    const x = side ? w : 0
    const inner = Math.min(back, cap)
    if (inner < z) sheet(k, [x, a, inner], [x, a, z], [x, b, z], [x, b, inner], tint)
  }
  const axes = side ? [5.85, 8.39, 10.86] : [1.54, 3.52, 5.51, 7.54]
  const bounds: [number, number] = [left(face), right(face)]
  k.at(0, 0, face, 0, () => {
    for (const high of [false, true]) {
      const holes = axes.map((x) =>
        opening(x, side ? 1.12 : 1.024, high ? 7.02 : 3.98, high ? 8.96 : 6.15, 0.103)
      )
      wall(
        k,
        bounds,
        high ? [6.54, top - 0.52] : [shop, 6.54],
        side ? shaded : high ? highStock : stock,
        holes,
        side ? '#968c7d' : '#eee5d8'
      )
      holes.forEach((o, i) => light(k, o, i, high, side))
    }
  })
  const end = side ? w : 0
  sheet(k, [end, shop, 0], [end, shop, face], [end, top - 0.52, face], [end, top - 0.52, 0], stock)
  sheet(k, [end, 3.452, 0], [end, 3.452, 0.192], [end, shop, 0.192], [end, shop, 0], paint)
  if (!side) {
    band(6.438, 6.596, 0.167, 'stock:#9a8977:#7d705c:0.7', face, 0.167)
    band(6.596, 6.625, 0.193, '#665747', 0.167)
    // The raised string stops here rather than continuing down the lane.
    for (const [a, b, z] of [
      [6.438, 6.596, 0.167],
      [6.596, 6.625, 0.193],
    ])
      sheet(k, [right(face), a, face], [right(face), b, face], [right(z), b, z], [right(z), a, z], '#665747')
    for (let i = 0; i < 42; i++) k.box(((i + 0.5) * w) / 42, top - 0.71, 0.144, 0.092, 0.113, 0.076, '#7c6651')
  }
  band(top - 0.66, top - 0.52, 0.183, side ? shaded : stock, face, 0.154)
  band(top - 0.52, top - 0.027, 0.154, side ? shaded : 'render:#706869', 0, 0.154)
  band(top - 0.027, top + 0.036, 0.205, lead, 0.154, -0.137)

  band(soffit, 3.452, 0.192, paint, 0, 0.192)
  band(soffit + 0.02, soffit + 0.06, 0.237, bead, 0.192, 0.192)
  band(3.452, 3.602, 0.263, bead, 0.192, 0.263)
  band(3.602, shop, 0.304, paint, 0.263, 0.304)
  sheet(k, [end, 3.602, 0.192], [end, 3.602, 0.263], [end, shop, 0.263], [end, shop, 0.192], paint)
  band(shop, shop + 0.037, 0.33, lead, 0.304, face)
  k.sign(side ? 4.4 : 4.06, 3.213, 0.212, 2.79, 0.298, 'ASTRID & MIYU', 'transparent', '#79512c', 0, {
    font: 'Arial',
    weight: 700,
    pixelsPerMetre: 390,
    border: false,
    tracking: 0.09,
    raised: true,
    height: 0.8,
  })
}

function attic(k: Kit, top: number) {
  for (const x of [2.45, 6.61]) {
    const y = top + 1.11
    k.box(x, y - 0.163, -0.94, 1.62, 1.858, 1.14, lead)
    k.box(x, y, -0.34, 1.562, 1.45, 0.094, white)
    for (let j = -1; j <= 1; j++) {
      panel(k, x + j * 0.478, y, -0.284, 0.414, 1.24, 'glass:#788494')
      panel(k, x + j * 0.478, y, -0.274, 0.416, 0.047, white)
    }
    k.box(x, y + 0.682, -0.879, 1.658, 0.084, 1.246, white)
    k.box(x, y + 0.755, -0.883, 1.716, 0.062, 1.325, lead)
  }
  const x = 4.51,
    z = -2.424
  k.box(x, top + 2.018, z, 0.648, 1.13, 1.45, stock)
  k.box(x, top + 2.59, z, 0.747, 0.138, 1.564, shaded)
  for (const t of [-0.478, 0, 0.478]) chimneyPot(k, x, top + 2.658, z + t)
}

// The same necklace busts stand in the windows and on the island.
function necklace(k: Kit, x: number, base: number, dark: boolean) {
  const fabric = dark ? '#895a4a' : '#fff3e7'
  sheet(
    k,
    [x - 0.087, base, 0.112],
    [x + 0.087, base, 0.112],
    [x + 0.177, base + 0.251, 0.089],
    [x - 0.177, base + 0.251, 0.089],
    fabric,
    0.63,
    1
  )
  sheet(
    k,
    [x - 0.177, base + 0.251, 0.089],
    [x + 0.177, base + 0.251, 0.089],
    [x + 0.072, base + 0.317, 0.08],
    [x - 0.072, base + 0.317, 0.08],
    fabric
  )
  k.box(x, base + 0.339, 0.069, 0.143, 0.056, 0.039, fabric)
  for (const s of [-1, 1]) {
    stroke(k, x + s * 0.084, base + 0.312, x + s * 0.057, base + 0.188, 0.118, 0.008, brass)
    stroke(k, x + s * 0.057, base + 0.188, x, base + 0.147, 0.118, 0.008, brass)
  }
  k.ball(x, base + 0.129, 0.12, 0.018, 0.024, 0.012, dark ? '#f4d191' : brass)
  if (dark)
    for (const s of [-1, 1]) {
      stroke(k, x + s * 0.078, base + 0.31, x + s * 0.046, base + 0.233, 0.112, 0.008, '#dfb978')
      stroke(k, x + s * 0.046, base + 0.233, x, base + 0.215, 0.112, 0.008, '#dfb978')
    }
}

function jewellery(k: Kit, x: number, w: number, i: number) {
  const wide = w > 1.26
  const shelf = [1.024, 1.23, 0.908, 1.135, 1.2, 0.967][i % 6]
  const s = i % 3 === 1 ? -1 : 1
  // Brass-backed risers, a shallow counter and small spotlights
  // behind the transom. The stepped heights vary between bays.
  const edge = x + s * (w / 2 - 0.148)
  panel(k, edge, 1.386, 0.023, 0.14, 1.72, '#ecccb0', 0.96, 0.52)
  panel(k, edge - s * 0.074, 1.386, 0.031, 0.014, 1.72, brass)
  const rail = 0.805 + 0.105 * (i % 4)
  k.box(x, rail, 0.048, w - 0.098, 0.068, 0.055, '#e3ccb2')
  panel(k, x, rail + 0.026, 0.078, w - 0.12, 0.013, brass)
  k.box(x, 2.809, 0.049, w - 0.126, 0.042, 0.058, '#46332a')
  for (const t of wide ? [-0.225, 0.241] : [0.08]) {
    const u = x + t * w
    const y = 2.606 + 0.066 * Math.sin(i + 5 * t)
    k.box(u, (2.81 + y) / 2, 0.056, 0.012, 2.81 - y, 0.015, brass)
    k.box(u, y + 0.042, 0.063, 0.116, 0.08, 0.073, '#59463c')
    k.box(u, y, 0.073, 0.095, 0.023, 0.064, '!#ffe7b7')
  }
  const stand = (u: number, h: number, dark: boolean) => {
    k.box(u, (h + 0.5) / 2, 0.089, 0.406, h - 0.5, 0.069, dark ? '#e1c0ae' : '#f4e8db')
    k.box(u, h - 0.019, 0.078, 0.437, 0.037, 0.104, brass)
    necklace(k, u, h, dark)
  }
  stand(x + (wide ? s * 0.251 : 0), shelf, i % 2 === 1)
  if (wide) stand(x - s * 0.266, shelf + (i % 3 ? 0.29 : -0.178), i % 2 === 0)
  if (wide || i === 3) {
    const u = x - s * (wide ? w * 0.341 : 0.236)
    k.box(u, rail + 0.069, 0.082, 0.163, 0.063, 0.091, '#f4ddcd')
    k.box(u, rail + 0.225, 0.081, 0.011, 0.249, 0.017, brass)
    k.box(u, rail + 0.35, 0.081, 0.137, 0.01, 0.015, brass)
    for (const d of [-1, 1]) {
      panel(k, u + d * 0.051, rail + 0.312, 0.097, 0.01, 0.08, '#eac681')
      k.ball(u + d * 0.051, rail + 0.266, 0.095, 0.016, 0.024, 0.012, '#f1d8af')
    }
  }
}

function showcase(k: Kit, x: number, w: number, i: number) {
  const wide = w > 1.26
  k.at(0, 0, -0.314, 0, () => jewellery(k, x, w, i))
  k.box(x, 0.406, -0.189, w, 0.19, 0.389, paint)
  k.box(x, 0.494, -0.165, w, 0.042, 0.434, bead)
  k.box(x, 2.862, -0.164, w, 0.109, 0.502, bead)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.047), 1.713, -0.105, 0.073, 2.42, 0.351, paint)
    k.box(x + s * (w / 2 - 0.083), 1.717, -0.238, 0.018, 2.39, 0.027, brass)
  }
  panel(k, x, 1.713, 0.141, w, 2.42, plate)
  k.box(x, 0.269, 0.064, w, 0.454, 0.124, 'paintedStock:#efdfd6')
  k.box(x, 0.063, 0.081, w, 0.242, 0.153, iron)
  k.box(x, 0.496, 0.102, w, 0.079, 0.212, bead)
  k.box(x, 0.444, 0.112, w, 0.037, 0.141, '#d3bfb8')
  for (const t of [-1, 1]) {
    k.box(x + t * (w / 2 - 0.039), 1.72, 0.119, 0.078, 2.389, 0.111, bead)
    if (wide) k.box(x + t * w * 0.279, 1.715, 0.135, 0.044, 2.379, 0.063, paint)
  }
  k.box(x, 2.384, 0.136, w, 0.068, 0.101, bead)
  k.box(x, 2.903, 0.124, w, 0.054, 0.123, paint)
}

function pier(k: Kit, x: number, w: number) {
  k.box(x, 1.552, 0.108, w, 2.755, 0.21, paint)
  k.box(x, 0.063, 0.11, w, 0.236, 0.226, iron)
  panel(k, x, 1.55, 0.216, w - 0.098, 2.602, '#e0c6bf')
  panel(k, x, 1.55, 0.219, w - 0.127, 2.561, paint)
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.034), 1.553, 0.217, 0.026, 2.705, 0.025, bead)
}

function cases(k: Kit, w: number, side: boolean) {
  // Alternating wide and narrow windows from Trinity Street, carried
  // around the entrance. The far Rose Crescent details are estimates.
  const spans = side
    ? [0.34, 0.88, 0.3, 1.85, 0.33, 1.19, 0.31, 1.86, 0.33, 2.02, 0.3, 1.39, 0.37]
    : [0.393, 1.98, 0.452, 0.957, 0.412, 1.73, 0.371, 0.823, 0.4]
  const scale = w / spans.reduce((a, b) => a + b, 0)
  let x = 0
  for (const [i, span] of spans.entries()) {
    const width = span * scale
    if (i % 2) showcase(k, x + width / 2, width, (i - 1) / 2 + (side ? 4 : 0))
    else pier(k, x + width / 2, width)
    x += width
  }
}

function blade(k: Kit, x: number, y: number) {
  k.box(x, y, 0.163, 0.058, 0.293, 0.091, iron)
  k.box(x, y + 0.085, 0.664, 0.048, 0.062, 0.982, iron)
  k.rod(x, y - 0.103, 0.183, x, y + 0.085, 1.077, 0.014, iron)
  for (const z of [0.415, 1.043]) k.box(x, y + 0.005, z, 0.016, 0.144, 0.023, iron)
  k.box(x, y - 0.451, 0.728, 0.055, 0.768, 0.831, bead)
  for (const s of [-1, 1])
    k.sign(x + s * 0.033, y - 0.451, 0.728, 0.785, 0.72, 'ASTRID & MIYU', paint, '#643e26', (s * Math.PI) / 2, {
      font: 'Arial',
      weight: 700,
      pixelsPerMetre: 560,
      border: false,
      tracking: 0.04,
      height: 0.157,
    })
}

function entrance(k: Kit, w: number) {
  const x = w / 2
  const cheek = (w - 1.23) / 2
  // Narrow end fillets close the two corners of the recess up to the
  // projecting faces of the adjacent shop pilasters.
  for (const s of [-1, 1]) {
    const u = x + (s * (w - cheek)) / 2
    pier(k, u, cheek)
    const end = x + s * x
    const angle = s < 0 ? frontTurn : turn - frontTurn
    const tip = end + s * 0.213 * Math.tan(angle / 2)
    sheet(k, [end, 0.173, 0.213], [tip, 0.173, 0.213], [tip, soffit, 0.213], [end, soffit, 0.213], paint)
    const foot = 0.223 * Math.tan(angle / 2)
    panel(k, end + (s * foot) / 2, 0.063, 0.223, foot, 0.236, iron)
    k.at(end, 0, 0, s * angle, () => {
      panel(k, (-s * foot) / 2, 0.063, 0.223, foot, 0.236, iron)
      const edge = end - tip
      panel(k, edge / 2, 1.552, 0.213, Math.abs(edge), 2.756, paint)
    })
  }
  k.box(x, 0.054, 0.148, 1.56, 0.242, 0.303, iron)
  k.box(x, 0.167, 0.149, 1.555, 0.035, 0.309, 'honedStone:#cac6c4')
  k.box(x, 0.25, 0.076, 1.399, 0.142, 0.155, iron)
  k.box(x, 0.32, 0.093, 1.376, 0.029, 0.194, bead)
  k.box(x, 0.832, 0.029, 1.247, 1.028, 0.054, paint)
  k.box(x, 2.603, 0.029, 1.247, 0.652, 0.054, paint)
  for (const s of [-1, 1]) k.box(x + s * 0.498, 1.812, 0.029, 0.251, 0.944, 0.054, paint)
  panel(k, x, 1.812, 0.029, 0.751, 0.937, plate)
  k.box(x, 2.429, 0.106, 1.23, 0.084, 0.108, bead)
  k.sign(x, 2.678, 0.066, 0.941, 0.176, 'ASTRID & MIYU', 'transparent', '#79512c', 0, {
    font: 'Arial',
    border: false,
    weight: 700,
    height: 0.52,
    tracking: 0.054,
  })
  // Recessed fanlight beading, narrow edge trim and the brass rebate.
  for (const y of [2.502, 2.862]) k.box(x, y, 0.079, 0.984, 0.025, 0.044, bead)
  k.box(x, 0.357, 0.073, 0.928, 0.041, 0.047, brass)
  panel(k, x, 0.822, 0.068, 0.691, 0.612, '#e1c9c4', 0.91, 1)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.544, 1.622, 0.099, 0.128, 2.612, 0.12, bead)
    for (const [y, h] of [
      [0.821, 0.698],
      [1.812, 0.979],
    ]) {
      k.box(x + s * 0.39, y, 0.089, 0.036, h, 0.038, bead)
      k.box(x, y + (s * h) / 2, 0.089, 0.818, 0.035, 0.038, bead)
    }
    // Twin square-section iron uprights and a raking handrail.
    for (const dx of [0, 0.047]) {
      const u = x + s * (0.613 + dx)
      k.box(u, 0.674, 0.269, 0.021, 0.986, 0.023, iron)
      k.rod(u, 1.156, 0.269, u, 1.336, 0.134, 0.016, iron)
      for (const y of [0.307, 1.083]) k.box(u, y, 0.269, 0.032, 0.046, 0.032, iron)
    }
  }
  k.rod(x - 0.44, 1.226, 0.052, x - 0.44, 1.226, 0.114, 0.02, brass)
  k.ball(x - 0.44, 1.226, 0.124, 0.041, 0.041, 0.046, brass)
  k.rod(x - 0.44, 1.226, 0.003, x - 0.44, 1.226, -0.061, 0.02, brass)
  k.ball(x - 0.44, 1.226, -0.069, 0.041, 0.041, 0.046, brass)
}

const rosewood = '#ab7163'
const marble = 'honedStone:#f5e6d2'
const lining = 'render:#f9ddcb'

// A gilded round looking glass over the fitted drawers. The rows of
// raised pads below it hold pairs of earrings and small pendants.
function mirrorBay(k: Kit, dark: boolean) {
  k.box(0, 0.47, 0.265, 1.57, 0.922, 0.523, dark ? rosewood : paint)
  k.box(0, 0.958, 0.264, 1.61, 0.062, 0.597, marble)
  for (const y of [0.244, 0.53, 0.816]) {
    k.box(0, y, 0.534, 1.47, 0.227, 0.028, dark ? '#c3897c' : '#f4c7b9')
    k.box(0, y + 0.038, 0.568, 0.188, 0.024, 0.036, brass)
  }
  k.cyl(0, 1.779, 0.036, 0.507, 0.507, 0.075, brass, 32, Math.PI / 2)
  k.cyl(0, 1.779, 0.081, 0.476, 0.476, 0.021, 'glass:#a5acae', 32, Math.PI / 2)
  for (const s of [-1, 1]) {
    k.box(s * 0.622, 1.763, 0.056, 0.033, 0.677, 0.051, brass)
    for (const t of [-1, 1]) k.ball(s * 0.622, 1.763 + t * 0.319, 0.093, 0.066, 0.066, 0.066, '!#ffebbd')
    k.box(s * 0.34, 1.019, 0.302, 0.58, 0.064, 0.383, bead)
    for (let i = 0; i < 4; i++) {
      const x = s * 0.34 + (i - 1.5) * 0.132
      k.box(x, 1.082, 0.276, 0.116, 0.075, 0.222, dark ? '#935e57' : '#edd0b9', 0.22)
      for (const t of [-1, 1])
        k.cyl(x + t * 0.024, 1.135, 0.243, 0.012, 0.013, 0.014, dark || i % 2 ? brass : lead, 6)
    }
  }
}

function island(k: Kit) {
  // Radius ends on a recessed plinth, with low suede stands above.
  for (const s of [-1, 1]) {
    k.cyl(s * 0.813, 0.477, 0, 0.481, 0.481, 0.808, '#cf9889', 16)
    k.cyl(s * 0.813, 0.052, 0, 0.429, 0.429, 0.104, brass, 16)
    k.cyl(s * 0.813, 0.913, 0, 0.51, 0.51, 0.083, marble, 16)
  }
  k.box(0, 0.072, 0, 1.626, 0.144, 0.856, brass)
  k.box(0, 0.474, 0, 1.626, 0.821, 0.965, '#cf9889')
  k.box(0, 0.913, 0, 1.626, 0.084, 1.028, marble)
  for (const s of [-1, 1]) {
    k.at(0, 0.955, 0, s > 0 ? 0 : Math.PI, () => {
      k.box(0, 0.035, 0.154, 1.981, 0.071, 0.274, '#f5d9bd')
      for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * 0.465
        const h = i % 2 ? 0.164 : 0.109
        k.box(x, (h + 0.071) / 2, 0.149, 0.363, h - 0.071, 0.193, paint)
        necklace(k, x, h, i % 2 === 1)
      }
      for (let i = 0; i < 9; i++) {
        const x = (i - 4) * 0.19
        k.box(x, 0.039, 0.391, 0.138, 0.078, 0.131, '#955d55')
        k.box(x, 0.067, 0.391, 0.142, 0.025, 0.137, i % 3 ? '#e3a997' : brass)
      }
    })
  }
}

// Consultation table at the far end of Rose Crescent.
function consultation(k: Kit) {
  k.cyl(0, 0.384, 0, 0.107, 0.187, 0.768, brass, 12)
  k.cyl(0, 0.792, 0, 0.587, 0.587, 0.062, marble, 24)
  k.box(0, 0.841, 0, 0.434, 0.039, 0.363, rosewood)
  for (let i = 0; i < 5; i++) k.box(0, 0.864, (i - 2) * 0.061, 0.353, 0.009, 0.012, i % 2 ? lead : brass)
  for (const s of [-1, 1]) {
    k.cyl(s * 0.905, 0.221, 0, 0.203, 0.222, 0.442, '#b47762', 12)
    k.cyl(s * 0.905, 0.463, 0, 0.241, 0.241, 0.098, '#efb9ac', 12)
    k.cyl(s * 0.905, 0.055, 0, 0.232, 0.232, 0.108, brass, 12)
  }
}

function boutique(k: Kit) {
  // In the coordinate system of Rose Crescent the rear party line
  // steps in by 3.35 m. Close off the narrow tail beyond the last bay.
  // Fan the floor and ceiling from the inside corner of that L.
  const outline = [
    [4.284, -5.402],
    [4.159, -8.75],
    [-0.426, -9.113],
    [-1.436, -1.663],
    [0, 0],
    [11.47, 0],
    [11.322, -3.799],
  ]
  const floor = 0.334
  for (let i = 1; i + 1 < outline.length; i++) {
    const [a, b] = outline[0],
      [x, z] = outline[i],
      [u, v] = outline[i + 1]
    k.tri([a, floor, b], [x, floor, z], [u, floor, v], 'honedStone:#debea0')
    k.tri([a, soffit, b], [u, soffit, v], [x, soffit, z], '#f5e9dd')
  }
  for (const i of [0, 1, 5, 6]) {
    const [x, z] = outline[i],
      [u, v] = outline[(i + 1) % outline.length]
    const w = Math.hypot(u - x, v - z)
    k.at((x + u) / 2, floor, (z + v) / 2, Math.atan2(v - z, x - u), () => {
      // The room lining stands just in front of the shared party wall.
      k.box(0, 1.299, 0.239, w, 2.611, 0.101, lining)
      k.box(0, 0.071, 0.292, w, 0.142, 0.046, rosewood)
      if (i === 1 || i === 6) {
        for (const s of [-1, 1]) k.at(s * (i === 1 ? 0.932 : 2.172), 0, 0.289, 0, () => mirrorBay(k, s > 0))
      }
      if (i === 6) {
        k.sign(0, 1.873, 0.312, 2.156, 0.227, 'ASTRID & MIYU', 'transparent', '#875238', 0, {
          font: 'Arial',
          weight: 700,
          tracking: 0.093,
          border: false,
        })
        k.box(0, 0.488, 1.74, 2.079, 0.976, 0.619, rosewood)
        k.box(0, 1.003, 1.74, 2.139, 0.065, 0.695, marble)
        k.box(-0.437, 1.209, 1.711, 0.375, 0.301, 0.067, lead, 0.184)
        for (let j = 0; j < 3; j++) {
          const a = 0.294 + j * 0.217
          k.box(a, 1.169, 1.704, 0.198, 0.267, 0.143, j === 1 ? white : paint)
          for (const d of [-1, 1]) k.rod(a + d * 0.053, 1.302, 1.738, a, 1.37, 1.738, 0.007, brass, 5)
        }
      }
    })
  }
  k.at(1.615, floor, -5.126, Math.PI / 2, () => island(k))
  k.at(9.247, floor, -1.844, -0.184, () => consultation(k))
  for (const [x, z] of [
    [1.61, -4.129],
    [1.61, -6.223],
    [4.33, -1.916],
    [6.31, -1.948],
    [9.24, -1.844],
  ]) {
    k.rod(x, soffit, z, x, 2.565, z, 0.012, brass, 6)
    k.cyl(x, 2.521, z, 0.065, 0.13, 0.121, brass, 12)
    k.ball(x, 2.418, z, 0.113, 0.117, 0.113, '!#ffebc2')
  }
}

function rainwater(k: Kit, top: number) {
  const pipe = 'enamel:#a8a5a2'
  k.box(0.173, top - 0.279, 0.228, 0.238, 0.232, 0.205, pipe)
  k.box(0.173, top - 0.192, 0.228, 0.278, 0.058, 0.247, '#d1cdc5')
  k.rod(0.173, top - 0.346, 0.221, 0.173, 4.719, 0.221, 0.055, pipe)
  k.rod(0.173, 4.719, 0.221, 0.288, 4.588, 0.221, 0.055, pipe)
  k.rod(0.288, 4.588, 0.221, 4.762, 4.415, 0.221, 0.055, pipe)
  k.rod(4.762, top - 0.169, 0.227, 4.762, 4.162, 0.227, 0.052, 'enamel:#563035')
  k.rod(4.762, 4.162, 0.227, 10.854, 3.854, 0.227, 0.05, iron)
  for (const y of [4.854, 6.95, top - 0.571]) k.cyl(0.173, y, 0.221, 0.073, 0.073, 0.079, pipe, 8)
  k.box(0.817, 4.164, 0.151, 1.618, 0.238, 0.068, iron)
  k.sign(0.817, 4.164, 0.193, 1.572, 0.205, 'ROSE CRESCENT', '#f2eadc', '#252327', 0, {
    border: false,
    font: 'Arial',
    height: 0.79,
    weight: 700,
    tracking: 0.033,
  })
}

export function trinity9(k: Kit, w: number, top: number) {
  // Mapped corners (51.14, -258.29) and (52.37, -256.47) define
  // the ground-level chamfer. Intersect the same street lines above it.
  const door = Math.hypot(1.23, 1.82)
  const rose = Math.hypot(11.39, 1.35)
  const before = (door * Math.sin(turn - frontTurn)) / Math.sin(turn)
  const after = (door * Math.sin(frontTurn)) / Math.sin(turn)
  const tip = w + before
  const end = w + door * Math.cos(frontTurn)
  const depth = -door * Math.sin(frontTurn)
  k.tri([w, soffit, 0], [end, soffit, depth], [tip, soffit, 0], paint)
  k.tri([w, top, 0], [tip, top, 0], [end, top, depth], lead)
  upper(k, tip, top, false)
  attic(k, top)
  cases(k, w, false)
  blade(k, tip - 0.384, 6.141)
  k.at(w, 0, 0, frontTurn, () => entrance(k, door))
  k.at(tip, 0, 0, turn, () => {
    upper(k, rose + after, top, true)
    rainwater(k, top)
    k.at(after, 0, 0, 0, () => {
      cases(k, rose, true)
      boutique(k)
    })
    blade(k, rose + after - 0.737, 4.689)
  })
}
