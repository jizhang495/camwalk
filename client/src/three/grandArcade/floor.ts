import type { MeshStandardMaterial } from 'three'
import { rng } from '../../art/pixel'
import { bench, bridgeStart, directory, hallEnd, hallHalf, hallStart } from '../arcadePlan'
import type { Kit } from '../kit'
import { leftBays, rightBays } from './bays'
import { nightGlow } from '../materials'

// The centre courses run across the walk. Beyond the three dark fillets on
// each side the slabs turn through 90° to follow the display windows.
// https://www.geograph.org.uk/photo/6947479
// https://www.chapmantaylor.com/news/uniqlo-opens-first-cambridge-store-at-grand-arcade
const cream = ['#e3c99f', '#d4b991', '#eccea5', '#e4c79c', '#caae8f', '#ddc09b', '#f1daba']
const marble = ['#665541', '#574b3d', '#5a503f', '#6b5a47', '#675746', '#5c4c40']
const edge = hallHalf + 0.18
const field = 2.25
const band = 0.45
type Point = [number, number, number]

// A broad, broken sheen from the two banks of shop lights and the sky.
// Trace only to the sides of the hall, using the existing stone grain
// to soften the reflection. No mirror camera, extra map or render pass.
export function polish(mat: MeshStandardMaterial) {
  mat.normalScale.setScalar(0.22)
  const finish = mat.onBeforeCompile
  mat.customProgramCacheKey = () => 'arcade-stone'
  mat.onBeforeCompile = (shader, renderer) => {
    finish.call(mat, shader, renderer)
    shader.uniforms.nightGlow = nightGlow
    const vary = 'varying vec3 toFloor; varying vec2 slab;\n'
    shader.vertexShader =
      vary +
      shader.vertexShader.replace(
        '#include <project_vertex>',
        `#include <project_vertex>
       slab = vec2(position.x, -position.z);
       vec3 eye = (cameraPosition - modelMatrix[3].xyz) * mat3(modelMatrix);
       toFloor = vec3(slab.x - eye.x, eye.y, slab.y + eye.z);`
      )
    shader.fragmentShader =
      vary +
      'uniform float nightGlow;\n' +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `vec3 ray = normalize(toFloor);
       ray.xz += inverseTransformDirection(normal, viewMatrix).xz * .36;
       float side = sign(ray.x);
       float travel = max(0., ${hallHalf} - side * slab.x) / max(.001, abs(ray.x));
       float height = travel * ray.y;
       float along = slab.y + travel * ray.z;
       float shop = side < 0. ? (along - ${leftBays[1]}) / 5.2 :
         (along < ${rightBays[3]} ? (along - ${hallStart}) / 4.43 : (along - ${rightBays[3]}) / 7.2);
       float lit = 1. - smoothstep(.13, .53, abs(fract(shop) - .5));
       float apron = smoothstep(${hallStart}, 13., along) * (1. - smoothstep(59., ${bridgeStart}, along));
       float signBand = 1. - smoothstep(.15, .95, abs(height - 3.6));
       float glow = lit * apron * (.65 + .42 * signBand) * (1. - smoothstep(3.7, 5.1, height));
       float vault = slab.y + 15. * ray.z / max(ray.y, .01);
       float sky = smoothstep(10., 17., height) * (1. - nightGlow)
                   * smoothstep(9., 15., vault) * (1. - smoothstep(58., 65., vault));
       float strength = .037 + .115 * pow(1. - abs(ray.y), 2.);
       vec3 room = glow * vec3(1.54, 1.45, 1.31) + sky * vec3(.87, .97, 1.16);
       outgoingLight = mix(outgoingLight, room, strength);
       #include <opaque_fragment>`
      )
  }
}

// Soft light from the vault falls away at the piers and under the bridge.
// Paint the variation into the corners of the stones in linear light.
function light([x, , z]: Point, night: boolean) {
  const s = -z
  const sky = Math.max(0, Math.min(1, (s - hallStart) / 3, (bridgeStart - s) / 2.5))
  const distance = edge - Math.abs(x)
  const shade = Math.min(1, 0.54 + distance)
  let pier = 2
  for (const at of x < 0 ? leftBays : rightBays) pier = Math.min(pier, Math.abs(s - at))
  const shop = Math.min(1, pier * 0.72) * Math.max(0, 1 - Math.abs(distance - 0.74) * 0.43)
  let light = night
    ? 0.65 + 1.47 * shop
    : 0.59 + 0.54 * shop + sky * (0.46 + 0.27 * Math.cos((s + 0.48 * x) * 0.74))
  for (const obj of [directory, bench]) {
    const a = Math.max(0, Math.abs(x - obj.x) - obj.width / 2)
    const b = Math.max(0, Math.abs(s - obj.s) - obj.depth / 2)
    light *= 1 - 0.94 / (1 + 23 * (a * a + b * b))
  }
  return light * shade
}

export function floor(k: Kit, night = false) {
  const next = rng(375384960)
  const pick = (stones: string[]) => stones[Math.floor(next(stones.length))]
  // Enamel uses the shared stone normal map and light roughness. Kit
  // projects its grain in metres across the flat walk.
  function face(a: Point, b: Point, c: Point, tint: string) {
    k.tri(a, b, c, 'enamel:' + tint, undefined, [light(a, night), light(b, night), light(c, night)])
  }
  // Leave a 3 mm joint down to the continuous bed. All tops are flush.
  function tile(left: number, right: number, start: number, end: number, tint: string) {
    const gap = 0.0015
    // Only the stones under the furniture need the closer sampling to
    // keep contact shadows tight at their feet. No extra draw or decal.
    const near =
      right > 0.2 &&
      left < field &&
      [bench, directory].some(({ s, depth }) => end > s - depth / 2 - 0.65 && start < s + depth / 2 + 0.65)
    const cols = near ? Math.ceil((right - left) / 0.145) : 1
    const rows = near ? Math.ceil((end - start) / 0.145) : 1
    const dx = (right - left - 2 * gap) / cols,
      dz = (end - start - 2 * gap) / rows
    for (let i = 0; i < cols; i++)
      for (let j = 0; j < rows; j++) {
        const a: Point = [left + gap + dx * i, 0, -start - gap - dz * j]
        const c: Point = [a[0] + dx, 0, a[2] - dz]
        face(a, [c[0], 0, a[2]], c, tint)
        face(a, c, [a[0], 0, c[2]], tint)
      }
  }

  function pave(start: number, end: number) {
    const rows = Math.round((end - start) / 0.45)
    const pitch = (end - start) / rows
    for (let row = 0; row < rows; row++) {
      const s = start + row * pitch
      let x = -field
      for (let i = 1; i <= 6; i++) {
        const stop = i === 6 ? field : -field + (i * field) / 3 + next(0.52) - 0.26
        tile(x, stop, s, s + pitch, pick(cream))
        x = stop
      }
    }
    function strips(inner: number, outer: number, length: number, palette: string[]) {
      const width = (outer - inner) / 3
      for (const side of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
          const x = side * (inner + (i + 0.5) * width)
          let s = start
          while (s < end) {
            const size = length * (0.68 + next(0.64))
            const stop = s + size + length * 0.5 > end ? end : s + size
            tile(x - width / 2, x + width / 2, s, stop, pick(palette))
            s = stop
          }
        }
      }
    }
    strips(field, field + band, 0.34, marble)
    strips(field + band, edge, 0.92, cream)
  }

  // A single silver expansion joint crosses both bands at the schuh pier.
  const joint = 38.72
  pave(hallStart, joint - 0.05)
  tile(-edge, edge, joint - 0.05, joint - 0.03, '#d7d7d1')
  tile(-edge, edge, joint - 0.03, joint + 0.03, '#8c8a85')
  tile(-edge, edge, joint + 0.03, joint + 0.05, '#d7d7d1')
  pave(joint + 0.05, hallEnd)
}
