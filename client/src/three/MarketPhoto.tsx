import { useEffect, useMemo } from 'react'
import * as T from 'three'
import type { Vec2 } from '../geo'
import { counterLevel, display } from './Stalls'
import { terrainHeight } from '@camwalk/shared'
import { buildingLevel } from './foundations'
import { length, yawOf } from './streetPlan'
import { Model } from './Model'
import { useProjectionRange } from './usePhoto'
import { paintedSheet, type Kit } from './kit'
import { nightGlow, photo, texture } from './materials'

// Coordinates run left to right when viewed from the square.
type Wall = [left: Vec2, right: Vec2]
type Crop = [
  tlX: number,
  tlY: number,
  trX: number,
  trY: number,
  brX: number,
  brY: number,
  blX: number,
  blY: number,
]

// Keep a building's projected panels and separately drawn trim on the
// same foundation. Freestanding walls use their own midpoint instead.
export function frontageLevels(sites: Record<string, Wall[]>) {
  const owners = new Map<Wall, string>()
  for (const [id, edges] of Object.entries(sites)) for (const edge of edges) owners.set(edge, id)
  return (edge: Wall) => {
    const owner = owners.get(edge)
    if (owner) return buildingLevel(owner)
    const [[x, z], [a, b]] = edge
    return terrainHeight((x + a) / 2, (z + b) / 2)
  }
}

// A homography per measured quadrilateral straightens the vanishing
// lines. Sampling it on a grid keeps the brick courses straight even when
// the photographed façade was almost edge-on. One draw per source.
export class Panels {
  positions: number[] = []
  uv: number[] = []
  faces: number[] = []
  // Sections of the same photograph may belong to different buildings.
  // Keep the local height for shop shaders that mask ground-floor glazing.
  level = 0
  private localY?: number[]
  private metresPerTexel: number | undefined = 0
  constructor(
    private width: number,
    private height: number,
    keepLocalY = false
  ) {
    if (keepLocalY) this.localY = []
  }
  private vertex(x: number, y: number, z: number) {
    this.positions.push(x, y + this.level, z)
    this.localY?.push(y)
  }
  paint(artwork: Parameters<typeof paintedSheet>[2]) {
    return paintedSheet(this.width, this.height, artwork, { metresPerTexel: this.metresPerTexel })
  }
  // A pitched elevation needs a triangular piece above the eaves. Keep
  // it in the same texture batch as the vertical wall below.
  gable([a, b]: Wall, eaves: number, peak: number, crop: [Vec2, Vec2, Vec2], depth = 0.052) {
    this.metresPerTexel = undefined
    const w = length(a, b),
      dx = b[0] - a[0],
      dz = b[1] - a[1]
    const i = this.positions.length / 3
    for (const [index, [x, y]] of crop.entries()) {
      const u = index / 2
      this.vertex(
        a[0] + u * dx - (dz * depth) / w,
        index === 1 ? peak : eaves,
        a[1] + u * dz + (dx * depth) / w
      )
      this.uv.push(x / this.width, 1 - y / this.height)
    }
    this.faces.push(i, i + 2, i + 1)
  }
  patch([a, b]: Wall, left: number, right: number, base: number, top: number, crop: Crop, depth = 0.052) {
    const [x, y, X, Y, u, v, U, V] = crop
    const dx = X - u,
      dy = Y - v,
      ex = U - u,
      ey = V - v,
      s = x - X + u - U,
      t = y - Y + v - V
    const det = dx * ey - ex * dy
    const g = (s * ey - ex * t) / det,
      h = (dx * t - s * dy) / det
    const w = length(a, b),
      nx = (b[0] - a[0]) / w,
      nz = (b[1] - a[1]) / w
    // A sheet may repeat on widely spaced shop bays. Size it for the
    // largest texel on a panel, excluding the gaps. Keep the bounding
    // sphere estimate for non-rectangular or perspective-corrected crops.
    if (this.metresPerTexel !== undefined)
      this.metresPerTexel =
        x === U && X === u && y === Y && v === V
          ? Math.max(
              this.metresPerTexel,
              Math.abs(((right - left) * w) / (X - x)),
              Math.abs((top - base) / (v - y))
            )
          : undefined
    const cols = Math.ceil((right - left) * w * 2),
      rows = Math.ceil((top - base) * 2)
    for (let j = 0; j <= rows; j++) {
      const q = j / rows
      for (let i = 0; i <= cols; i++) {
        const p = i / cols,
          k = 1 + p * g + q * h
        const Xp = (x + (X - x + g * X) * p + (U - x + h * U) * q) / k
        const Yp = (y + (Y - y + g * Y) * p + (V - y + h * V) * q) / k
        const d = (left + p * (right - left)) * w
        const n = this.positions.length / 3
        this.vertex(a[0] + nx * d - nz * depth, top - q * (top - base), a[1] + nz * d + nx * depth)
        this.uv.push(Xp / this.width, 1 - Yp / this.height)
        if (i && j) this.faces.push(n - cols - 2, n - 1, n, n - cols - 2, n, n - cols - 1)
      }
    }
  }
  geometry() {
    const geom = new T.BufferGeometry()
    geom.setAttribute('position', new T.Float32BufferAttribute(this.positions, 3))
    geom.setAttribute('uv', new T.Float32BufferAttribute(this.uv, 2))
    if (this.localY) geom.setAttribute('localY', new T.Float32BufferAttribute(this.localY, 1))
    geom.setIndex(this.faces)
    geom.computeVertexNormals()
    return geom
  }
}

const department: Wall[] = [
  [
    [131.56, -189.75],
    [134.8, -175.73],
  ],
  [
    [134.8, -175.73],
    [136.06, -166.98],
  ],
  [
    [136.06, -166.98],
    [137.2, -161.3],
  ],
]
const pizza: Wall = [
  [109.42, -196.88],
  [114.1, -199.25],
]
const marketLevel = frontageLevels({
  w229680560: department,
  w1288730360: [pizza],
})

function marks() {
  const p = new Panels(640, 426)
  const [a, b, c] = department
  p.level = marketLevel(department[0])
  for (let i = 0; i < 3; i++) p.patch(a, i / 3, (i + 1) / 3, 3.78, 13.2, [16, 0, 231, 0, 231, 162, 16, 165])
  p.patch(b, 0, 1, 3.78, 13.2, [245, 6, 396, 16, 395, 158, 245, 155])
  p.patch(c, 0, 1, 3.78, 13.2, [396, 8, 445, 9, 443, 154, 396, 154])
  p.patch(c, 0.5, 1, 3.78, 13.2, [445, 9, 396, 8, 396, 154, 443, 154])
  return p.geometry()
}
function crescent() {
  const p = new Panels(640, 640)
  p.level = marketLevel(pizza)
  p.patch(pizza, 0, 1, 3.22, 12.85, [454, 172, 541, 174, 541, 349, 454, 347])
  p.patch(pizza, 0, 1, 2.37, 3.22, [460, 348, 541, 350, 541, 371, 464, 370], 0.22)
  return p.geometry()
}
function upperStore() {
  const p = new Panels(640, 426)
  p.level = marketLevel(pizza)
  p.patch(pizza, 0, 0.449, 3.22, 12.8, [328, 39, 354, 41, 355, 170, 323, 170], 0.076)
  return p.geometry()
}

function shopDetails(k: Kit) {
  const iron = 'metal:#282934',
    limestone = 'stone:#ebe0c8'
  // The north arcade is built into the St Michael’s Court model (w13864148).
  for (const [i, line] of [...department, pizza].entries()) {
    const [a, b] = line,
      w = length(a, b),
      store = line !== pizza,
      high = store ? 13.17 : 12.79,
      trim = store ? 3.74 : 2.39
    k.at(a[0], marketLevel(line), a[1], yawOf(a, b), () => {
      k.box(w * 0.5, high, 0.118, w + 0.084, 0.129, 0.347, limestone)
      if (i === 0) for (const j of [0, 1, 2, 3]) k.box((j * w) / 3, 8.43, 0.077, 0.215, 9.22, 0.142, limestone)
      k.box(w * 0.5, trim, 0.109, w + 0.077, 0.105, 0.379, limestone)
      const n = Math.max(1, Math.round(w / 3.34))
      for (let j = 0; j < n; j++) {
        const x = ((j + 0.5) * w) / n
        k.box(x, 1.22, 0.044, w / n, 2.43, 0.12, 'cafeWindow:#c6bfab')
        k.box((j * w) / n, 1.22, 0.121, 0.119, 2.435, 0.08, iron)
        k.box(x, 0.124, 0.1, w / n, 0.244, 0.2, 'stone:#776354')
        k.box(x, 2.331, 0.092, w / n, 0.078, 0.125, iron)
      }
      if (!store) {
        k.box(w * 0.5, 2.813, 0.23, w, 0.778, 0.047, '#302c28')
        k.sign(w * 0.5, 2.815, 0.262, 4.24, 0.57, 'FRANCO MANCA', '#302c28', '#f4efde')
      } else {
        k.box(w * 0.5, 2.98, 0.124, w, 1.048, 0.209, '#212623')
        if (i < 2) k.sign(w * 0.5, 2.968, 0.246, 1.8, 0.792, 'M&S', '#212623', '#f3efdc')
      }
    })
  }
}

// Samples from actual traders' goods. Counters are inset from the
// measured awnings. No customer, seller or vehicle is baked into them.
function fabrics() {
  const p = new Panels(640, 426)
  for (const n of [14, 19, 46, 94]) {
    p.level = counterLevel(n)
    p.patch(display(n, 0.439), 0.037, 0.965, 0.906, 2.194, [58, 183, 141, 189, 143, 253, 63, 262])
    p.patch(display(n, 0.145), 0.071, 0.89, 0.14, 0.896, [185, 279, 244, 266, 236, 291, 187, 317])
  }
  return p.geometry()
}
function seafood() {
  const p = new Panels(640, 589)
  for (const n of [10, 98]) {
    p.level = counterLevel(n)
    p.patch(display(n, 0.145), 0.034, 0.954, 0.843, 1.212, [95, 333, 392, 311, 397, 377, 103, 474])
    p.patch(display(n, 0.225), 0.052, 0.949, 0.168, 0.839, [131, 507, 472, 374, 470, 403, 134, 554])
  }
  return p.geometry()
}
function dimSum() {
  const p = new Panels(640, 426)
  for (const n of [31, 55]) {
    p.level = counterLevel(n)
    p.patch(display(n, 0.9), 0.038, 0.95, 0.9, 2.207, [294, 169, 351, 169, 355, 242, 297, 242])
    p.patch(display(n, 0.124), 0.248, 0.727, 1.756, 2.147, [286, 120, 328, 119, 329, 155, 286, 157])
    p.patch(display(n, 0.154), 0.039, 0.95, 0.404, 0.831, [233, 243, 310, 245, 311, 292, 234, 297])
  }
  return p.geometry()
}
function sweets() {
  const p = new Panels(640, 512)
  p.level = counterLevel(111)
  p.patch(display(111, 0.22), 0.043, 0.96, 0.065, 0.892, [275, 380, 458, 378, 455, 415, 277, 419])
  for (const n of [70, 111]) {
    p.level = counterLevel(n)
    p.patch(display(n, 0.158), 0.035, 0.96, 0.88, 1.162, [76, 377, 256, 367, 256, 388, 81, 400])
    p.patch(display(n, 0.328), 0.035, 0.96, 1.151, 1.424, [76, 377, 256, 367, 256, 388, 81, 400])
    p.patch(display(n, 0.718), 0.035, 0.96, 1.52, 1.861, [76, 377, 256, 367, 256, 388, 81, 400])
  }
  return p.geometry()
}

// Fill obscured display windows with the Sidney Street M&S.
function sales() {
  const p = new Panels(960, 640)
  p.level = marketLevel(department[0])
  for (const wall of department) {
    const n = Math.round(length(...wall) / 5.12)
    for (let j = 0; j < n; j++)
      p.patch(wall, j / n, (j + 1) / n, 0.22, 2.39, [604, 303, 848, 286, 850, 393, 601, 353], 0.127)
  }
  return p.geometry()
}

const sources = [
  { url: '/sidney-south/1020.jpg', surface: sales, exposure: 1.27 },
  { url: '/market-hill/43.jpg', surface: fabrics, exposure: 1.57 },
  { url: '/market-hill/119.jpg', surface: dimSum, exposure: 1.31 },
  { url: '/market-hill/124.jpg', surface: seafood, exposure: 0.97 },
  { url: '/market-hill/146.jpg', surface: sweets, exposure: 1.53 },
  { url: '/market-hill/53.jpg', surface: marks, exposure: 0.88 },
  { url: '/market-hill/82.jpg', surface: crescent, exposure: 0.83 },
  { url: '/market-hill/42.jpg', surface: upperStore, exposure: 0.91 },
]
function Elevation({ url, surface, exposure }: (typeof sources)[number]) {
  const map = photo(url, 'opening')
  const geom = useMemo(surface, [surface])
  useProjectionRange(map, geom)
  const mat = useMemo(() => {
    map.colorSpace = T.SRGBColorSpace
    map.anisotropy = 8
    const m = new T.MeshStandardMaterial({ map, roughness: 0.87, color: new T.Color().setScalar(exposure) })
    m.onBeforeCompile = (shader) => {
      shader.uniforms.masonry = { value: texture('stone') }
      shader.uniforms.nightGlow = nightGlow
      shader.vertexShader =
        'varying vec3 location3;\n' +
        shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nlocation3=position;')
      shader.fragmentShader =
        'varying vec3 location3; uniform sampler2D masonry; uniform float nightGlow;\n' +
        shader.fragmentShader.replace(
          '#include <emissivemap_fragment>',
          `
        #include <emissivemap_fragment>
        diffuseColor.rgb *= .88+.27*texture2D(masonry,vec2(location3.x+location3.z,location3.y)*.52).g;
        float blueWindow=smoothstep(.006,.046,diffuseColor.b-diffuseColor.r);
        totalEmissiveRadiance+=nightGlow*blueWindow*vec3(.27,.122,.041);
      `
        )
    }
    return m
  }, [map, exposure])
  useEffect(
    () => () => {
      geom.dispose()
      mat.dispose()
    },
    [geom, mat]
  )
  return <mesh geometry={geom} material={mat} receiveShadow />
}
export function MarketPhoto() {
  return (
    <>
      <Model paint={shopDetails} />
      {sources.map((s) => (
        <Elevation key={s.url} {...s} />
      ))}
    </>
  )
}
