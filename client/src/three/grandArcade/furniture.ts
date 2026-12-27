import { Mesh, MeshStandardMaterial, PlaneGeometry } from 'three'
import { bench, directory } from '../arcadePlan'
import { paintedSheet, type Kit } from '../kit'

// The directory has a dark casing, a printed plan and a campaign face.
// https://www.chapmantaylor.com/news/uniqlo-opens-first-cambridge-store-at-grand-arcade
// Draw the ground-floor arm as seen from the doors, with the turn to Lion Yard.
const ink = '#202129',
  paper = '#f6f1e7'
function guide(c: CanvasRenderingContext2D) {
  c.textAlign = 'center'
  c.fillStyle = ink
  c.fillRect(0, 0, 384, 960)
  c.fillStyle = paper
  c.font = '32px Georgia,serif'
  c.fillText('GRAND ARCADE', 192, 55)
  c.font = '15px Arial'
  c.fillText('C A M B R I D G E', 192, 84)
  c.fillRect(0, 114, 384, 663)
  c.fillStyle = ink
  c.font = 'bold 22px Arial'
  c.fillText('GROUND FLOOR', 192, 160)
  c.font = 'bold 16px Arial'
  c.fillText('LION YARD  →', 300, 277)
  c.fillText('ST ANDREW’S STREET', 192, 730)
  c.fillStyle = '#7e9c9c'
  for (let i = 0; i < 6; i++) {
    c.fillRect(160 + 34 * i, 194, 31, 51)
    c.fillRect(231 + 22 * i, 298, 19, 56)
  }
  function unit(x: number, y: number, h: number, name: string) {
    c.fillStyle = h > 50 ? '#37646d' : '#42424a'
    c.fillRect(x, y, 132, h - 3)
    c.fillStyle = paper
    c.fillText(name, x + 66, y + h / 2 + 4, 119)
  }
  unit(21, 194, 163, 'John Lewis')
  const left = [
    'Caffè Nero',
    'Bubbleology',
    'Nobody’s Child',
    'Pandora',
    'KIKO',
    'Rituals',
    'Kuoni',
    'Krispy Kreme',
  ]
  const right = ['Hollister', 'schuh', 'The North Face', 'Miele', 'GANT']
  left.forEach((name, i) => unit(21, 638 - i * 40, 40, name))
  right.forEach((name, i) => unit(231, 518 - i * 40, 40, name))
  unit(231, 558, 120, 'UNIQLO')
  c.fillStyle = '#bc4032'
  c.beginPath()
  c.arc(192, 578, 9, 0, 2 * Math.PI)
  c.fill()
  c.fillText('You are', 192, 608)
  c.fillText('here', 192, 626)
  c.fillStyle = paper
  c.font = 'bold 29px Arial'
  c.fillText('STORE GUIDE', 192, 851)
  c.font = '16px Arial'
  c.fillText('GRANDARCADE.CO.UK', 192, 893)
}

// Original shopping bag print. The reverse needs half the resolution of the guide.
function poster(c: CanvasRenderingContext2D) {
  c.scale(0.5, 0.5)
  c.fillStyle = paper
  c.fillRect(0, 0, 384, 960)
  c.fillStyle = '#e5cba9'
  c.fillRect(0, 0, 384, 778)
  function bag(x: number, y: number, w: number, colour: string, fold: string) {
    c.strokeStyle = ink
    c.lineWidth = 7
    c.beginPath()
    c.ellipse(x + w / 2, y, w / 4, w * 0.47, 0, Math.PI, Math.PI * 2)
    c.stroke()
    c.fillStyle = fold
    c.fillRect(x, y, w, 778 - y)
    c.fillStyle = colour
    c.fillRect(x, y, w * 0.85, 778 - y)
  }
  bag(53, 223, 285, '#663044', '#3b2932')
  bag(-48, 430, 244, '#345556', '#203c3f')
  bag(154, 514, 248, '#ca473c', '#932d28')
  c.textAlign = 'center'
  c.fillStyle = ink
  c.font = '34px Georgia,serif'
  c.fillText('GRAND ARCADE', 192, 860)
  c.font = '17px Arial'
  c.fillText('C A M B R I D G E', 192, 900)
}

function tower(k: Kit) {
  const { width: w, depth: d, height: h } = directory
  const bronze = 'metal:#554a42'
  k.box(0, 0.025, 0, w - 0.044, 0.05, d - 0.044, '#30261f')
  k.box(0, (h + 0.05) / 2, 0, w - 0.012, h - 0.05, d - 0.05, 'enamel:#1d1c22')
  for (const side of [-1, 1]) {
    const { map, onBeforeRender } = side > 0 ? paintedSheet(384, 960, guide) : paintedSheet(192, 480, poster)
    const material = new MeshStandardMaterial({ map, roughness: 0.42, emissiveMap: map, emissive: 0x534c42 })
    material.onBeforeRender = onBeforeRender
    const sheet = new Mesh(new PlaneGeometry(w - 0.044, h - 0.15), material)
    sheet.position.set(0, h / 2 + 0.025, side * (d / 2 - 0.02))
    if (side < 0) sheet.rotation.y = Math.PI
    k.mountSign(sheet)
    const z = side * (d / 2 - 0.014)
    for (const y of [0.075, h - 0.025]) k.box(0, y, z, w - 0.044, 0.05, 0.022, bronze)
    for (const x of [-1, 1]) {
      k.box(x * (w / 2 - 0.011), (h + 0.05) / 2, z, 0.022, h - 0.05, 0.028, 'metal:#29272a')
      for (const y of [0.145, h - 0.095])
        k.cyl(x * (w / 2 - 0.052), y, z, 0.009, 0.009, 0.018, 'metal:#b09979', 8, Math.PI / 2)
    }
    k.sign(
      side * (w / 2 - 0.001),
      h - 0.53,
      0,
      0.95,
      0.14,
      'STORE GUIDE',
      'transparent',
      paper,
      (side * Math.PI) / 2,
      {
        vertical: true,
        font: 'Arial',
        weight: 500,
        height: 0.91,
        tracking: 0.04,
      }
    )
  }
}

// The slats return down both long sides. Position and joinery estimated
// from the low island seen from the bridge in August 2021.
// https://www.geograph.org.uk/photo/6947479
function seat(k: Kit) {
  const { width: w, depth: d, height: h } = bench
  const oak = ['#c99160', '#ba8150', '#d59c64', '#c28b5a', '#d09a66']
  k.box(0, 0.041, 0, w - 0.11, 0.082, d - 0.13, 'metal:#3c3029')
  k.box(0, h / 2 + 0.02, 0, w - 0.056, h - 0.12, d - 0.042, '#653e29')
  const count = 30,
    gap = 0.005,
    pitch = (d + gap) / count
  for (let i = 0; i < count; i++) {
    const z = pitch * (i + 0.5 - count / 2)
    const tint = oak[(i * 3 + Math.floor(i / 5)) % oak.length]
    k.box(0, h - 0.02, z, w, 0.04, pitch - gap, tint)
    for (const side of [-1, 1])
      k.box(side * (w / 2 - 0.014), h / 2 + 0.02, z, 0.028, h - 0.12, pitch - gap, tint)
  }
  for (const side of [-1, 1])
    for (let i = 0; i < 4; i++)
      k.box(0, 0.125 + i * 0.09, side * (d / 2 - 0.012), w - 0.062, 0.086, 0.018, oak[i])
}

export function furniture(k: Kit) {
  k.at(directory.x, 0, -directory.s, 0, () => tower(k))
  k.at(bench.x, 0, -bench.s, 0, () => seat(k))
}
