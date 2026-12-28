import { CircleGeometry, Mesh, MeshStandardMaterial } from 'three'
import { paintedSheet, type Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'

// John Sutton, 23 April 2020, looking along Garret Hostel Lane from the bridge.
// https://www.geograph.org.uk/photo/6451161
// The recessed light above each boarded apron turns onto the short return.
const oak = '#b6b0a6'
const recess = '#403e39'
const glass = 'glass:#506683'
const boards = ['#bcb4a8', '#aaa7a3', '#b7b3ad', '#c1bcb3', '#ada69d']
const out = 0.79
const left = 0.17
const inset = 0.195
const corner = 3.74
const head = 9.02
const rails = [2.64, 3.91, 4.45, 5.91, 7.2, 8.5, head]

function shutters(k: Kit, span: number, lights: number) {
  const w = span / lights
  const reflection = lights === 2 ? 'glass:#7096bc' : glass
  for (let i = 0; i < lights; i++) {
    const x = w * (i + 0.5)
    for (let row = 0; row < rails.length - 1; row++) {
      const y = rails[row]
      const h = rails[row + 1] - y
      if (row % 2) {
        windowGlass(k, x, y + h / 2, 0.008, w - 0.116, h - 0.14, i + row, row === 1, reflection)
      } else {
        const count = row === 2 ? 5 : 4
        const course = (h - 0.104) / count
        for (let j = 0; j < count; j++)
          panel(
            k,
            x,
            y + 0.052 + course * (j + 0.5),
            0.032,
            w - 0.105,
            course - 0.009,
            boards[(i + j + row) % 5]
          )
      }
    }
    k.box(x + w / 2, 5.83, 0.042, 0.092, 6.38, 0.126, oak)
  }
  for (const y of rails) k.box(span / 2, y, 0.046, span, 0.092, 0.105, oak)
}

// One small deferred print on the raised enamel disc. No photographic artwork.
function plaque(k: Kit) {
  k.cyl(0, 0, 0.019, 0.286, 0.286, 0.042, 'metal:#494943', 28, Math.PI / 2)
  const { map, onBeforeRender } = paintedSheet(192, 192, (c) => {
    c.fillStyle = '#344f71'
    c.fillRect(0, 0, 192, 192)
    c.fillStyle = c.strokeStyle = '#f2f0e2'
    c.lineWidth = 4
    c.beginPath()
    c.arc(96, 96, 90, 0, 2 * Math.PI)
    c.stroke()
    c.font = 'bold 29px Georgia,serif'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    const lines = ['THE', 'JERWOOD', 'LIBRARY', '1998']
    lines.forEach((line, i) => c.fillText(line, 96, 49 + 32 * i, 141))
  })
  const material = new MeshStandardMaterial({ map, roughness: 0.48 })
  material.onBeforeRender = onBeforeRender
  const disc = new Mesh(new CircleGeometry(0.277, 28), material)
  disc.position.z = 0.045
  k.mountSign(disc)
}

// Turn the capping and the small clerestory lights with the brick pier.
function pier(k: Kit, w: number, brick: string) {
  k.box(w / 2, 3.945, -0.41, w, 8.21, 0.82, brick)
  k.box(w / 2, 8.12, -0.405, w + 0.062, 0.182, 0.87, 'stone:#e5e3dc')
  k.box(w / 2, 8.416, -0.22, w, 0.434, 0.153, recess)
  for (let i = 0; i < 3; i++)
    windowGlass(k, ((i + 0.5) * w) / 3, 8.408, -0.136, w / 3 - 0.118, 0.332, 3, false, 'glass:#344a60')
  for (let i = 0; i <= 3; i++) k.box((i * w) / 3, 8.416, -0.088, 0.092, 0.434, 0.154, oak)
  k.box(w / 2, 8.646, -0.16, w, 0.1, 0.35, recess)
}

// Local X runs towards the Cam. Keep the surveyed ridge and both existing
// roof pitches, carrying their last metre forward over the oak frame.
export function jerwoodLaneGable(k: Kit, width: number, brick: string, tiles: string) {
  const ridge = width * 0.46,
    end = width * 0.83
  const top = (x: number) => 13.3 - (2.92 * Math.abs(x - ridge)) / (x < ridge ? ridge : end - ridge)

  // The projecting corner is seen almost end-on from the bridge. Recede
  // towards the lane jamb so the two returning lights keep their full width.
  const span = Math.hypot(corner - left, out - inset)
  const pitch = span / (corner - left)
  k.at(left, 0, inset, Math.atan2(inset - out, corner - left), () => {
    panel(k, span / 2, 5.83, 0, span, 6.38, recess)
    k.box(0, 6.51, -inset / 2, 0.086, 7.74, inset, recess)
    k.box(span / 2, 2.605, -out / 2, span - 0.09, 0.088, out + 0.224, 'metal:#4b4945')
    shutters(k, span, 7)
    k.box(0, 5.83, 0.042, 0.093, 6.38, 0.126, oak)
    panel(k, span / 2, 9.7, 0, span, 1.36, glass)
    const peak: [number, number, number] = [(ridge - left) * pitch, 13.3, 0]
    k.tri([0, 10.38, 0], [span, 10.38, 0], peak, glass)
    k.tri([span, 10.38, 0], [span, top(corner), 0], peak, glass)
    k.tri([0, 10.38, 0], peak, [0, top(left), 0], glass)
    for (let i = 0; i <= 7; i++) {
      const x = (i * span) / 7
      const y = top(left + x / pitch)
      k.box(x, (y + head) / 2, 0.042, 0.094, y - head, 0.126, oak)
    }
    k.box(span / 2, 10.38, 0.046, span, 0.104, 0.126, oak)
  })
  k.at(corner, 0, out, Math.PI / 2, () => {
    k.box(out / 2, 6.51, -0.061, out, 7.74, 0.122, recess)
    k.box(out / 2, 2.605, -0.075, out + 0.1, 0.088, 0.25, 'metal:#4b4945')
    shutters(k, out, 2)
    for (let i = 0; i < 2; i++) {
      windowGlass(k, ((i + 0.5) * out) / 2, 9.7, 0.009, out / 2 - 0.11, 1.24, 3, false, 'glass:#7096bc')
      k.box(((i + 1) * out) / 2, 9.7, 0.042, 0.092, 1.36, 0.126, oak)
    }
    k.box(out / 2, 10.38, 0.042, out + 0.084, 0.106, 0.147, oak)
    // Continue the returning lights to the sloping head. The triangular
    // pane sits over the two vertical panes without a projecting soffit.
    const rise = top(corner) - 10.38
    k.tri([0, 10.38, 0], [out, 10.38, 0], [0, top(corner), 0], glass)
    k.box(out / 2, 10.38 + rise / 4, 0.042, 0.09, rise / 2, 0.126, oak)
    k.box(
      out / 2,
      10.38 + rise / 2,
      0.042,
      Math.hypot(out, rise),
      0.088,
      0.12,
      oak,
      0,
      0,
      -Math.atan2(rise, out)
    )
  })
  k.tri([corner, 10.38, 0], [end, 10.38, 0], [corner, top(corner), out], glass)
  panel(k, (corner + end) / 2, 9.53, 0.02, end - corner, 1.7, glass)
  k.box((corner + end) / 2, 10.38, 0.054, end - corner, 0.096, 0.142, oak)
  for (let i = 1; i <= 3; i++) k.box(corner + (i * (end - corner)) / 3, 9.53, 0.064, 0.092, 1.7, 0.104, oak)

  for (const tip of [0, width + 0.27]) {
    const tilt = Math.atan((13.3 - top(tip)) / (ridge - tip))
    const run = Math.hypot(13.3 - top(tip), ridge - tip)
    const mid = (ridge + tip) / 2,
      y = (13.3 + top(tip)) / 2
    const depth = tip === 0 ? 0.94 : 2.52
    // Tile courses run along the ridge. Carry the eave beyond the whole
    // clerestory so the last jamb sits underneath the roof.
    k.at(mid, y, 0.94 - depth / 2, Math.PI / 2, () => k.box(0, 0, 0, depth, 0.121, run + 0.12, tiles, -tilt))
    k.box(mid, y - 0.097, 0.904, run + 0.19, 0.155, 0.118, '#4c4942', 0, 0, tilt)
    k.box(tip, top(tip) - 0.045, 0.94 - depth / 2, 0.113, 0.119, depth, 'metal:#494443')
    for (let z = 0.86; z > 1 - depth; z -= 0.32)
      k.box(tip - Math.sign(tip) * 0.05, top(tip) - 0.137, z, 0.381, 0.112, 0.066, oak, 0, 0, tilt)
  }

  // The splayed brick pier faces the bridge. Its west side and the small
  // plaque catch the sun whilst the lane elevation is in shade.
  const start = end + 0.26
  const run = width + 0.17 - start
  const w = Math.hypot(run, 0.684)
  k.at(corner, 0, 0.04, Math.atan2(-0.484, start - corner), () =>
    pier(k, Math.hypot(start - corner, 0.484), brick)
  )
  k.at(start, 0, 0.524, Math.atan2(0.684, run), () => {
    pier(k, w, brick)
    k.at(w * 0.52, 2.278, 0, 0, () => plaque(k))
  })
}
