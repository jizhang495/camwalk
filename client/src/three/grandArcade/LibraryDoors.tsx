import { useContext, useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BoxGeometry,
  Color,
  DoubleSide,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  type MeshStandardMaterial,
  PlaneGeometry,
  Sphere,
  Vector3,
} from 'three'
import { arcadeFloor, hallPoint, hallYaw } from '../arcadePlan'
import { disposeGroup } from '../kit'
import { StreetConditions } from '../life/conditions'
import { surface } from '../materials'
import { libraryDoor, libraryFloor } from './libraryPlan'
import { libraryLettering, librarySurround } from './lionGallery'
import { shopDoorMotion } from './shopHours'
import { reportLibraryDoor } from './sound'

// The doors sit at the landing and close between visitors even in daylight.
export function libraryDoors(report = reportLibraryDoor) {
  const { x, s, head, width: opening } = libraryDoor
  const [u, v] = hallPoint(x, s)
  const root = new Group()
  root.name = 'Central Library doors'
  root.position.set(u, arcadeFloor + libraryFloor, v)
  root.rotation.y = hallYaw
  const advance = shopDoorMotion(
    { x, s, head, opening, yaw: 0, base: libraryFloor },
    { dayOpen: false, depth: 0, report }
  )
  const plate = surface('plateGlass', true) as MeshStandardMaterial
  plate.color.set('#c5dbe1')
  plate.side = DoubleSide
  plate.forceSinglePass = true
  const panes = new InstancedMesh(new PlaneGeometry(), plate, 2)
  const frame = new InstancedMesh(new BoxGeometry(), surface('metal', true), 10)
  const silver = new Color('#d4d6cf')
  const seal = new Color('#303237')
  for (let i = 0; i < frame.count; i++) frame.setColorAt(i, i % 5 ? silver : seal)
  const bounds = new Sphere(new Vector3(0, head / 2, 0), Math.hypot(librarySurround / 2, head / 2, 0.03))
  panes.boundingSphere = frame.boundingSphere = bounds
  root.add(panes, frame)
  const vinyl = libraryLettering('#fffef4')
  vinyl.side = DoubleSide
  const decals = [-1, 1].map((side) => {
    const print = new Mesh(new PlaneGeometry(1, 0.277), vinyl)
    root.add(print)
    return { print, side }
  })
  const matrix = new Matrix4()
  const half = opening / 2
  const pocket = librarySurround / 2 - 0.009
  let last = -1
  function slide(open: number) {
    if (last === open) return
    last = open
    // Hide the trailing edge in the wall pocket. Clip the UVs with the
    // print, keeping every letter at the same size throughout the stroke.
    const inner = 0.002 + open * (half + 0.029)
    const outer = Math.min(pocket, inner + half + 0.019)
    const label = inner + half / 2 - 0.32
    const span = Math.min(0.64, pocket - label)
    panes.count = frame.count = 0
    for (const { print, side } of decals) {
      const mid = (inner + outer) / 2
      function rail(x: number, y: number, w: number, h: number) {
        matrix.makeScale(w, h, 0.036).setPosition(side * x, y, 0)
        frame.setMatrixAt(frame.count++, matrix)
      }
      rail(inner + 0.004, head / 2, 0.008, head - 0.022)
      rail(inner + 0.024, head / 2, 0.032, head - 0.022)
      rail(outer - 0.02, head / 2, 0.04, head - 0.022)
      rail(mid, 0.044, outer - inner - 0.08, 0.066)
      rail(mid, head - 0.034, outer - inner - 0.08, 0.046)
      matrix.makeScale(outer - inner - 0.08, head - 0.134, 1).setPosition(side * mid, head / 2 + 0.01, 0)
      panes.setMatrixAt(panes.count++, matrix)
      print.position.set(side * (label + span / 2), 1.073, 0.002)
      print.scale.x = span
      const uv = print.geometry.getAttribute('uv')
      const cut = side > 0 ? span / 0.64 : 1 - span / 0.64
      const edge = side > 0 ? 1 : 0
      uv.setX(edge, cut)
      uv.setX(edge + 2, cut)
      uv.needsUpdate = true
    }
    frame.instanceMatrix.needsUpdate = panes.instanceMatrix.needsUpdate = true
  }
  slide(0)
  return { root, advance, slide }
}

export function LibraryDoors() {
  const traffic = useContext(StreetConditions)
  const { root, advance, slide } = useMemo(libraryDoors, [])
  useFrame(({ camera }, dt) => {
    root.visible = camera.position.distanceToSquared(root.position) < 48 ** 2
    slide(advance(dt, camera.position, traffic))
  })
  useEffect(() => () => disposeGroup(root), [root])
  return <primitive object={root} />
}
