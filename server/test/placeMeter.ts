import assert from 'node:assert/strict'
import type { BufferGeometry } from 'three'
import type { FarShape } from '../../client/src/three/fittingDetail'
import { Kit } from '../../client/src/three/kit'

/** Counts the faces of a painter and rejects any that are not finite. */
export class Meter extends Kit {
  triangles = 0
  constructor(readonly label: string) {
    super()
  }
  private check(values: number[], detail: string, count: number) {
    // Millions of faces come past here, so only a broken one gets a message.
    if (!values.every(Number.isFinite)) assert.fail(this.label + ' ' + detail + ' ' + values.join())
    this.triangles += count
  }
  private stampTriangles(shape: BufferGeometry) {
    const { attributes, index, drawRange } = shape
    const { position } = attributes
    if (position?.itemSize !== 3 || !Number.isInteger(position.count))
      assert.fail(this.label + ' has invalid stamp positions')
    for (const [name, attribute] of Object.entries(attributes))
      if (attribute.count !== position.count || !attribute.array.every(Number.isFinite))
        assert.fail(this.label + ' has bad stamp ' + name)
    if (index && !index.array.every((i) => Number.isInteger(i) && i >= 0 && i < position.count))
      assert.fail(this.label + ' has a bad stamp index')

    // Distant wheels can share a buffer with the full ones, but only one is drawn.
    const length = (index ?? position).count
    const { start, count } = drawRange
    const n = count === Infinity ? length - start : count
    if (!Number.isInteger(start) || start < 0 || n <= 0 || n % 3 !== 0 || start + n > length)
      assert.fail(this.label + ' has an invalid stamp range')
    return n / 3
  }
  override stamp(...args: Parameters<Kit['stamp']>) {
    const [shape, matrix] = args
    const far = shape.userData.far as FarShape | undefined
    if (far) this.stampTriangles(far.geometry)
    this.check(matrix.elements, 'stamp', this.stampTriangles(shape))
    return super.stamp(...args)
  }
  override tri(...args: Parameters<Kit['tri']>) {
    const [a, b, c, finish, uv] = args
    this.check(uv ? [...a, ...b, ...c, ...uv.flat()] : [...a, ...b, ...c], finish, 1)
    return super.tri(...args)
  }
  override box(...args: Parameters<Kit['box']>) {
    const [x, y, z, w, h, d, finish] = args
    this.check([x, y, z, w, h, d], finish, 12)
    if (!(w > 0 && h > 0 && d > 0)) assert.fail(this.label + ' has an empty box ' + [w, h, d, finish].join())
    return super.box(...args)
  }
  override cyl(...args: Parameters<Kit['cyl']>) {
    this.check(args.slice(0, 6) as number[], 'cylinder', 48)
    return super.cyl(...args)
  }
  override rod(...args: Parameters<Kit['rod']>) {
    this.check(args.slice(0, 7) as number[], 'rod', 24)
    return super.rod(...args)
  }
  override ball(...args: Parameters<Kit['ball']>) {
    this.check(args.slice(0, 6) as number[], 'ball', 80)
    return super.ball(...args)
  }
}
