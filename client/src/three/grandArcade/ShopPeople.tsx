import { useContext, useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Frustum, Matrix4, Sphere, Vector3, type Camera } from 'three'
import { arcadeFloor, hallLocal, hallPoint, hallYaw } from '../arcadePlan'
import { StreetConditions, type StreetScene } from '../life/conditions'
import { libraryVisitors } from './libraryVisitors'
import { reportShopper } from './shopSound'
import { passVisitor, shopVisitors } from './shopVisitors'
import { shopWalkers } from './shopWalkers'
import type { Section } from './sightlines'
import { visitorRig } from './visitorRig'

type Rooms = ReadonlyMap<Section, { model?: { visible: boolean } }>
const [x, z] = hallPoint(0, 0)

function shoppers() {
  const walk = shopWalkers()
  const cast = [...shopVisitors, ...walk(0), ...libraryVisitors].map((v, seed) => {
    const index = seed - shopVisitors.length
    return {
      v,
      seed,
      pass: passVisitor(),
      late: index >= 0 && index < walk.daytimeStart && index % 4 === 0,
    }
  })
  const rig = visitorRig(40)
  rig.group.position.set(x, arcadeFloor, z)
  rig.group.rotation.y = hallYaw
  rig.group.updateMatrix()
  const body = new Sphere(new Vector3(), 1.26)
  const view = new Frustum()
  const clip = new Matrix4()
  const players: { x: number; s: number; base: number }[] = []
  function player(p?: { x: number; y: number; z: number } | null) {
    if (!p) return
    const [x, s] = hallLocal(p.x, p.z)
    players.push({ x, s, base: p.y - arcadeFloor })
  }

  function update(time: number, camera: Camera, rooms: Rooms, weather: StreetScene, xr: boolean) {
    if (!rig.group.parent?.visible) return
    // Pass the same clock to each shopper on a shared walk. Locally
    // projected weather can change without resetting anybody's route.
    walk(Date.now() / 1000)
    const [cx, cs] = hallLocal(camera.position.x, camera.position.z)
    const eye = camera.position.y - arcadeFloor
    if (!xr)
      view.setFromProjectionMatrix(
        clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(rig.group.matrix)
      )
    players.length = 0
    // World registers the local avatar too. The listener is an older
    // network snapshot of that same player, so only use it on its own.
    if (weather.walkers?.size) for (const ref of weather.walkers.values()) player(ref.current)
    else player(weather.listener?.current)
    rig.begin()
    for (const { v, seed, pass, late } of cast) {
      if (weather.night && !late) continue
      if (!rooms.get(v.section)?.model?.visible) continue
      const range = (cx - v.x) ** 2 + (cs - v.s) ** 2
      if (range > 37 ** 2 || Math.abs(eye - v.base - 0.9) > 8) continue
      const pose = pass(v, players, time)
      if (range < 10 ** 2) reportShopper(pose, seed)
      body.center.set(pose.x, pose.base + 0.9, -pose.s)
      if (!xr && !view.intersectsSphere(body)) continue
      // The camera can orbit across a seated figure. Keep the view clear
      // of the insides of a head or coat at the end of the camera arm.
      if ((cx - pose.x) ** 2 + (cs - pose.s) ** 2 < 0.34 ** 2 && Math.abs(eye - pose.base - 1) < 1.1) continue
      rig.draw(pose, seed, time)
    }
    rig.end()
  }
  return { group: rig.group, update, dispose: rig.dispose }
}

export function ShopPeople({ rooms }: { rooms: Rooms }) {
  const weather = useContext(StreetConditions)
  const people = useMemo(shoppers, [])
  useFrame(({ camera, clock, gl }) =>
    people.update(clock.elapsedTime, camera, rooms, weather, gl.xr.isPresenting)
  )
  useEffect(() => people.dispose, [people])
  return <primitive object={people.group} />
}
