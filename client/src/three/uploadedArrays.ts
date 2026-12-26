import { InterleavedBufferAttribute, Mesh, type BufferAttribute, type Group } from 'three'

// WebGL takes its own copy of every buffer. The arrays of a drawn street are
// as large again, and nobody reads most of them a second time. Let each one go
// as soon as it is uploaded. A lost context therefore needs new streets.
export const uploadedBytes = new WeakMap<object, number>()

function release(this: BufferAttribute) {
  uploadedBytes.set(this, this.array.byteLength)
  this.array = new (this.array.constructor as new (length: number) => BufferAttribute['array'])(0)
}

/** For a street of the live walk. Shapes which other streets share stay whole. */
export function releaseUploads(model: Group) {
  model.traverse((object) => {
    if (!(object instanceof Mesh)) return
    const { geometry, material } = object
    if (geometry.userData.shared) return
    // The choice between two sizes of a scan or photograph looks for the
    // nearest triangle that has it. Keep the corners of textured surfaces.
    const plain = [material].flat().every((m) => !m.map && !m.normalMap && !m.roughnessMap)
    if (!geometry.boundingSphere) geometry.computeBoundingSphere()
    for (const name in geometry.attributes) {
      const attribute = geometry.attributes[name]
      if (attribute instanceof InterleavedBufferAttribute || (name === 'position' && !plain)) continue
      attribute.onUpload(release)
    }
    if (plain) geometry.index?.onUpload(release)
  })
}
