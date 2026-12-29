import { useMemo, useEffect, useLayoutEffect } from 'react'
import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { useLoader } from '@react-three/fiber'
import { usePrepareShader } from './Optics'
import { WoodLoader } from './usePhoto'
import { setPhotoActive } from './textureDetail'
import { timberOrigin, timberRadius } from '@camwalk/shared'
import { bridgeSection, deckSteps } from './bridgeProfile'
import { bridges, roadWidth, length, yawOf } from './streetPlan'
import type { Kit } from './kit'
import { Model } from './Model'

const bridge = bridges.find((f) => f.tags.name === 'Mathematical Bridge')!
const [a, b] = bridge.points
const span = length(a, b),
  half = span / 2,
  width = roadWidth(bridge)
const centre: T.Vector3Tuple = [(a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2]
const { height } = bridgeSection(bridge)
const y = (x: number) => height(0.5 + x / span)
const metal = 'metal:#48443c'

// Construct the straight timbers about a common centre. Each radial
// passes through the intersection of two adjacent tangent members.
// https://history.queens.cam.ac.uk/college/mathematical-bridge
const pitch = Math.PI / 16
const jointRadius = timberRadius / Math.cos(pitch / 2)
const handrail = (x: number) => y(x) + 1.235
const knee = half - 1.25
const seat = 1.02
const shoe = (u: number, d: number) => seat + ((u - knee) * (y(d * half) - 0.075 - seat)) / (half - knee)
// The Lodge newels stand clear of the stone reveals. The deck, stringers
// and inclined shoes continue behind them to the surveyed threshold.
const eastPost = half - 0.27
const nodes = Array.from({ length: 8 }, (_, i) => {
  if (i === 0 || i === 7) {
    const x = i ? eastPost : -half
    return { top: x, foot: x, rail: handrail(x), base: shoe(Math.abs(x), Math.sign(x)) }
  }
  const angle = (i - 3.5) * pitch
  const foot = jointRadius * Math.sin(angle),
    base = timberOrigin + jointRadius * Math.cos(angle)
  let top = foot
  // Intersect the splayed post with the inclined handrail.
  for (let j = 0; j < 6; j++) top = (handrail(top) - timberOrigin) * Math.tan(angle)
  return { top, foot, rail: handrail(top), base }
})

// The raking timber over the stone abutment is the other limit for
// each tangent. End every bar at a joint, clear of the path and water.
function intersection(above: (u: number) => boolean) {
  let lo = -half,
    hi = half
  for (let j = 0; j < 16; j++) {
    const u = (lo + hi) / 2
    if (above(u)) lo = u
    else hi = u
  }
  return (lo + hi) / 2
}
const tangents = Array.from({ length: 13 }, (_, index) => {
  const i = index - 6,
    d = i < 0 ? -1 : 1
  const angle = Math.abs(i) * pitch
  const line = (u: number) => timberOrigin + timberRadius / Math.cos(angle) - u * Math.tan(angle)
  const left = intersection((u) => line(u) > handrail(d * u))
  const right = i === 0 ? eastPost : intersection((u) => line(u) > shoe(u, d))
  return { x: left * d, a: line(left), X: right * d, b: line(right), i }
})

// Anthony Foster, 24 August 2021, https://www.geograph.org.uk/photo/6999585
// and the local /queens/lodge.jpg and /queens/bridge.jpg. Estimate the
// stone joints and damp courses from the upstream side of the east seat.
function foundations(k: Kit, d: number) {
  const head = y(half * d) - 0.067
  // The garden end is much more discoloured even in the winter view.
  // Borrow the patchy lime grain without the ordered punch marks of
  // freshly tooled stone. The blocks themselves supply the coursing.
  const dry =
    d < 0
      ? ['#96906e', '#89846b', '#b5aa91', '#a1957b', '#787960']
      : ['#d0b894', '#b7a184', '#ddcda9', '#c4b695', '#9c9378']
  const wet = ['#8b875d', '#9a8f6a', '#817959', '#b99f7a', '#766e50']
  function course(base: number, top: number, reach: number, n: number, cuts: number[]) {
    const w = width + 0.36 - Math.max(0, top - seat) * 0.045
    const mid = (top + base) / 2
    // Recess the mortar behind each course. Break the corner stones
    // round the nose so the joints continue onto the face under the span.
    const run = reach + 0.12
    const bed = base < 0 || d < 0 ? '#6c644e' : '#928268'
    k.box(d * (half - reach + run / 2), mid, 0, run - 0.022, top - base, w - 0.022, bed)
    const ends = [0, ...cuts, run]
    const tones = base < 0 ? wet : dry
    for (let i = 1; i < ends.length; i++) {
      const x = d * (half - reach + (ends[i - 1] + ends[i]) / 2)
      const count = i === 1 ? n : 1
      const edge = (j: number) =>
        w * (j / count - 0.5) + (j === 0 || j === count ? 0 : 0.102 * Math.sin(j * 4.23 + mid * 13))
      for (let j = 0; j < count; j++) {
        const index = i + j + Math.round(mid * 7)
        const colour = tones[index % tones.length]
        const joint = 0.011 + 0.004 * Math.sin(index * 3.71)
        k.box(
          x,
          mid,
          (edge(j) + edge(j + 1)) / 2,
          ends[i] - ends[i - 1] - joint,
          top - base - joint,
          edge(j + 1) - edge(j) - joint,
          'plaster:' + colour
        )
      }
    }
  }
  course(-0.17, 0.217, 1.25, 5, [0.82])
  course(0.217, 0.506, 1.25, 4, [0.43, 0.99])
  course(0.506, 0.811, 1.25, 5, [0.64, 1.11])
  course(0.811, seat, 1.25, 4, [0.41, 0.93])
  const steps = [0, 0.31, 0.6, 0.847, 1]
  for (let i = 0; i < steps.length - 1; i++) {
    const start = seat + (head - seat) * steps[i]
    const end = seat + (head - seat) * steps[i + 1]
    course(start, end, 1.11 - steps[i], 4 + (i % 2), i < 3 ? [i === 1 ? 0.43 : 0.34] : [])
  }
  // A broken green water mark runs along the lowest course.
  // Wrap all three faces at the existing outer limit of the foot.
  const nose = width + 0.36,
    side = half + 0.12 - knee
  function stain(run: number, offset: number) {
    const n = Math.ceil(run / 0.084)
    const rise = (u: number) =>
      0.117 + 0.049 * Math.sin(u * 6.04 + d) + 0.032 * Math.sin(u * 21.37 + Math.sin(u * 8.62))
    const moss = d < 0 ? 'plaster:#565738' : 'plaster:#797846'
    for (let i = 0; i < n; i++) {
      const l = (i * run) / n,
        r = ((i + 1) * run) / n
      const a: T.Vector3Tuple = [l - run / 2, -0.036, 0],
        b: T.Vector3Tuple = [r - run / 2, -0.036, 0],
        c: T.Vector3Tuple = [b[0], rise(offset + r), 0],
        e: T.Vector3Tuple = [a[0], rise(offset + l), 0]
      k.tri(a, b, c, moss, undefined, [0.26, 0.26, 1.08])
      k.tri(a, c, e, moss, undefined, [0.26, 1.08, 1.08])
    }
  }
  k.at(d * knee, 0, 0, (-d * Math.PI) / 2, () => stain(nose, side))
  for (const s of [-1, 1]) {
    k.at(d * (knee + side / 2), 0, (s * nose) / 2, s < 0 ? Math.PI : 0, () =>
      stain(side, s === d ? side + nose : 0)
    )
    // Pale dressed stones cover the steps below the timber shoes.
    const slope = Math.atan2(head - seat, half - knee)
    k.box(
      (d * (half + knee)) / 2,
      (head + seat) / 2 - 0.1,
      s * (width / 2 + 0.075),
      Math.hypot(head - seat, half - knee),
      0.205,
      0.222,
      d < 0 ? 'plaster:#888469' : 'plaster:#c8b798',
      0,
      0,
      d * slope
    )
  }
}

function fittings(k: Kit) {
  for (const d of [-1, 1]) foundations(k, d)
  for (const s of [-1, 1]) {
    const z = s * (width / 2 + 0.073)
    function bolt(x: number, h: number) {
      k.cyl(x, h, z + s * 0.16, 0.038, 0.038, 0.036, metal, 8, Math.PI / 2)
      k.cyl(x, h, z + s * 0.182, 0.022, 0.022, 0.03, 'metal:#676356', 6, Math.PI / 2)
    }
    for (const { top, foot, base, rail } of nodes) {
      bolt(top, rail)
      if (foot === top) {
        const post = z + s * 0.108
        // A projecting square cap and two turned mouldings under each ball.
        const cap = 'metal:#adab94'
        k.box(top, rail + 0.071, post, 0.226, 0.051, 0.192, cap)
        k.cyl(top, rail + 0.146, post, 0.047, 0.078, 0.103, 'metal:#817c6c', 8)
        k.cyl(top, rail + 0.176, post, 0.07, 0.069, 0.026, cap, 8)
        k.ball(top, rail + 0.296, post, 0.097, 0.128, 0.097, cap)
        bolt(foot, base)
        continue
      }
      // The strap turns under the cross-beam at the foot of the radial.
      const tilt = Math.atan2(foot - top, rail - base)
      k.box(foot - 0.093 * Math.sin(tilt), base + 0.093, z + s * 0.16, 0.082, 0.413, 0.018, metal, 0, 0, tilt)
      k.box(foot, base - 0.111, z + s * 0.022, 0.085, 0.018, 0.293, metal)
      bolt(foot, base + 0.035)
      const chord = timberOrigin + timberRadius
      if (chord - base > 0.15) bolt(foot + ((top - foot) * (chord - base)) / (rail - base), chord)
    }
    for (const d of [-1, 1]) {
      bolt(d * knee, seat)
      // Alternate tangents cross the horizontal chord between the posts.
      for (const i of [2, 4, 6]) {
        const x = d * timberRadius * Math.tan((i * pitch) / 2)
        k.cyl(x, timberOrigin + timberRadius, z + s * 0.085, 0.021, 0.021, 0.031, metal, 6, Math.PI / 2)
      }
    }
  }
}

export function queensTimberGeometry() {
  const parts: T.BufferGeometry[] = []
  const cube = new T.BoxGeometry()
  function beam(
    a: T.Vector3Tuple,
    b: T.Vector3Tuple,
    depth: number,
    thick: number,
    exposure: number,
    tilt = 0
  ) {
    const start = new T.Vector3(...a),
      end = new T.Vector3(...b)
    const axis = end.clone().sub(start),
      size = axis.length()
    const box = new T.BufferGeometry().copy(cube).scale(size + 0.007, thick, depth)
    const { uv, position, normal } = box.attributes
    const tint = new T.BufferAttribute(new Uint8Array(uv.count * 3), 3, true)
    box.setAttribute('color', tint)
    // One strip of the nine boards per beam, with the grain following
    // its long axis. Stay inside the plank to keep black lines off rails.
    const shift = (parts.length * 3.1687) % 1
    const board = (1 + ((parts.length * 5) % 8)) / 9
    const direction = new T.Quaternion().setFromUnitVectors(new T.Vector3(1, 0, 0), axis.normalize())
    box.applyQuaternion(direction)
    if (tilt) box.rotateZ(tilt)
    box.translate(...start.lerp(end, 0.5).toArray())
    for (let i = 0; i < uv.count; i++) {
      const u = uv.getX(i),
        v = uv.getY(i)
      const end = cube.attributes.normal.getX(i) !== 0
      uv.setXY(i, board + (v - 0.5) * 0.086, shift + (u * (end ? depth : size)) / 2.04)
      // Silvery top edges, darker end grain and a green-grey wet foot.
      const up = normal.getY(i)
      const face = end ? 0.57 : up > 0.65 ? 1 : up < -0.65 ? 0.76 : 0.72 + v * 0.26
      const light = exposure * face * (0.92 + shift * 0.08)
      const damp = 1 - T.MathUtils.smoothstep(position.getY(i), 0.1, 1.33)
      tint.setXYZ(i, light * (1 - 0.38 * damp), light * (1 - 0.23 * damp), light * (1 - 0.44 * damp))
    }
    parts.push(box)
  }
  // Lay the transverse planks tangent to the deck, keeping the same
  // narrow joints all the way down the steeper ends of the arch.
  const n = deckSteps * 3
  const run = span / n
  for (let i = 0; i < n; i++) {
    const x = span * ((i + 0.5) / n - 0.5)
    const dy = y(x + run / 2) - y(x - run / 2)
    const tilt = Math.atan2(dy, run)
    const centre = y(x) - 0.054 / Math.cos(tilt)
    beam([x, centre, -width / 2], [x, centre, width / 2], Math.hypot(run, dy) - 0.009, 0.105, 0.61, tilt)
  }
  // Stringers run just under the planks. The lower ends of the six
  // radials form a separate arch, tied across the river by bearers.
  for (const s of [-1, 1]) {
    const z = s * (width / 2 + 0.073)
    const rail = (x: number, h: number, offset = 0): T.Vector3Tuple => [x, h, z + s * offset]
    for (let j = 0; j < nodes.length; j++) {
      const { top, foot, base, rail: h } = nodes[j]
      const end = j === 0 || j === 7
      beam(rail(foot, base - 0.092, 0.108), rail(top, h + 0.053, 0.108), 0.103, end ? 0.21 : 0.151, 1)
      if (!end) {
        if (s > 0) beam([foot, base - 0.035, -z], [foot, base - 0.035, z], 0.152, 0.148, 0.82)
        if (base < y(foot) - 0.25)
          beam(rail(foot, base, -0.13), rail(foot, y(foot) - 0.13, -0.13), 0.147, 0.158, 0.76)
      }
      if (j === 7) continue
      const q = nodes[j + 1]
      beam(rail(top, h), rail(q.top, q.rail), 0.183, 0.123, 1)
      const endX = q.top === eastPost ? half : q.top
      for (const offset of [-0.113, -0.902])
        beam(rail(top, y(top) - 0.155, offset), rail(endX, y(endX) - 0.155, offset), 0.134, 0.127, 0.72)
    }
    // Stagger alternate faces at the laps. Each beam has a single
    // straight grain from its handrail joint down to the springing.
    for (const { x, a, X, b, i } of tangents) {
      const offset = i % 2 ? -0.052 : 0.033
      beam(
        rail(x, a, offset),
        rail(X, b, offset),
        0.085 + ((i + 6) % 3) * 0.008,
        i ? 0.114 : 0.13,
        i % 2 ? 0.7 : 0.95
      )
    }
    for (const d of [-1, 1])
      beam(rail(d * knee, seat, 0.08), rail(d * half, y(d * half) - 0.075, 0.08), 0.169, 0.181, 0.77)
  }
  // Shade the joints from below so slivers of sky can't flash between
  // planks. The strip sits within the timber, 5 cm below the tread.
  const backing = new T.PlaneGeometry(span, width, deckSteps).rotateX(Math.PI / 2)
  const vertices = backing.attributes.position
  for (let i = 0; i < vertices.count; i++) vertices.setY(i, y(vertices.getX(i)) - 0.05)
  backing.computeVertexNormals()
  backing.setAttribute('color', new T.BufferAttribute(new Uint8Array(vertices.count * 3).fill(36), 3, true))
  parts.push(backing)
  const result = mergeGeometries(parts)
  cube.dispose()
  parts.forEach((g) => g.dispose())
  return result
}
export function QueensBridge() {
  const [map, normal] = useLoader(WoodLoader, ['/queens/wood-diff.jpg', '/queens/wood-nor_gl.jpg'])
  // The first turn out of Mill Lane reveals the timber in the mirror.
  // Link the normal-mapped variant before it enters that view.
  const ref = usePrepareShader<T.Group>()
  const geometry = useMemo(queensTimberGeometry, [])
  useEffect(() => () => geometry.dispose(), [geometry])
  // Only this bridge uses the two timber maps. Keep their uploads warm
  // for the same short return as nearby street photographs.
  useLayoutEffect(() => {
    setPhotoActive(map, true)
    setPhotoActive(normal, true)
    return () => {
      setPhotoActive(map, false)
      setPhotoActive(normal, false)
    }
  }, [map, normal])
  map.colorSpace = T.SRGBColorSpace
  for (const t of [map, normal]) {
    t.wrapS = t.wrapT = T.RepeatWrapping
    t.anisotropy = 8
  }
  return (
    <group ref={ref} position={centre} rotation-y={yawOf(a, b)}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial
          map={map}
          normalMap={normal}
          vertexColors
          color={new T.Color(4.18, 5.32, 6.24)}
          roughness={0.823}
        />
      </mesh>
      <Model paint={fittings} />
    </group>
  )
}
