import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { BicyclePose, Pose } from '@camwalk/shared'
import { rideableBicycle } from './furniture'
import { Kit } from './kit'
import { walkHeight } from './walkHeight'

type Body = { torso: T.Mesh; upper: T.Mesh[]; lower: T.Mesh[]; hip: T.Mesh[]; knee: T.Mesh[] }
type Boots = { legs: T.Mesh[]; feet: T.Mesh[] }

const down = new T.Vector3(0, -1, 0)
const radius = 0.355
const hub = 0.536

// Bake the small fittings and spokes into five rigid parts, using the
// rider's own vertex colours, fade shader and shadow pass. The parked
// model faces +Z, so turn it round before moving the mechanical pivots.
function part(kit: Kit, torso: T.Mesh, y = 0, z = 0) {
  const pieces: T.BufferGeometry[] = []
  kit.visitGeometry({
    instance(geometry, matrix, _, color) {
      const g = geometry.index ? geometry.toNonIndexed() : geometry.clone()
      g.deleteAttribute('uv')
      g.applyMatrix4(matrix)
      const rgb = new Float32Array(g.getAttribute('position').count * 3)
      for (let i = 0; i < rgb.length; i += 3) color.toArray(rgb, i)
      g.setAttribute('color', new T.BufferAttribute(rgb, 3))
      pieces.push(g)
    },
    triangle() {
      throw new Error('Bicycle parts must use Kit primitives')
    },
  })
  const geometry = mergeGeometries(pieces)!.rotateY(Math.PI).translate(0, -y, -z)
  const mesh = new T.Mesh(geometry, torso.material)
  mesh.position.set(0, y, z)
  return mesh
}

export function riddenBicycle(person: T.Group, body: Body, face: T.Object3D, { legs, feet }: Boots) {
  const rig = new T.Group()
  const frame = new Kit()
  const parts = { rear: new Kit(), front: new Kit(), fork: new Kit(), crank: new Kit() }
  rideableBicycle(frame, parts)
  const rear = part(parts.rear, body.torso, radius, hub)
  const front = part(parts.front, body.torso, radius, -hub)
  const fork = part(parts.fork, body.torso, 0.822, -0.396)
  const crank = part(parts.crank, body.torso, 0.317, 0.016)
  front.position.sub(fork.position)
  fork.add(front)
  rig.add(part(frame, body.torso), rear, fork, crank, ...legs, ...feet)
  rig.traverse((child) => {
    child.castShadow = child.receiveShadow = true
    child.customDepthMaterial = body.torso.customDepthMaterial
  })
  rig.visible = false
  person.add(rig)
  const rider = [body.torso, face, ...body.hip, ...body.upper, ...body.lower]

  const waist = new T.Vector3()
  const start = new T.Vector3()
  const end = new T.Vector3()
  const joint = new T.Vector3()
  const axis = new T.Vector3()
  function link(mesh: T.Mesh, a: T.Vector3, b: T.Vector3, length: number) {
    mesh.position.copy(a)
    axis.subVectors(b, a)
    mesh.scale.y = axis.length() / length
    mesh.quaternion.setFromUnitVectors(down, axis.normalize())
  }
  // Project the preferred knee or elbow bend perpendicular to the reach.
  // The two segments meet at the joint while hands and soles stay pinned.
  function bend(upper: T.Mesh, lower: T.Mesh, a: number, b: number, boneLength?: number) {
    axis.subVectors(end, start)
    const d = axis.length()
    const along = (a * a - b * b + d * d) / (2 * d)
    axis.normalize()
    joint.addScaledVector(axis, -joint.dot(axis)).normalize()
    joint
      .multiplyScalar(Math.sqrt(Math.max(0, a * a - along * along)))
      .add(start)
      .addScaledVector(axis, along)
    link(upper, start, joint, boneLength ?? a)
    link(lower, joint, end, boneLength ?? b)
  }

  function animate({ speed, lean }: BicyclePose, pose: Pose, look: number, dt: number) {
    if (!rig.visible) {
      rig.visible = true
      rig.add(...rider)
      for (const knee of body.knee) knee.visible = false
    }
    const { x, y, z, yaw, bodyYaw = yaw } = pose
    const dx = hub * Math.sin(bodyYaw)
    const dz = hub * Math.cos(bodyYaw)
    const ahead = walkHeight(x - dx, z - dz, y)
    const behind = walkHeight(x + dx, z + dz, y)
    const slope =
      Math.max(Math.abs(ahead - y), Math.abs(behind - y)) < 0.35 ? Math.atan2(ahead - behind, 2 * hub) : 0
    rig.rotation.set(T.MathUtils.damp(rig.rotation.x, slope, 15, dt), 0, lean)
    fork.rotation.y = 1.1 * lean
    const roll = (speed * Math.min(dt, 0.1)) / radius
    rear.rotation.x -= roll
    front.rotation.x = rear.rotation.x
    crank.rotation.x -= roll / 2.6

    // Settle onto the saddle and plant the right foot when stopped.
    const stop = 1 - T.MathUtils.smoothstep(Math.abs(speed), 0, 1.25)
    waist.set(0, 1.04 - stop * 0.115, 0.2 + stop * 0.03)
    const torso = body.torso
    torso.rotation.set(-0.4 + 0.16 * stop, 0, 0)
    torso.scale.y = 1
    torso.position.set(0, -0.82, 0).applyQuaternion(torso.quaternion).add(waist)
    face.position.set(0, 0.77, 0).applyQuaternion(torso.quaternion).add(waist)
    face.rotation.set(look * 0.5 - 0.06, 0.6 * Math.sin(yaw - bodyYaw), -lean * 0.6)
    for (let i = 0; i < 2; i++) {
      const side = i ? 1 : -1
      start.set(side * 0.12, waist.y, waist.z)
      end
        .set(side * 0.135, -side * 0.126, 0)
        .applyQuaternion(crank.quaternion)
        .add(crank.position)
      end.y += 0.115
      end.z += 0.06
      if (i) end.lerp(joint.set(0.255, 0.1, 0.16), stop)
      joint.set(side * 0.19, 0, -1)
      bend(body.hip[i], legs[i], 0.39, 0.39, 0.36)
      feet[i].position.copy(end).y += 0.36

      start
        .set(side * 0.253, 0.464, 0)
        .applyQuaternion(torso.quaternion)
        .add(waist)
      end
        .set(side * 0.217, 1.07 - 0.822, -0.273 + 0.396)
        .applyQuaternion(fork.quaternion)
        .add(fork.position)
      joint.set(side * 0.65, -1, 0.35)
      bend(body.upper[i], body.lower[i], 0.286, 0.275)
    }
  }

  function release() {
    if (!rig.visible) return
    rig.visible = false
    person.add(...rider)
    for (const knee of body.knee) knee.visible = true
    for (const mesh of rider) {
      mesh.quaternion.identity()
      mesh.scale.y = 1
    }
    body.torso.position.set(0, 0, 0)
    face.position.set(0, 0, 0)
  }
  return { animate, release }
}
