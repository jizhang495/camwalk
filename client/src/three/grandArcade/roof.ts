import { AdditiveBlending, BufferGeometry, Float32BufferAttribute, Mesh, ShaderMaterial } from 'three'
import { bridgeStart, hallEnd, hallHalf, hallSpring, hallStart, hallYaw } from '../arcadePlan'
import type { Kit } from '../kit'

// Estimate the circular section, four diamonds across the St Andrew's arm
// and the spacing of the tension ties from the two bridge views.
// https://www.geograph.org.uk/photo/759475
// https://www.geograph.org.uk/photo/6947479
// https://www.chapmantaylor.com/news/uniqlo-opens-first-cambridge-store-at-grand-arcade
const half = hallHalf + 0.15
const rise = 1.05
const radius = (half * half + rise * rise) / (2 * rise)
const crown = hallSpring + rise + 0.65
const width = half / 4
const rows = 48
const run = hallEnd - hallStart
const pitch = run / rows
const frame = '#e2eaec'
const cable = 'metal:#8d979f'
const height = (x: number) => crown - radius + Math.sqrt(radius * radius - x * x)

// Both vaults see the Cambridge sun (6, 33, 48). Express its direction
// in hall coordinates per metre of rise and soften both sets of bars.
export function sunlight(positions: number[], indices: number[], projection: string) {
  const dx = (6 * Math.cos(hallYaw) - 48 * Math.sin(hallYaw)) / 33
  const ds = -(6 * Math.sin(hallYaw) + 48 * Math.cos(hallYaw)) / 33
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setIndex(indices)

  const light = new ShaderMaterial({
    transparent: true,
    blending: AdditiveBlending,
    depthWrite: false,
    vertexShader: `
      varying vec3 p;
      void main() {
        p = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      varying vec3 p;
      const vec2 sunRay = vec2(${dx}, ${ds});
      float lattice(vec2 uv) {
        vec2 bars = abs(fract(.5 * vec2(uv.x + uv.y, uv.x - uv.y) + .5) - .5);
        return smoothstep(.008, .118, min(bars.x, bars.y));
      }
      void main() { ${projection} }`,
  })
  return new Mesh(geometry, light)
}

// Only the upper right gallery and the wall over the exit catch the sun
// in the St Andrew's arm, as in Keith Edkins's view above.
export function vaultLight() {
  const wall = hallHalf - 0.022,
    end = hallStart + 0.07
  const positions = []
  for (const [x, s] of [
    [-wall, end],
    [wall, end],
    [wall, bridgeStart],
  ])
    positions.push(x, 9, -s, x, hallSpring - 0.19, -s)
  return sunlight(
    positions,
    [0, 1, 3, 3, 2, 0, 2, 3, 5, 5, 4, 2],
    `
        vec2 d = vec2(sunRay.x, 1.);
        vec2 q = p.xy - vec2(0., ${crown - radius - 0.07});
        float b = dot(d, q);
        float t = (sqrt(max(0., b*b + dot(d,d) * (${radius ** 2} - dot(q,q)))) - b) / dot(d,d);
        vec2 hit = vec2(p.x, -p.z) + t * sunRay;
        vec2 uv = (hit - vec2(0., ${hallStart})) / vec2(${width}, ${pitch});
        float sun = lattice(uv);
        sun *= 1. - smoothstep(${half - 0.4}, ${half - 0.07}, abs(hit.x));
        sun *= 1. - smoothstep(${bridgeStart - 0.24}, ${bridgeStart}, hit.y);
        gl_FragColor = vec4(1., .9, .7, .17 * sun);`
  )
}

// Paired arched screens. The horizontal louvre blades end at the arch.
function clerestory(k: Kit, far: boolean, glass: string) {
  const z = far ? -bridgeStart : -hallStart
  const side = far ? 1 : -1
  const step = -side * width
  const face = z + side * 0.065
  const y = hallSpring
  k.box(0, y + 0.028, face, 2 * half, 0.122, 0.18, 'metal:#a6acac')
  for (let i = -4; i < 4; i++) {
    const x = i * step
    const a = height(x),
      b = height(x + step)
    k.tri([x, y, z], [x, a, z], [x + step, b, z], glass)
    k.tri([x, y, z], [x + step, b, z], [x + step, y, z], glass)
    if (i > -4) k.box(x, (a + y) / 2, face, 0.078, a - y, 0.13, frame)
    k.rod(x, a - 0.056, face, x + step, b - 0.056, face, 0.075, frame, 6)
  }
  for (let h = 0.16; h < crown - y; h += 0.145) {
    const w = Math.min(half, Math.sqrt(radius ** 2 - (radius - crown + y + h) ** 2))
    k.box(0, y + h, z + side * 0.044, 2 * w, 0.051, 0.076, 'metal:#737f8d', side * 0.39)
  }
}

function brightness(x: number, z: number) {
  return 0.88 + 0.32 * (x / half) ** 2 + 0.14 * Math.cos(x * 0.47 + z * 0.31) + 0.09 * Math.sin(z * 0.79 - x)
}

export function roof(k: Kit, night = false, rain = false) {
  // The district roof remains intact outside. Imply the transmitted sky
  // with a continuous gradient behind the fins, avoiding a second sky pass.
  const sky = night ? '!#263753' : rain ? '!#b9cbd5' : '!#bedff9'
  const middle = -(hallStart + hallEnd) / 2
  for (const side of [-1, 1]) {
    k.box(side * (half + 0.02), hallSpring + 0.297, middle, 0.4, 0.794, run, 'metal:#75869b')
    k.box(side * (half - 0.145), hallSpring + 0.527, middle, 0.116, 0.075, run, frame)
  }
  for (let i = -4; i < 4; i++) {
    const x = i * width
    const a = height(x),
      b = height(x + width)
    if (i > -4) k.box(x, a - 0.012, middle, 0.015, 0.024, run, cable)
    for (let j = 0; j < rows; j++) {
      const z = -hallStart - pitch * j
      const p = brightness(x, z),
        q = brightness(x, z - pitch),
        r = brightness(x + width, z - pitch),
        s = brightness(x + width, z)
      k.tri([x, a, z], [x, a, z - pitch], [x + width, b, z - pitch], sky, undefined, [p, q, r])
      k.tri([x, a, z], [x + width, b, z - pitch], [x + width, b, z], sky, undefined, [p, r, s])
      // Alternate the diagonal in adjacent half-panels. The four ends at
      // a node meet exactly even where the vault is steepest.
      const swap = (i + j) % 2
      k.rod(x, a - 0.07, swap ? z - pitch : z, x + width, b - 0.07, swap ? z : z - pitch, 0.064, frame, 6)
    }
  }
  for (let j = 4; j < rows; j += 8) {
    const z = -hallStart - j * pitch
    const joint = hallSpring + 0.12
    k.rod(0, joint, z, 0, crown, z, 0.027, frame, 6)
    k.cyl(0, joint, z, 0.092, 0.092, 0.071, cable, 6)
    for (const side of [-1, 1])
      for (const dz of [-2 * pitch, 2 * pitch])
        k.rod(0, joint, z, side * half, hallSpring + 0.58, z + dz, 0.012, cable, 6)
  }
  clerestory(k, false, night ? '!#273143' : '!#89a6b7')
  clerestory(k, true, night ? '!#232635' : '!#576478')
}
