import { useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  Color,
  Group,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Vector3,
  type Camera,
} from 'three'
import { arcadeFloor, hallPoint, hallYaw } from '../arcadePlan'
import { beginBuild, build, disposeGroup, type Kit } from '../kit'
import { nightGlow, wetness } from '../materials'
import { SignBudget, signVisibility } from '../signFaces'
import { progressiveTextures } from '../textureDetail'
import { atrium } from './atrium'
import { elevation } from './elevation'
import { floor, polish } from './floor'
import { furniture } from './furniture'
import { gallery } from './gallery'
import { roof, vaultLight } from './roof'
import { shopfronts } from './shopfronts'

export { AutomaticDoors } from './doors'

// Finish once, so repeated fittings across different bays share a draw.
export function* arcadeSections(k: Kit, night = false, rain = false) {
  const [x, z] = hallPoint(0, 0)
  // Both the shop reflections and the projected sunlight use hall coordinates.
  const local = build((k) => floor(k, night))
  local.rotation.y = hallYaw
  local.position.set(x, arcadeFloor, z)
  local.traverse((mesh) => {
    if (mesh instanceof Mesh) polish(mesh.material)
  })
  if (!night && !rain) local.add(vaultLight())
  k.attach(local)
  yield
  for (const paint of [roof, gallery, elevation, shopfronts, furniture, atrium]) {
    k.at(x, arcadeFloor, z, hallYaw, () => paint(k, night, rain))
    yield
  }
}

// The city roof casts a continuous shadow. Account for the diffuse light
// from the vault and display strips on the Kit's own material instances.
// Borrow the city maps unmodified, without adding lights to the street.
function lightHall(model: Group, night: boolean) {
  const bounce = night ? new Color(3.5, 2.95, 2.34) : new Color(1.48, 1.51, 1.51)
  const lit = new Set<MeshStandardMaterial>()
  model.traverse((part) => {
    part.castShadow = false
    if (!(part instanceof Mesh)) return
    const mat = part.material
    if (!(mat instanceof MeshStandardMaterial) || lit.has(mat)) return
    lit.add(mat)
    if (part.userData.sign) mat.emissive.setHex(night ? 0xcdc3b3 : 0x998b7c)
    // Boost diffuse finishes only. Metallic specular reflectance must
    // stay below one, including on the backlit perforated panels.
    else if (!mat.transparent && mat.metalness < 0.12) mat.color.multiply(bounce)
  })
}

// From the street most fascia lettering is seen almost edge-on. Estimate
// each plane's projected area at its centre before spending a canvas on it.
// The Kit mounts the planes directly in world coordinates.
export function arcadeSigns(model: Group) {
  const facing = signVisibility(model)
  const budget = new SignBudget()
  const faces = model.children.flatMap((mesh) => {
    if (!(mesh instanceof Mesh) || !mesh.userData.sign || !(mesh.geometry instanceof PlaneGeometry)) return []
    const { width, height } = mesh.geometry.parameters
    const normal = new Vector3(0, 0, 1).applyQuaternion(mesh.quaternion)
    return [{ mesh, normal, area: width * height }]
  })
  const offset = new Vector3(),
    forward = new Vector3()
  return (camera: Camera, xr: boolean, pixels: number) => {
    facing(camera, xr)
    if (xr || !(camera instanceof PerspectiveCamera) || camera.zoom > 1) return
    if (progressiveTextures) budget.reset(camera)
    camera.getWorldDirection(forward)
    const focal = (pixels * camera.projectionMatrix.elements[5]) / 2
    for (const { mesh, normal, area } of faces) {
      if (!mesh.visible) continue
      offset.subVectors(mesh.position, camera.position)
      const depth = offset.dot(forward)
      if (depth < 10) continue
      const projected = (area * Math.abs(offset.dot(normal)) * focal ** 2) / depth ** 3
      if (projected < 12) mesh.visible = false
      else if (progressiveTextures && depth > 50 && !mesh.material.map.image) mesh.visible = budget.allow(mesh)
    }
  }
}

export function Interior() {
  const build = useMemo(
    () => ({
      root: new Group(),
      weather: -1,
      job: undefined as ReturnType<typeof beginBuild> | undefined,
      signs: undefined as ReturnType<typeof arcadeSigns> | undefined,
    }),
    []
  )
  useFrame(({ camera, gl }) => {
    const { root } = build
    const weather = nightGlow.value + wetness.value * 2
    if (build.weather !== weather) {
      build.weather = weather
      build.job = beginBuild((k) => arcadeSections(k, !!nightGlow.value, !!wetness.value))
    }
    const model = build.job?.(progressiveTextures ? performance.now() + 4 : Infinity)
    if (model) {
      build.job = undefined
      lightHall(model, !!nightGlow.value)
      disposeGroup(root)
      root.clear().add(model)
      build.signs = arcadeSigns(model)
    }
    if (root.parent?.visible) build.signs?.(camera, gl.xr.isPresenting, gl.domElement.height)
  })
  useEffect(() => () => disposeGroup(build.root), [build])
  return <primitive object={build.root} />
}
