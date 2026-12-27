import { useContext, useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BoxGeometry,
  CircleGeometry,
  Color,
  DoubleSide,
  DynamicDrawUsage,
  Frustum,
  Group,
  InstancedMesh,
  Matrix4,
  MeshBasicMaterial,
  type MeshStandardMaterial,
  PlaneGeometry,
  Sphere,
  Vector3,
  type Camera,
} from 'three'
import { arcadeFloor, hallPoint, hallYaw } from '../arcadePlan'
import { disposeGroup } from '../kit'
import { StreetConditions, type StreetScene } from '../life/conditions'
import { surface } from '../materials'
import { thresholdDepth } from './retailTypes'
import { gateDepth, shopDoorMotion, shopGates, type ShopGate } from './shopHours'
import type { Section } from './sightlines'

type Rooms = ReadonlyMap<Section, { model?: { visible: boolean } }>
const bronze = new Color('#81664b')
const silver = new Color('#cfcbbe')
const seal = new Color('#373639')
const pitch = 0.157

function door(gate: ShopGate) {
  const [x, z] = hallPoint(gate.x, gate.s)
  const yaw = hallYaw + gate.yaw
  const c = Math.cos(yaw),
    s = Math.sin(yaw)
  const half = gate.opening / 2
  const limit = half + Math.min(gate.pocket, half + 0.04)
  const floor = arcadeFloor + gate.base
  const centre = new Vector3(x - s * gateDepth, floor + gate.head / 2, z - c * gateDepth)
  // Lion Yard's flags fall away under some of the jambs. Extend the
  // bottom rail into its track so that it is continuous across the taper.
  const taper = 1 - (gateDepth - 0.021) / thresholdDepth
  const foot = gate.threshold ? 0.004 + Math.min(0, ...gate.threshold) * taper : 0.012
  const sill = 0.084 + (gate.threshold ? Math.max(0, ...gate.threshold) * taper : 0)
  return {
    gate,
    c,
    s,
    floor,
    half,
    limit,
    foot,
    sill,
    bounds: new Sphere(centre, Math.hypot(limit, gate.head / 2, 0.04)),
    advance: shopDoorMotion(gate),
    elapsed: 0,
    open: -1,
    marks: false,
  }
}

// Pack all visible doors into one draw each for metal, glass and markings.
// A motionless shopfront keeps its buffers until visibility or a leaf changes.
export function shopGlass(gates: readonly ShopGate[] = shopGates) {
  const root = new Group()
  root.name = 'Shop doors'
  const doors = gates.map(door)
  const glass = surface('plateGlass', true) as MeshStandardMaterial
  glass.color.set('#c1d7db')
  glass.side = DoubleSide
  glass.forceSinglePass = true
  const panes = new InstancedMesh(new PlaneGeometry(), glass, doors.length * 2)
  const rails = new InstancedMesh(new BoxGeometry(), surface('metal', true), doors.length * 10)
  const dots = new InstancedMesh(
    new CircleGeometry(0.016, 8),
    new MeshBasicMaterial({ color: '#f9f1dc', side: DoubleSide }),
    doors.reduce((n, d) => n + 4 * Math.ceil(d.half / pitch), 0)
  )
  const parts = [panes, rails, dots]
  const bounds = new Sphere()
  for (const part of parts) {
    part.visible = false
    part.boundingSphere = bounds
    part.frustumCulled = false
    part.instanceMatrix.setUsage(DynamicDrawUsage)
    part.count = 0
    root.add(part)
  }
  const transform = new Matrix4()
  const frustum = new Frustum()

  function paint({
    c,
    s,
    bounds: gateSphere,
    floor,
    gate,
    half,
    limit,
    foot,
    sill,
    open,
    marks,
  }: ReturnType<typeof door>) {
    // Retract behind the fixed sidelights. At narrow piers the trailing
    // edge disappears into its pocket. The leading edge, dots and trim
    // keep their real dimensions and never run into the next display.
    const inner = 0.002 + open * (half + 0.035)
    const outer = Math.min(limit, inner + half - 0.004)
    const span = outer - inner
    if (span <= 0.001) return
    bounds.union(gateSphere)
    const { x, z } = gateSphere.center
    const height = gate.head - 0.012 - foot
    const mid = foot + height / 2
    const paneHeight = gate.head - 0.056 - sill
    function place(part: InstancedMesh, u: number, y: number, w = 1, h = 1, d = 1, tint?: Color) {
      transform.set(c * w, 0, s * d, x + c * u, 0, h, 0, floor + y, -s * w, 0, c * d, z - s * u, 0, 0, 0, 1)
      if (tint) part.setColorAt(part.count, tint)
      part.setMatrixAt(part.count++, transform)
    }
    for (const side of [-1, 1]) {
      const u = (side * (inner + outer)) / 2
      if (span < 0.074) {
        place(rails, u, mid, span, height, 0.038, bronze)
        continue
      }
      place(rails, side * (inner + 0.004), mid, 0.008, height, 0.021, seal)
      place(rails, side * (inner + 0.022), mid, 0.028, height, 0.041, silver)
      place(rails, side * (outer - 0.013), mid, 0.026, height, 0.038, bronze)
      const centre = u + side * 0.005
      place(rails, centre, (sill + foot) / 2, span - 0.062, sill - foot, 0.035, bronze)
      place(rails, centre, gate.head - 0.034, span - 0.062, 0.044, 0.035, bronze)
      place(panes, centre, sill + paneHeight / 2, span - 0.062, paneHeight)
      if (marks) {
        for (let a = inner + 0.112; a < outer - 0.052; a += pitch) {
          place(dots, side * a, 1.052)
          place(dots, side * a, 1.473)
        }
      }
    }
  }

  function step(dt: number, camera: Camera, traffic: StreetScene, rooms: Rooms, xr = false) {
    if (!xr)
      frustum.setFromProjectionMatrix(
        transform.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
      )
    let changed = false
    for (const d of doors) {
      d.elapsed += dt
      const range = camera.position.distanceToSquared(d.bounds.center)
      const visible =
        rooms.get(d.gate.room)?.model?.visible && range <= 48 ** 2 && (xr || frustum.intersectsSphere(d.bounds))
      const open = visible ? d.advance(d.elapsed, camera.position, traffic) : -1
      const marks = open >= 0 && range < 22 ** 2
      if (visible) d.elapsed = 0
      if (d.open === open && d.marks === marks) continue
      d.open = open
      d.marks = marks
      changed = true
    }
    if (!changed) return
    bounds.makeEmpty()
    for (const part of parts) part.count = 0
    for (const d of doors) if (d.open >= 0) paint(d)
    for (const part of parts) {
      part.visible = part.count > 0
      if (!part.visible) continue
      for (const attr of [part.instanceMatrix, part.instanceColor]) {
        if (!attr) continue
        attr.clearUpdateRanges()
        attr.addUpdateRange(0, part.count * attr.itemSize)
        attr.needsUpdate = true
      }
    }
  }
  return { root, step }
}

export function ShopDoors({ rooms }: { rooms: Rooms }) {
  const traffic = useContext(StreetConditions)
  const { root, step } = useMemo(() => shopGlass(), [])
  useFrame(({ camera, gl }, dt) => {
    if (root.parent?.visible) step(dt, camera, traffic, rooms, gl.xr.isPresenting)
  })
  useEffect(() => () => disposeGroup(root), [root])
  return <primitive object={root} />
}
