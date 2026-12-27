import { useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Color, Group, Mesh, MeshStandardMaterial } from 'three'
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
import { roof } from './roof'
import { shopfronts } from './shopfronts'

// Finish once, so repeated fittings across different bays share a draw.
export function* arcadeSections(k: Kit, night = false, rain = false) {
  const [x, z] = hallPoint(0, 0)
  // Keep the floor in hall coordinates for the reflection of the shops.
  const tiles = build((k) => floor(k, night))
  tiles.rotation.y = hallYaw
  tiles.position.set(x, arcadeFloor, z)
  tiles.traverse((mesh) => {
    if (mesh instanceof Mesh) polish(mesh.material)
  })
  k.attach(tiles)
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

export function Interior() {
  const build = useMemo(
    () => ({
      root: new Group(),
      weather: -1,
      job: undefined as ReturnType<typeof beginBuild> | undefined,
      signs: undefined as ReturnType<typeof signVisibility> | undefined,
      budget: new SignBudget(),
    }),
    []
  )
  useFrame(({ camera, gl }) => {
    const { root, budget } = build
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
      build.signs = signVisibility(model)
    }
    if (root.parent?.visible && build.signs) {
      if (progressiveTextures) budget.reset(camera)
      build.signs(camera, gl.xr.isPresenting, progressiveTextures ? budget : undefined)
    }
  })
  useEffect(() => () => disposeGroup(build.root), [build])
  return <primitive object={build.root} />
}
