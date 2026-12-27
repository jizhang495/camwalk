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
import { useTravelTransition } from '../../travelTransition'
import { arcadeFloor, hallLocal, hallPoint, hallYaw } from '../arcadePlan'
import { beginBuild, disposeGroup, Kit } from '../kit'
import { nightGlow, wetness } from '../materials'
import { SignBudget, signVisibility } from '../signFaces'
import { progressiveTextures } from '../textureDetail'
import { atrium } from './atrium'
import { courtFurniture } from './courtFurniture'
import { mallGallery } from './mallGallery'
import { mallLight, mallRoof } from './mallRoof'
import { mallFloor } from './mallFloor'
import { mallShops } from './mallShops'
import { southLobby } from './southLobby'
import { lionFloor } from './lionFloor'
import { lionGallery } from './lionGallery'
import { northLobby } from './northLobby'
import { pettyRoof, churchRoof, fisherRoof } from './lionRoof'
import { lionCourt } from './lionCourt'
import { lionShops } from './lionShops'
import { churchShops } from './lionChurch'
import { pettyShops, fisherShops } from './lionBranches'
import { elevation } from './elevation'
import { floor, polish } from './floor'
import { furniture } from './furniture'
import { gallery } from './gallery'
import { roof, vaultLight } from './roof'
import { shopfronts } from './shopfronts'
import { sightlines, wings, type Wing } from './sightlines'

export { AutomaticDoors } from './doors'

type Section = Wing | 'floor'
const rooms = {
  hall: [roof, gallery, elevation, shopfronts, furniture],
  court: [atrium, courtFurniture, southLobby],
  mall: [mallRoof, mallGallery, mallShops],
  north: [northLobby],
  yard: [lionGallery, lionCourt, lionShops, fisherRoof, fisherShops],
  church: [churchRoof, churchShops],
  petty: [pettyRoof, pettyShops],
}

// All three runs of stone use one local frame for reflections, sunlight
// and grout. Yield between runs, then batch the whole floor together.
function* stone(tiles: Kit, night: boolean, rain: boolean) {
  for (const paint of [floor, mallFloor, lionFloor]) {
    paint(tiles, night, rain)
    yield
  }
}

export function* arcadeSections(k: Kit, night = false, rain = false, section?: Section) {
  const [x, z] = hallPoint(0, 0)
  if (!section || section === 'floor') {
    const tiles = new Kit()
    yield* tiles.steps(stone(tiles, night, rain))
    const local = yield* tiles.finishing()
    local.rotation.y = hallYaw
    local.position.set(x, arcadeFloor, z)
    local.traverse((mesh) => {
      if (mesh instanceof Mesh) polish(mesh.material)
    })
    if (!night && !rain) local.add(vaultLight(), mallLight())
    k.attach(local)
    if (section) return
  }
  for (const room of section ? [section] : wings) {
    for (const paint of rooms[room]) {
      k.at(x, arcadeFloor, z, hallYaw, () => paint(k, night, rain))
      yield
    }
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
export function arcadeSigns(model: Group, sharedBudget?: SignBudget) {
  const facing = signVisibility(model)
  const budget = sharedBudget ?? new SignBudget()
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
    if (progressiveTextures && !sharedBudget) budget.reset(camera)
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

type Room = {
  model?: Group
  job?: ReturnType<typeof beginBuild>
  signs?: ReturnType<typeof arcadeSigns>
  weather: number
  lastSeen: number
}

// Build the camera's room first. Work towards bends while they are still
// out of view. Keep one time and sign budget across the whole centre.
export function Interior() {
  const { effect } = useTravelTransition()
  const scene = useMemo(
    () => ({
      root: new Group(),
      rooms: new Map<Section, Room>(),
      budget: new SignBudget(),
      through: sightlines(),
    }),
    []
  )
  useFrame(({ camera, gl, clock }) => {
    const { root, rooms, budget } = scene
    const draw = root.parent?.visible
    const at = (!draw && effect?.destination) || camera.position
    const xr = gl.xr.isPresenting
    const { visible, prepare } = scene.through(...hallLocal(at.x, at.z), xr ? undefined : camera)
    const weather = nightGlow.value + wetness.value * 2
    const until = progressiveTextures ? performance.now() + 4 : Infinity
    if (draw && progressiveTextures) budget.reset(camera)

    function update(section: Section, inView: boolean) {
      let room = rooms.get(section)
      if (!room) {
        room = { weather: -1, lastSeen: clock.elapsedTime }
        rooms.set(section, room)
      }
      room.lastSeen = clock.elapsedTime
      if (room.weather !== weather) {
        room.weather = weather
        room.job = beginBuild((k) => arcadeSections(k, !!nightGlow.value, !!wetness.value, section))
      }
      // Keep the previous weather variant visible until this one is ready.
      if (room.job && performance.now() < until) {
        const model = room.job(until)
        if (model) {
          if (room.model) disposeGroup(room.model.removeFromParent())
          lightHall(model, !!nightGlow.value)
          model.name = section
          root.add(model)
          room.model = model
          room.job = undefined
          room.signs = arcadeSigns(model, budget)
        }
      }
      if (room.model) room.model.visible = inView
      if (draw && inView) room.signs?.(camera, xr, gl.domElement.height)
    }

    update('floor', true)
    for (const section of visible) update(section, true)
    for (const section of prepare) if (!visible.has(section)) update(section, false)
    for (const [section, room] of rooms) {
      if (section === 'floor' || prepare.has(section)) continue
      if (room.model) room.model.visible = false
      if (clock.elapsedTime - room.lastSeen > 8) {
        if (room.model) disposeGroup(room.model.removeFromParent())
        rooms.delete(section)
      }
    }
  })
  useEffect(
    () => () => {
      disposeGroup(scene.root)
      scene.root.clear()
      scene.rooms.clear()
    },
    [scene]
  )
  return <primitive object={scene.root} />
}
