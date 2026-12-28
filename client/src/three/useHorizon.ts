import { useLayoutEffect, useMemo, useRef } from 'react'
import { ArrayCamera, Fog, Group, PerspectiveCamera, type Camera } from 'three'
import type { RootState } from '@react-three/fiber'
import type { District, DistrictStream } from './districtStream'
import { holdingArrival } from './districtPlan'
import { openingUploads } from './firstUpload'
import { prepareMaterials } from './renderStreet'
import { progressiveTextures } from './textureDetail'
import type { Horizon } from './horizon'
import { horizonDepth, nearLandmark } from './viewDepth'

// Only repeatable offline views wait for the horizon. A late or missing
// tile cannot delay a player's entry, camera, travel or collision.
export const drawingHorizon = new WeakSet<Camera>()

export function useHorizon(
  enabled: boolean,
  stream: DistrictStream,
  blocks: readonly (District & { key: string })[],
  region: readonly (District & { key: string })[]
) {
  const layer = useMemo(() => new Group(), [])
  const west = useRef<Group>(null),
    east = useRef<Group>(null),
    benet = useRef<Group>(null),
    pembroke = useRef<Group>(null)
  const active = useRef<Horizon>()
  const begin = useRef<() => void>()
  const importing = useRef(false)
  useLayoutEffect(() => {
    if (!enabled) return
    let live = true
    begin.current = () => {
      begin.current = undefined
      importing.current = true
      void import('./horizon')
        .then(({ Horizon }) => {
          if (!live) return
          const owners = new Map<string, District>()
          for (const d of blocks) owners.set(d.key, d)
          for (const d of region) owners.set(d.key, d)
          const horizon = new Horizon((key, x, z) => {
            if (key === 'kings' || key === 'mary') return nearLandmark(key, x, z)
            // A pending arrival can mount the street in a hidden group.
            // Keep the distant tower until the group actually becomes visible.
            if (key === 'benet') return !!benet.current?.visible
            // Old Court mounts with hysteresis. Use the committed visual
            // group, including the frame when React switches ownership.
            if (key === 'pembroke') return !!pembroke.current
            const d = owners.get(key)
            return !!d && stream.hasModel(d)
          })
          active.current = horizon
          layer.add(horizon.root)
        })
        .catch(() => {
          /* Keep the ordinary street if a chunk is unavailable. */
        })
        .finally(() => {
          if (live) importing.current = false
        })
    }
    return () => {
      live = false
      importing.current = false
      begin.current = undefined
      active.current?.dispose()
      active.current = undefined
      layer.clear()
      if (west.current) west.current.visible = true
      if (east.current) east.current.visible = true
    }
  }, [enabled, blocks, region, stream, layer])

  function update({ gl, scene, camera }: RootState, drawn: boolean, travelling: boolean) {
    if (
      !enabled ||
      gl.xr.isPresenting ||
      gl.getContext().isContextLost() ||
      !(camera instanceof PerspectiveCamera) ||
      camera instanceof ArrayCamera ||
      !(scene.fog instanceof Fog)
    ) {
      active.current?.suspend()
      drawingHorizon.delete(camera)
    } else if (drawn && !openingUploads() && typeof DecompressionStream !== 'undefined') {
      const paused = travelling || holdingArrival(camera)
      if (!paused) begin.current?.()
      if (active.current)
        active.current.connect(
          gl.getContext() as WebGL2RenderingContext,
          progressiveTextures && gl.extensions.has('KHR_parallel_shader_compile')
            ? (materials) => prepareMaterials(scene, materials)
            : undefined
        )
      if (
        importing.current ||
        active.current?.update(camera, scene.fog, gl.domElement.height, performance.now(), paused)
      )
        drawingHorizon.add(camera)
      else drawingHorizon.delete(camera)
    }
    // These two landmark painters and their projections predate district
    // streaming. Use whole groups at the hand-off, keeping authored details
    // available on foot and preventing mid-distance façade downloads.
    const { x, z } = camera.position
    const extended = enabled && camera.far === horizonDepth
    if (west.current) west.current.visible = !extended || nearLandmark('kings', x, z)
    if (east.current) east.current.visible = !extended || nearLandmark('mary', x, z)
  }
  return { layer, west, east, benet, pembroke, update, active }
}
