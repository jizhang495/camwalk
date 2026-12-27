import { useContext, useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  Color,
  Group,
  InstancedMesh,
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
import { prepareShader } from '../renderStreet'
import { SignBudget, signVisibility } from '../signFaces'
import { progressiveTextures } from '../textureDetail'
import { StreetConditions } from '../life/conditions'
import { arcadeArrival, arcadeDrawn } from './arrival'
import { lightArcade } from './arcadeLighting'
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
import { shopRooms, stock } from './retail'
import { ShopDoors } from './ShopDoors'
import { LibraryDoors } from './LibraryDoors'
import { libraryCore } from './libraryCore'
import { readingRoom } from './library'
import { ShopPeople } from './ShopPeople'
import { arcadeView, isStock, shopViews, type Section } from './sightlines'
import { arcadeApproaches, salesFloor, storeStructure } from './johnLewis'
import { jlStreet } from './jlStreet'
import { upperShops } from './upperShops'
import { upperChurchShops } from './upperYardShops'

export { AutomaticDoors } from './doors'
export { JlDoors } from './JlDoors'
export { LiftCar } from './LiftCar'

const rooms = {
  hall: [roof, gallery, elevation, shopfronts, furniture],
  court: [atrium, courtFurniture, southLobby],
  mall: [mallRoof, mallGallery, mallShops, upperShops],
  north: [northLobby],
  yard: [lionGallery, lionCourt, lionShops, fisherRoof, fisherShops],
  church: [churchRoof, churchShops, upperChurchShops],
  petty: [pettyRoof, pettyShops],
  approaches: [arcadeApproaches],
  store: [storeStructure],
  street: [jlStreet],
  library: [libraryCore],
  library1: [readingRoom('library1')],
  library2: [readingRoom('library2')],
  library3: [readingRoom('library3')],
  libraryStacks1: [readingRoom('libraryStacks1')],
  libraryStacks2: [readingRoom('libraryStacks2')],
  lower: [salesFloor(-1)],
  ground: [salesFloor(0)],
  first: [salesFloor(1)],
  second: [salesFloor(2)],
  third: [salesFloor(3)],
}
const sections = Object.keys(rooms) as (keyof typeof rooms)[]
const stockRooms = new Map(shopViews.map(({ key, shop }) => [key, shop]))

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
  if (section && isStock(section)) {
    const shop = stockRooms.get(section)!
    k.at(x, arcadeFloor, z, hallYaw, () => stock(k, shop))
    return
  }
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
  for (const room of section ? [section] : sections) {
    for (const paint of rooms[room]) {
      k.at(x, arcadeFloor, z, hallYaw, () => paint(k, night, rain))
      yield
    }
    k.at(x, arcadeFloor, z, hallYaw, () => shopRooms(k, room, night, !section))
    yield
  }
}

// Account for the diffuse light from the vault and display strips on
// Kit's own material instances. Borrow the city maps unmodified.
const dayBounce = new Color(1.48, 1.51, 1.51)
const nightBounce = new Color(3.5, 2.95, 2.34)

function lightHall(model: Group, night: boolean, section: Section) {
  const lit = new Map<MeshStandardMaterial, Color | undefined>()
  model.traverse((part) => {
    if (!(part instanceof Mesh)) return
    const mat = part.material
    // The roof lights reach the top floor. Only the low-detail backing
    // plates and solid lining need to block that sun on the floors below.
    // Keep the tiled finishes, glass, stock and moving treads out of it.
    part.castShadow =
      section === 'store' &&
      !(part instanceof InstancedMesh) &&
      mat instanceof MeshStandardMaterial &&
      mat.vertexColors &&
      !mat.transparent &&
      mat.metalness < 0.12
    if (!(mat instanceof MeshStandardMaterial) || lit.has(mat)) return
    if (part.userData.sign) lit.set(mat, undefined)
    // Boost diffuse finishes only. Metallic specular reflectance must
    // stay below one, including on the backlit perforated panels.
    else if (!mat.transparent && mat.metalness < 0.12) lit.set(mat, mat.color.clone())
  })
  function relight(dark: boolean) {
    for (const [mat, original] of lit) {
      if (original) mat.color.copy(original).multiply(dark ? nightBounce : dayBounce)
      else mat.emissive.setHex(dark ? 0xcdc3b3 : 0x998b7c)
    }
  }
  relight(night)
  // The stock has the same geometry and textures at all times of day.
  return fixedFit(section) ? relight : undefined
}

function fixedFit(section: Section) {
  return isStock(section) || (section !== 'library' && section.startsWith('library'))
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
      else if (progressiveTextures && !mesh.material.map.image) mesh.visible = budget.allow(mesh)
    }
  }
}

type Room = {
  model?: Group
  job?: ReturnType<typeof beginBuild>
  cancelPreparation?: () => void
  signs?: ReturnType<typeof arcadeSigns>
  relight?: (night: boolean) => void
  weather: number
  lastSeen: number
}

// Build the camera's room first. Work towards bends while they are still
// out of view. Keep one time and sign budget across the whole centre.
export function Interior() {
  const { effect } = useTravelTransition()
  const { listener } = useContext(StreetConditions)
  const scene = useMemo(
    () => ({
      root: new Group(),
      rooms: new Map<Section, Room>(),
      budget: new SignBudget(),
      through: arcadeView(),
      ahead: arcadeView(),
    }),
    []
  )
  useFrame(({ camera, gl, clock, scene: world }) => {
    const { root, rooms, budget } = scene
    const draw = root.parent?.visible
    const arrival = arcadeArrival(camera)
    const destination = effect?.destination
    const at = (!draw && destination) || camera.position
    const xr = gl.xr.isPresenting
    const { visible, prepare } = scene.through(
      ...hallLocal(at.x, at.z),
      at === camera.position || !arrival ? camera.position.y - arcadeFloor : arrival.y + 1.65 - arcadeFloor,
      xr || at !== camera.position ? undefined : camera
    )
    // The camera can trail a walker through a turn. Prepare the space
    // under their feet too, including a map jump within the building.
    const next = destination ? arrival : listener?.current
    if (draw && next && (destination || (next.x - at.x) ** 2 + (next.z - at.z) ** 2 > 1)) {
      const ahead = scene.ahead(...hallLocal(next.x, next.z), next.y + 1.65 - arcadeFloor)
      for (const section of ahead.visible) {
        prepare.add(section)
        if (!destination && section.startsWith('library')) visible.add(section)
      }
      // A tight turn at a jamb can leave the camera just outside the
      // display aperture. Keep the avatar's actual room in that frame.
      if (ahead.occupied && !destination) {
        visible.add('floor')
        visible.add(ahead.occupied.wing)
        visible.add(`shop:${ahead.occupied.id}`)
      }
    }
    const weather = nightGlow.value + wetness.value * 2
    // A cold import can finish after the map fade has timed out.
    // Keep the arrival budget until the first room has a floor.
    const arriving = arrival || (draw && !root.children.length)
    const until = progressiveTextures ? performance.now() + (arriving ? 22 : 4) : Infinity
    if (draw && progressiveTextures) budget.reset(camera)

    function update(section: Section, inView: boolean) {
      let room = rooms.get(section)
      if (!room) {
        room = { weather: -1, lastSeen: clock.elapsedTime }
        rooms.set(section, room)
      }
      room.lastSeen = clock.elapsedTime
      const stock = fixedFit(section)
      const variant = stock || section === 'library' ? nightGlow.value : weather
      if (room.weather !== variant) {
        room.weather = variant
        if (room.relight) room.relight(!!nightGlow.value)
        else if (!stock || !room.job)
          room.job = beginBuild((k) => arcadeSections(k, !!nightGlow.value, !!wetness.value, section))
      }
      // Keep the previous weather variant visible until this one is ready.
      if (room.job && performance.now() < until) {
        const model = room.job(until)
        if (model) {
          room.cancelPreparation?.()
          if (room.model) disposeGroup(room.model.removeFromParent())
          room.relight = lightHall(model, !!nightGlow.value, section)
          lightArcade(model, section, !!nightGlow.value, !!wetness.value)
          model.name = section
          root.add(model)
          room.model = model
          room.job = undefined
          room.signs = arcadeSigns(model, budget)
          // Start program linking on approach, including through glass.
          // Once in view, let Three display the entire room immediately.
          room.cancelPreparation =
            progressiveTextures && !(draw && inView) ? prepareShader(world, model) : undefined
        }
      }
      if (room.model) room.model.visible = inView
      if (draw && inView) {
        room.cancelPreparation?.()
        room.cancelPreparation = undefined
        room.signs?.(camera, xr, gl.domElement.height)
      }
    }

    let ready = true
    for (const section of visible) {
      update(section, true)
      if (!rooms.get(section)?.model) ready = false
    }
    if (arrival && !destination && draw && ready) arcadeDrawn(camera)
    for (const section of prepare) if (!visible.has(section)) update(section, false)
    // Several rooms may expire together after a turn. Hide immediately,
    // then release one set of GPU buffers at a time on quieter frames.
    let released = false
    for (const [section, room] of rooms) {
      if (prepare.has(section)) continue
      if (room.model) room.model.visible = false
      if (!released && clock.elapsedTime - room.lastSeen > 8 && performance.now() < until) {
        room.cancelPreparation?.()
        if (room.model) disposeGroup(room.model.removeFromParent())
        rooms.delete(section)
        released = true
      }
    }
  })
  useEffect(
    () => () => {
      for (const room of scene.rooms.values()) room.cancelPreparation?.()
      disposeGroup(scene.root)
      scene.root.clear()
      scene.rooms.clear()
    },
    [scene]
  )
  return (
    <>
      <primitive object={scene.root} />
      <ShopDoors rooms={scene.rooms} />
      <LibraryDoors />
      <ShopPeople rooms={scene.rooms} />
    </>
  )
}
