import { useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BoxGeometry,
  Color,
  DynamicDrawUsage,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  type MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  Sphere,
  Vector3,
} from 'three'
import { arcadeFloor, hallPoint, hallYaw } from '../arcadePlan'
import { build, disposeGroup, paintedSheet, type Kit } from '../kit'
import { surface } from '../materials'
import { libraryDirectory } from './libraryLift'
import { liftDepth, liftDoor, liftHead, liftHeight, liftWidth } from './liftPlan'
import { lifts } from './lifts'
import { face } from './southLobby'

type Car = (typeof lifts)[number]
const edge = liftDoor / 2
const half = liftWidth / 2
const sill = 0.074
const steel = 'metal:#d2d0cb'
const trim = 'metal:#878c8d'
const joint = 'metal:#292f33'
const panel = -0.58
const button = (i: number, n: number) => (i - (n - 1) / 2) * 0.069

// Same punched segments for the little engraved buttons and the large LEDs.
const segments: Record<string, string> = { L: 'def', G: 'acdefg', 1: 'bc', 2: 'abdeg', 3: 'abcdg' }
function digits(label: string, draw: (x: number, y: number, w: number, h: number) => void) {
  for (let i = 0; i < label.length; i++) {
    const offset = (i - (label.length - 1) / 2) * 1.5 - (label[i] === '1' ? 0.5 : 0)
    for (const bit of segments[label[i]]) {
      if (label[i] === 'G' && bit === 'g') {
        // Keep the crossbar short so Ground cannot read as a six.
        draw(offset + 0.23, 0, 0.49, 0.2)
        continue
      }
      const bar = 'adg'.includes(bit)
      const x = bar ? 0 : 'bc'.includes(bit) ? 0.5 : -0.5
      const y = bit === 'a' ? 1 : bit === 'd' ? -1 : bit === 'g' ? 0 : 'bf'.includes(bit) ? 0.5 : -0.5
      draw(offset + x, y, bar ? 0.91 : 0.2, bar ? 0.2 : 0.89)
    }
  }
}

function landing(k: Kit) {
  // Reveal and track extend back to the first moving panel.
  for (const side of [-1, 1]) k.box(side * (edge + 0.013), liftHead / 2, -0.038, 0.026, liftHead, 0.076, trim)
  k.box(0, liftHead + 0.011, -0.038, liftDoor, 0.022, 0.076, joint)
  k.box(0, 0, -sill / 2, liftDoor, 0.006, sill, steel)
  k.box(0, 2.33, -0.01, 0.409, 0.193, 0.11, steel)
  k.box(0, 2.33, 0.047, 0.38, 0.161, 0.012, joint)
  k.box(0.88, 1.075, 0.012, 0.14, 0.288, 0.064, trim)
  k.box(0.88, 1.075, 0.044, 0.122, 0.27, 0.006, steel)
  k.cyl(0.88, 1.045, 0.049, 0.039, 0.039, 0.006, joint, 12, Math.PI / 2)
  k.cyl(0.88, 1.045, 0.052, 0.03, 0.03, 0.006, steel, 12, Math.PI / 2)
  k.box(0.88, 1.145, 0.048, 0.084, 0.041, 0.006, joint)
}

// AccessAble's Grand Arcade survey (North and South Lifts, November 2017)
// shows pale flags, recessed lights and the reversing mirror over the rail.
// Use the wider North car as a common envelope. Control layout is inferred.
function cabin(k: Kit, labels: readonly string[]) {
  k.box(0, -0.052, -(liftDepth + sill) / 2, liftWidth, 0.1, liftDepth - sill, joint)
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 2; j++)
      k.box(
        (i - 1.5) * 0.445,
        -0.004,
        -0.575 - j * 0.75,
        0.442,
        0.008,
        0.747,
        (i + j) % 3 ? '#d4c6ae' : '#c2b69e'
      )
  }
  for (let i = 0; i < 7; i++) k.box(0, 0, -0.084 - i * 0.017, liftDoor, 0.005, 0.014, trim)
  k.box(0, liftHeight - 0.037, -(liftDepth + sill) / 2, liftWidth, 0.074, liftDepth - sill, steel)
  k.box(0, 2.431, -0.941, 1.773, 0.034, 1.528, 'metal:#97654a')
  k.box(0, 2.318, -0.123, liftWidth, 0.316, 0.092, trim)
  k.box(0, 2.307, -0.17, 0.38, 0.16, 0.017, joint)
  for (const s of [-1, 1]) {
    k.box((s * (edge + half)) / 2, 1.08, -0.154, half - edge, liftHead, 0.032, steel)
    k.box(s * (edge + 0.012), 1.08, -0.109, 0.024, liftHead, 0.063, trim)
    k.box(s * (half - 0.02), 1.22, -0.94, 0.04, 2.44, 1.62, joint)
    k.box(s * 0.904, 0.052, -0.94, 0.019, 0.11, 1.56, trim)
    for (let i = 0; i < 4; i++)
      k.box(s * 0.908, 1.259, -0.36 - i * 0.389, 0.018, 2.31, 0.385, i % 2 ? steel : 'metal:#bbc0c0')
    const end = s < 0 ? -0.87 : -0.32
    k.rod(s * 0.824, 0.905, -1.57, s * 0.824, 0.905, end, 0.022, steel)
    for (const z of [-1.57, end]) k.rod(s * 0.824, 0.905, z, s * 0.905, 0.905, z, 0.019, trim)
    for (let i = 0; i < 4; i++) {
      const z = -0.42 - i * 0.35
      k.cyl(s * 0.62, 2.415, z, 0.062, 0.062, 0.012, trim, 12)
      k.cyl(s * 0.62, 2.409, z, 0.045, 0.045, 0.006, '!#fff9ea', 8)
    }
    k.rod(s * 0.738, 0.905, -1.609, s * 0.738, 0.905, -1.71, 0.019, trim)
  }
  k.box(0, 1.22, -liftDepth + 0.031, 1.84, 2.44, 0.062, steel)
  k.box(0, 0.471, -1.683, 1.766, 0.922, 0.024, 'metal:#968477')
  k.rod(-0.77, 0.905, -1.609, 0.77, 0.905, -1.609, 0.022, steel)
  // A bevel and a broad silver highlight suggest the ceiling reflected in
  // the mirror without another render of the scene.
  k.box(0, 1.605, -1.678, 1.668, 1.165, 0.031, trim)
  const glass = 'metal:#b9d0d8'
  k.tri([-0.81, 1.05, -1.66], [0.81, 1.05, -1.66], [0.81, 2.16, -1.66], glass, undefined, [0.44, 0.6, 1.35])
  k.tri([-0.81, 1.05, -1.66], [0.81, 2.16, -1.66], [-0.81, 2.16, -1.66], glass, undefined, [0.44, 1.35, 0.88])
  for (const s of [-1, 1]) {
    k.tri(
      [s * 0.81, 1.05, -1.659],
      [s * 0.81, 2.16, -1.659],
      [s * 0.6, 1.2, -1.659],
      glass,
      undefined,
      [0.3, 0.82, 0.52]
    )
    face(k, s * 0.44, 2.09, -1.658, 0.051, 0.016, '!#dee5e2')
  }
  k.at(-0.898, 0, panel, Math.PI / 2, () => {
    k.box(0, 1.18, 0, 0.393, 0.624, 0.024, joint)
    k.box(0, 1.18, 0.012, 0.381, 0.61, 0.009, trim)
    for (let i = 0; i < 6; i++) face(k, 0, 1.36 + i * 0.011, 0.018, 0.114, 0.005, joint)
    labels.forEach((label, i) => {
      const x = button(i, labels.length)
      k.cyl(x, 1.122, 0.021, 0.03, 0.03, 0.013, steel, 12, Math.PI / 2)
      k.cyl(x, 1.122, 0.026, 0.025, 0.025, 0.009, joint, 12, Math.PI / 2)
      digits(label, (u, y, w, h) =>
        face(k, x + u * 0.012, 1.122 + y * 0.012, 0.032, w * 0.012, h * 0.012, '!#f0f7ed')
      )
    })
    for (const s of [-1, 1]) {
      k.cyl(s * 0.071, 0.978, 0.024, 0.032, 0.032, 0.016, joint, 12, Math.PI / 2)
      for (const d of [-1, 1]) {
        const x = s * 0.071
        const side = d * (s < 0 ? 0.004 : 0.018)
        k.tri(
          [x + side, 0.99, 0.034],
          [x + side, 0.966, 0.034],
          [x + d * 0.022 - side, 0.978, 0.034],
          '!#f1efca'
        )
      }
    }
  })
}

// Three leaves telescope into each 300 mm pocket. Fold the steel edges
// into the shared vertex colours instead of adding trim meshes to every panel.
function leaves(n: number) {
  const shape = new BoxGeometry(1, liftHead, 0.016, 4, 1)
  const p = shape.getAttribute('position')
  const tint: number[] = []
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i)
    if (Math.abs(x) === 0.25) p.setX(i, x * 1.91)
    const c = new Color(Math.abs(x) === 0.5 ? '#8e9496' : x === 0 ? '#d1cec7' : '#c0c2bf')
    if (p.getY(i) < 0) c.multiplyScalar(0.71)
    tint.push(c.r, c.g, c.b)
  }
  shape.setAttribute('color', new Float32BufferAttribute(tint, 3))
  const steel = surface('metal')
  steel.vertexColors = true
  // One dark leading seal on each half makes the opening direction clear.
  const mesh = new InstancedMesh(shape, steel, (n + 1) * 8)
  const seal = new Color('#393f43')
  for (let i = 3; i < mesh.count; i += 4) mesh.setColorAt(i, seal)
  return mesh
}

// Share a single print and one draw across all three library landings.
function directory(stops: readonly number[]) {
  const { x, y, z, size } = libraryDirectory
  const { map, onBeforeRender } = paintedSheet(512, 512, (ctx) => {
    ctx.fillStyle = '#f9f8f5'
    ctx.fillRect(0, 0, 512, 512)
    const rows = [
      ['#16566b', 'EverySpace', 'Local studies'],
      ['#537b36', 'Non-fiction', 'Reference'],
      ['#97375a', 'Fiction', 'Children'],
    ]
    for (const [i, [colour, title, detail]] of rows.entries()) {
      const top = 5 + i * 169
      ctx.fillStyle = colour
      ctx.fillRect(5, top, 502, 164)
      ctx.fillStyle = '#ffffff30'
      ctx.fillRect(115, top + 19, 2, 126)
      ctx.fillStyle = '#ffffff'
      ctx.font = '108px Arial'
      ctx.fillText(String(3 - i), 29, top + 119)
      ctx.font = 'bold 38px Arial'
      ctx.fillText(title, 143, top + 73)
      ctx.font = '32px Arial'
      ctx.fillText(detail, 143, top + 119)
    }
  })
  const print = new MeshStandardMaterial({ map, emissiveMap: map, roughness: 0.63 })
  print.onBeforeRender = onBeforeRender
  const signs = new InstancedMesh(new PlaneGeometry(size, size), print, stops.length)
  const matrix = new Matrix4()
  stops.forEach((base, i) => signs.setMatrixAt(i, matrix.makeTranslation(x, base + y, z)))
  return signs
}

export function liftCar({ id, x, s, yaw, name, stops, labels, motion }: Car) {
  const [u, v] = hallPoint(x, s)
  const root = build((k) => {
    for (const y of stops) k.at(0, y, 0, 0, () => landing(k))
  })
  root.name = name + ' lift'
  root.position.set(u, arcadeFloor, v)
  root.rotation.y = hallYaw + yaw
  const car = build((k) => cabin(k, labels))
  const doors = leaves(stops.length)
  const light = surface('light') as MeshBasicMaterial
  light.color.set('#83e1ff')
  const leds = new InstancedMesh(new PlaneGeometry(), light, (stops.length + 1) * 19)
  root.add(car, doors, leds)
  if (id === 'library') root.add(directory(stops))
  root.traverse((obj) => {
    obj.castShadow = false
    if (obj instanceof Mesh && obj.material instanceof MeshStandardMaterial)
      obj.material.emissive.setHex(obj.material.metalness < 0.12 ? 0x706554 : 0x282520)
  })
  const top = stops[stops.length - 1] + liftHeight
  for (const mesh of [doors, leds]) {
    mesh.instanceMatrix.setUsage(DynamicDrawUsage)
    mesh.boundingSphere = new Sphere(new Vector3(0, (stops[0] + top) / 2, 0), (top - stops[0]) / 2 + 1)
  }
  const matrix = new Matrix4()
  const lampSize = new Vector3(0.045, 0.009, 1)
  let leaf = 0
  function slide(y: number, z: number, open: number) {
    const pitch = (edge + 0.006) / 3
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const centre = pitch * (i + 0.5 + (3 - i) * open)
        matrix.makeScale(pitch + (i ? 0.008 : 0), 1, 1)
        doors.setMatrixAt(leaf++, matrix.setPosition(side * centre, y + liftHead / 2, z - i * 0.015))
      }
      matrix.makeScale(0.006, 1, 1.35)
      doors.setMatrixAt(leaf++, matrix.setPosition(side * (3 * pitch * open + 0.003), y + liftHead / 2, z))
    }
  }
  function screen(y: number, z: number, side: number) {
    function pixel(x: number, dy: number, w: number, h: number) {
      matrix.makeScale(side * w, h, side)
      leds.setMatrixAt(leds.count++, matrix.setPosition(side * x, y + dy, z))
    }
    const moving = motion.phase === 'moving'
    digits(labels[motion.indicator], (x, y, w, h) =>
      pixel(x * 0.051 - (moving ? 0.05 : 0), y * 0.051, w * 0.051, h * 0.051)
    )
    if (moving) {
      const direction = motion.target > motion.floor ? 1 : -1
      pixel(0.089, -0.013 * direction, 0.015, 0.066)
      for (let i = 0; i < 4; i++) pixel(0.089, (i + 1) * 0.011 * direction, 0.017 * (4 - i), 0.01)
    }
  }
  const calls: boolean[] = []
  let lastOpen = -1,
    lastTarget = -1,
    moving = false
  function update(near = true) {
    const { y, open, floor, target } = motion
    car.visible = near || open > 0
    // Neither batch needs a GPU upload while the car is parked.
    let dirty =
      open !== lastOpen ||
      target !== lastTarget ||
      y !== car.position.y ||
      moving !== (motion.phase === 'moving')
    for (let i = 0; i < stops.length; i++) {
      const called = motion.called(i)
      if (called !== calls[i]) dirty = true
      calls[i] = called
    }
    if (!dirty) return
    moving = motion.phase === 'moving'
    lastTarget = target
    lastOpen = open
    car.position.y = y
    leaf = leds.count = 0
    slide(y, -0.093, open)
    screen(y + 2.307, -0.181, -1)
    if (target !== floor) {
      const z = panel - button(target, labels.length)
      matrix.makeRotationY(Math.PI / 2).scale(lampSize)
      leds.setMatrixAt(leds.count++, matrix.setPosition(-0.878, y + 1.17, z))
    }
    for (let i = 0; i < stops.length; i++) {
      slide(stops[i], -0.027, i === floor ? open : 0)
      screen(stops[i] + 2.33, 0.055, 1)
      if (calls[i] || (i === floor && open > 0)) {
        matrix.makeScale(0.068, 0.023, 1)
        leds.setMatrixAt(leds.count++, matrix.setPosition(0.88, stops[i] + 1.145, 0.053))
      }
    }
    doors.instanceMatrix.needsUpdate = leds.instanceMatrix.needsUpdate = true
  }
  update()
  return { root, update }
}

export function LiftCar() {
  const root = useMemo(() => new Group(), [])
  const banks = useMemo(
    () =>
      lifts.map((lift) => {
        const [x, z] = hallPoint(lift.x, lift.s)
        const yaw = hallYaw + lift.yaw
        return {
          lift,
          x,
          z,
          dx: Math.sin(yaw),
          dz: Math.cos(yaw),
          model: undefined as ReturnType<typeof liftCar> | undefined,
        }
      }),
    []
  )
  useFrame(({ camera }) => {
    if (!root.parent?.visible) return
    for (const bank of banks) {
      const x = camera.position.x - bank.x,
        z = camera.position.z - bank.z
      const distance = x * x + z * z
      // The opposite corner of the sales floor is about 49 m away.
      // From behind the solid shaft no landing or car can be seen.
      const front = x * bank.dx + z * bank.dz > -liftDepth - 0.3
      if (!bank.model && front && distance < 52 ** 2) {
        bank.model = liftCar(bank.lift)
        root.add(bank.model.root)
      }
      if (!bank.model) continue
      if (distance > 60 ** 2) {
        disposeGroup(bank.model.root.removeFromParent())
        bank.model = undefined
      } else {
        bank.model.root.visible = front
        if (front) bank.model.update(distance < 3 ** 2)
      }
    }
  })
  useEffect(
    () => () => {
      disposeGroup(root)
      root.clear()
      for (const bank of banks) bank.model = undefined
    },
    [root, banks]
  )
  return <primitive object={root} />
}
