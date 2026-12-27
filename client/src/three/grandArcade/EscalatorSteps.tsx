import {
  Box3,
  BufferGeometry,
  Color,
  DynamicDrawUsage,
  Float32BufferAttribute,
  InstancedMesh,
  Matrix4,
  Sphere,
  Vector3,
} from 'three'
import { arcadeFloor, hallPoint, hallYaw } from '../arcadePlan'
import { riverTime, surface } from '../materials'
import { escalatorHeight, type Escalator } from './escalators'

// One folded steel step, repeated in both directions in a single draw.
// The front face retracts behind the previous step on the level runs.
function tread(width: number, depth: number, rise: number) {
  const positions: number[] = [],
    colours: number[] = [],
    indices: number[] = []
  function fold(y: number, z: number, top: number, end: number, tint: string, a = 1, b = 1) {
    const i = positions.length / 3,
      x = width / 2
    positions.push(-x, y, z, -x, top, end, x, top, end, x, y, z)
    const { r, g, b: blue } = new Color(tint)
    for (const shade of [a, b, b, a]) colours.push(r * shade, g * shade, blue * shade)
    indices.push(i, i + 1, i + 2, i, i + 2, i + 3)
  }
  const edge = depth / 2
  fold(-rise - 0.002, -edge, -0.01, -edge, '#87929c', 0.52)
  fold(-0.01, -edge, 0, -edge, '#ecc16e')
  fold(0, -edge, 0, -edge + 0.028, '#ffda78')
  fold(0, -edge + 0.028, 0, edge - 0.009, '#adb9be', 1, 0.57)
  // Tuck the trailing edge a millimetre under its neighbour. Separately
  // rounded instance transforms otherwise leave hairline gaps on the rise.
  fold(0, edge - 0.009, -0.001, edge + 0.001, '#34424e')
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('color', new Float32BufferAttribute(colours, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

// Travel an integral number of pitches between combs. The extra step is
// always under a landing plate at wraparound, including on the down lane.
export function movingSteps(e: Escalator) {
  const count = Math.round((2 * e.comb * e.rise) / (e.run * 0.2)),
    pitch = (2 * e.comb) / count
  const geometry = tread(e.track - 0.38, pitch, (pitch * e.rise) / e.run)
  const material = surface('metal')
  material.vertexColors = true
  const mesh = new InstancedMesh(geometry, material, 2 * (count + 1))
  mesh.name = e.id + '-steps'
  mesh.receiveShadow = true
  mesh.instanceMatrix.setUsage(DynamicDrawUsage)
  mesh.boundingBox = new Box3(
    new Vector3(-e.width / 2, -0.23, -e.depth / 2),
    new Vector3(e.width / 2, e.rise + 0.03, e.depth / 2)
  )
  mesh.boundingSphere = mesh.boundingBox.getBoundingSphere(new Sphere())
  const [x, z] = hallPoint(e.x, e.s)
  mesh.position.set(x, arcadeFloor + e.base, z)
  mesh.rotation.y = hallYaw + e.yaw
  const place = new Matrix4(),
    lane = (e.up * e.track) / 2
  let previous = -1
  function advance() {
    // Use the city's frame clock so mirror and stereo views stay in phase.
    const time = riverTime.value
    if (previous === time) return
    previous = time
    const shift = (time * e.speed) % pitch
    for (let i = 0; i <= count; i++) {
      const station = i * pitch - e.comb
      const up = station - pitch * 0.5 + shift
      const down = station + pitch * 0.5 - shift
      mesh.setMatrixAt(i, place.makeTranslation(lane, escalatorHeight(e, up) - e.base + 0.013, up))
      mesh.setMatrixAt(
        i + count + 1,
        place.makeTranslation(-lane, escalatorHeight(e, down) - e.base + 0.013, down)
      )
    }
    mesh.instanceMatrix.needsUpdate = true
  }
  advance()
  mesh.onBeforeRender = advance
  return mesh
}
