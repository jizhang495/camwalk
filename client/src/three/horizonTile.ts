import { BufferAttribute, BufferGeometry, DynamicDrawUsage, Mesh, Sphere, type Material } from 'three'

// CWH2, little-endian. The header contains magic, vertex/index/owner counts
// (u32), then a signed XYZ origin in centimetres (i32). Each owner stores its
// exclusive index end (u32), name length (u8) and UTF-8 bytes. Positions are
// deltas from the previous XYZ, indices from the previous index. Unsigned
// typed array writes wrap negative differences and their inverse exactly.
export const maxTileBytes = 16 * 1024 * 1024
export const tileFormat = {
  magic: 0x32485743,
  header: 28,
  owners: 1024,
  vertices: 1 << 20,
  indices: 3 << 20,
  extent: 1_000_000, // centimetres from the survey origin
}

function check(valid: boolean) {
  if (!valid) throw new Error('Invalid horizon tile')
}

// WebGL reserves the largest representable index for primitive restart.
export function tileLayout(offset: number, vertices: number, indices: number) {
  check(
    new Uint8Array(new Uint16Array([1]).buffer)[0] === 1 &&
      vertices >= 3 &&
      vertices <= tileFormat.vertices &&
      vertices <= indices &&
      indices <= tileFormat.indices &&
      indices % 3 === 0
  )
  const Index = vertices <= 65535 ? Uint16Array : Uint32Array
  const positions = (offset + 3) & ~3
  const colours = positions + vertices * 6
  const start = (colours + vertices * 3 + 3) & ~3
  const length = start + indices * Index.BYTES_PER_ELEMENT
  check(length <= maxTileBytes)
  return { Index, positions, colours, start, length }
}

export type HorizonTile = {
  mesh: Mesh
  bytes: number
  hasDistantDetail: boolean
  update(covered: (owner: string) => boolean, leaves?: boolean): void
  dispose(): void
}

type Owner = { key: string; visible: boolean; indices: Uint16Array | Uint32Array }

// Takes ownership of the inflated tile. Recover positions and indices in
// place so that the GPU attributes and owner ranges need no staging copies.
export function decodeTile(data: ArrayBuffer, material: Material, foliage?: Material): HorizonTile {
  check(data.byteLength >= tileFormat.header && data.byteLength <= maxTileBytes)
  const header = new DataView(data)
  const vertices = header.getUint32(4, true)
  const count = header.getUint32(8, true)
  const owners = header.getUint32(12, true)
  const magic = header.getUint32(0, true)
  check(magic === tileFormat.magic && owners > 0 && owners <= tileFormat.owners)
  const origin = [16, 20, 24].map((offset) => header.getInt32(offset, true))
  check(origin.every((c) => Math.abs(c) <= tileFormat.extent))

  let cursor = tileFormat.header
  let previous = 0
  const ends = new Map<string, number>()
  const decoder = new TextDecoder('utf-8', { fatal: true })
  for (let i = 0; i < owners; i++) {
    check(cursor + 5 <= data.byteLength)
    const end = header.getUint32(cursor, true)
    const length = header.getUint8(cursor + 4)
    cursor += 5
    check(end > previous && end <= count && end % 3 === 0 && cursor + length <= data.byteLength)
    const key = decoder.decode(new Uint8Array(data, cursor, length))
    check(key.trim().length > 0 && !ends.has(key))
    ends.set(key, end)
    cursor += length
    previous = end
  }
  check(previous === count)
  const layout = tileLayout(cursor, vertices, count)
  check(layout.length === data.byteLength)
  const positions = new Uint16Array(data, layout.positions, vertices * 3)
  const colours = new Uint8Array(data, layout.colours, vertices * 3)
  const indices = new layout.Index(data, layout.start, count)
  for (let i = 3; i < positions.length; i++) positions[i] += positions[i - 3]
  check(indices[0] < vertices)
  for (let i = 1; i < count; i++) {
    indices[i] += indices[i - 1]
    check(indices[i] < vertices)
  }

  const groups: Owner[] = []
  let start = 0
  for (const [key, end] of ends) {
    groups.push({ key, visible: true, indices: indices.subarray(start, end) })
    start = end
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(positions, 3))
  geometry.setAttribute('color', new BufferAttribute(colours, 3, true))
  geometry.computeBoundingBox()
  const box = geometry.boundingBox!
  check(origin.every((c, axis) => c + box.max.getComponent(axis) <= tileFormat.extent))
  geometry.boundingSphere = box.getBoundingSphere(new Sphere())
  const index = new BufferAttribute(indices.slice(), 1).setUsage(DynamicDrawUsage)
  geometry.setIndex(index)
  geometry.setDrawRange(0, count)
  // Put the tree owners at the end once. Switching between one draw and
  // a separate leaf pass can then reuse the identical index buffer.
  const firstTree = foliage ? groups.filter((g) => !g.key.startsWith('tree:')).length : groups.length
  const split = firstTree < groups.length
  if (split) groups.sort((a, b) => Number(a.key.startsWith('tree:')) - Number(b.key.startsWith('tree:')))
  const mesh = new Mesh(geometry, split ? [material, foliage!] : material)
  mesh.position.fromArray(origin).multiplyScalar(0.01)
  mesh.scale.setScalar(0.01)
  mesh.matrixAutoUpdate = false
  mesh.updateMatrix()
  let initial = split
  let wallCount = 0
  let cutouts = false

  return {
    mesh,
    hasDistantDetail: false,
    // CPU file + mutable index copy, GPU position, colour and index buffers.
    bytes: data.byteLength + 2 * indices.byteLength + vertices * 9,
    update(covered, leaves = true) {
      let changed = initial
      initial = false
      this.hasDistantDetail = false
      for (let i = 0; i < groups.length; i++) {
        const group = groups[i]
        const visible = !covered(group.key)
        if (visible && group.key !== 'land') this.hasDistantDetail = true
        if (visible !== group.visible) {
          group.visible = visible
          changed = true
        }
      }
      if (changed) {
        let n = 0
        wallCount = 0
        for (const [i, group] of groups.entries()) {
          if (!group.visible) continue
          index.array.set(group.indices, n)
          n += group.indices.length
          if (i < firstTree) wallCount = n
        }
        geometry.setDrawRange(0, n)
        if (n) {
          index.clearUpdateRanges()
          index.addUpdateRange(0, n)
          index.needsUpdate = true
        }
      }
      const n = geometry.drawRange.count
      const show = split && leaves && n > wallCount
      if (split && (changed || show !== cutouts)) {
        geometry.clearGroups()
        const solid = show ? wallCount : n
        if (solid) geometry.addGroup(0, solid, 0)
        if (show) geometry.addGroup(solid, n - solid, 1)
        cutouts = show
      }
      mesh.visible = n > 0
    },
    dispose() {
      geometry.dispose()
    },
  }
}
