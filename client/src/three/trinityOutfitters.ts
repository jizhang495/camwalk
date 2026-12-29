import type { Kit } from './kit'

const steel = 'metal:#787876'
const chalk = '#eee9dc'
const oak = 'weatheredOak:#a5764c'
const graphite = '#292a2d'

// Nos 36 and 37 follow the measured Trinity Street window stations. The
// return at No 37 stays inside the angled party wall with No 38.
function room(k: Kit, left: number, right: number, running: boolean) {
  const x = (left + right) / 2
  const span = right - left
  const wall = running ? '#e4e3df' : '#eee6d7'
  k.box(x, 1.69, -9.21, span, 3.38, 0.12, wall)
  k.box(x, 3.389, -4.46, span, 0.108, 9.52, chalk)
  k.box(x, 0.025, -4.59, span, 0.15, 9.18, running ? '#858180' : oak)
  for (const edge of [left, right]) {
    k.box(edge, 1.677, -4.54, 0.104, 3.35, 9.24, wall)
    k.box(edge, 0.183, -4.54, 0.137, 0.171, 9.18, running ? graphite : oak)
  }
  // The doorway is off-centre. Leave a clear route back along the right.
  k.box(right - (running ? 0.669 : 1.04), 0.11, -0.654, running ? 1.19 : 1.56, 0.018, 1.231, 'grate:#423e38')
  for (const offset of [-1, 1]) {
    const u = x + offset * span * 0.274
    if (!running) k.box(u, 3.292, -4.55, 0.055, 0.097, 8.55, steel)
    for (let j = 0; j < 5; j++) {
      const z = -0.88 - j * 1.796
      if (running) {
        k.box(u, 3.32, z, 0.631, 0.042, 0.631, '#b8b5ad')
        k.box(u, 3.295, z, 0.593, 0.016, 0.59, 'light:#fff4d8')
      } else {
        k.cyl(u, 3.166, z, 0.074, 0.09, 0.172, graphite, 8)
        k.cyl(u, 3.079, z, 0.061, 0.074, 0.019, 'light:#ffe2ae', 8)
      }
    }
  }
}

function counter(k: Kit, finish: string) {
  k.box(0, 0.557, 0, 1.933, 0.914, 0.595, finish)
  k.box(0, 0.166, 0, 1.978, 0.131, 0.621, graphite)
  k.box(0, 1.041, 0, 2.014, 0.069, 0.672, chalk)
  k.box(0.544, 1.191, 0, 0.057, 0.227, 0.054, steel)
  k.box(0.544, 1.384, 0, 0.449, 0.29, 0.049, graphite, 0.201)
  k.box(0.208, 1.124, 0.151, 0.102, 0.075, 0.186, graphite, 0.245)
}

const fabrics = ['#33547a', '#ae5830', '#c3ac75', '#405b56', '#686154', '#313442', '#8b3437']

// Coats hang edge-on along a rail with yokes and loose sleeves. The two
// rails visible through the arch are moved back into the room.
function jackets(k: Kit, n: number, row: number) {
  const span = n * 0.162
  k.box(0, 0, 0, span, 0.027, 0.027, steel)
  for (let i = 0; i < n; i++) {
    const u = (i - (n - 1) / 2) * 0.162
    const fabric = fabrics[(i + row * 3) % fabrics.length]
    const h = 0.728 + ((i + row) % 3) * 0.052
    k.box(u, -0.056, 0, 0.015, 0.115, 0.015, steel)
    k.box(u, -0.119, 0, 0.109, 0.082, 0.218, fabric)
    k.box(u, -0.133 - h / 2, 0, 0.124, h, 0.407, fabric)
    for (const side of [-1, 1])
      k.box(u, -0.163 - h * 0.4, side * 0.219, 0.118, h * 0.81, 0.117, fabric, -side * 0.131)
  }
}

function doubleRail(k: Kit, n: number) {
  const width = n * 0.162
  for (const side of [-1, 1]) k.box((side * width) / 2, 1.366, 0, 0.036, 2.532, 0.04, steel)
  k.box(0, 0.257, 0, width + 0.08, 0.21, 0.652, oak)
  k.box(0, 2.622, 0, width + 0.08, 0.04, 0.652, oak)
  for (const i of [0, 1]) k.at(0, 1.401 + i * 1.089, 0, 0, () => jackets(k, n, i))
}

function rohan(k: Kit) {
  room(k, 0.279, 6.745, false)
  // A short suspended rail in the window beside the two hatted forms.
  k.at(1.073, 1.971, -0.133, 0, () => jackets(k, 8, 0))
  for (const x of [0.43, 1.714]) k.box(x, 2.243, -0.133, 0.019, 0.555, 0.019, steel)
  k.box(1.073, 2.526, 0.012, 1.309, 0.041, 0.372, '#56534c')
  for (const z of [-2.698, -5.792]) k.at(0.69, 0, z, Math.PI / 2, () => doubleRail(k, 16))
  k.at(2.005, 0, -8.8, 0, () => doubleRail(k, 17))
  k.at(5.16, 0, -7.22, 0, () => counter(k, oak))
  // Island of folded knitwear, doubling up the stock on the shelf below.
  for (const side of [-1, 1]) {
    for (const z of [-3.005, -4.722]) k.box(3.018 + side * 0.469, 0.554, z, 0.067, 0.908, 0.067, steel)
  }
  for (const y of [0.312, 0.986]) {
    k.box(3.018, y, -3.866, 1.108, 0.062, 1.942, oak)
    for (let i = 0; i < 6; i++) {
      const x = 2.793 + (i % 2) * 0.45
      const z = -3.26 - Math.floor(i / 2) * 0.592
      for (let j = 0; j < 3 + (i % 3); j++)
        k.box(
          x,
          y + 0.061 + j * 0.061,
          z,
          0.369,
          0.06,
          0.429,
          fabrics[(i + Math.floor(j / 3)) % fabrics.length],
          0,
          (i - j) * 0.018
        )
    }
  }
  k.at(6.332, 0, -3.99, -Math.PI / 2, () => doubleRail(k, 14))
}

// Side profiles read down the slatwall through No 36's narrow doorway.
function shoes(k: Kit, n: number) {
  const width = n * 0.36
  const colours = ['#d3562e', '#ebbc3b', '#3770ae', '#7c9949', '#293443', '#54a7aa', '#d5cdbb']
  k.box(0, 1.393, 0, width + 0.106, 2.586, 0.058, graphite)
  k.box(0, 2.657, 0.038, width + 0.096, 0.047, 0.092, '#ed742e')
  k.box(0, 0.364, 0.111, width + 0.094, 0.528, 0.291, '#3a3a3a')
  for (let j = 0; j < 7; j++) {
    const y = 0.651 + j * 0.268
    k.box(0, y, 0.137, width, 0.026, 0.222, '#b7b3ae')
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * 0.36
      const tint = colours[(i + j * 3 + (i % 3) * j) % colours.length]
      k.box(x, y + 0.035, 0.151, 0.285, 0.044, 0.106, i % 3 ? chalk : '#cba550')
      k.box(x - 0.054, y + 0.098, 0.151, 0.152, 0.092, 0.102, tint)
      k.box(x + 0.061, y + 0.085, 0.15, 0.143, 0.049, 0.102, tint, 0, 0, -0.191)
      k.box(x - 0.011, y + 0.109, 0.206, 0.022, 0.068, 0.005, chalk, 0, 0, -0.58)
    }
  }
}

function upAndRunning(k: Kit) {
  room(k, 6.879, 11.51, true)
  k.at(6.967, 0, -3.109, Math.PI / 2, () => shoes(k, 11))
  k.at(8.236, 0, -9.112, 0, () => shoes(k, 6))
  k.at(10.172, 0, -7.731, 0, () => counter(k, graphite))
  // Fitting bench alongside the trainer wall.
  k.box(8.736, 0.531, -3.828, 0.636, 0.159, 1.979, '#c3582e')
  for (const z of [-3.032, -4.624]) k.box(8.736, 0.278, z, 0.554, 0.356, 0.124, graphite)
  // Cambridge offers treadmill gait analysis. The position is estimated.
  k.at(10.789, 0, -4.679, 0, () => {
    k.box(0, 0.22, 0, 0.865, 0.236, 1.992, graphite)
    k.box(0, 0.342, 0, 0.623, 0.013, 1.789, '#515356')
    for (const s of [-1, 1]) {
      k.box(s * 0.395, 0.821, -0.722, 0.068, 1.15, 0.093, steel, -0.123)
      k.box(s * 0.395, 1.251, -0.49, 0.064, 0.065, 0.613, graphite)
    }
    k.box(0, 1.405, -0.778, 0.916, 0.349, 0.111, graphite, -0.512)
    k.box(0, 1.415, -0.709, 0.462, 0.242, 0.016, '#484f57', -0.512)
  })
}

export function outfitters(k: Kit) {
  rohan(k)
  upAndRunning(k)
}
