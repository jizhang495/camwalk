import { useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Frustum, Matrix4, Sphere, Vector3, type Group } from 'three'
import { arcadeFloor, hallPoint, hallEnd, hallHalf, hallLocal, hallOpening, hallStart } from '../arcadePlan'

const [x, z] = hallPoint((hallOpening[0] + hallOpening[1]) / 2, hallStart)
const opening = new Sphere(new Vector3(x, arcadeFloor + 1.9, z), 3.9)

// A short approach along St Andrew's Street gives the Kit a few seconds
// to finish. Do not reveal the interior from the service road or over
// the roofs. Keep the mesh in memory a little longer on the way out.
export function GrandArcade() {
  const group = useRef<Group>(null)
  const [near, setNear] = useState(false)
  const [pack, setPack] = useState<typeof import('./interior')>()
  const [clip] = useState(() => new Matrix4())
  const [frustum] = useState(() => new Frustum())
  useFrame(({ camera, gl }) => {
    const { x, y, z } = camera.position
    const [u, s] = hallLocal(x, z)
    const margin = near ? 9 : 0
    const approaching =
      y < arcadeFloor + 16 &&
      s > -30 - margin &&
      s < hallEnd + margin &&
      Math.abs(u) < (s < hallStart ? 24 : hallHalf + 1) + margin
    if (approaching !== near) setNear(approaching)
    if (!group.current) return
    const inside = s >= hallStart && s <= hallEnd && Math.abs(u) < hallHalf + 0.6
    const throughDoors = s < hallStart && Math.abs(u + 0.7) < 5.1 + Math.max(0, -s) * 0.88
    group.current.visible =
      inside ||
      (throughDoors &&
        (gl.xr.isPresenting ||
          frustum
            .setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
            .intersectsSphere(opening)))
  })
  useEffect(() => {
    if (!near || pack) return
    let cancelled = false
    let timer: ReturnType<typeof setTimeout> | undefined
    async function load(retry: boolean) {
      try {
        const module = await import('./interior')
        if (!cancelled) setPack(module)
      } catch (err) {
        if (cancelled) return
        if (retry) timer = setTimeout(() => load(false), 1500)
        else console.warn('Grand Arcade detail unavailable', err)
      }
    }
    load(true)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [near, pack])
  return near && pack ? (
    <group ref={group} name="Grand Arcade interior">
      <pack.Interior />
    </group>
  ) : null
}
