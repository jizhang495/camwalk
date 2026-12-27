import type { MeshStandardMaterial } from 'three'
import { rng } from '../../art/pixel'
import { bench, bridgeStart, directory, hallEnd, hallHalf, hallStart } from '../arcadePlan'
import { later, type Kit } from '../kit'
import { nightGlow } from '../materials'
import { leftBays, rightBays } from './bays'
import { lionPolish } from './lionFloor'

// The centre courses run across the walk. Beyond the three dark fillets on
// each side the slabs turn through 90° to follow the display windows.
// https://www.geograph.org.uk/photo/6947479
// https://www.chapmantaylor.com/news/uniqlo-opens-first-cambridge-store-at-grand-arcade
export const cream = ['#e3c99f', '#d4b991', '#eccea5', '#e4c79c', '#caae8f', '#ddc09b', '#f1daba']
export const marble = ['#665541', '#574b3d', '#5a503f', '#6b5a47', '#675746', '#5c4c40']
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
       toFloor = vec3(slab.x - eye.x, eye.y - position.y, slab.y + eye.z);`
      )
    shader.fragmentShader =
      vary +
      'uniform float nightGlow;\n' +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `vec3 ray = normalize(toFloor);
       ray.xz += inverseTransformDirection(normal, viewMatrix).xz * .36;
       vec2 walk = slab;
       float width = ${hallHalf};
       float first = ${hallStart}, last = ${bridgeStart};
       float reflection = 1.;
       vec3 stripLight = vec3(1.54, 1.45, 1.31);
       // The court opens out, then the long wing turns towards Lion Yard.
       // Approximate its two slightly converging walls in the same pass.
       bool beyond = slab.y > ${hallEnd};
       ${lionPolish} else if (beyond) {
         float entrance = min(slab.x - 12., slab.y - 79.6);
         reflection = smoothstep(0., 1.4, min(abs(entrance), slab.y - ${hallEnd}));
         // The lower crossing leads into a warmer ribbon of shop light.
         outgoingLight *= mix(vec3(1.), vec3(.91, .8, .68), smoothstep(-2., 1., entrance));
         stripLight = vec3(1.93, 1.43, .94);
         if (entrance < 0.) {
           width = 11.5;
           first = 66.;
           last = 92.;
         } else {
           mat2 turn = mat2(.208, .978, -.978, .208);
           walk = turn * (slab - vec2(12., 86.95));
           ray.xz = turn * ray.xz;
           width = 7.19 - .025 * walk.y;
           first = 3.5;
           last = 57.;
         }
       } else {
         reflection = smoothstep(0., 1.4, ${hallEnd} - slab.y);
       }
       float side = sign(ray.x);
       float travel = max(0., width - side * walk.x) / max(.001, abs(ray.x));
       float height = travel * ray.y;
       float along = walk.y + travel * ray.z;
       float shop = beyond ? (along - first) / 7.5 : side < 0. ? (along - ${leftBays[1]}) / 5.2 :
         (along < ${rightBays[3]} ? (along - ${hallStart}) / 4.43 : (along - ${rightBays[3]}) / 7.2);
       float lit = 1. - smoothstep(.13, .53, abs(fract(shop) - .5));
       float apron = smoothstep(first, first + 1.5, along) * (1. - smoothstep(last - 1.9, last, along));
       float signBand = 1. - smoothstep(.15, .95, abs(height - 3.6));
       float glow = lit * apron * (.65 + .42 * signBand) * (1. - smoothstep(3.7, 5.1, height));
       float vault = walk.y + 15. * ray.z / max(ray.y, .01);
       float sky = smoothstep(10., 17., height) * (1. - nightGlow)
                   * smoothstep(first - 2.5, first + 3.5, vault) * (1. - smoothstep(last - 2.9, last + 4.1, vault));
       float strength = .037 + .115 * pow(1. - abs(ray.y), 2.);
       vec3 room = glow * stripLight + sky * vec3(.87, .97, 1.16);
       outgoingLight = mix(outgoingLight, reflection * room, strength);
       #include <opaque_fragment>`
      )
  }
}

// Soft light from the vault falls away at the piers and under the bridge.
// Paint the variation into the corners of the stones in linear light.
export function stoneLight(night: boolean, distance: number, pier: number, sky: number, phase: number) {
  const shop = Math.min(1, pier * 0.72) * Math.max(0, 1 - Math.abs(distance - 0.74) * 0.43)
  if (night) return 0.65 + 1.47 * shop
  return 0.59 + 0.54 * shop + Math.max(0, Math.min(1, sky)) * (0.46 + 0.27 * Math.cos(phase * 0.74))
}

function light([x, , z]: Point, night: boolean) {
  const s = -z
  const sky = Math.min((s - hallStart) / 3, (bridgeStart - s) / 2.5)
  const distance = edge - Math.abs(x)
  const shade = Math.min(1, 0.54 + distance)
  let pier = 2
  for (const at of x < 0 ? leftBays : rightBays) pier = Math.min(pier, Math.abs(s - at))
  let light = stoneLight(night, distance, pier, sky, s + 0.48 * x)
  for (const obj of [directory, bench]) {
    const a = Math.max(0, Math.abs(x - obj.x) - obj.width / 2)
    const b = Math.max(0, Math.abs(s - obj.s) - obj.depth / 2)
    light *= 1 - 0.94 / (1 + 23 * (a * a + b * b))
  }
  return light * shade
}

export function floor(k: Kit, night = false) {
  later(k, () => hallCourses(k, night))
}

// Keep the seeded order when pausing. Count the cut faces because the
// contact shade needs denser rows at the bench and the directory.
function* hallCourses(k: Kit, night: boolean) {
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
    return cols * rows
  }

  function* pave(start: number, end: number) {
    let quads = 0
    const rows = Math.round((end - start) / 0.45)
    const pitch = (end - start) / rows
    for (let row = 0; row < rows; row++) {
      const s = start + row * pitch
      let x = -field
      for (let i = 1; i <= 6; i++) {
        const stop = i === 6 ? field : -field + (i * field) / 3 + next(0.52) - 0.26
        quads += tile(x, stop, s, s + pitch, pick(cream))
        x = stop
        if (quads >= 48) {
          quads = 0
          yield
        }
      }
    }
    function* strips(inner: number, outer: number, length: number, palette: string[]) {
      const width = (outer - inner) / 3
      for (const side of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
          const x = side * (inner + (i + 0.5) * width)
          let s = start
          while (s < end) {
            const size = length * (0.68 + next(0.64))
            const stop = s + size + length * 0.5 > end ? end : s + size
            quads += tile(x - width / 2, x + width / 2, s, stop, pick(palette))
            s = stop
            if (quads >= 48) {
              quads = 0
              yield
            }
          }
        }
      }
    }
    yield* strips(field, field + band, 0.34, marble)
    yield* strips(field + band, edge, 0.92, cream)
  }

  // A single silver expansion joint crosses both bands at the schuh pier.
  const joint = 38.72
  yield* pave(hallStart, joint - 0.05)
  yield
  tile(-edge, edge, joint - 0.05, joint - 0.03, '#d7d7d1')
  tile(-edge, edge, joint - 0.03, joint + 0.03, '#8c8a85')
  tile(-edge, edge, joint + 0.03, joint + 0.05, '#d7d7d1')
  yield* pave(joint + 0.05, hallEnd)
}
