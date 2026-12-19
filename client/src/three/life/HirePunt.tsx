import { useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as T from 'three'
import type { Pose } from '@camwalk/shared'
import { millBerth } from './millBerth'
import { berthBusy, type VisitingPunts } from './selfHire'

const sides = [-1, 1]
const walnut = 0x583524,
  mahogany = 0x885237,
  brass = 0xe7b155,
  teal = 0x116363

// Flat ends like the Mill Lane fleet. The till is aft (+Z), so a player
// stepping off the landing faces the bow (-Z). All the woodwork is one draw.
function hireHull() {
  const hull = new T.InstancedMesh(new T.BoxGeometry(), new T.MeshLambertMaterial(), 88)
  hull.count = 0
  hull.receiveShadow = true
  const part = new T.Object3D()
  const colour = new T.Color()
  function box(x: number, y: number, z: number, w: number, h: number, d: number, rgb: number, rx = 0, ry = 0) {
    part.position.set(x, y, z)
    part.scale.set(w, h, d)
    part.rotation.set(rx, ry, 0)
    part.updateMatrix()
    hull.setMatrixAt(hull.count, part.matrix)
    hull.setColorAt(hull.count++, colour.setHex(rgb))
  }

  // A dark joint shows between boards. Walking surfaces at 0.115 and 0.40.
  box(0, 0.023, 0, 1.28, 0.124, 7.4, walnut)
  box(0, 0.225, 2.85, 1.13, 0.28, 1.7, mahogany)
  box(0, 0.225, -3.25, 1.13, 0.28, 0.9, mahogany)
  for (let i = -3; i <= 3; i++) {
    const oak = [0xc79562, 0xbf8b58, 0xcca273, 0xbd8c5f][Math.abs(i)]
    box(i * 0.164, 0.1, -0.4, 0.157, 0.03, 4.8, oak)
    box(i * 0.157, 0.3825, 2.85, 0.15, 0.035, 1.7, oak)
    box(i * 0.157, 0.3825, -3.25, 0.15, 0.035, 0.9, oak)
  }
  for (const s of sides) {
    box(s * 0.61, 0.154, 0, 0.09, 0.38, 7.395, mahogany)
    box(s * 0.61, 0.37, 0, 0.12, 0.06, 7.4, walnut)
    box(s * 0.654, 0.26, 0, 0.018, 0.142, 7.39, teal)
    box(s * 0.659, 0.191, 0, 0.013, 0.022, 7.39, brass)
    for (const z of [-2.67, -0.4, 1.87]) {
      box(s * 0.545, 0.223, z, 0.059, 0.232, 0.079, walnut)
      box(s * 0.61, 0.401, z, 0.027, 0.007, 0.027, brass)
    }
    for (const end of sides) box(s * 0.61, 0.391, end * 3.62, 0.116, 0.025, 0.085, brass)
    // Two pairs of opposed seats, with a clear central aisle.
    for (const end of sides) {
      const x = s * 0.417
      const z = -0.4 + end * 1.625
      box(x, 0.164, z, 0.298, 0.098, 0.66, teal)
      box(x, 0.204, z - end * 0.325, 0.294, 0.016, 0.024, 0x76b4a2)
      box(x, 0.35, z + end * 0.36, 0.315, 0.46, 0.066, walnut, end * 0.18)
      box(x, 0.38, z + end * 0.307, 0.286, 0.343, 0.07, teal, end * 0.18)
      box(x, 0.5, z + end * 0.327, 0.284, 0.017, 0.08, 0x76b4a2, end * 0.18)
    }
    // Cleats at the bow, leaving the stern edge flush for boarding.
    box(s * 0.43, 0.437, -3.44, 0.058, 0.076, 0.071, walnut)
    box(s * 0.43, 0.476, -3.44, 0.057, 0.034, 0.208, brass)
  }

  // Inlaid tread with two forward-facing chevrons, in the landing colours.
  box(0, 0.4, 2.85, 0.9, 0.004, 1.37, brass)
  box(0, 0.402, 2.85, 0.84, 0.003, 1.31, teal)
  for (const s of sides) {
    for (const z of [2.73, 2.99]) box(s * 0.103, 0.403, z, 0.056, 0.004, 0.301, 0xffdf99, 0, s * 0.89)
  }
  return hull
}

// Tapered streaks at the trailing corners. Stretch with speed and
// swap ends when backing up, with no particles or geometry updates per stroke.
function makeWake() {
  const points: number[] = []
  const indices: number[] = []
  for (const s of sides) {
    for (const offset of [0, 0.17]) {
      for (let i = 0; i <= 6; i++) {
        const base = points.length / 3
        const f = i / 6
        const x = 0.59 + f * (0.8 - 0.22 * f) - offset
        const width = 0.046 * Math.sin(Math.PI * f)
        points.push(s * x, 0, f + offset, s * (x + width), 0, f + offset)
        if (i > 0) indices.push(base - 2, base - 1, base, base, base - 1, base + 1)
      }
    }
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  geometry.setIndex(indices)
  const material = new T.MeshBasicMaterial({
    color: 0xd5eee1,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
  })
  material.forceSinglePass = true
  return new T.Mesh(geometry, material)
}

export function HirePunt({ pose, visitors }: { pose: { current: Pose }; visitors?: VisitingPunts }) {
  const hull = useMemo(hireHull, [])
  const wake = useMemo(makeWake, [])
  useEffect(
    () => () => {
      hull.dispose()
      hull.geometry.dispose()
      hull.material.dispose()
      wake.geometry.dispose()
      wake.material.dispose()
    },
    [hull, wake]
  )
  useFrame(({ camera, clock }) => {
    const boat = pose.current.punt
    if (!boat && !visitors) {
      hull.visible = false
      return
    }
    const { x, z, yaw } = boat ?? millBerth
    const speed = boat?.speed ?? 0
    hull.position.set(x, 0, z)
    hull.visible = camera.position.distanceToSquared(hull.position) < 140 ** 2
    if (!hull.visible) return
    // A fresh hire only appears once the last visitor has cleared the slot.
    if (!boat && visitors && berthBusy(visitors)) {
      hull.visible = false
      return
    }
    hull.rotation.y = yaw
    const strength = Math.min(1, Math.abs(speed) / 1.7)
    wake.visible = strength > 0.04
    if (!wake.visible) return
    wake.position.set(0, 0.01, Math.sign(speed) * 3.52)
    wake.rotation.y = speed < 0 ? Math.PI : 0
    wake.scale.z = 0.3 + strength * 1.7
    wake.material.opacity = strength * (0.37 + 0.05 * Math.sin(clock.elapsedTime * 4))
  })
  return (
    <primitive object={hull}>
      <primitive object={wake} />
    </primitive>
  )
}
