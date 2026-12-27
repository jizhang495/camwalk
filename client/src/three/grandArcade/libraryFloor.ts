import {
  BufferGeometry,
  Color,
  DataTexture,
  Float32BufferAttribute,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  MeshStandardMaterial,
  RepeatWrapping,
} from 'three'
import { rng } from '../../art/pixel'
import { arcadeFloor, hallPoint, hallYaw } from '../arcadePlan'
import { later, type Kit } from '../kit'
import { libraryLid, libraryPlates } from './libraryDeck'
import { libraryFittings } from './libraryLayout'
import { libraryBase, libraryHead, type LibraryLevel, type LibraryRect } from './libraryPlan'

// Close views of the borrowing machine and fiction aisles show fine,
// undulating threads gathering into checks about half a metre wide.
// Clone a single source for the three levels. Three releases the shared
// WebGL texture when the last of these room-owned maps is disposed.
let checks: DataTexture | undefined
const pitch = 0.45
const aisleX = 106.7
const aisleS = 114.4
function weave() {
  const size = 128
  const pixels = new Uint8Array(size * size * 4).fill(255)
  const random = rng(925)
  const warp: number[] = [],
    weft: number[] = [],
    bend: number[] = []
  for (let i = 0; i < size; i++) {
    const t = (i * Math.PI * 2) / size
    const yarn = (0.5 + 0.5 * Math.cos(15 * t + 6 * Math.sin(t))) ** 4
    warp.push(10 * Math.cos(t) + 32 * yarn)
    weft.push(7 * Math.cos(t) + 23 * yarn)
    bend.push(Math.round(Math.sin(2 * t) + 0.55 * Math.sin(5 * t)))
  }
  for (let v = 0; v < size; v++) {
    for (let u = 0; u < size; u++) {
      const value = 138 + warp[(u + bend[v] + size) % size] + weft[(v + bend[u] + size) % size]
      const at = (v * size + u) * 4
      pixels.fill(Math.round(value + random(28)), at, at + 3)
    }
  }
  const map = new DataTexture(pixels, size, size)
  map.wrapS = map.wrapT = RepeatWrapping
  map.repeat.setScalar(1 / pitch)
  map.magFilter = LinearFilter
  map.minFilter = LinearMipmapLinearFilter
  map.generateMipmaps = true
  map.anisotropy = 4
  return map
}

// The main aisle and the security gates stay blue. Inset panels mark
// the lift, borrowing machines and a break in the long runs of cases.
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/central-library-cambridge
function bands(level: LibraryLevel) {
  const tint = ['#6f1e2c', '#5b6729', '#1d5359'][level - 1]
  const panels = [{ left: level === 1 ? 80.3 : 83, right: 87.65, near: 119.7, far: 121.9, tint }]
  if (level !== 3) {
    panels.push({ left: 76.45, right: 78.5, near: level === 1 ? 110.5 : 113.5, far: 115.95, tint })
    panels.push({ left: 110.8, right: 113.7, near: 117.7, far: 120.3, tint })
  }
  if (level === 1) panels.push({ left: 136.75, right: 155.5, near: 111.65, far: 126.5, tint: '#373734' })
  return panels
}

// Put a vertex at each shelving run and cut the colour changes into the
// same surface. No transparent decals or z offsets at the bands.
function cuts(low: number, high: number, origin: number, edges: number[]) {
  const points = new Set([low, high])
  for (const edge of edges) if (edge > low && edge < high) points.add(edge)
  const step = pitch * 3
  for (let i = Math.ceil((low - origin) / step); origin + i * step < high; i++) {
    const x = origin + i * step
    if (x > low + 0.25 && x < high - 0.25 && !edges.some((edge) => Math.abs(x - edge) < 0.25)) points.add(x)
  }
  return [...points].sort((a, b) => a - b)
}

type Footprint = LibraryRect & { height: number }

function* carpet(k: Kit, level: LibraryLevel, shadows: Footprint[]) {
  const panels = bands(level)
  const blue = '#213555'
  const dye = new Color()
  const positions: number[] = [],
    colours: number[] = [],
    uv: number[] = [],
    indices: number[] = []
  for (const part of libraryPlates(level)) {
    const { left, right, near, far } = part
    const coloured = panels.filter((p) => p.left < right && p.right > left && p.near < far && p.far > near)
    const xs = cuts(
      left,
      right,
      aisleX,
      coloured.flatMap((p) => [p.left, p.right])
    )
    const ss = cuts(
      near,
      far,
      aisleS,
      coloured.flatMap((p) => [p.near, p.far])
    )
    for (let j = 1; j < ss.length; j++) {
      const a = ss[j - 1],
        b = ss[j]
      const row = shadows.filter((f) => f.near < b + 0.7 && f.far > a - 0.7)
      function corner(x: number, s: number, turned: boolean) {
        let dark = 0
        for (const f of row) {
          const dx = Math.max(f.left - x, x - f.right, 0)
          const ds = Math.max(f.near - s, s - f.far, 0)
          const shade = (f.height > 1.3 ? 0.45 : 0.24) * (1 - 2.1 * (dx * dx + ds * ds))
          dark = Math.max(dark, shade)
        }
        const light = 1.43 * (1 - dark)
        positions.push(x, 0, -s)
        // A quarter turn changes the lie of the pile but keeps the checks
        // aligned across adjacent tiles, including cuts at the colour bands.
        if (turned) uv.push(aisleS - s, x - aisleX)
        else uv.push(x - aisleX, s - aisleS)
        colours.push(dye.r * light, dye.g * light, dye.b * light)
      }
      for (let i = 1; i < xs.length; i++) {
        const l = xs[i - 1],
          r = xs[i]
        const tint =
          coloured.find((p) => l >= p.left && r <= p.right && a >= p.near && b <= p.far)?.tint ?? blue
        if (!k.attach) {
          k.tri([l, 0, -a], [r, 0, -a], [r, 0, -b], tint)
          k.tri([l, 0, -a], [r, 0, -b], [l, 0, -b], tint)
          continue
        }
        dye.set(tint)
        const n = positions.length / 3
        const turned = (i + j) % 2 === 1
        corner(l, a, turned)
        corner(r, a, turned)
        corner(r, b, turned)
        corner(l, b, turned)
        indices.push(n, n + 1, n + 2, n, n + 2, n + 3)
      }
      if (xs.length > 20) yield
    }
    yield
  }
  if (!positions.length) return
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('color', new Float32BufferAttribute(colours, 3))
  geometry.setAttribute('uv', new Float32BufferAttribute(uv, 2))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  yield
  const map = (checks ??= weave()).clone()
  const material = new MeshStandardMaterial({ map, vertexColors: true, roughness: 1 })
  const mesh = new Mesh(geometry, material)
  // Kit.attach takes a world transform, independent of the current k.at.
  const [x, z] = hallPoint(0, 0)
  mesh.position.set(x, arcadeFloor + libraryBase(level), z)
  mesh.rotation.y = hallYaw
  k.attach(mesh)
}

function underside(k: Kit, y: number, l: number, r: number, a: number, b: number, colour: string) {
  k.tri([l, y, -a], [l, y, -b], [r, y, -b], colour)
  k.tri([l, y, -a], [r, y, -b], [r, y, -a], colour)
}

// A bevel on the luminous diffuser keeps the tubes visible down long aisles.
function strip(k: Kit, x: number, h: number, s: number) {
  const top = h - 0.022,
    y = h - 0.094
  for (const side of [-1, 1]) {
    const u = x + side * 0.119,
      v = x + side * 0.081
    const a = s + side * 0.71,
      b = s + side * 0.654
    k.tri([u, top, -a], [u, top, -2 * s + a], [v, y, -b], '!#e7e7df')
    k.tri([v, y, -b], [u, top, -2 * s + a], [v, y, -2 * s + b], '!#e7e7df')
    k.tri([u, top, -a], [v, y, -b], [2 * x - u, top, -a], '!#aab0b0')
    k.tri([2 * x - u, top, -a], [v, y, -b], [2 * x - v, y, -b], '!#aab0b0')
  }
  underside(k, y, x - 0.081, x + 0.081, s - 0.654, s + 0.654, '!#fffef6')
}

function* ceiling(k: Kit, level: LibraryLevel, fittings: Footprint[]) {
  const h = libraryHead(level) - libraryBase(level)
  const columns = fittings.filter((f) => f.height >= h - 0.1)
  // Align the panel seams and the slotted service rails across all the
  // separate deck cuts. Keep whole diffusers clear of the three wells.
  for (const { left, right, near, far } of libraryLid(level)) {
    underside(k, h, left, right, near, far, '!#cbcaca')
    for (let s = 110.4; s < far; s += 1.2)
      if (s > near + 0.008 && s < far - 0.008)
        underside(k, h - 0.006, left, right, s - 0.008, s + 0.008, '!#a3a4a3')
    for (let i = -1; ; i++) {
      const x = 75.3 + i * 0.9
      if (x >= right) break
      if (x < left + 0.01 || x > right - 0.01) continue
      if (i % 2 || x < left + 0.16 || x > right - 0.16) {
        underside(k, h - 0.01, x - 0.008, x + 0.008, near, far, '!#a5a5a5')
        continue
      }
      underside(k, h - 0.016, x - 0.155, x + 0.155, near, far, '!#676b70')
      underside(k, h - 0.022, x - 0.136, x + 0.136, near, far, '!#b3b5b4')
      for (let s = 110.4; s < far - 0.73; s += 2.4) {
        if (s < near + 0.73) continue
        if (
          columns.some((f) => x > f.left - 0.16 && x < f.right + 0.16 && s > f.near - 0.75 && s < f.far + 0.75)
        )
          continue
        strip(k, x, h, s)
      }
      if (i % 6 === 0) yield
    }
    yield
  }
}

export function libraryFloorFinish(k: Kit, level: LibraryLevel) {
  const fittings = libraryFittings
    .filter((f) => f.level === level)
    .map((f) => {
      const a = Math.abs(Math.sin(f.yaw)),
        b = Math.abs(Math.cos(f.yaw))
      const w = (b * f.width + a * f.depth) / 2,
        d = (b * f.depth + a * f.width) / 2
      return { left: f.x - w, right: f.x + w, near: f.s - d, far: f.s + d, height: f.height }
    })
  later(k, () => carpet(k, level, fittings))
  later(k, () => ceiling(k, level, fittings))
}
