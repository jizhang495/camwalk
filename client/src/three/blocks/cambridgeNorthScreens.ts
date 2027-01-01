import { Mesh, MeshStandardMaterial, PlaneGeometry, RepeatWrapping } from 'three'
import { paintedSheet, type Kit } from '../kit'

// A short run of Rule 30 on a diagonal lattice. The entrance has
// coarser apertures, but the motifs on every panel repeat.
// https://thebeautyoftransport.com/2022/01/19/a-fearsome-beauty-cambridge-north-station/
function punch(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#d5d9da'
  ctx.fillRect(0, 0, 192, 192)
  ctx.lineWidth = 1.6
  ctx.strokeStyle = '#f4f4ee'
  ctx.fillStyle = '#424850'
  const dx = 192 / 15,
    dy = 192 / 13
  let row = Array<number>(55).fill(0)
  row[27] = 1
  for (let t = 0; t < 27; t++) {
    for (let i = -12; i <= 12; i++) {
      // Rotate the grid 45 degrees and crop a seven by six tile.
      const u = t + i - 14,
        v = t - i - 14
      if (u < 0 || v < 0 || u >= 14 || v >= 12 || row[27 + i]) continue
      const x = (u + 1) * dx,
        y = (v + 1) * dy
      ctx.beginPath()
      ctx.moveTo(x - dx * 0.82, y)
      ctx.lineTo(x, y - dy * 0.82)
      ctx.lineTo(x + dx * 0.82, y)
      ctx.lineTo(x, y + dy * 0.82)
      ctx.closePath()
      ctx.stroke()
      ctx.fill()
    }
    row = row.map((cell, i) => row[i - 1] ^ (cell | row[i + 1]))
  }
}

// One lazy sheet covers the folded metal. The underlying geometry
// keeps the aluminium tint when viewed beyond the sign draw distance.
export function stationScreens(k: Kit) {
  const { map, onBeforeRender } = paintedSheet(192, 192, punch, { metresPerTexel: 0.0047 })
  map.wrapS = RepeatWrapping
  map.wrapT = RepeatWrapping
  const material = new MeshStandardMaterial({ map, roughness: 0.52, metalness: 0.18 })
  material.onBeforeRender = onBeforeRender
  return (x: number, y: number, z: number, w: number, h: number, columns: number, rows: number, yaw = 0) => {
    const plane = new PlaneGeometry(w, h)
    const uv = plane.getAttribute('uv')
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * columns, uv.getY(i) * rows)
    const mesh = new Mesh(plane, material)
    mesh.position.set(x, y, z)
    mesh.rotation.y = yaw
    k.mountSign(mesh)
  }
}
