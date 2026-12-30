import { Mesh, MeshStandardMaterial, PlaneGeometry } from 'three'
import { paintedSheet, type Kit } from './kit'
import { bistro, counter } from './blocks/displayJoinery'
import { sheet, type Point } from './blocks/botolphMasonry'
import { ellipse, panel } from './regional/millPanels'

// 54 Sidney Street at Market Passage. Hugh Venables, Geograph 7393569 and
// 7393572 (25 January 2023), show Real Eating Co. here. Keep the measured
// openings and blade, with estimated lettering for today's Blank Street.
const green = 'enamel:#313c32',
  edge = 'enamel:#485248',
  iron = 'metal:#282928',
  glass = 'plateGlass:#b1c9cb',
  paper = '#f6f2de',
  mint = '#c4dcc5'

// One lazy print for all the signs and vinyls. Keep the opposite blade
// and board faces separately cullable, with the text lines on each grouped.
const inks = new WeakMap<Kit, MeshStandardMaterial>()
const prints = {
  name: [0, 0, 1024, 200],
  pier: [0, 204, 212, 308],
  blade: [216, 204, 350, 308],
  plaque: [570, 204, 400, 172],
  board: [570, 380, 260, 132],
}
function lettering(k: Kit, x: number, y: number, z: number, w: number, h: number, kind: keyof typeof prints) {
  let material = inks.get(k)
  if (!material) {
    const { map, onBeforeRender } = paintedSheet(
      1024,
      512,
      (ctx) => {
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        const line = (name: keyof typeof prints, text: string, dy: number, size: number, color = paper) => {
          const [u, v, width] = prints[name]
          ctx.fillStyle = color
          ctx.font = '700 ' + size + 'px Arial,sans-serif'
          ctx.fillText(text, u + width / 2, v + dy, width - 20)
        }
        line('name', 'BLANK STREET', 72, 140)
        line('name', 'COFFEE', 163, 63, mint)
        for (const [i, word] of ['COFFEE', 'MATCHA', 'TEA'].entries()) line('pier', word, 40 + i * 114, 53)
        line('blade', 'BLANK', 63, 102)
        line('blade', 'STREET', 161, 102)
        line('blade', 'COFFEE', 258, 56, mint)
        line('plaque', 'MARKET', 50, 91, '#24231f')
        line('plaque', 'PASSAGE', 131, 91, '#24231f')
        line('board', 'COFFEE', 32, 57, mint)
        line('board', 'BLANK STREET', 106, 42, '#20392e')
      },
      { metresPerTexel: 0.003 }
    )
    material = new MeshStandardMaterial({
      map,
      alphaTest: 0.42,
      roughness: 0.53,
      emissiveMap: map,
      emissive: 0x534c42,
    })
    material.onBeforeRender = onBeforeRender
    inks.set(k, material)
  }
  const [u, v, width, height] = prints[kind]
  const geometry = new PlaneGeometry(w, h)
  const uv = geometry.attributes.uv
  for (let i = 0; i < uv.count; i++)
    uv.setXY(i, (u + width * uv.getX(i)) / 1024, 1 - (v + height * (1 - uv.getY(i))) / 512)
  const mesh = new Mesh(geometry, material)
  mesh.position.set(x, y, z)
  k.mountSign(mesh)
}

function litCase(k: Kit, left: number, right: number) {
  const x = (left + right) / 2,
    width = right - left
  k.box(x, 2.098, 0.054, width, 0.068, 0.073, '#503224')
  panel(k, x, 2.214, 0.035, width, 0.17, 'glass:#281e1a')
  k.box(x, 2.157, 0.149, width, 0.069, 0.079, '#432e21')
  for (const u of [left + 0.23, right - 0.26]) {
    k.box(u, 2.082, 0.137, 0.075, 0.082, 0.061, iron, 0.197)
    k.box(u, 2.043, 0.146, 0.061, 0.014, 0.052, 'light:#ffdc9a', 0.197)
  }
}

function pendant(k: Kit, x: number, y: number) {
  k.rod(x, 2.149, 0.134, x, y + 0.117, 0.134, 0.005, iron, 5)
  k.cyl(x, y + 0.113, 0.134, 0.016, 0.023, 0.069, 'metal:#a48159', 8)
  k.cyl(x, y + 0.054, 0.134, 0.024, 0.078, 0.061, 'metal:#9a7542', 12)
  k.cyl(x, y + 0.018, 0.134, 0.078, 0.089, 0.018, 'light:#dea55a', 12)
  k.cyl(x, y + 0.005, 0.134, 0.089, 0.087, 0.011, 'metal:#b8965c', 12)
  k.ball(x, y + 0.005, 0.134, 0.072, 0.035, 0.072, 'light:#fff1bd')
}

// Packs of coffee or chilled drinks on the return of the counter.
function shelves(k: Kit, x: number, y: number, w: number, chilled: boolean) {
  const frame = chilled ? 'metal:#a7a09a' : '#66402a'
  k.box(x, y + 0.275, 0.049, w, 0.55, 0.035, chilled ? 'light:#968570' : '#311e18')
  for (const s of [-1, 1]) k.box(x + (s * w) / 2, y + 0.275, 0.089, 0.028, 0.56, 0.117, frame)
  for (let j = 0; j < 3; j++) {
    const top = y + j * 0.262
    k.box(x, top, 0.103, w, 0.023, 0.103, frame)
    if (j === 2) break
    k.box(x, top + 0.242, 0.132, w, 0.011, 0.026, chilled ? 'light:#ffe9ba' : 'light:#aa753d')
    const count = Math.floor(w / (chilled ? 0.092 : 0.16))
    for (let i = 0; i < count; i++) {
      const u = x + w * ((i + 0.5) / count - 0.5)
      if (chilled) {
        k.cyl(u, top + 0.092, 0.104, 0.032, 0.032, 0.16, j ? '#993b25' : '#c4a04f', 7)
        k.cyl(u, top + 0.108, 0.104, 0.033, 0.033, 0.045, paper, 7)
        k.cyl(u, top + 0.185, 0.104, 0.016, 0.024, 0.031, iron, 7)
      } else {
        if (j && i === 1) continue
        const h = 0.162 + 0.026 * ((i + j) % 3)
        k.box(u, top + 0.012 + h / 2, 0.109, 0.121, h, 0.068, ['#987052', '#4b5751', '#aa8c63'][j + (i % 2)])
        k.box(u, top + h + 0.012, 0.109, 0.116, 0.017, 0.024, '#58412d')
        panel(k, u, top + 0.112, 0.145, 0.049, 0.036, '#bcac8e')
      }
    }
  }
}

function cup(k: Kit, x: number, y: number, z: number) {
  k.cyl(x, y + 0.007, z, 0.068, 0.049, 0.014, paper, 10)
  k.cyl(x, y + 0.047, z, 0.044, 0.029, 0.07, paper, 10)
  k.cyl(x, y + 0.083, z, 0.039, 0.039, 0.002, '#472916', 10)
  k.ball(x + 0.046, y + 0.051, z, 0.018, 0.018, 0.009, paper)
}

// A shallow espresso machine at the return of the service counter.
// The steel trim, group heads and steam wand sit behind the same pane.
function machine(k: Kit, x: number, y: number) {
  const steel = 'metal:#b6b2a5'
  k.box(x, y + 0.19, 0.058, 0.688, 0.376, 0.064, '#302925')
  k.box(x, y + 0.034, 0.113, 0.716, 0.05, 0.157, steel)
  k.box(x, y + 0.342, 0.113, 0.733, 0.173, 0.157, 'enamel:#9f9b89')
  k.box(x, y + 0.276, 0.191, 0.712, 0.034, 0.018, steel)
  k.box(x, y + 0.25, 0.141, 0.625, 0.012, 0.036, 'light:#ebb575')
  for (const s of [-1, 1]) {
    const u = x + 0.147 * s
    k.cyl(u, y + 0.218, 0.132, 0.053, 0.041, 0.065, steel, 9)
    k.rod(u, y + 0.219, 0.161, u + s * 0.107, y + 0.198, 0.2, 0.013, iron, 6)
    panel(k, u, y + 0.346, 0.194, 0.143, 0.047, 'glass:#32352f')
    cup(k, u, y + 0.059, 0.129)
  }
  k.rod(x - 0.323, y + 0.264, 0.148, x - 0.387, y + 0.141, 0.158, 0.008, steel, 6)
  for (let i = 0; i < 4; i++) {
    const u = x + (i - 1.5) * 0.133
    k.cyl(u, y + 0.466, 0.115, 0.032, 0.048, 0.075, paper, 8)
    if (i !== 2) k.cyl(u, y + 0.517, 0.115, 0.032, 0.048, 0.075, paper, 8)
  }
}

// Market Passage is the long axis. Join the chamfered entrance to a
// single floor across both sides, stopping short of Ryman’s left wall.
export function marketCafe(k: Kit, w: number) {
  const oak = '#b88b60',
    walnut = '#674932'
  // The four surveyed vertices on the corner in passage coordinates.
  const boundary = [
    [0.23, 0.04],
    [w, 0.04],
    [21.285, -0.496],
    [22.101, -1.376],
    [22.54, -6.49],
  ]
  for (const y of [0.13, 2.328]) {
    const anchor: Point = [0.23, y, -6.49]
    for (let i = 1; i < boundary.length; i++) {
      const a: Point = [boundary[i - 1][0], y, boundary[i - 1][1]]
      const b: Point = [boundary[i][0], y, boundary[i][1]]
      if (y < 1) k.tri(anchor, a, b, '#ab8c70')
      else k.tri(anchor, b, a, paper)
    }
  }
  k.box(0.23, 1.22, -3.232, 0.044, 2.242, 6.552, mint)
  k.box(11.367, 1.22, -6.49, 22.278, 2.242, 0.074, '#cad7c3')
  k.box(11.367, 0.584, -6.436, 22.278, 0.91, 0.061, walnut)
  for (const x of [1.78, 5.32, 8.86, 12.4, 15.94, 19.48])
    k.box(x, 2.304, -3.197, 0.102, 0.045, 4.033, 'light:#ffe9be')
  for (const x of [1.949, 5.321, 8.693, 12.065]) {
    k.at(x, 0.13, -2.193, 0, () => bistro(k, oak, '#495d4f'))
    k.at(x, 0.13, -4.953, 0, () => bistro(k, oak, '#495d4f'))
    k.box(x, 1.571, -6.379, 1.219, 0.731, 0.064, oak)
    panel(k, x, 1.571, -6.343, 1.16, 0.666, paper)
    ellipse(k, x, 1.561, -6.334, 0.267, 0.245, '#788b62', 14)
  }
  // A clear diagonal from the entrance leads to the service end.
  k.at(16.559, 0.13, -3.703, 0, () => counter(k, 4.91, green, oak))
  k.at(15.521, 1.07, -3.671, 0, () => machine(k, 0, 0))
  k.at(16.547, 1.07, -3.612, 0, () => shelves(k, 0, 0, 0.911, true))
  // Keep the cake case on the diagonal sightline from the corner,
  // clear of the register and separate from the chilled drinks.
  k.at(18.442, 1.07, -3.681, 0, () => {
    k.box(0, 0.27, 0.215, 0.954, 0.541, 0.013, glass)
    for (const s of [-1, 1]) k.box(0.474 * s, 0.27, 0.014, 0.025, 0.54, 0.417, green)
    k.box(0, 0.553, 0.014, 0.983, 0.041, 0.447, walnut)
    for (const y of [0.02, 0.281]) {
      k.box(0, y, 0.012, 0.924, 0.031, 0.383, oak)
      k.box(0, y + 0.234, 0.158, 0.921, 0.016, 0.043, 'light:#ffdc9a')
      for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * 0.211
        k.ball(x, y + 0.069, 0.062, 0.092, 0.059, 0.069, y < 0.2 ? '#ad6938' : '#db9f56')
        panel(k, x, y + 0.017, 0.206, 0.082, 0.041, paper)
      }
    }
  })
  k.box(16.685, 0.612, -6.085, 4.816, 0.964, 0.608, walnut)
  // Cups and saucers above the back bar, below the menu boards.
  for (const x of [15.048, 15.216, 17.953, 18.121, 18.289]) cup(k, x, 1.094, -5.922)
  for (const x of [15.093, 16.685, 18.277]) {
    k.box(x, 1.716, -6.271, 1.437, 0.834, 0.064, '#385446')
    for (let i = 0; i < 6; i++) {
      panel(k, x - 0.135, 2.009 - 0.11 * i, -6.233, i % 2 ? 0.698 : 0.882, 0.021, paper)
      panel(k, x + 0.483, 2.009 - 0.11 * i, -6.233, 0.157, 0.021, paper)
    }
  }
  k.at(20.647, 0.13, -5.293, -Math.PI / 2, () => bistro(k, oak, '#495d4f'))
}

function entry(k: Kit, w: number) {
  const x = w / 2
  // Narrow side light beside the door, shadowed cheek returns and a
  // ribbed threshold meeting the existing pavement at the same line.
  k.box(x, 0.061, 0.205, w, 0.085, 0.411, 'stone:#837867')
  for (const z of [0.232, 0.283, 0.334, 0.385]) k.box(x, 0.105, z, w - 0.42, 0.005, 0.012, iron)
  for (const u of [0.141, w - 0.141]) {
    k.box(u, 1.219, 0.163, 0.151, 2.31, 0.334, green)
    k.box(u, 1.219, 0.341, 0.09, 2.321, 0.027, edge)
  }
  k.box(x, 2.33, 0.164, w - 0.388, 0.101, 0.334, green)
  k.box(x, 0.199, 0.106, w - 0.406, 0.191, 0.15, green)
  k.box(x - 0.148, 0.196, 0.185, 0.284, 0.049, 0.012, iron)
  panel(k, x, 1.286, 0.173, w - 0.44, 2, glass)
  for (const u of [0.267, w - 0.545, w - 0.26]) k.box(u, 1.287, 0.163, 0.098, 2.009, 0.078, green)
  k.rod(0.272, 0.831, 0.277, 0.272, 1.248, 0.277, 0.016, 'metal:#b5996c')
  for (const y of [0.831, 1.248]) k.rod(0.272, y, 0.201, 0.272, y, 0.277, 0.014, 'metal:#b5996c')
  lettering(k, x, 2.716, 0.224, 1.549, 0.406, 'name')
}

// Cream lettering down the corner piers. The original long breakfast
// menu belonged to the previous tenant. Keep only coffee-related wording.
function pier(k: Kit, x: number, z: number) {
  lettering(k, x, 1.665, z, 0.527, 0.836, 'pier')
  for (const y of [1.51, 1.819]) ellipse(k, x, y, z, 0.049, 0.025, mint, 4)
}

function plaque(k: Kit, x: number) {
  k.box(x, 2.606, 0.234, 0.937, 0.362, 0.034, iron)
  panel(k, x, 2.606, 0.253, 0.908, 0.334, '#ede9d8')
  lettering(k, x - 0.081, 2.606, 0.257, 0.686, 0.312, 'plaque')
  ellipse(k, x + 0.341, 2.577, 0.258, 0.059, 0.084, '#9b392f', 5)
  panel(k, x + 0.341, 2.593, 0.261, 0.11, 0.021, paper)
}

export function sidneyCafe(k: Kit, w: number, face: 'entry' | 'turn' | 'lane' | 'street' | number) {
  if (face === 'entry') return entry(k, w)
  if (face === 'turn') {
    pier(k, w / 2, 0.177)
    k.box(w / 2, 2.854, 0.272, 0.164, 0.23, 0.103, '#dcd6c1')
    k.box(w / 2, 2.787, 0.325, 0.151, 0.032, 0.013, iron)
    return
  }
  const passage = typeof face === 'number'
  const left = 0.065 * w,
    right = (passage ? 0.93 : 0.795) * w,
    x = (left + right) / 2,
    width = right - left
  k.box(x, 0.149, 0.127, width, 0.22, 0.226, green)
  k.box(x, 0.264, 0.178, width + 0.092, 0.055, 0.221, iron)
  k.box(x, 0.238, 0.25, width, 0.016, 0.048, edge)
  k.box(left / 2, 1.202, 0.116, left, 2.38, 0.214, green)
  k.box((w + right) / 2, 1.202, 0.116, w - right, 2.38, 0.214, green)
  k.box(x, 2.329, 0.127, width, 0.065, 0.228, iron)
  for (const u of passage ? [left, x, right] : [left, right]) {
    const centre = u === x
    k.box(u, 1.301, centre ? 0.216 : 0.135, 0.063, 2.122, centre ? 0.066 : 0.228, iron)
    k.box(u, 1.314, 0.253, 0.036, 2.018, 0.012, edge)
  }
  const bar = face === 'lane' || face === 1
  const height = bar ? 0.98 : 0.741
  const lamps = face === 2 ? [left + 0.915] : [left + (bar ? 0.718 : 0.959), x + (bar ? 0.273 : 1.147)]
  litCase(k, left, right)
  k.box(x, (height + 0.288) / 2, 0.062, width, height - 0.288, 0.079, '#30251f')
  k.box(x, height, 0.108, width, 0.049, bar ? 0.199 : 0.148, '#724a2d')
  k.box(x, height - 0.041, 0.112, width, 0.021, 0.053, '#221c19')
  for (const u of [x - width * 0.35, x, x + width * 0.35])
    k.box(u, (height + 0.288) / 2, 0.119, 0.057, height - 0.339, 0.04, '#563a25')
  // Return the narrow window counter behind the existing timber apron.
  k.box(x, height, -0.194, width, 0.05, 0.552, '#724a2d')
  if (bar) {
    if (face === 'lane') machine(k, left + 0.703, height + 0.024)
    else shelves(k, left + 0.862, height + 0.028, 0.954, false)
    shelves(k, x + 1.176, height + 0.028, 1.063, false)
    k.box(x + 1.176, 1.92, 0.071, 1.069, 0.061, 0.112, '#583523')
    panel(k, x + 1.176, 1.73, 0.038, 1.051, 0.295, 'glass:#312922')
  } else {
    for (const u of [left + 0.733, right - 0.823]) {
      cup(k, u, height + 0.025, -0.134)
      k.cyl(u, 0.171, -0.655, 0.169, 0.19, 0.082, iron, 10)
      k.cyl(u, 0.359, -0.655, 0.037, 0.037, 0.325, iron, 8)
      k.cyl(u, 0.545, -0.655, 0.191, 0.189, 0.076, '#624f41', 12)
    }
    if (face === 2) {
      // A raised shelf and reflective splashback behind the lane seats.
      // Keep the lower gap open so the sill and cups separate at an angle.
      const u = right - 0.986
      shelves(k, u, 1.258, 1.247, false)
      k.box(u, 1.836, 0.099, 1.347, 0.051, 0.174, '#765032')
      k.box(u, 1.228, 0.099, 1.347, 0.039, 0.174, '#765032')
      panel(k, u, 1.075, 0.045, 1.228, 0.228, 'glass:#36291d')
      for (const s of [-1, 1]) k.box(u + s * 0.596, 1.081, 0.069, 0.031, 0.232, 0.089, '#674125')
    }
  }
  for (const [i, u] of lamps.entries()) pendant(k, u, (bar ? 1.827 : 1.742) - i * 0.064)
  panel(k, x, 1.295, 0.232, width, 2.019, glass)
  if (passage) return
  lettering(k, x, 2.715, 0.225, 2.982, 0.546, 'name')
  lettering(k, x, 1.454, 0.238, 0.908, 0.264, 'name')
  pier(k, (w + right) / 2, 0.231)
  if (face === 'lane') plaque(k, w * 0.8895)
}

export function sidneyCafeBlade(k: Kit, x: number, y: number, z: number) {
  for (const s of [-1, 1])
    k.at(x + s * 0.055, y, z, (s * Math.PI) / 2, () => lettering(k, 0, 0, 0, 0.705, 0.714, 'blade'))
}

export function sidneyCafeMenu(k: Kit, x: number, z: number) {
  for (const s of [-1, 1])
    k.at(x, 0, z + s * 0.035, s === 1 ? 0 : Math.PI, () => {
      panel(k, 0, 0.547, 0, 0.488, 0.693, mint)
      lettering(k, 0, 0.89, 0.004, 0.448, 0.32, 'board')
      ellipse(k, 0, 0.446, 0.004, 0.196, 0.067, '#819d82', 18)
      ellipse(k, 0, 0.461, 0.007, 0.188, 0.056, paper, 18)
      ellipse(k, 0.121, 0.542, 0.009, 0.059, 0.046, paper)
      ellipse(k, 0.121, 0.542, 0.012, 0.041, 0.028, mint)
      ellipse(k, 0, 0.544, 0.015, 0.121, 0.101, paper, 16)
      ellipse(k, 0, 0.608, 0.018, 0.105, 0.034, '#703e20', 16)
      ellipse(k, 0, 0.608, 0.021, 0.077, 0.02, '#e8cb95', 12)
    })
  for (const u of [-0.091, -0.02, 0.05, 0.121]) panel(k, u, 0.312, 0.526, 0.008, 0.403, '#97704c')
}
