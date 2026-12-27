import * as T from 'three'
import { nightGlow } from '../materials'
import type { Visitor } from './visitor'

const skin = [0xd99d76, 0x87543c, 0xe4b498, 0xb57353, 0xc38965, 0x714431, 0xedc0a1]
const hair = [0x35241f, 0x211b19, 0x874a34, 0x2a2321, 0xceb184, 0x674432, 0x90887c, 0x45312b]
const coats = [
  0x33465a, 0x926d59, 0x226562, 0xae513b, 0xc58c44, 0x633e5a, 0x466573, 0xb2a28b, 0x3f4b42, 0x982f47, 0x495686,
]
const trousers = [0x343443, 0x364963, 0x25252e, 0x7d6959, 0x464954, 0x41525a]
const accents = [0xe0b052, 0x702e42, 0xad5839, 0x22494c, 0x46546d, 0xe0c9ab]
const paper = 0xf4e9d1,
  ink = 0x27252b
const tau = 2 * Math.PI
const clamp = (n: number) => Math.max(0, Math.min(1, n))
const ease = (n: number) => n * n * (3 - 2 * n)

// The height, radius and shade of each seam. Work in the same proportions
// as the street walkers. In the shop plan local +Z points forwards.
function cut(rows: [number, number, number][]) {
  const shape = new T.LatheGeometry(
    rows.map(([h, r]) => new T.Vector2(r, h)),
    8
  )
  const colour = []
  for (let j = 0; j <= 8; j++) {
    for (const [, , shade] of rows) colour.push(shade, shade, shade)
  }
  return shape.setAttribute('color', new T.Float32BufferAttribute(colour, 3))
}

function tint(shape: T.BufferGeometry) {
  const p = shape.getAttribute('position')
  const colour = []
  for (let i = 0; i < p.count; i++) {
    const shade = 0.94 + 0.12 * p.getY(i)
    colour.push(shade, shade, shade)
  }
  return shape.setAttribute('color', new T.Float32BufferAttribute(colour, 3))
}

function shadow() {
  const shape = new T.RingGeometry(0, 1, 12, 2).rotateX(-Math.PI / 2)
  const colour = []
  for (const alpha of [0.38, 0.17, 0]) for (let i = 0; i <= 12; i++) colour.push(1, 1, 1, alpha)
  return shape.setAttribute('color', new T.Float32BufferAttribute(colour, 4))
}

export function visitorRig(capacity: number) {
  const group = new T.Group()
  group.name = 'Arcade visitors'
  const fabric = new T.MeshStandardMaterial({ roughness: 0.89, vertexColors: true })
  const shade = new T.MeshBasicMaterial({
    color: 0x342937,
    transparent: true,
    vertexColors: true,
    depthWrite: false,
  })
  const swatch = new T.Color()
  const local = new T.Matrix4(),
    size = new T.Vector3(),
    angles = new T.Euler(0, 0, 0, 'YXZ')

  // Each shape has a single packed range. Most frames keep the same cast
  // in view, so leave an unchanged colour buffer on the GPU.
  function batch(geometry: T.BufferGeometry, perPerson: number, material: T.Material = fabric) {
    const count = capacity * perPerson
    const mesh = new T.InstancedMesh(geometry, material, count)
    const colours = new Int32Array(count).fill(-1)
    const transforms = { start: 0, count: 0 },
      tints = { start: 0, count: 0 }
    let changed = false
    if (material === fabric) {
      mesh.instanceColor = new T.InstancedBufferAttribute(new Float32Array(count * 3), 3)
      mesh.instanceColor.setUsage(T.DynamicDrawUsage)
    }
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    mesh.frustumCulled = false
    mesh.count = 0
    group.add(mesh)

    function paint(
      parent: T.Matrix4,
      colour: number,
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
      tilt = 0,
      roll = 0,
      turn = 0
    ) {
      const i = mesh.count++
      if (tilt || roll || turn)
        local.makeRotationFromEuler(angles.set(tilt, turn, roll)).scale(size.set(w, h, d))
      else local.makeScale(w, h, d)
      local.setPosition(x, y, z)
      mesh.setMatrixAt(i, local.premultiply(parent))
      if (mesh.instanceColor && colours[i] !== colour) {
        colours[i] = colour
        mesh.setColorAt(i, swatch.setHex(colour))
        changed = true
      }
    }
    function upload() {
      mesh.visible = mesh.count > 0
      if (!mesh.visible) return
      transforms.count = mesh.count * 16
      mesh.instanceMatrix.updateRanges[0] = transforms
      mesh.instanceMatrix.needsUpdate = true
      if (changed && mesh.instanceColor) {
        tints.count = mesh.count * 3
        mesh.instanceColor.updateRanges[0] = tints
        mesh.instanceColor.needsUpdate = true
        changed = false
      }
    }
    return { mesh, paint, upload }
  }
  const coat = batch(
    cut([
      [-0.078, 0, 0.52],
      [-0.078, 1, 0.64],
      [-0.055, 1.02, 0.86],
      [0.04, 0.97, 1],
      [0.16, 0.91, 0.9],
      [0.39, 1, 1],
      [0.47, 0.98, 1],
      [0.54, 0.81, 1.06],
      [0.58, 0.44, 0.85],
      [0.58, 0, 0.7],
    ]),
    1
  )
  const limbs = batch(
    cut([
      [-1, 0, 0.58],
      [-1, 0.77, 0.68],
      [-0.94, 0.78, 0.83],
      [-0.28, 0.98, 1],
      [0, 1, 1],
      [0.1, 0.69, 0.96],
      [0.11, 0, 0.71],
    ]),
    10
  )
  const curves = batch(tint(new T.SphereGeometry(1, 8, 4)), 32)
  const details = batch(tint(new T.BoxGeometry()), 36)
  const feet = batch(shadow(), 2, shade)
  const oval = curves.paint,
    box = details.paint,
    sleeve = limbs.paint
  const batches = [coat, limbs, curves, details, feet]

  // Reuse one skeleton. A pose is copied into the batches before the next
  // visitor takes its place. Every bone below is relative to the hall.
  const root = new T.Matrix4(),
    body = new T.Matrix4(),
    head = new T.Matrix4()
  const bone = new T.Matrix4(),
    prop = new T.Matrix4(),
    boot = new T.Matrix4()
  const down = new T.Vector3(0, -1, 0),
    axis = new T.Vector3(),
    rotation = new T.Quaternion()
  const shoulder = new T.Vector3(),
    elbow = new T.Vector3(),
    hand = new T.Vector3()
  const hip = new T.Vector3(),
    knee = new T.Vector3(),
    ankle = new T.Vector3()
  const pole = new T.Vector3()
  function joint(
    out: T.Matrix4,
    parent: T.Matrix4,
    x: number,
    y: number,
    z: number,
    tilt = 0,
    turn = 0,
    roll = 0
  ) {
    out
      .makeRotationFromEuler(angles.set(tilt, turn, roll))
      .setPosition(x, y, z)
      .premultiply(parent)
  }
  function link(parent: T.Matrix4, a: T.Vector3, b: T.Vector3, rgb: number, w: number, d: number) {
    axis.subVectors(b, a)
    const length = axis.length()
    rotation.setFromUnitVectors(down, axis.multiplyScalar(1 / length))
    bone.makeRotationFromQuaternion(rotation).setPosition(a).premultiply(parent)
    sleeve(bone, rgb, 0, 0, 0, w, length, d)
  }

  function face(id: number, tone: number, locks: number, trim: number, blink: number) {
    const style = (id >>> 12) % 7
    const glasses = (id >>> 6) % 5 === 0
    oval(head, tone, 0, 0.116, 0, 0.096, 0.121, 0.104)
    oval(head, tone, 0, 0.064, 0.022, 0.078, 0.075, 0.086)
    oval(head, tone, 0, 0.084, 0.104, 0.014, 0.024, 0.018, -0.25)
    oval(head, locks, 0, 0.182, -0.009, 0.104, 0.081, 0.115)
    oval(head, locks, 0, 0.112, -0.064, 0.094, 0.113, 0.064)
    if (style === 0) oval(head, locks, 0, 0.191, -0.129, 0.062, 0.063, 0.06)
    if (style === 1) oval(head, locks, 0, 0.03, -0.095, 0.12, 0.172, 0.064, 0.15)
    if (style === 2) oval(head, locks, 0, 0.027, 0.014, 0.077, 0.056, 0.083)
    if (style === 3) {
      oval(head, trim, 0, 0.213, -0.014, 0.11, 0.091, 0.121)
      oval(head, trim, 0, 0.179, 0, 0.115, 0.028, 0.126)
      oval(head, paper, 0, 0.301, -0.03, 0.037, 0.039, 0.036)
    } else if (style === 4) {
      for (let i = -2; i <= 2; i++)
        oval(head, locks, i * 0.045, 0.231 - i * i * 0.008, 0.036 - i * i * 0.009, 0.048, 0.061, 0.077)
    } else if (style !== 2) oval(head, locks, -0.026, 0.192, 0.069, 0.079, 0.036, 0.043, 0, 0.27)
    box(head, 0x863f37, 0, 0.043, 0.104, 0.024, 0.006, 0.006)
    for (let side = -1; side <= 1; side += 2) {
      oval(head, tone, side * 0.09, 0.09, -0.004, 0.015, 0.027, 0.019)
      if (style === 1 || style === 5)
        oval(head, locks, side * 0.087, 0.088, -0.025, 0.032, style === 1 ? 0.143 : 0.078, 0.071)
      oval(head, ink, side * 0.035, 0.111, 0.092, 0.008, 0.01 * blink, 0.008)
      box(head, locks, side * 0.035, 0.134, 0.086, 0.03, 0.006, 0.015, 0, -side * 0.1)
      box(head, 0x863f37, side * 0.016, 0.046, 0.103, 0.014, 0.005, 0.006, 0, side * 0.44)
      if (glasses) {
        box(head, ink, side * 0.038, 0.127, 0.107, 0.077, 0.006, 0.007)
        box(head, ink, side * 0.075, 0.112, 0.104, 0.006, 0.033, 0.006)
        box(head, ink, side * 0.079, 0.123, 0.049, 0.006, 0.007, 0.112)
        box(head, ink, side * 0.042, 0.095, 0.105, 0.066, 0.004, 0.005)
      }
    }
  }

  function jacket(style: number, width: number, top: number, trim: number, staff: boolean) {
    coat.paint(body, top, 0, 0, 0, width, 1, 0.136)
    if (staff) {
      // Contrasting tape, clasp, photo ID and a stripe of the house colour.
      const tape = (top >> 16) + ((top >> 8) & 255) * 2 + (top & 255) < 452 ? paper : ink
      for (let side = -1; side <= 1; side += 2) {
        box(body, paper, side * 0.06, 0.524, 0.096, 0.097, 0.069, 0.018, 0.44, -side * 0.44)
        box(body, tape, side * 0.045, 0.425, 0.133, 0.014, 0.264, 0.013, 0.07, -side * 0.339)
      }
      box(body, ink, 0, 0.288, 0.14, 0.023, 0.034, 0.012)
      box(body, paper, 0, 0.247, 0.145, 0.09, 0.066, 0.009)
      box(body, top, 0, 0.226, 0.152, 0.09, 0.015, 0.006)
      box(body, trim, -0.023, 0.256, 0.152, 0.022, 0.021, 0.006)
    } else if (style === 0) {
      oval(body, top, 0, 0.535, -0.091, 0.158, 0.082, 0.119, -0.5)
      box(body, top, 0, 0.095, 0.119, 0.246, 0.116, 0.027)
      for (let s = -1; s <= 1; s += 2)
        box(body, paper, s * 0.047, 0.445, 0.134, 0.009, 0.21, 0.01, 0, s * 0.052)
    } else if (style === 1) {
      oval(body, trim, 0, 0.562, 0.022, 0.149, 0.071, 0.146)
      box(body, trim, -0.045, 0.39, 0.142, 0.082, 0.337, 0.027, 0, -0.084)
      box(body, paper, -0.058, 0.242, 0.159, 0.082, 0.017, 0.007, 0, -0.084)
    } else {
      box(body, paper, 0, 0.443, 0.126, 0.084, 0.161, 0.023, 0.11)
      box(body, ink, 0, 0.143, 0.13, 0.01, 0.419, 0.012)
      for (let s = -1; s <= 1; s += 2) {
        box(body, top, s * 0.058, 0.442, 0.136, 0.055, 0.189, 0.023, 0.08, -s * 0.33)
        box(body, trim, s * 0.113, 0.103, 0.096, 0.075, 0.012, 0.017, 0, s * 0.44, s * 0.37)
      }
      if (style === 3) {
        box(body, trim, 0, 0.276, -0.182, 0.274, 0.372, 0.142)
        oval(body, trim, 0, 0.463, -0.181, 0.14, 0.068, 0.077)
        box(body, ink, 0, 0.217, -0.262, 0.237, 0.176, 0.046)
        box(body, trim, 0, 0.204, -0.273, 0.229, 0.164, 0.043)
        box(body, paper, 0, 0.394, -0.256, 0.059, 0.044, 0.009)
        for (let s = -1; s <= 1; s += 2) {
          box(body, trim, s * 0.126, 0.346, 0.106, 0.036, 0.378, 0.039, 0.09, s * 0.035)
          oval(body, trim, s * 0.126, 0.515, 0.003, 0.023, 0.04, 0.136)
        }
      }
    }
  }

  function parcel(x: number, y: number, z: number, trim: number, swing: number) {
    joint(prop, body, x, y, z, swing)
    box(prop, trim, 0, -0.25, 0, 0.139, 0.272, 0.279)
    box(prop, paper, 0, -0.138, 0, 0.141, 0.017, 0.28)
    box(prop, ink, 0, -0.113, 0, 0.124, 0.003, 0.26)
    box(prop, paper, -0.071, -0.237, 0, 0.004, 0.076, 0.098)
    for (let side = -1; side <= 1; side += 2)
      box(prop, ink, 0, -0.056, side * 0.039, 0.012, 0.15, 0.012, -0.55 * side)
  }

  function book(trim: number) {
    joint(prop, body, 0, 0.529, 0.311, 0.81)
    for (let side = -1; side <= 1; side += 2) {
      box(prop, trim, side * 0.079, 0, 0, 0.161, 0.209, 0.017, 0, 0, 0.27 * side)
      box(prop, paper, side * 0.081, 0, -0.017, 0.15, 0.197, 0.024, 0, 0, 0.27 * side)
      for (let i = 0; i < 3; i++)
        box(prop, 0x987e62, side * 0.088, 0.055 - i * 0.025, -0.032, 0.081, 0.006, 0.004, 0, 0, 0.27 * side)
    }
  }

  function draw(v: Visitor, seed: number, time: number) {
    if (coat.mesh.count >= capacity) return
    const id = Math.imul(seed + 73, 0x9e3779b1) >>> 0
    const tone = skin[id % skin.length],
      locks = hair[(id >>> 8) % hair.length]
    const staff = v.action === 'staff',
      reading = v.action === 'read',
      phone = v.action === 'phone',
      coffee = v.action === 'coffee'
    const seated = v.seat !== undefined || v.action === 'sit'
    const top = staff ? (v.uniform ?? 0x24524e) : coats[(id >>> 5) % coats.length]
    const pants = staff ? ink : trousers[(id >>> 16) % trousers.length]
    const trim = accents[(id >>> 20) % accents.length]
    const scale = seated ? 1 : 0.91 + (id % 15) * 0.01
    const width = 0.176 + ((id >>> 3) % 6) * 0.006
    const t = time + (id % 523) * 0.31
    const idle = Math.sin(t * 1.55),
      look = Math.sin(t * 0.62)
    const pace = v.pace ?? (v.action === 'walk' ? 1.2 : 0)
    const motion = seated ? 0 : ease(clamp(pace * 2))
    const aside = seated ? undefined : v.sidestep
    const travel = aside ? (aside.distance * (1 - motion)) / scale : 0
    const weight = aside ? Math.sin(Math.PI * aside.progress) * travel : 0
    const stride = v.stride ?? (t * pace * tau) / 1.35
    const phase = stride / tau - Math.floor(stride / tau)
    const gesture =
      staff || v.action === 'browse' ? ease(clamp(1.65 * Math.sin(t * 0.91) - 0.47)) * (1 - motion) : 0
    const sip = coffee ? ease(clamp(3.4 * Math.sin(t * 0.74) - 2.18)) : 0
    const lean = seated ? 0.087 : staff ? 0.028 + 0.049 * gesture : 0.023
    const swivel = seated ? 0.037 * look : 0.083 * Math.cos(stride) * motion + 0.064 * look * (1 - motion)
    root.makeRotationY(v.yaw).scale(size.setScalar(scale)).setPosition(v.x, v.base, -v.s)

    // Stance lasts 54% of the supplied 1.35 m cycle. Move the support
    // foot back at walking speed, then ease it forwards above the floor.
    let waist = seated ? (v.seat ?? 0.48) + 0.09 : 0.914 - motion * (0.04 + 0.032 * Math.cos(2 * stride))
    waist -= 0.07 * Math.abs(weight)
    for (let i = 0; i < 2; i++) {
      const side = i * 2 - 1
      const step = (phase + i * 0.5) % 1
      const swing = clamp((step - 0.54) / 0.46)
      const forward = seated
        ? 0.29 + side * 0.012
        : (motion * (0.5 - (step < 0.54 ? step / 0.54 : 1 - ease(swing))) * 0.54 * 1.35) / scale
      const lift = 0.114 * motion * Math.sin(Math.PI * swing) ** 2
      const foot = legs[i]
      // The leading foot steps out, then the other closes the gap.
      // Subtract the hips' travel so the support foot stays planted.
      const crossing = aside ? clamp(2 * aside.progress - (side * travel < 0 ? 1 : 0)) : 0
      foot.x = aside ? travel * (ease(crossing) - aside.progress) : 0
      foot.z = forward
      foot.y = 0.082 + lift
      if (aside) foot.y += 0.05 * clamp(Math.abs(travel) * 6) * Math.sin(Math.PI * crossing) ** 2
      foot.tilt = motion ? 0.18 * Math.sin(tau * swing) : 0
    }
    // A browser can resume walking mid-step. If both motions lift a
    // different shoe, keep the lower one flat on the floor.
    if (!seated) {
      const transfer = aside && motion ? Math.min(legs[0].y, legs[1].y) - 0.082 : 0
      for (let i = 0; i < 2; i++) {
        const foot = legs[i]
        foot.y -= transfer
        foot.tilt *= clamp((foot.y - 0.082) / 0.05)
        waist = Math.min(waist, foot.y + Math.sqrt(0.84 ** 2 - foot.z ** 2 - foot.x ** 2))
      }
    }
    const balance = aside ? 0.14 * travel * Math.sin(tau * aside.progress) : 0
    joint(body, root, 0, waist, 0, lean + 0.01 * idle, swivel, 0.016 * idle + balance)
    jacket(seated ? 2 : (id >>> 3) % 4, width, top, trim, staff)
    oval(body, tone, 0, 0.587, 0, 0.066, 0.094, 0.067)
    const gaze = phone || reading ? 0.46 : coffee ? 0.18 - 0.28 * sip : v.action === 'browse' ? 0.18 : 0.034
    joint(
      head,
      body,
      0,
      0.609,
      0.016,
      gaze + 0.038 * idle,
      (phone || reading ? 0.05 : 0.23) * look,
      0.026 * Math.sin(t)
    )
    face(id, tone, locks, trim, 1 - 0.85 * clamp(55 * (Math.cos(t * 1.22) - 0.982)))
    if (reading) book(trim)
    if (phone) {
      joint(prop, body, 0.071, 0.511, 0.295, 0.39)
      box(prop, ink, 0, 0, 0, 0.082, 0.15, 0.016)
      box(prop, 0x9bc9cb, 0, 0, -0.009, 0.069, 0.132, 0.004)
      box(prop, paper, 0, 0.031, -0.012, 0.054, 0.019, 0.003)
      box(prop, 0x596972, -0.022, 0.051, 0.009, 0.018, 0.024, 0.004)
    }
    if (coffee) {
      joint(prop, body, 0.122 - 0.103 * sip, 0.48 + 0.115 * sip, 0.302 - 0.107 * sip, -0.49 * sip)
      sleeve(prop, paper, 0, 0.064, 0, 0.045, 0.135, 0.045)
      sleeve(prop, trim, 0, 0.031, 0, 0.046, 0.06, 0.046)
      oval(prop, ink, 0, 0.071, 0, 0.05, 0.012, 0.05)
    }

    for (let i = 0; i < 2; i++) {
      const side = i * 2 - 1,
        foot = legs[i]
      // Equal segments meet at the forward knee. Seated ankles tuck
      // behind the knees to keep both shoes clear of the café pedestal.
      const lateral = side * (seated ? 0.105 : 0.093)
      const drop = waist - foot.y,
        reach = drop * drop + foot.z * foot.z
      const bend = Math.sqrt(Math.max(0, (0.42 ** 2 - foot.x ** 2 * 0.25) / reach - 0.25))
      hip.set(lateral, waist, 0)
      knee.set(lateral + foot.x * 0.5, waist - drop * 0.5 + foot.z * bend, foot.z * 0.5 + drop * bend)
      ankle.set(lateral + foot.x, foot.y, foot.z)
      link(root, hip, knee, pants, 0.087, 0.094)
      link(root, knee, ankle, pants, 0.072, 0.078)
      joint(boot, root, ankle.x, foot.y, foot.z, foot.tilt)
      const shoe = id % 3 === 2 ? 0x654030 : ink
      oval(boot, shoe, 0, -0.027, 0.027, 0.056, 0.052, 0.094)
      oval(boot, shoe, 0, -0.043, 0.08, 0.057, 0.032, 0.068)
      oval(boot, id % 3 === 1 ? paper : ink, 0, -0.066, 0.041, 0.059, 0.016, 0.107)
      feet.paint(root, 0, ankle.x, 0.009, foot.z + 0.036, 0.143, 1, 0.23)

      const bag = side === -1 && v.bag && !seated && !reading
      const swing = foot.z * motion
      shoulder.set(side * width, 0.468, 0)
      hand.set(side * (width + 0.065), -0.118 + 0.43 * swing * swing, 0.037 - 0.68 * swing)
      if (seated) hand.set(side * 0.18, 0.063, 0.089)
      if (staff) hand.set(side * 0.16, 0.213 + 0.022 * idle, 0.272)
      if (bag) hand.set(-width - 0.124, -0.106, 0.036 - 0.35 * swing)
      if (side === 1) {
        if (phone) hand.set(0.136, 0.48, 0.286)
        else if (coffee) hand.set(0.183 - 0.103 * sip, 0.48 + 0.115 * sip, 0.304 - 0.107 * sip)
        else if (gesture) hand.lerp(target.set(0.255, 0.382 + 0.032 * idle, 0.49), gesture)
      }
      if (reading) hand.set(side * 0.166, 0.495, 0.269)

      // Bend the elbow outward and down in the plane of each reach.
      // The target is also the grip, so fingers stay with a moving cup.
      axis.subVectors(hand, shoulder)
      const r = axis.lengthSq()
      if (reading && seated) pole.set(side * 0.98, -0.75, -0.66)
      else pole.set(side * 0.59, -1, -0.66)
      pole.addScaledVector(axis, -pole.dot(axis) / r).normalize()
      elbow
        .lerpVectors(shoulder, hand, 0.5)
        .addScaledVector(pole, Math.sqrt(Math.max(0, 0.308 ** 2 - r * 0.25)))
      link(body, shoulder, elbow, top, 0.071, 0.078)
      link(body, elbow, hand, top, 0.059, 0.065)
      oval(body, top, shoulder.x, shoulder.y, 0, 0.074, 0.072, 0.079)
      oval(body, tone, hand.x, hand.y, hand.z, 0.04, 0.061, 0.048)
      oval(body, tone, hand.x - side * 0.03, hand.y + 0.014, hand.z + 0.019, 0.02, 0.034, 0.019)
      if (bag) parcel(hand.x, hand.y, hand.z, trim, 0.28 * swing + 0.038 * idle)
    }
  }

  const legs = [
    { x: 0, z: 0, y: 0, tilt: 0 },
    { x: 0, z: 0, y: 0, tilt: 0 },
  ]
  const target = new T.Vector3()
  function begin() {
    for (let i = 0; i < batches.length; i++) batches[i].mesh.count = 0
    if (nightGlow.value) fabric.color.setRGB(3.15, 2.71, 2.25)
    else fabric.color.setRGB(1.4, 1.34, 1.28)
  }
  function end() {
    group.visible = coat.mesh.count > 0
    for (let i = 0; i < batches.length; i++) batches[i].upload()
  }
  function dispose() {
    for (const { mesh } of batches) {
      mesh.geometry.dispose()
      mesh.dispose()
    }
    fabric.dispose()
    shade.dispose()
  }
  return { group, begin, draw, end, dispose }
}
