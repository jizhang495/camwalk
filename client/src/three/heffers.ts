import { Mesh, MeshStandardMaterial, PlaneGeometry } from 'three'
import { masonry, opening, panel, sash, sheet, stroke, type Opening } from './blocks/botolphMasonry'
import { book, bookcase, plate } from './blocks/pressDisplay'
import { bindings, BookPrints } from './blocks/pressPrints'
import { buildingLevel, wallFooting } from './foundations'
import { heffersEntry, heffersRow, heffersWidth as width, heffersYaw } from './heffersPlan'
import { paintedSheet, type Kit } from './kit'
import { foliage, leafyShrub } from './plants'

const cobalt = 'enamel:#174eac'
const bars = 'enamel:#282628'
const edge = 'metal:#494648'
const pale = '#ede9e0'
const ink = '#272428'
const crown = 3.95
const lintel = 2.84
const divide = width / 2
const ends = [0.47, width - 1.03]
const { left, right, depth } = heffersEntry

// Lightly gauged flat arches above the twelve sash boxes. The warm brick
// dressings are distinct from the darker brickwork on either side of the pipe.
function head(k: Kit, o: Opening) {
  const { x, head: y, w } = o
  const l = w / 2
  const h = y + 0.323
  sheet(
    k,
    [x - l, y, 0.012],
    [x + l, y, 0.012],
    [x + l + 0.147, h, 0.012],
    [x - l - 0.147, h, 0.012],
    '#e68252',
    0.95,
    1
  )
  for (let i = -6; i <= 6; i++)
    stroke(k, x + (i * l) / 7, y, x + (i * (l + 0.147)) / 7, h, 0.017, 0.013, '#e6b494')
  k.box(x, y + 0.017, -0.024, w, 0.037, 0.105, '#a0583d')
  panel(k, x, h, 0.015, w + 0.302, 0.016, '#c49173')
}

// In both surveys the north wing has scattered pale headers and warm
// orange stretchers. Follow the shared 13 courses/m Flemish bond and
// use its wall-space UVs so that each repair keeps its own surface grain.
function mottling(k: Kit, holes: Opening[]) {
  for (let row = 58; row < 132; row++) {
    const y = (row + 0.5) / 13
    if (y > 7.2 && y < 7.46) continue
    for (let pair = -11; pair < 11; pair++) {
      const id = Math.imul((row * 31 + pair) ^ (pair * 71), 0x9e3779b1) >>> 0
      if (id % 13) continue
      const short = (id & 1) === 0
      const x = (pair + (short ? 5 / 6 : 1 / 3) - ((row + 1) % 2) / 2) / 3
      if (holes.some((o) => Math.abs(x - o.x) < 0.833 && y > o.sill - 0.1 && y < o.head + 0.38)) continue
      const face = short ? 'mixedStock:#f7ffff:#c2b7ad:0.76' : 'mixedStock:#ffa075:#ad8a78:0.86'
      panel(k, x, y, 0.005, short ? 0.095 : 0.203, 0.06, face, 1.18, 1.46)
    }
  }
}

function rooms(k: Kit, h: number) {
  const dark = ['mixedStock:#e6c8cd:#b5a397:0.94', 'mixedStock:#d5bfc4:#a59489:0.77']
  const glass = ['#7d858d', '#635c57', '#869398', '#65737b', '#434b53', '#5f6977']
  for (const wing of [0, 1]) {
    k.at(divide * (wing + 0.5), 0, 0, 0, () => {
      const holes: Opening[] = []
      for (const x of [-2.43, -0.065, 2.31]) {
        holes.push(opening(x, 1.22, 4.39, 6.656, 0.163), opening(x, 1.23, 8.08, h - 0.704, 0.158))
      }
      masonry(k, divide, crown, h, dark[wing], holes, '#85756a')
      if (wing === 0) mottling(k, holes)
      for (const [i, o] of holes.entries()) {
        head(k, o)
        sash(k, o, glass[(i * 5 + wing * 3) % glass.length], false, i === 2 && wing === 0 ? 0.38 : 0)
        for (const side of [-1, 1])
          k.box(
            o.x + side * (o.w / 2 - 0.027),
            (o.sill + o.head) / 2,
            -0.064,
            0.052,
            o.head - o.sill,
            0.09,
            pale
          )
        k.box(o.x, o.head - 0.036, -0.052, o.w, 0.068, 0.119, pale)
        // Top lip of the cill, with a narrow fillet across the outer sash.
        k.box(o.x, o.sill - 0.005, 0.087, o.w + 0.128, 0.027, 0.178, '#e5dfd2')
        k.box(o.x, o.head - 0.093, -0.018, o.w + 0.024, 0.035, 0.088, '#d0c9ba')
        if (i === 2 || (wing === 1 && i === 4))
          panel(
            k,
            o.x - 0.384,
            (o.sill + o.head) / 2,
            -o.depth + 0.013,
            0.281,
            o.head - o.sill - 0.113,
            '#c9b897',
            0.86,
            0.51
          )
      }
    })
  }
  for (const [y, w, z, material] of [
    [7.268, 0.071, 0.067, '#db845b'],
    [7.342, 0.078, 0.102, '#b36b48'],
    [h - 0.241, 0.124, 0.145, '#d5c7b2'],
    [h - 0.134, 0.114, 0.195, pale],
    [h - 0.052, 0.084, 0.235, edge],
  ] as const)
    k.box(divide, y, z / 2 - 0.049, width, w, z + 0.098, material)
  panel(k, divide - 0.045, (crown + h) / 2, 0.011, 0.239, h - crown, 'brick:#ffcfad:#b18d77:0.76')
  for (const x of [0.098, divide + 0.069]) {
    const lo = x < 1 ? 0 : crown
    k.cyl(x, (h + lo) / 2, 0.124, 0.055, 0.055, h - lo, edge, 8)
    for (let y = h - 0.28; y > lo; y -= 2.11) k.cyl(x, y, 0.124, 0.072, 0.072, 0.087, edge, 8)
  }
  // The pale collars and the short offset into the eaves distinguish
  // the centre stack from the much darker pipe at the party wall.
  for (const y of [4.396, 5.581, 7.942, 9.317])
    k.box(divide + 0.069, y, 0.068, 0.225, 0.092, 0.149, 'metal:#a7a49c')
  k.cyl(divide + 0.069, h - 0.213, 0.13, 0.159, 0.065, 0.232, edge, 10)
  k.box(divide - 0.46, 6.649, 0.061, 0.404, 0.27, 0.123, '#a99f8e')
}

// The blue projecting sign is lettered on both faces. Keep the four
// short lines with the name on one print so the spacing survives at zoom.
function blade(k: Kit) {
  const x = divide - 0.413
  k.box(x, 5.15, 0.491, 0.109, 1.187, 0.933, 'enamel:#173d8b')
  k.box(x, 5.801, 0.539, 0.168, 0.127, 1.096, cobalt)
  k.box(x, 5.733, 0.556, 0.141, 0.017, 0.874, '!#e3f0f1')
  const { map, onBeforeRender } = paintedSheet(320, 400, (ctx) => {
    ctx.fillStyle = pale
    ctx.font = '92px "Times New Roman", serif'
    ctx.fillText('heffers:', 24, 137, 269)
    ctx.font = '57px "Times New Roman", serif'
    const lines = ['books.', 'music.', 'games.', 'gifts.']
    for (const [i, line] of lines.entries()) ctx.fillText(line, 26, 195 + 54 * i)
  })
  const material = new MeshStandardMaterial({ map, alphaTest: 0.43, roughness: 0.53 })
  material.onBeforeRender = onBeforeRender
  const geometry = new PlaneGeometry(0.926, 1.165)
  for (const s of [-1, 1]) {
    const mesh = new Mesh(geometry, material)
    mesh.position.set(x + s * 0.06, 5.15, 0.492)
    mesh.rotation.y = (s * Math.PI) / 2
    k.mountSign(mesh)
  }
}

function fascia(k: Kit) {
  const end = ends[1] + 0.043
  const y = (crown + lintel) / 2
  const start = ends[0] - 0.056
  const mid = (end + start) / 2
  const w = end - start
  k.box(mid, y, 0.046, w, crown - lintel, 0.462, cobalt)
  for (const t of [crown - 0.017, lintel + 0.019]) k.box(mid, t, 0.16, w, 0.046, 0.257, edge)
  for (let i = 1; i < 9; i++) panel(k, start + (i * w) / 9, y, 0.28, 0.012, crown - lintel - 0.07, '#123875')
  // May 2026. The silver letters now sit directly over the doorway.
  const centre = (left + right) / 2
  const type = {
    font: '"Times New Roman",serif',
    weight: 400,
    raised: true,
    border: false,
    pixelsPerMetre: 391,
  }
  k.sign(centre, 3.519, 0.324, 2.489, 0.716, 'heffers:', 'transparent', '#c7cbd2', 0, {
    ...type,
    height: 1.17,
    tracking: -0.045,
  })
  k.sign(centre, 3.074, 0.313, 2.42, 0.236, 'A Blackwell’s Bookshop', 'transparent', '#d9dcd8', 0, {
    ...type,
    height: 0.998,
  })
  blade(k)
  const bronze = 'metal:#8c6041'
  k.box(0.424, 4.905, 0.176, 0.155, 0.175, 0.407, bronze)
  k.cyl(0.424, 5.015, 0.356, 0.165, 0.058, 0.237, bronze, 12)
  k.cyl(0.424, 5.927, 0.356, 0.144, 0.144, 1.622, '#ede9dc', 12)
  for (const t of [5.124, 6.736]) k.cyl(0.424, t, 0.356, 0.17, 0.17, 0.093, bronze, 12)
}

// Some of the brighter jackets sit face-out among the spines at eye level.
function featured(k: Kit, prints: BookPrints, x: number, y: number, z: number, id: number) {
  const paper = ['#ffdd88', '#e8d4ad', '#c8d8e2', '#db9866'][id % 4]
  panel(k, x, y + 0.141, z, 0.226, 0.282, paper)
  prints.panel(x, y + 0.022, z + 0.006, 0.174, 0.239, id % bindings.length)
}

function lobby(k: Kit, base: number, prints: BookPrints) {
  const x = (left + right) / 2
  const w = right - left
  const z = -depth
  // Close the backs of the glazed cases and extend the floor under them.
  // The middle aisle continues behind the glass between two narrow returns.
  const back = depth + 1.66
  k.box(x, (base - 0.002) / 2, -back / 2, w, -base + 0.014, back, 'honedStone:#625f55')
  panel(k, x, 1.401, -back, w, 2.802, '#282320')
  k.box(x, 2.827, -back / 2, w, 0.072, back, '#393333')
  k.box(x, 2.186, z - 0.422, w, 0.094, 0.568, '#524734')
  bookcase(k, opening(x, 1.893, 0.021, 2.139, back - 0.046), 9, 5)
  for (const y of [1.096, 1.819]) k.box(x, y, -back + 0.124, 1.81, 0.028, 0.038, '!#cdb184')
  for (let i = 0; i < 5; i++)
    featured(k, prints, x + (i - 2) * 0.336, 0.404 + (i % 3) * 0.362, -back + 0.093, 6 + i * 7)
  // Keep the core open above the display table. The two flanking
  // bookcases continue behind it along the walls of the aisle.
  k.box(x + 0.126, 0.312, z - 1.182, 1.148, 0.62, 0.58, '#95623f')
  k.box(x + 0.126, 0.654, z - 1.182, 1.237, 0.064, 0.631, '#d3a273')
  for (let i = 0; i < 4; i++) book(k, prints, x - 0.286 + i * 0.261, 0.687, z - 0.933, 0.201, 0.305, 7 * i + 3)
  for (const s of [-1, 1]) {
    const u = x + s * (w / 2 + 0.056)
    k.box(u, lintel / 2, -back / 2 + 0.021, 0.112, lintel, back + 0.116, bars)
    k.box(u + s * 0.084, lintel / 2, 0.037, 0.275, lintel, 0.142, cobalt)
    k.box(x + s * 0.995, 1.14, z - 0.194, 0.088, 2.28, 0.426, edge)
    bookcase(k, opening(x + s * 1.785, 1.55, 0, 2.26, depth + 0.47), 2 + s, 5)
    // In the 2026 oblique view the stock returns all the way out to
    // the blue pier. Keep that narrow case flush to the lobby wall.
    k.at(x + s * (w / 2 - 0.027), 0, z / 2, (-s * Math.PI) / 2, () => {
      bookcase(k, opening(0, depth - 0.076, 0.042, 2.255, 0.014), 8 + s, 5)
      k.box(0, 2.173, 0.003, depth - 0.13, 0.032, 0.027, '!#ffdd9c')
    })
    for (let j = 0; j < 5; j++) {
      const y = 0.381 + j * 0.362
      const v = x + s * 1.785
      k.box(v, y - 0.026, z - 0.398, 1.502, 0.047, 0.133, '#bc885c')
      featured(k, prints, v + s * (((3 * j + 2) % 5) - 2) * 0.22, y, z - 0.392, 11 + j * 5 + s)
      if (j % 2 === 1) book(k, prints, v + s * 0.541, y, z - 0.348, 0.207, 0.281, 8 + j + s)
    }
    k.at(x + s * 0.973, 0, z - 1.01, (-s * Math.PI) / 2, () =>
      bookcase(k, opening(0, 1.284, 0.065, 2.18, 0.028), 5 + s, 4)
    )
    k.box(x + s * 1.794, 2.112, z - 0.243, 1.306, 0.041, 0.045, '!#ffdfa8')
    k.box(x + s * 1.783, 1.12, z - 0.034, 1.55, 2.24, 0.016, plate)
    k.box(x + s * 0.477, 1.12, z - 0.01, 0.938, 2.24, 0.012, plate)
    k.box(x + s * 0.477, 0.078, z + 0.026, 0.913, 0.116, 0.026, edge)
    for (const t of [0.023, 0.96]) k.box(x + s * t, 1.132, z + 0.008, 0.051, 2.236, 0.073, bars)
    k.cyl(x + s * 0.158, 1.18, z + 0.117, 0.022, 0.022, 0.814, 'metal:#c5a670', 8)
    for (const y of [0.826, 1.526]) k.box(x + s * 0.158, y, z + 0.069, 0.044, 0.045, 0.116, 'metal:#b89865')
  }
  k.box(x, 2.531, z - 0.001, w, 0.584, 0.16, 'enamel:#1c2f49')
  for (const t of [-1, 0, 1]) k.box(x + t * 1.592, 2.778, -0.446, 0.098, 0.025, 0.079, '!#f8ecca')
  for (let i = 1; i < 8; i++) k.box(left + (i * w) / 8, 0.007, z / 2, 0.012, 0.004, depth, '#47433e')
}

// The May windows have low stepped stands, a few featured covers on
// easels and potted foliage. The current titles change with each display.
function pot(k: Kit, x: number, height: number, seed: number) {
  const z = -0.818
  k.cyl(x, 0.339, z, 0.191, 0.129, 0.374, '#716354', 10)
  k.cyl(x, 0.521, z, 0.205, 0.203, 0.046, '#837264', 10)
  k.rod(x, 0.519, z, x + 0.043, height - 0.203, z, 0.022, '#58402a')
  const green = foliage(seed === 3 ? '#b7d88b' : '#8bbb73')
  for (const s of [-1, 1]) {
    const y = height - (s === 1 ? 0.591 : 1.031)
    k.rod(x, y - 0.18, z, x + s * 0.101, y + 0.111, z, 0.016, '#665137')
    leafyShrub(k, [x + s * 0.135, y, z], 0.813, 0.726, green, { seed: seed + s, size: 0.285, cards: 33 })
  }
}

function easel(k: Kit, prints: BookPrints, x: number, i: number) {
  const oak = '#b68a53'
  for (const s of [-1, 1]) k.rod(x + s * 0.394, 0.154, -0.623, x + s * 0.123, 1.905, -0.824, 0.034, oak)
  k.box(x, 1.041, -0.694, 0.791, 0.054, 0.171, oak)
  k.box(x, 1.45, -0.74, 0.646, 0.771, 0.057, '#dec196')
  prints.panel(x, 1.137, -0.704, 0.494, 0.64, i)
}

function display(k: Kit, base: number, prints: BookPrints) {
  let bay = 0
  for (const [a, b, count] of [
    [ends[0], left - 0.056, 2],
    [right + 0.056, ends[1], 3],
  ]) {
    const w = (b - a) / count
    const mid = (a + b) / 2
    k.box(mid, (base + 0.153) / 2, -0.631, b - a, 0.153 - base, 1.398, ink)
    for (const side of [a, b]) k.box(side, 1.421, -0.591, 0.083, lintel, 1.39, bars)
    panel(k, mid, 1.451, -1.303, b - a, 2.789, a < left ? '#efeada' : '#e3cfab', 0.781, 1.214)
    k.box(mid, lintel - 0.049, -0.635, b - a, 0.094, 1.375, '#d8caae')
    for (let i = 0; i < count; i++, bay++) {
      const l = a + i * w
      const x = l + w / 2
      if (i) k.box(l, 1.41, 0.038, 0.073, 2.82, 0.121, bars)
      panel(k, x, 1.483, 0.036, w - 0.034, 2.681, plate)
      // Different stock heights on each side of the aisle leave the
      // easels visible behind the books, through a single sheet of glass.
      const n = Math.floor((w - 0.153) / 0.224)
      const spacing = (w - 0.246) / n
      for (let row = 0; row < 2; row++) {
        const z = -0.117 - 0.273 * row
        const y = row ? 0.486 + (bay % 3) * 0.095 : 0.157
        if (row) k.box(x, (y + 0.153) / 2, z - 0.093, w - 0.163, y - 0.153, 0.303, '#84704f')
        for (let j = 0; j < n; j++) {
          const u = x + (j - (n - 1) / 2) * spacing
          const index = bay * 31 + 13 * j + row * 5
          if ((index + row) % 8 === 2) {
            for (let t = 0; t < 4; t++)
              k.box(
                u,
                y + 0.021 + t * 0.042,
                z - 0.056,
                spacing * 0.904,
                0.041,
                0.135,
                bindings[(index + t) % bindings.length]
              )
          } else {
            const h = 0.239 + 0.027 * (index % 4) + 0.046 * row
            if (index % 3 === 1) featured(k, prints, u, y, z, index)
            else book(k, prints, u, y, z, spacing * 0.923, h, index)
          }
        }
      }
      if (bay === 0 || bay === 2 || bay === 4)
        pot(k, x + (bay === 2 ? -0.399 : -0.203), bay === 2 ? 1.867 : 2.026, bay + 1)
      if (bay === 3 || bay === 4) {
        const u = x + (bay === 3 ? 0.324 : 0.526)
        k.box(u, 0.491, -0.762, 0.636, 0.677, 0.318, '#c99c63')
        for (const s of [-1, 1]) book(k, prints, u + s * 0.145, 0.831, -0.644, 0.262, 0.369, 11 + bay + 2 * s)
      }
      if (bay === 2 || bay === 1) easel(k, prints, x + (bay === 2 ? 0.359 : -0.091), bay === 2 ? 5 : 0)
      k.box(x, lintel - 0.103, -0.805, w - 0.328, 0.023, 0.095, '!#ffe6b2')
      k.box(x, lintel - 0.143, -0.349, 0.045, 0.116, 0.042, edge)
      k.box(x, lintel - 0.223, -0.349, 0.179, 0.128, 0.213, '#796e57', 0.55)
      k.box(x, lintel - 0.281, -0.255, 0.145, 0.102, 0.019, '!#ffedbf', 0.55)
    }
  }
}

export function paintHeffers(k: Kit, h: number) {
  const [a, b] = heffersRow
  const base = k.scope === 'building' ? 0 : wallFooting(a, b, buildingLevel('w1288648577'), -0.16)
  k.at(a[0], 0, a[1], heffersYaw, () => {
    rooms(k, h)
    for (const [l, r] of [
      [0, ends[0]],
      [ends[1], width],
    ])
      k.box((l + r) / 2, (crown + base) / 2, -0.341, r - l, crown - base, 0.682, 'brick:#858ca1:#675c5a:0.77')
    fascia(k)
    const prints = new BookPrints()
    lobby(k, base, prints)
    display(k, base, prints)
    prints.hang(k)
  })
}
