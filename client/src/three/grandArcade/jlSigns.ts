import { Mesh, MeshStandardMaterial, PlaneGeometry } from 'three'
import { paintedSheet, type Kit } from '../kit'
import { jlColumns, jlHeights, jlLift, jlVoid } from './jlPlan'

// Departments from the Cambridge store guide, December 2026. The board
// positions are estimated and the arrows follow the modelled aisles.
const departments = [
  'Menswear & Childrenswear',
  'Beauty & Kitchenware',
  'Womenswear & Accessories',
  'Electrical & Lighting',
  'Furniture & Espresso Bar',
]
const ink = '#203d36'
const mint = '#c5dfcf'
const paper = '#fffdf6'
const trim = 'metal:#bcb7ae'

function artwork(w: number, h: number, paint: (c: CanvasRenderingContext2D) => void) {
  const { map, onBeforeRender } = paintedSheet(w, h, paint)
  const material = new MeshStandardMaterial({ map, roughness: 0.42, emissiveMap: map, emissive: 0x534c42 })
  material.onBeforeRender = onBeforeRender
  return material
}

function face(k: Kit, w: number, h: number, z: number, material: MeshStandardMaterial) {
  const sheet = new Mesh(new PlaneGeometry(w, h), material)
  sheet.position.z = z
  if (z < 0) sheet.rotation.y = Math.PI
  k.mountSign(sheet)
}

type Direction = [string, 'left' | 'right' | 'aheadLeft' | 'aheadRight']
const angles = { left: Math.PI, right: 0, aheadLeft: -Math.PI * 0.75, aheadRight: -Math.PI / 4 }

function directory(floor: string, rows: Direction[]) {
  return artwork(256, 352, (c) => {
    c.fillStyle = ink
    c.fillRect(0, 0, 256, 352)
    c.fillStyle = paper
    c.fillRect(0, 0, 256, 112)
    c.fillStyle = ink
    c.font = '82px Arial,sans-serif'
    c.fillText(floor, 14, 85)
    c.font = '19px Arial,sans-serif'
    const x = floor === 'LG' ? 135 : 96
    c.fillText('Street exits', x, 50)
    c.fillText(floor === 'G' ? 'on this floor' : 'via G', x, 75)
    rows.forEach(([label, direction], i) => {
      const y = 112 + ((i + 0.5) * 240) / rows.length
      c.fillStyle = paper
      c.font = '24px Arial,sans-serif'
      c.fillText(label, 62, y + 8, 180)
      if (i) {
        c.fillStyle = '#597a6f'
        c.fillRect(16, y - 120 / rows.length, 224, 1)
      }
      c.save()
      c.translate(32, y)
      c.rotate(angles[direction])
      c.strokeStyle = mint
      c.lineWidth = 3.5
      c.beginPath()
      c.moveTo(-14, 0)
      c.lineTo(13, 0)
      c.moveTo(2, -11)
      c.lineTo(13, 0)
      c.lineTo(2, 11)
      c.stroke()
      c.restore()
    })
  })
}

export function jlSigns(k: Kit, level: number) {
  const index = level + 1
  const floor = jlLift.labels[index]
  const arcade = level >= 0 && level <= 2
  k.at(0, jlHeights[index], 0, 0, () => {
    // One print shared by both faces on both long sides of the escalator well.
    const name = artwork(720, 156, (c) => {
      c.fillStyle = ink
      c.fillRect(0, 0, 720, 156)
      c.fillStyle = mint
      c.fillRect(0, 0, 148, 156)
      c.textAlign = 'center'
      c.fillStyle = ink
      c.font = '92px Arial,sans-serif'
      c.fillText(floor, 74, 110, 123)
      c.fillStyle = paper
      c.font = '39px Arial,sans-serif'
      c.fillText(departments[index], 434, 91, 526)
    })
    for (const s of [jlVoid.near, jlVoid.far]) {
      k.at((jlVoid.left + jlVoid.right) / 2, 0.62, -s, 0, () => {
        k.box(0, 0, 0, 2.564, 0.574, 0.044, trim)
        for (const side of [-1, 1]) face(k, 2.54, 0.55, side * 0.024, name)
      })
    }

    // All directions are relative to the reader looking at this column face.
    function post(column: number, yaw: number, rows: Direction[]) {
      const [x, s] = jlColumns[column]
      k.at(x, 2, -s, yaw, () => {
        k.box(0, 0, 0.308, 0.516, 0.704, 0.03, trim)
        face(k, 0.496, 0.682, 0.326, directory(floor, rows))
      })
    }
    const crossAisle: Direction[] = [['Lifts', 'right']]
    if (arcade) crossAisle.push(['Grand Arcade', 'aheadLeft'])
    if (level === 1) crossAisle.push(['Ori Caffè', 'left'])
    if (level === 3) crossAisle.push(['Espresso Bar', 'left'])
    post(4, Math.PI / 2, [
      ['Escalators', 'aheadLeft'],
      ['Lifts', 'left'],
    ])
    if (crossAisle.length > 1) post(4, -Math.PI / 2, crossAisle)
    if (arcade)
      post(3, 0, [
        ['Escalators', 'aheadLeft'],
        ['Grand Arcade', 'aheadRight'],
      ])
    if (level === 0)
      post(0, Math.PI, [
        ['Lifts', 'left'],
        ['St Andrew’s St', 'aheadLeft'],
        ['Downing St', 'right'],
      ])
  })
}
