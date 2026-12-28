import { BufferGeometry, Float32BufferAttribute, Mesh, MeshStandardMaterial } from 'three'
import { paintedSheet, type Kit } from '../kit'

// No. 96, 30 May 2017. The shop name nearly fills the green panel. Below
// the blue line are eleven red-edged cards, each with a different product.
// Draw the groups afresh, without reproducing individual branded packs.
const width = 1152,
  height = 384

function print(c: CanvasRenderingContext2D) {
  const paper = '#f3f1e9',
    ink = '#283348',
    red = '#b7303e',
    blue = '#244f98'
  const box = (x: number, y: number, w: number, h: number, colour: string) => {
    c.fillStyle = colour
    c.fillRect(x, y, w, h)
  }
  const oval = (x: number, y: number, w: number, h: number, colour: string) => {
    c.fillStyle = colour
    c.beginPath()
    c.ellipse(x, y, w, h, 0, 0, 2 * Math.PI)
    c.fill()
  }
  c.textAlign = 'center'
  c.textBaseline = 'alphabetic'
  const line = (text: string, x: number, y: number, w: number, size: number, colour = paper, weight = 700) => {
    c.font = `${weight} ${size}px Arial,sans-serif`
    c.fillStyle = colour
    c.save()
    c.translate(x, y)
    c.scale(w / c.measureText(text).width, 1)
    c.fillText(text, 0, 0)
    c.restore()
  }
  box(0, 0, width, height, paper)
  box(0, 0, width, 129, '#35622b')
  line('96', 26, 22, 30, 19)
  line('INTERNATIONAL FOOD STORE', 579, 121, 1124, 127, '#152415')
  line('INTERNATIONAL FOOD STORE', 576, 118, 1124, 127)
  box(0, 131, width, 35, '#214da0')
  line('OFF - LICENCE', 175, 161, 326, 35, paper, 400)
  line('EUROPEAN PRODUCTS', 593, 161, 480, 35)
  line('01223 307 744', 994, 161, 284, 35, paper, 400)

  const fruits = ['#a12136', '#d36024', '#839038', '#e7c040', '#465b27', '#733348']
  const produce = (x: number, y: number, count: number, radius: number, seed: number) => {
    for (let row = 3; row >= 0; row--)
      for (let i = 0; i < count - row; i++) {
        const u = x + (i + (1 + row - count) / 2) * radius * 1.78,
          v = y - row * radius * 1.46 + 2 * Math.sin(i * 17)
        oval(u, v, radius, radius, fruits[(i + row * 2 + seed) % fruits.length])
        oval(u - radius * 0.3, v - radius * 0.35, radius * 0.3, radius * 0.2, '#f8e697')
      }
  }
  box(0, 167, width, 77, red)
  const step = (width - 12) / 11
  for (let i = 0; i < 11; i++) {
    const x = 6 + step * (i + 0.5)
    box(x - step / 2 + 2, 170, step - 4, 71, paper)
    oval(x, 230, 43, 6, '#c9c2b4')
    if (i === 3) {
      // Two cherries and a red oval pack.
      oval(x - 25, 203, 16, 27, red)
      for (const s of [-1, 1]) {
        c.beginPath()
        c.moveTo(x + 17, 182)
        c.lineTo(x + 17 + s * 11, 213)
        c.strokeStyle = '#446130'
        c.lineWidth = 3
        c.stroke()
        oval(x + 17 + s * 11, 214, 11, 10, '#9b1e31')
        oval(x + 14 + s * 11, 211, 4, 3, '#eba79c')
      }
      continue
    }
    if (i === 4 || i === 8) {
      produce(x, 222, i === 4 ? 6 : 5, i === 4 ? 8 : 10, i)
      continue
    }
    if (i === 7) {
      for (let j = 0; j < 3; j++) {
        oval(x, 187 + j * 17, 40 - j * 4, 10, '#ba7a44')
        for (const u of [-18, 0, 18]) oval(x + u, 184 + j * 17, 3, 5, '#f1d6a0')
      }
      continue
    }
    if (i === 5 || i === 6) {
      // Small cans and preserve jars, staggered in two courses.
      for (let j = 0; j < 7; j++) {
        const u = x + (j < 3 ? j - 1 : j - 4.5) * 22,
          y = j < 3 ? 178 : 204
        box(u - 10, y, 20, 27, fruits[(i + j) % fruits.length])
        box(u - 10, y, 20, 4, '#78654d')
        box(u - 9, y + 6, 18, 15, paper)
        oval(u, y + 13, 7, 6, i === 5 ? '#60763a' : red)
      }
      continue
    }
    const bottles = i < 2 || i === 9
    const count = i === 0 || i === 10 ? 3 : 4
    for (let j = 0; j < count; j++) {
      const u = x + (j + (1 - count) / 2) * (88 / count),
        y = 180 + ((j * 7 + i) % 4) * 4,
        tone = fruits[(i + j * 2) % fruits.length]
      if (bottles) {
        box(u - 4, y - 4, 8, 24, tone)
        box(u - 5, y - 5, 10, 5, ink)
        oval(u, y + 16, 9, 8, tone)
      }
      box(u - 9, y + (bottles ? 16 : 0), 18, 231 - y - (bottles ? 16 : 0), bottles ? '#534231' : tone)
      box(u - 8, 211, 16, 13, '#f5db9e')
      box(u - 7, 214, 14, 4, i % 2 ? ink : red)
      box(u - 7, y + 16, 3, 13, '#ffffff77')
    }
  }

  // Lower window papers, mobile top-up strip and the cast stallriser grilles.
  box(0, 252, 74, 132, '#419d91')
  box(74, 252, 89, 132, blue)
  line('YOUR DATA', 119, 272, 80, 15)
  line('YOUR WAY', 119, 288, 80, 15)
  line('15GB', 114, 309, 56, 18, '#f7dd67')
  // Two small figures on the mobile advertisements.
  for (const [x, y, coat] of [[42, 293, ink], [128, 334, '#61bad5']] as const) {
    oval(x, y + 35, 22, 31, coat)
    box(x - 8, y + 9, 16, 30, paper)
    oval(x, y - 5, 15, 18, '#4b3732')
    oval(x + 1, y, 12, 14, '#cd9276')
  }
  box(0, 365, 163, 18, paper)
  line('Lycamobile', 83, 379, 94, 15, '#265d83')
  for (let i = 0; i < 6; i++) oval(188 + i * 20, 318 - 12 * (i % 3), 6, 26, '#657739')
  produce(243, 348, 8, 10, 1)
  produce(231, 364, 10, 4, 2)
  box(164, 371, 157, 7, blue)
  line('Lycamobile', 430, 287, 180, 34, '#23636b')
  box(542, 252, 132, 43, '#ab9b81')
  for (let i = 0; i < 9; i++) for (const y of [263, 282]) oval(552 + i * 14, y, 5.8, 8.5, '#25262a')
  box(688, 252, 72, 38, blue)
  line('ADT', 724, 281, 61, 28)
  box(772, 252, 62, 50, '#e2b324')
  box(781, 263, 31, 14, ink)
  box(813, 266, 6, 8, ink)
  box(791, 277, 5, 8, ink)
  box(785, 285, 36, 3, ink)
}

// One progressively painted sheet and one draw across sign, windows and door.
export function foodStorePrint(
  k: Kit,
  x: number,
  span: number,
  leftBay: number,
  rightBay: number,
  alarm: number
) {
  const positions: number[] = [],
    uv: number[] = [],
    indices: number[] = []
  const face = (
    u: number,
    y: number,
    z: number,
    w: number,
    h: number,
    a: number,
    b: number,
    r: number,
    t: number
  ) => {
    const i = positions.length / 3
    for (const [dx, dy] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ]) {
      positions.push(u + (dx * w) / 2, y + (dy * h) / 2, z)
      uv.push((dx < 0 ? a : r) / width, 1 - (dy < 0 ? t : b) / height)
    }
    indices.push(i, i + 1, i + 2, i, i + 2, i + 3)
  }
  face(x, 2.875, 0.157, span - 0.05, 1.13, 0, 0, width, 244)
  face(leftBay, 0.93, -0.034, 1.54, 0.64, 0, 252, 321, 384)
  face(leftBay - 0.13, 2.09, -0.034, 0.84, 0.19, 338, 255, 522, 295)
  face(leftBay + 0.61, 2.09, -0.034, 0.233, 0.19, 772, 252, 834, 302)
  face(0.28, 1.814, -0.737, 0.414, 0.091, 338, 255, 522, 295)
  face(alarm, 2.88, 0.154, 0.17, 0.095, 688, 252, 760, 290)
  for (const u of [leftBay, rightBay]) face(u, 0.26, 0.029, 0.49, 0.16, 542, 252, 674, 295)
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('uv', new Float32BufferAttribute(uv, 2))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  const { map, onBeforeRender } = paintedSheet(width, height, print, { anisotropy: 12, metresPerTexel: 0.0047 })
  const material = new MeshStandardMaterial({ map, roughness: 0.58, emissiveMap: map, emissive: 0x45413b })
  material.onBeforeRender = onBeforeRender
  k.mountSign(new Mesh(geometry, material))
}
