import { Mesh, MeshStandardMaterial, PlaneGeometry } from 'three'
import { paintedSheet, type Kit } from './kit'
import { panel } from './blocks/botolphMasonry'
import { counter, lining } from './blocks/displayJoinery'

const iron = 'metal:#333539'
const brass = 'metal:#b5925f'
const glass = 'plateGlass:#b4c5cb'
const cream = '#eee4d2'
const sides = [-1, 1]

function frontage(k: Kit, w: number, frame: string, pier: number) {
  k.box(w / 2, 3.502, 0.024, w, 0.992, 0.193, frame)
  k.box(w / 2, 3.015, 0.111, w, 0.08, 0.169, frame)
  k.box(w / 2, -0.078, 0.018, w, 0.375, 0.213, '#5a5350')
  for (const x of [pier / 2, w - pier / 2]) k.box(x, 1.532, 0.03, pier, 3.061, 0.197, frame)
}

function windowBay(k: Kit, a: number, b: number, frame: string, sill: number) {
  const mid = (a + b) / 2
  k.box(mid, sill / 2, 0.022, b - a, sill, 0.202, frame)
  k.box(mid, sill, 0.086, b - a, 0.055, 0.149, frame)
  for (const x of [a, b]) k.box(x, 1.532, 0.043, 0.069, 2.99, 0.151, frame)
  panel(k, mid, (3 + sill) / 2, 0.073, b - a, 3 - sill, glass)
}

function door(k: Kit, a: number, b: number, frame: string, recess: number, transom: number) {
  const x = (a + b) / 2
  const width = b - a
  k.box(x, 0.064, 0.034 - recess / 2, width, 0.13, recess + 0.18, '#827e76')
  k.box(x, 2.978, -recess / 2, width, 0.087, recess + 0.158, frame)
  for (const s of sides) {
    const u = x + (s * width) / 2
    k.at(u, 0, -recess / 2, (-s * Math.PI) / 2, () => {
      panel(k, 0, 1.535, 0, recess + 0.13, 2.88, glass)
      k.box(0, 0.208, 0, recess + 0.131, 0.168, 0.071, frame)
    })
    k.box(u, 1.524, -recess, 0.088, 2.962, 0.084, frame)
  }
  k.at(x, 0, -recess, 0, () => {
    panel(k, 0, 1.535, 0, width, 2.86, glass)
    for (const y of [0.205, transom]) k.box(0, y, 0.009, width, 0.114, 0.075, frame)
    k.box(0, (transom + 0.205) / 2, 0.007, 0.067, transom - 0.205, 0.074, frame)
    for (const u of [-0.131, 0.131]) {
      k.box(u, 1.251, 0.087, 0.028, 0.652, 0.034, brass)
      for (const y of [0.98, 1.52]) k.box(u, y, 0.043, 0.031, 0.033, 0.09, brass)
    }
  })
}

// Knitted pairs hang from individual tabs, with contrasting toes and
// cuffs. A narrow strip of floor between the cases leads to the till.
function socks(k: Kit, columns: number, rows: number, seed: number) {
  const colours = ['#d89428', '#b43a51', '#206b68', '#6781bc', '#ce632e', '#764679']
  for (let j = 0; j < rows; j++) {
    const y = 0.499 + 0.39 * j
    k.box(0, y + 0.173, 0, columns * 0.196, 0.041, 0.063, iron)
    for (let i = 0; i < columns; i++) {
      const x = (i - (columns - 1) / 2) * 0.193
      const id = (i * 5 + j * 2 + seed + ((i * j) % 3)) % 6
      k.box(x, y, 0.064, 0.102, 0.275, 0.052, colours[id])
      k.box(x, y + 0.146, 0.064, 0.122, 0.057, 0.068, cream)
      k.box(x + 0.028, y - 0.126, 0.064, 0.158, 0.08, 0.051, colours[id], 0, 0, 0.236)
      k.box(x + 0.093, y - 0.11, 0.065, 0.046, 0.081, 0.054, colours[(id + 2) % 6], 0, 0, 0.236)
      for (const h of [0.018, 0.076])
        k.box(x, y + h, 0.093, 0.104, 0.022, 0.009, id % 2 ? cream : colours[(id + 2) % 6])
    }
  }
}

// The three cyan outlines hang in front of the stock, with clear centres
// so the pairs on the rails remain visible between and through the letters.
function sockLights(k: Kit, x: number) {
  const { map, onBeforeRender } = paintedSheet(384, 512, (c, scale) => {
    c.textBaseline = 'middle'
    c.textAlign = 'center'
    c.font = '900 133px Arial, sans-serif'
    c.lineJoin = 'round'
    c.shadowBlur = 8 * scale
    c.shadowColor = '#00b9ed'
    for (const y of [91, 255, 419]) {
      c.lineWidth = 9
      c.strokeStyle = '#007eb5'
      c.strokeText('SOCKS', 192, y, 356)
      c.lineWidth = 4
      c.strokeStyle = '#81faff'
      c.strokeText('SOCKS', 192, y, 356)
    }
  })
  const mat = new MeshStandardMaterial({ map, emissiveMap: map, emissive: 0x95f5ff, alphaTest: 0.31 })
  mat.onBeforeRender = onBeforeRender
  const mesh = new Mesh(new PlaneGeometry(0.789, 1.319), mat)
  mesh.position.set(x, 1.706, -0.056)
  k.mountSign(mesh)
}

// The May 2025 shop tour shows the blue three-panel fascia, shallow
// transom and brick plinths. The December 2026 homepage image adds a K
// to the script lettering. Keep the two leaves shut for this display.
// https://retailrevealed.com/exhibitors/socktopus
// https://socktopus.com/cdn/shop/files/cambridgexmas.jpg?v=1796121185
export const socktopusPaint = 'enamel:#8bd0eb'
export function socktopus(k: Kit, w: number) {
  const paint = socktopusPaint
  const lip = 'enamel:#a7e1f4'
  const ink = '#1f2631'
  const half = w / 2
  frontage(k, w, paint, 0.23)
  k.box(half, 3.5, 0.128, 1.536, 0.844, 0.04, '#6bbce2')
  for (const y of [3.075, 3.932]) k.box(half, y, 0.156, w - 0.083, 0.058, 0.088, lip)
  for (const dx of [-1.459, -0.782, 0.782, 1.459]) k.box(half + dx, 3.499, 0.145, 0.043, 0.832, 0.079, paint)
  const script = {
    font: '"Brush Script MT", "URW Chancery L", cursive',
    weight: 900,
    tracking: -0.033,
    border: false,
    raised: true,
  }
  k.sign(half, 3.497, 0.168, 1.37, 0.465, 'socktopus', 'transparent', ink, 0, script)
  k.box(0.158, 3.291, 0.215, 0.155, 0.18, 0.084, '#b83036')
  k.box(0.158, 3.329, 0.26, 0.129, 0.024, 0.01, cream)
  door(k, half - 0.503, half + 0.503, paint, 0.132, 2.648)
  k.box(half, 0.126, 0.108, 1.126, 0.046, 0.162, paint)
  k.at(half, 0.125, 0.048, 0, () => lining(k, w - 0.211, 2.935, 4.99, '#e6e0d7', '#75492e'))
  for (const s of sides) {
    const x = half + (s * (half + 0.273)) / 2
    const width = half - 0.733
    windowBay(k, x - width / 2, x + width / 2, paint, 0.389)
    k.box(x, 0.192, 0.108, width, 0.354, 0.064, 'brick:#994f3f:#b09684:0.74')
    k.box(x, 0.393, 0.146, width + 0.032, 0.063, 0.109, lip)
    k.box(half + s * (half - 0.117), 1.522, 0.166, 0.217, 3.026, 0.122, paint)
    k.box(half + s * (half - 0.167), 1.522, 0.237, 0.029, 2.976, 0.028, lip)
    for (const t of sides) {
      k.box(x + t * 0.161, 0.186, 0.144, 0.077, 0.111, 0.014, iron)
      k.box(x + t * 0.401, 1.544, -0.314, 0.034, 2.84, 0.057, iron)
    }
    k.at(x, 0.143, -0.311, 0, () => socks(k, 4, 6, s + 1))
    k.at(half + s * 1.369, 0.125, -2.546, (-s * Math.PI) / 2, () => socks(k, 7, 5, 3 + s))
    k.box(half + s * 0.817, 2.962, -2.328, 0.051, 0.085, 4.106, iron)
    for (const z of [-0.64, -1.991, -3.338]) {
      k.cyl(half + s * 0.817, 2.867, z, 0.063, 0.067, 0.117, iron, 8)
      k.cyl(half + s * 0.817, 2.805, z, 0.056, 0.056, 0.01, 'light:#fff4df', 8)
    }
    if (s > 0) sockLights(k, x)
    else {
      for (const t of [-1, 0, 1]) {
        const u = x + t * 0.279
        k.box(u, 2.59, -0.096, 0.008, 0.754, 0.008, cream)
        for (let j = 0; j < 5; j++) k.ball(u, 2.252 + j * 0.138, -0.093, 0.016, 0.016, 0.016, 'light:#ffeabd')
      }
      k.sign(x, 2.037, -0.066, 0.851, 0.278, 'socktopus', 'transparent', cream, 0, script)
    }
  }
  // The Cambridge branch describes a punt filled with socks. Keep the
  // short, flat-bottomed display to one side of the centre aisle.
  k.at(half - 0.674, 0.125, -2.095, Math.PI / 2, () => {
    const oak = '#996039'
    k.box(0, 0.294, 0, 1.913, 0.089, 0.552, oak)
    for (const t of sides) {
      k.box(0, 0.459, t * 0.268, 2.018, 0.258, 0.051, oak, t * 0.173)
      k.box(0, 0.601, t * 0.291, 2.043, 0.036, 0.068, '#c08d54')
      k.box(t * 0.927, 0.472, 0, 0.067, 0.305, 0.509, oak, 0, 0, -t * 0.335)
      k.box(t * 0.685, 0.143, 0, 0.102, 0.286, 0.433, iron)
    }
    for (let i = 0; i < 9; i++) {
      const x = (i - 4) * 0.195
      k.box(x, 0.485, 0, 0.173, 0.295, 0.428, '#a27a59')
      for (let j = 0; j < 3; j++) {
        const fabric = ['#e1a24e', '#bc3f4f', '#2a7478', '#545aa1'][(i + j) % 4]
        k.cyl(x, 0.657, (j - 1) * 0.151, 0.065, 0.065, 0.168, fabric, 7, 0, 0, 0.125)
        k.cyl(x, 0.681, (j - 1) * 0.151, 0.068, 0.068, 0.039, cream, 7, 0, 0, 0.125)
      }
    }
  })
  k.at(half, 0.125, -3.921, 0, () => counter(k, 1.322, ink, '#edc687'))
  k.at(half, 0.125, -4.721, 0, () => socks(k, 12, 6, 4))
}
