import { InstancedMesh, Mesh, MeshStandardMaterial, Vector2, type Group } from 'three'
import { arcadeFloor, bridgeStart, hallEnd, hallHalf, hallPoint, hallStart, hallYaw } from '../arcadePlan'
import type { Section } from './sightlines'

// The district roof shields the interior from the scene light. Approximate
// the broad spill through the glazing at the corners of each stone and
// pier. The two detailed projections in roof and mallRoof add the bars.
// https://www.geograph.org.uk/photo/6947479
// https://greenstreetnews.com/article/uss-signs-trio-of-retailers-for-cambridges-grand-arcade/
const [x, z] = hallPoint(0, 0)
const c = Math.cos(hallYaw),
  s = Math.sin(hallYaw)
const daylight = `
  uniform vec2 arcadeWeather;
  const mat2 toHall = mat2(${c}, ${-s}, ${-s}, ${-c});
  const vec3 sun = vec3(6., 33., 48.);

  vec3 arcadeLight(vec2 p, float height, vec3 n, bool paving) {
    // Across and along each vault, in metres. The long gallery narrows
    // towards the library. The low crossings close off the ends.
    vec2 ray = toHall * sun.xz / sun.y;
    vec2 q = p;
    float roof;
    vec2 span;
    if (p.x < 72.) {
      if (p.y < ${hallEnd}) {
        q.y -= ${(hallStart + bridgeStart) / 2};
        span = vec2(${hallHalf}, ${(bridgeStart - hallStart) / 2});
        roof = 15.7;
      } else if (p.x < 12. || p.y < 79.6) {
        q -= vec2(.5, 77.);
        span = vec2(11., 13.5);
        roof = 17.;
      } else {
        q = vec2(p.y - 86.95 - .21292 * (p.x - 12.), p.x - 41.75);
        ray = vec2(ray.y - .21292 * ray.x, ray.x);
        span = vec2(7.35 - .02625 * (p.x - 12.), 26.25);
        roof = 15.5;
      }
    } else {
      roof = 9.6;
      if (p.y < 92.75) {
        q -= vec2(98.625, 78.1);
        span = vec2(2.625, 14.65);
      } else if (p.x > 112.75) {
        q = p.yx - vec2(107.575, 132.375);
        ray = ray.yx;
        span = vec2(2.825, 19.625);
      } else {
        q = p.yx - vec2(101., 94.75);
        ray = ray.yx;
        span = vec2(7., 18.);
      }
    }
    vec2 edge = span - abs(q);
    vec2 hit = span - abs(q + ray * max(0., roof - height));
    float openSky = smoothstep(-.4, 2.6, min(edge.x, edge.y));
    float direct = arcadeWeather.y * smoothstep(-1.4, 1.6, min(hit.x, hit.y));
    direct *= max(0., dot(n, normalize(sun)));

    // Keep the cool middle of the paving distinct from the warm pools
    // below display lights. Preserve the existing baked contact shadows.
    vec3 day, evening;
    if (paving) {
      // A ray can reach the roof beyond a low crossing, but the deck
      // between it and the stone still blocks the last few metres.
      direct *= smoothstep(0., 2.6, edge.y);
      float display = 1. - smoothstep(.1, 2.35, abs(edge.x - .85));
      day = vec3(.54, .62, .77) + openSky * vec3(.24, .24, .23) + display * vec3(.21, .12, .035);
      evening = vec3(.50, .61, .82) + display * vec3(.49, .33, .13);
    } else {
      float high = smoothstep(1., roof, height);
      day = vec3(.73, .81, .94) + high * vec3(.31, .32, .34) + .12 * n.y;
      evening = mix(vec3(1., .95, .88), vec3(.4, .52, .77), high);
    }
    day += vec3(.65, .44, .23) * direct;
    vec3 light = mix(day, evening, arcadeWeather.x);
    // Leave the lower display fit-outs to their own lighting.
    return paving ? light : mix(vec3(1.), light, smoothstep(1.8, 4.4, height));
  }
`

// The floor is one local mesh. The other Kits bake their positions into
// instance matrices, so recover the world point after Three projects it.
const floorLight =
  'vColor.rgb *= arcadeLight(vec2(position.x, -position.z), position.y, vec3(0., 1., 0.), true);'
const frameLight = `
  vec3 world = cameraPosition + mvPosition.xyz * mat3(viewMatrix);
  vec3 facing = normalize(transformedNormal) * mat3(viewMatrix);
  vColor.rgb *= arcadeLight(toHall * (world.xz - vec2(${x}, ${z})), world.y - ${arcadeFloor}, facing, false);
`

export function lightArcade(model: Group, section: Section, night: boolean, rain: boolean) {
  const floor = section === 'floor'
  if (!floor && !['hall', 'court', 'mall', 'yard', 'church', 'petty'].includes(section)) return
  const weather = new Vector2(+night, night || rain ? 0 : 1)
  const tint = `#include <project_vertex>\n{ ${floor ? floorLight : frameLight} }`
  const lit = new Set<MeshStandardMaterial>()
  model.traverse((part) => {
    if (!(part instanceof Mesh) || part.userData.sign) return
    const mat = part.material
    if (!(mat instanceof MeshStandardMaterial) || mat.transparent || mat.metalness >= 0.12 || lit.has(mat))
      return
    const key = mat.customProgramCacheKey()
    if (floor) {
      if (key !== 'arcade-stone') return
    } else {
      if (!(part instanceof InstancedMesh) || !part.instanceColor || mat.vertexColors) return
      if (
        key !== 'cambridge-metre-uv' &&
        mat.onBeforeCompile !== MeshStandardMaterial.prototype.onBeforeCompile
      )
        return
    }
    lit.add(mat)
    // Kit owns these material instances. Chain the metre UV and floor
    // reflection hooks, keeping the same local programs in all weathers.
    const finish = mat.onBeforeCompile
    mat.customProgramCacheKey = () => 'arcade-skylight-' + key
    mat.onBeforeCompile = (shader, renderer) => {
      finish.call(mat, shader, renderer)
      shader.uniforms.arcadeWeather = { value: weather }
      shader.vertexShader = daylight + shader.vertexShader.replace('#include <project_vertex>', tint)
    }
  })
}
