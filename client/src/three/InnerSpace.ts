import type { Kit } from './kit'
import { roofBand } from './blocks/botolphBrickwork'
import { masonry, opening, panel, sheet, stroke, type Opening, type Point } from './blocks/botolphMasonry'
import { book } from './blocks/pressDisplay'
import { BookPrints } from './blocks/pressPrints'
import { bevel, ellipse } from './regional/millPanels'
import { windowGlass } from './wallPanel'

// No. 6 King's Parade, w134519870. Whn64, 30 September 2023, parade-photo/6.jpg.
// The left jamb is shared with Indelibly. No. 5 keeps the rest of this footprint.
const pale = '#fcf8eb',
  stock = 'stock:#c6d6ed:#ccbdac:0.98',
  coping = 'honedStone:#c7b69b',
  pipe = 'enamel:#2c3036',
  lead = 'metal:#92949a',
  yellow = '#e9c775',
  highlight = '#ffe1a0',
  shade = '#bf964e'
const face = 0.145,
  top = 10.4

// Bricks in the first pair make a shallow segmental arch. The second
// pair has much lighter, straight heads with splayed joints.
function lintel(k: Kit, { x, w, head }: Opening, curved: boolean) {
  const rise = curved ? 0.126 : 0,
    n = curved ? 19 : 17
  const edge = (u: number, outer: boolean): Point => [
    x + u * (w / 2 + (outer ? 0.239 : 0)),
    head + rise * (1 - u * u) + (outer ? 0.284 - (curved ? 0.173 * u * u : 0) : 0),
    0.012,
  ]
  const colours = curved
    ? ['#8d7767', '#4c4240', '#c4ac93', '#857162', '#504541']
    : ['#d6bfa5', '#e2c9aa', '#d9bfa0', '#cbae91', '#cdb99e']
  for (let i = 0; i < n; i++) {
    const l = (2 * i) / n - 1,
      r = l + 2 / n
    const a = edge(l, false),
      b = edge(r, false),
      d = edge(l, true)
    const tint = colours[(i + Math.floor(i / 4)) % colours.length]
    sheet(k, a, b, edge(r, true), d, tint, curved ? 1.17 : 0.9, curved ? 0.61 : 1)
    if (i) stroke(k, a[0], a[1], d[0], d[1], 0.017, 0.012, curved ? '#c6b6a3' : '#91806d')
    if (curved) {
      const y = head - 0.022
      sheet(k, [a[0], y, 0.008], [b[0], y, 0.008], b, a, pale)
      stroke(k, a[0], a[1], b[0], b[1], 0.019, 0.022, '#403631')
    }
  }
}

function sash(k: Kit, o: Opening, bay: number) {
  const { x, sill, head, w, depth } = o
  const h = head - sill,
    y = (sill + head) / 2,
    tall = sill < 6,
    z = -depth
  // Keep a little sky even below the meeting rails. Vary the angle of
  // each pane slightly so a single reflection never fills the whole sash.
  const rows = tall ? 3 : 2,
    step = (w - 0.08) / 3,
    tints = tall && !bay ? ['glass:#635c57', 'glass:#697d90'] : ['glass:#97adc3', 'glass:#899fb8']
  lintel(k, o, tall)
  for (const s of [-1, 1]) {
    const pane = z + (s > 0 ? 0.018 : 0)
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < rows; j++) {
        const l = x + (i - 1.5) * step,
          r = l + step,
          b = y + ((s < 0 ? j - rows : j) * h) / (2 * rows),
          t = b + h / (2 * rows),
          dx = 0.003 * (((i + j + bay) % 3) - 1),
          dy = 0.0035 * (((2 * i + j + bay + s + 1) % 3) - 1)
        sheet(
          k,
          [l, b, pane - dx - dy],
          [r, b, pane + dx - dy],
          [r, t, pane + dx + dy],
          [l, t, pane - dx + dy],
          tints[s < 0 ? 0 : 1],
          0.84 + dx * 31,
          0.98 + dy * 26
        )
      }
    }
    if (!tall) {
      // The curtains are partly withdrawn towards opposite jambs.
      const edge = x + (bay === 0 ? -1 : 1) * (w / 2 - 0.174)
      for (let i = -2; i <= 2; i++)
        panel(
          k,
          edge + i * 0.056,
          y + (s * h) / 4,
          pane + 0.008,
          0.056,
          h / 2,
          i % 2 ? 'glass:#b7c5d0' : 'glass:#e1e8eb'
        )
    }
    for (let j = 1; j < rows; j++) panel(k, x, y + (s * h * j) / (2 * rows), pane + 0.021, w, 0.022, pale)
    for (const t of [-1, 1]) {
      const stop = tall && s > 0 ? 0.136 : 0
      panel(k, x + (t * (w - 0.08)) / 6, y + (s * h) / 4 - stop / 2, pane + 0.024, 0.026, h / 2 - stop, pale)
    }
    k.box(x + s * (w / 2 - 0.031), y, z + 0.045, 0.063, h, 0.096, pale)
    panel(k, x, y + s * (h / 2 - 0.031), z + 0.054, w, 0.063, pale)
  }
  if (tall) {
    const point = (a: number): [number, number] => [
      x + ((w - 0.08) / 6) * Math.cos(a),
      head - 0.136 + 0.114 * Math.sin(a),
    ]
    for (let i = 0; i < 10; i++)
      stroke(k, ...point((i * Math.PI) / 10), ...point(((i + 1) * Math.PI) / 10), z + 0.05, 0.027, pale)
  }
  k.box(x, y, z + 0.054, w, 0.063, 0.066, pale)
  k.box(x, sill - 0.051, -0.009, w + 0.158, 0.107, 0.239, pale)
  panel(k, x, sill - 0.108, 0.09, w + 0.126, 0.019, '#877969')
}

// Red blooms set behind the existing wrought iron, visible between
// the uprights. Use the same flat leaf and flower shapes in both boxes.
function windowBox(k: Kit, x: number, bay: number) {
  k.box(x, 3.894, 0.271, 1.133, 0.176, 0.228, '#625548')
  k.box(x, 3.973, 0.272, 1.171, 0.052, 0.248, '#ab907b')
  for (let i = 0; i < 11; i++) {
    const seed = i + bay * 15,
      u = x + (i - 5) * 0.098,
      v = 4.145 + 0.076 * Math.sin(2.7 * seed)
    k.box(u, 4.018, 0.293, 0.136, 0.19, 0.163, i % 2 ? '#385324' : '#6d792d', 0, 0, Math.sin(seed))
    stroke(k, u, 4.025, u + 0.046, v, 0.37, 0.022, '#516a32')
    ellipse(k, u + 0.046, v, 0.378, 0.071, 0.064, seed % 3 ? '#b71924' : '#dc2d36', 7)
    ellipse(k, u, v + 0.015, 0.382, 0.031, 0.039, '#ed413c', 5)
  }
}

// The patchy parapet is markedly lighter than the old wall, with
// scattered blue-black stretchers. Split the face along the shared
// stock UVs (26 courses and six Flemish pairs per two metres).
function parapet(k: Kit, w: number) {
  const buff = 'mixedStock:#fff9f3:#c8b8a4:1',
    blue = 'stock:#686e83:#c8b8a4:0.87'
  const dark = [
    [-10, -5, 2, 9],
    [-7, -6, -1, 5, 6],
    [-9, -2, 1, 4, 10],
    [-10, -5, -3, 2, 7],
    [-6, 0, 1, 8],
    [-9, -7, -2, 3, 6, 10],
  ]
  for (const [j, bricks] of dark.entries()) {
    const y = (128.5 + j) / 13
    let left = -w / 2
    for (const brick of bricks) {
      const x = (brick - (j % 2 ? 0 : 0.5)) / 3
      panel(k, (left + x) / 2, y, 0, x - left, 1 / 13, buff)
      panel(k, x + 1 / 9, y, 0, 2 / 9, 1 / 13, blue)
      left = x + 2 / 9
    }
    panel(k, (left + w / 2) / 2, y, 0, w / 2 - left, 1 / 13, buff)
  }
  panel(k, 0, (top + 134 / 13) / 2, 0, w, top - 134 / 13, buff)
}

function roof(k: Kit, w: number) {
  // Leave the shared two-flue stack to No. 7. The surveyed shell retains
  // its main ridge behind this short attic pitch and pair of dormers.
  const slate = 'slate:#e4f2ff'
  const peak: [number, number, number, number] = [0.047, w - 0.044, 11.76, -1.16]
  roofBand(k, [0.047, w - 0.044, top - 0.037, -0.076], peak, slate, top - 0.037, lead)
  roofBand(k, peak, [0.047, w - 0.044, top - 0.037, -2.674], slate, top - 0.037, lead)
  k.box(w / 2, peak[2], peak[3], w - 0.088, 0.077, 0.158, lead)
  for (const u of [0.272, 0.697]) {
    const x = w * u
    k.box(x, 10.851, -0.775, 1.588, 0.981, 0.743, lead)
    k.box(x, 11.367, -0.723, 1.714, 0.055, 0.886, pipe)
    k.box(x, 10.844, -0.363, 1.547, 0.992, 0.096, pale)
    windowGlass(k, x, 10.84, -0.301, 1.213, 0.827, 4, true, 'glass:#8297ae')
    for (const s of [-1, 1]) {
      k.box(x + s * 0.202, 10.84, -0.285, 0.038, 0.848, 0.057, pale)
      k.box(x + s * 0.623, 10.84, -0.29, 0.066, 0.882, 0.081, pale)
    }
    k.box(x, 11.281, -0.289, 1.329, 0.047, 0.07, pale)
  }
  k.box(w / 2, top - 0.035, 0.059, w, 0.088, 0.328, coping)
  k.box(w / 2, 9.694, 0.146, w, 0.121, 0.224, coping)
  k.box(w / 2, 9.8, 0.178, w, 0.087, 0.29, 'honedStone:#a6967e')
  k.box(w / 2, 9.614, 0.172, w, 0.056, 0.127, '#e0d0b7')
}

function upper(k: Kit, w: number) {
  k.at(w / 2, 0, face, 0, () => {
    const lights = [0.295, 0.683].flatMap((t) => {
      const x = (t - 0.5) * w
      return [opening(x, 1.369, 3.799, 6.24, 0.115), opening(x, 1.371, 7.459, 9.027, 0.115)]
    })
    masonry(k, w, 3.403, 128 / 13, stock, lights, '#a59a8e')
    parapet(k, w)
    lights.forEach((hole, i) => sash(k, hole, Math.floor(i / 2)))
  })
  for (const [i, u] of [0.295, 0.683].entries()) windowBox(k, w * u, i)
  roof(k, w)
  for (const x of [0.009, w - 0.009]) k.box(x, 6.908, 0.069, 0.018, 6.987, 0.149, '#aa9680')
  // The hopper sits below the cornice. The outlet bends over the fascia.
  const drain = w - 0.35
  k.cyl(drain, 6.724, 0.211, 0.049, 0.049, 5.637, pipe, 8)
  for (const y of [4.255, 6.627, 9.143]) k.box(drain, y, 0.21, 0.157, 0.063, 0.16, pipe)
  k.cyl(drain, 9.496, 0.205, 0.11, 0.11, 0.187, pipe, 8)
  k.cyl(drain, 9.573, 0.205, 0.133, 0.133, 0.044, pipe, 8)
  k.rod(drain, 3.916, 0.211, w - 0.094, 3.638, 0.218, 0.052, pipe)
  k.box(w - 0.095, 3.562, 0.199, 0.187, 0.207, 0.169, pipe)
}

// A few lighter printed cards amongst the book jackets. Keep them clear
// of the three leaflets and the single plate-glass shopfront at z = 0.192.
function card(k: Kit, x: number, y: number, w: number, h: number, paper: string, ink: string) {
  panel(k, x, y + h / 2, 0.174, w, h, paper, 0.76, 1.17)
  panel(k, x, y + h * 0.904, 0.177, w * 0.89, h * 0.062, ink)
  ellipse(k, x, y + h * 0.62, 0.178, w * 0.17, h * 0.143, ink, 8)
  for (let j = 0; j < 3; j++)
    panel(k, x, y + h * (0.34 - j * 0.094), 0.177, w * (0.76 - j * 0.09), h * 0.037, ink)
}

function display(k: Kit, w: number) {
  const prints = new BookPrints()
  const wide = w * 0.498
  for (const [x, width] of [
    [wide, w * 0.436],
    [w * 0.133, w * 0.13],
  ]) {
    // Dark reflective backing behind the stock. The narrow left window
    // catches more light and the return of the case shows at either side.
    panel(k, x, 1.624, 0.024, width, 2.079, x === wide ? 'glass:#302b27' : 'glass:#625950', 0.86, 0.42)
    k.box(x, 2.569, 0.072, width, 0.082, 0.124, '#594231')
    k.box(x, 2.519, 0.061, width - 0.083, 0.016, 0.046, '!#dfc285')
    for (const s of [-1, 1]) {
      k.box(x + s * (width / 2 - 0.054), 1.618, 0.078, 0.058, 1.967, 0.106, '#644938')
      const edge = x + s * (width / 2 - 0.273)
      panel(k, edge, 1.57, 0.031, 0.382, 1.816, '#5f493a', 0.63, 0.23)
      for (const y of [1.072, 1.483, 1.894, 2.305]) {
        panel(k, edge, y, 0.047, 0.391, 0.024, '#957b60', 0.77)
        if (y > 2) continue
        for (let j = 0; j < 4; j++) {
          const height = 0.19 + 0.086 * Math.sin(3 * y + j * 2)
          const spine = j % 2 ? '#515952' : '#855c42'
          panel(k, edge + (j - 1.5) * 0.075, y + height / 2, 0.042, 0.066, height, spine, 0.52)
        }
      }
    }
  }
  // Small spotlights across the top and two offset rows of cards.
  for (let i = -3; i <= 3; i++) {
    const x = wide + 0.412 * i
    k.box(x, 2.469, 0.105, 0.056, 0.112, 0.046, '#947a61', 0, 0, -i * 0.111)
    k.box(x + 0.006 * i, 2.419, 0.11, 0.059, 0.023, 0.049, '!#fff0ce')
  }
  const wood = '#dac8a5'
  const cubby = w * 0.434
  for (const i of [-1, 0, 1]) k.box(w * 0.438 + i * 0.372, 0.913, 0.111, 0.02, 0.416, 0.132, wood)
  panel(k, w * 0.438, 1.144, 0.181, 1.684, 0.04, '#efe5cd')
  k.box(cubby, 1.727, 0.098, 0.931, 0.052, 0.121, wood)
  for (const i of [-1, 1]) k.box(cubby + 0.442 * i, 1.433, 0.082, 0.037, 0.547, 0.084, wood)
  k.box(cubby, 1.553, 0.082, 0.037, 0.301, 0.084, wood)
  k.box(cubby, 1.392, 0.088, 0.866, 0.029, 0.094, wood)
  card(k, cubby - 0.218, 1.407, 0.201, 0.274, '#e3eff4', '#659899')
  book(k, prints, cubby + 0.207, 1.407, 0.137, 0.193, 0.278, 8)
  // The sill forms a long shallow shelf. Leave spaces between the books.
  k.box(wide, 0.688, 0.106, w * 0.424, 0.036, 0.148, '#d1be99')
  for (const [i, shift] of [-1.408, -1.023, -0.652, -0.281, 0.086, 0.553, 0.906, 1.173].entries()) {
    const height = 0.208 + (i % 3) * 0.052
    if (i === 1 || i === 3 || i === 7) {
      const paper = i === 3 ? '#ffe49a' : '#badbe1'
      card(k, wide + shift, 0.707, 0.174, height, paper, i === 7 ? '#973c52' : '#5084a2')
    } else book(k, prints, wide + shift, 0.707, 0.169, height * 0.694, height, 5 * i + 2)
  }
  card(k, wide - 0.161, 1.166, 0.497, 0.364, '#eff6fb', '#648e95')
  card(k, wide - 0.974, 1.166, 0.183, 0.229, '#f6f2e4', '#b5365a')
  book(k, prints, wide + 0.199, 1.166, 0.164, 0.187, 0.271, 4)
  card(k, cubby - 0.175, 1.753, 0.163, 0.139, '#f2d770', '#ba703a')
  card(k, cubby + 0.055, 1.753, 0.136, 0.139, '#f5c2c0', '#97605c')
  k.box(w * 0.133, 0.651, 0.102, 0.931, 0.04, 0.138, wood)
  book(k, prints, w * 0.117, 0.671, 0.162, 0.214, 0.329, 10)
  book(k, prints, w * 0.149, 0.671, 0.153, 0.169, 0.243, 13)
  prints.hang(k)

  // Paper notices, without reproducing the photographed artwork.
  for (const [x, y, ink] of [
    [w * 0.157, 1.634, '#487476'],
    [w * 0.108, 1.149, '#755650'],
    [w * 0.684, 1.827, '#5c647f'],
    [w * 0.684, 1.427, '#b08840'],
    [w * 0.684, 1.023, '#548285'],
  ] as const) {
    panel(k, x, y, 0.177, 0.26, 0.346, '#eaf1f1')
    panel(k, x, y + 0.091, 0.18, 0.229, 0.108, ink)
    for (let i = 0; i < 3; i++) panel(k, x, y - 0.034 - i * 0.038, 0.18, 0.191 - i * 0.018, 0.014, ink)
  }
  k.sign(wide, 2.227, 0.202, 2.854, 0.211, 'The Meditation Centre', 'transparent', '#a3b8c3', 0, {
    font: 'Arial,sans-serif',
    border: false,
    height: 0.96,
    weight: 600,
    pixelsPerMetre: 391,
  })
}

function entrance(k: Kit, w: number) {
  const x = w * 0.88,
    span = w * 0.116
  // The shared entrance already supplies both steps, the jambs and pull.
  k.box(x, 1.224, 0.043, span, 2.056, 0.059, yellow)
  for (const s of [-1, 1]) {
    const centre = x + s * 0.183
    bevel(k, centre, 0.593, 0.099, 0.309, 0.558, 0.036, 0.024, shade)
    panel(k, centre, 0.593, 0.079, 0.237, 0.487, '#d9b568')
  }
  k.box(x, 1.645, 0.082, 0.661, 0.901, 0.036, 'glass:#574c40')
  for (const s of [-1, 1]) k.box(x + s * 0.34, 1.64, 0.1, 0.031, 0.935, 0.038, highlight)
  k.box(x, 1.052, 0.098, 0.343, 0.098, 0.067, 'metal:#815641')
  panel(k, x, 1.059, 0.134, 0.304, 0.039, '#332224')
  panel(k, x, 2.477, 0.068, span - 0.076, 0.362, 'glass:#645646')
  k.sign(x, 2.48, 0.084, 0.147, 0.206, '6', 'transparent', pale, 0, { weight: 500, height: 0.94 })
  panel(k, x, 1.404, 0.111, 0.145, 0.211, '#e4bc61')
  for (let i = 0; i < 3; i++) panel(k, x, 1.442 - 0.039 * i, 0.115, 0.11, 0.017, '#854d26')
}

// A thin, red hanging blade with the white ray motif on both faces.
function blade(k: Kit, x: number) {
  k.box(x, 4.883, 0.181, 0.071, 0.521, 0.068, pipe)
  k.rod(x, 4.953, 0.155, x, 4.953, 1.065, 0.024, pipe)
  k.rod(x, 4.661, 0.172, x, 4.953, 0.851, 0.016, pipe)
  for (const z of [0.346, 0.94]) k.box(x, 4.924, z, 0.022, 0.081, 0.035, pipe)
  k.at(x, 4.304, 0.641, Math.PI / 2, () => {
    k.box(0, 0, 0, 0.748, 1.203, 0.041, '#a42526')
    for (const s of [-1, 1])
      k.at(0, 0, 0, s < 0 ? Math.PI : 0, () => {
        for (let i = 0; i < 16; i++) {
          const a = (Math.PI * i) / 8
          const point = (r: number, angle: number): Point => [
            r * Math.cos(angle),
            0.044 + r * Math.sin(angle),
            0.024,
          ]
          k.tri(point(0.018, a), point(0.249, a - 0.107), point(0.249, a + 0.107), pale)
        }
        k.sign(0, -0.488, 0.026, 0.704, 0.081, 'BRAHMA KUMARIS', 'transparent', pale, 0, {
          height: 0.86,
          border: false,
          pixelsPerMetre: 512,
        })
      })
  })
}

// Surround the two existing panes without putting a second reflective
// layer over the stock. The fluted jambs return to the next shop at each end.
function shopfront(k: Kit, w: number) {
  const mid = w / 2
  panel(k, mid, 1.713, 0.012, w, 3.426, shade)
  k.box(w * 0.411, 0.304, 0.092, w * 0.822, 0.603, 0.157, yellow)
  for (const [a, b] of [
    [0.068, 0.198],
    [0.28, 0.716],
  ]) {
    const x = (w * (a + b)) / 2,
      width = w * (b - a)
    k.box(x, 0.109, 0.188, width, 0.114, 0.093, '#ceb171')
    bevel(k, x, 0.334, 0.221, width - 0.076, 0.309, 0.032, 0.042, highlight)
    panel(k, x, 0.334, 0.181, width - 0.14, 0.245, yellow)
    k.box(x, 2.676, 0.179, width, 0.064, 0.134, shade)
    k.box(x, a < 0.1 ? 0.564 : 0.612, 0.19, width, 0.074, 0.153, yellow)
  }
  for (const [a, b] of [
    [0, 0.068],
    [0.198, 0.28],
    [0.716, 0.822],
    [0.938, 1],
  ]) {
    const width = (b - a) * w,
      x = ((a + b) * w) / 2
    k.box(x, 1.696, 0.132, width, 3.371, 0.239, yellow)
    k.box(x, 0.258, 0.16, width, 0.499, 0.232, yellow)
    for (const y of [0.131, 0.505, 2.723])
      k.box(x, y, 0.169, width + 0.018, 0.055, 0.261, y < 0.2 ? shade : highlight)
    if (a === 0 || b === 1) {
      for (let i = -2; i <= 2; i++) {
        const u = x + i * 0.068
        for (const [y, h] of [
          [1.64, 2.016],
          [3.057, 0.42],
        ]) {
          panel(k, u, y, 0.257, 0.029, h, shade)
          panel(k, u + 0.018, y, 0.26, 0.012, h, highlight)
        }
      }
    } else {
      for (const [y, h] of [
        [1.612, 1.962],
        [0.309, 0.247],
      ]) {
        bevel(k, x, y, 0.303, width - 0.155, h, 0.039, 0.022, highlight)
        panel(k, x, y, 0.284, width - 0.233, h - 0.078, yellow)
      }
    }
  }

  // The narrow roller above the sign has stays and a pair of hanging chains.
  k.box(mid, 3.056, 0.144, w * 0.871, 0.628, 0.216, yellow)
  bevel(k, mid, 3.058, 0.309, w * 0.846, 0.503, 0.038, 0.04, highlight)
  panel(k, mid, 3.058, 0.272, w * 0.846 - 0.076, 0.431, '#f2d78f')
  // The name runs together. Only the first five letters are bold.
  for (const [word, offset, width, weight] of [
    ['INNER', -0.739, 1.377, 700],
    ['SPACE', 0.672, 1.471, 400],
  ] as const)
    k.sign(mid + offset, 3.051, 0.281, width, 0.426, word, 'transparent', '#c31821', 0, {
      font: 'Arial,sans-serif',
      height: 0.985,
      weight,
      tracking: 0.019,
      border: false,
      raised: true,
      pixelsPerMetre: 382,
    })
  for (const y of [2.783, 3.351]) k.box(mid, y, 0.207, w, 0.054, 0.201, yellow)
  // Blue-grey flashing returns behind the closed roller at both ends.
  k.box(mid, 3.548, 0.194, w, 0.196, 0.079, 'metal:#9eafc7')
  k.box(mid, 3.411, 0.264, w, 0.043, 0.106, 'metal:#79899c')
  k.box(mid, 3.539, 0.237, w * 0.65, 0.165, 0.195, yellow)
  k.box(mid, 3.64, 0.243, w * 0.666, 0.043, 0.286, lead)
  for (const s of [-1, 1]) {
    const x = mid + s * w * 0.296
    k.box(x, 2.741, 0.326, 0.023, 1.53, 0.025, shade)
    k.box(x - s * 0.252, 3.507, 0.349, 0.529, 0.026, 0.033, highlight)
    for (const dx of [0.025, 0.061])
      k.rod(x + s * 0.192, 3.57, 0.335, x + s * (0.171 + dx), 2.381, 0.371, 0.007, shade, 8)
  }
  display(k, w)
  entrance(k, w)
  blade(k, 0.664)
}

export function innerSpace(k: Kit, w: number) {
  upper(k, w)
  shopfront(k, w)
}
