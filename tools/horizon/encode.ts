import { gzipSync } from 'node:zlib'
import { tileFormat, tileLayout } from '../../client/src/three/horizonTile'
import type { Point, RGB, TriangleSink } from './types'

type Bounds = [number, number, number, number, number, number]

function centimetres(value: number) {
  const cm = Math.round(value * 100)
  if (!Number.isFinite(cm) || Math.abs(cm) > tileFormat.extent) throw new Error('Invalid horizon coordinate')
  return cm
}

function channel(value: number) {
  if (!Number.isFinite(value)) throw new Error('Invalid horizon colour')
  return Math.max(0, Math.min(255, Math.round(value * 255)))
}

function pack(colour: RGB) {
  return (channel(colour[0]) << 16) | (channel(colour[1]) << 8) | channel(colour[2])
}

function quantise([x, y, z]: Point): Point {
  return [centimetres(x), centimetres(y), centimetres(z)]
}

// Cull collapsed triangles before assigning vertices or expanding bounds.
function collapsed(a: Point, b: Point, c: Point) {
  const x = b[0] - a[0],
    y = b[1] - a[1],
    z = b[2] - a[2]
  const u = c[0] - a[0],
    v = c[1] - a[1],
    w = c[2] - a[2]
  return x * v === y * u && x * w === z * u && y * w === z * v
}

export class TileEncoder {
  private readonly owners = new Map<string, number[]>()
  private readonly vertices = new Map<string, number>()
  private readonly positions: number[] = []
  private readonly colours: number[] = []
  private readonly min = [Infinity, Infinity, Infinity]
  private readonly max = [-Infinity, -Infinity, -Infinity]
  private count = 0

  get triangles() {
    return this.count / 3
  }

  private vertex(point: Point, rgb: number) {
    const key = point.join(',') + ',' + rgb
    const hit = this.vertices.get(key)
    if (hit !== undefined) return hit
    const index = this.vertices.size
    if (index >= tileFormat.vertices) throw new Error('Too many horizon vertices')
    this.vertices.set(key, index)
    for (let i = 0; i < 3; i++) {
      this.min[i] = Math.min(this.min[i], point[i])
      this.max[i] = Math.max(this.max[i], point[i])
      this.positions.push(point[i])
    }
    this.colours.push(rgb >> 16, (rgb >> 8) & 255, rgb & 255)
    return index
  }

  sink(key: string): TriangleSink {
    if (!key.trim()) throw new Error('Empty horizon owner')
    const indices = this.owners.get(key) ?? []
    this.owners.set(key, indices)
    return (a, b, c, colour, atB, atC) => {
      const p = quantise(a),
        q = quantise(b),
        r = quantise(c)
      if (collapsed(p, q, r)) return
      if (this.count >= tileFormat.indices) throw new Error('Too many horizon indices')
      const rgb = pack(colour)
      indices.push(
        this.vertex(p, rgb),
        this.vertex(q, atB ? pack(atB) : rgb),
        this.vertex(r, atC ? pack(atC) : rgb)
      )
      this.count += 3
    }
  }

  finish(): { bytes: Uint8Array; bounds: Bounds; triangles: number; memory: number } {
    if (!this.count) throw new Error('Empty horizon tile')
    if (this.max.some((c, i) => c - this.min[i] > 65535))
      throw new Error('Horizon tile exceeds 655.35 m, bounds in cm ' + this.min + ' to ' + this.max)
    const encoder = new TextEncoder()
    const groups = []
    let cursor = tileFormat.header
    for (const [key, indices] of this.owners) {
      if (!indices.length) continue
      const name = encoder.encode(key)
      if (name.length > 255) throw new Error('Horizon owner name too long')
      groups.push({ name, indices })
      cursor += 5 + name.length
    }
    if (groups.length > tileFormat.owners) throw new Error('Too many horizon owners')
    const layout = tileLayout(cursor, this.vertices.size, this.count)
    const data = new ArrayBuffer(layout.length)
    const header = new DataView(data)
    header.setUint32(0, tileFormat.magic, true)
    header.setUint32(4, this.vertices.size, true)
    header.setUint32(8, this.count, true)
    header.setUint32(12, groups.length, true)
    this.min.forEach((c, axis) => header.setInt32(16 + 4 * axis, c, true))

    const positions = new Uint16Array(data, layout.positions, this.positions.length)
    for (let i = 0; i < positions.length; i++) positions[i] = this.positions[i] - this.min[i % 3]
    new Uint8Array(data, layout.colours, this.colours.length).set(this.colours)
    const output = new layout.Index(data, layout.start, this.count)
    cursor = tileFormat.header
    let end = 0
    for (const { name, indices } of groups) {
      output.set(indices, end)
      end += indices.length
      header.setUint32(cursor, end, true)
      header.setUint8(cursor + 4, name.length)
      new Uint8Array(data, cursor + 5, name.length).set(name)
      cursor += 5 + name.length
    }
    // Repeated dimensions and local triangle patterns compress well as
    // deltas. Work backwards to preserve each predecessor until it is read.
    for (let i = positions.length - 1; i >= 3; i--) positions[i] -= positions[i - 3]
    for (let i = output.length - 1; i > 0; i--) output[i] -= output[i - 1]
    return {
      bytes: gzipSync(new Uint8Array(data), { level: 9 }),
      bounds: [...this.min, ...this.max].map((c) => c / 100) as Bounds,
      triangles: this.triangles,
      memory: data.byteLength + 2 * output.byteLength + this.vertices.size * 9,
    }
  }
}
