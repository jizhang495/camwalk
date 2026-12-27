import { useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'
import { arcadeFloor, hallPoint, hallYaw } from '../arcadePlan'
import { beginBuild, disposeGroup, type Kit } from '../kit'
import { nightGlow, wetness } from '../materials'
import { SignBudget, signVisibility } from '../signFaces'
import { progressiveTextures } from '../textureDetail'
import { atrium } from './atrium'
import { elevation } from './elevation'
import { floor } from './floor'
import { furniture } from './furniture'
import { gallery } from './gallery'
import { roof } from './roof'
import { shopfronts } from './shopfronts'

// Finish once, so repeated fittings across different bays share a draw.
export function* arcadeSections(k: Kit, night = false, rain = false) {
  const [x, z] = hallPoint(0, 0)
  for (const paint of [floor, roof, gallery, elevation, shopfronts, furniture, atrium]) {
    k.at(x, arcadeFloor, z, hallYaw, () => paint(k, night, rain))
    yield
  }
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
      // The existing building already casts the street shadow.
      model.traverse((part) => {
        part.castShadow = false
      })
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
