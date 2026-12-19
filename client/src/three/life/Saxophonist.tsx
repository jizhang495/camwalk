import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere, Vector3, type Group } from 'three'
import { StreetFrustum } from '../streetFrustum'
import { saxCorner, saxCue, songOffset } from './saxCorner'
import type { saxPlayer } from './saxPlayer'

const { x, z } = saxCorner
const bounds = new Sphere(new Vector3(x, 0.95, z), 1.65)

export function Saxophonist() {
  const root = useRef<Group>(null)
  const actor = useRef<ReturnType<typeof saxPlayer>>()
  const nextLoad = useRef(0)
  const nextPose = useRef(0)
  const frustum = useMemo(() => new StreetFrustum(), [])
  useEffect(
    () => () => {
      actor.current?.group.removeFromParent()
      actor.current?.dispose()
      actor.current = undefined
    },
    []
  )
  useFrame(({ camera, clock, gl }) => {
    const distanceSq = camera.position.distanceToSquared(bounds.center)
    const time = clock.elapsedTime
    const player = actor.current
    if (!player) {
      if (distanceSq > 65 ** 2 || time < nextLoad.current) return
      nextLoad.current = Infinity
      import('./saxPlayer').then(
        ({ saxPlayer }) => {
          if (!root.current) return
          actor.current = saxPlayer()
          root.current.add(actor.current.group)
        },
        () => {
          nextLoad.current = time + 30
        }
      )
      return
    }
    player.group.visible = distanceSq < 55 ** 2
    if (!player.group.visible) return
    if (!gl.xr.isPresenting) {
      frustum.update(camera)
      player.group.visible = frustum.intersectsSphere(bounds)
    }
    if (!player.group.visible || time < nextPose.current) return
    const ms = Date.now()
    const { note, breath } = saxCue(songOffset(ms))
    player.update(ms / 1000, breath, note)
    nextPose.current = distanceSq > 20 ** 2 ? time + 0.08 : time
  })
  return <group ref={root} position={[x, 0.033, z]} rotation-y={-0.48} dispose={null} />
}
