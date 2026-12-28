import { Vector3, type MeshStandardMaterial } from 'three'

// On small double-lapped tiles the joints shade part of the painted
// face even after their pattern fades. Use the same linear average for
// the skyline and the street. Pantiles keep the rolled clay scan mean.
const exposedClay = 1 - 0.025 * 0.44 - 0.092 * 0.62
export const roofMeans = {
  slate: [0.16331, 0.15637, 0.1384],
  plainClay: [exposedClay, exposedClay, exposedClay],
  concreteTile: [1, 1, 1],
  pantile: [0.2553, 0.1871, 0.1303],
} as const

// Nominal exposed width and gauge along the slope in metres. Plain tiles
// are double lapped, laid to half bond. Concrete interlocks in straight runs.
const gauges = { plainClay: [0.165, 0.1], concreteTile: [0.3, 0.32] } as const

/** Reuse the aggregate grain, roughness and normal from the street at
 * the foot of the house. Both layouts share a single shader program. */
export function tileMaterial(name: keyof typeof gauges, mat: MeshStandardMaterial) {
  const [width, gauge] = gauges[name]
  const { x, y } = mat.map!.repeat
  const layout = new Vector3(1 / (width * x), 1 / (gauge * y), name === 'concreteTile' ? 1 : 0)
  mat.color.fromArray(roofMeans[name])
  mat.normalScale.setScalar(0.24)
  mat.roughness = name === 'plainClay' ? 1 : 0.96
  mat.envMapIntensity = 0.84
  const scan = mat.onBeforeCompile
  mat.customProgramCacheKey = () => 'coursed-roof'
  mat.onBeforeCompile = function (shader, renderer) {
    shader.uniforms.tileLayout = { value: layout }
    shader.fragmentShader =
      'uniform vec3 tileLayout;\n' +
      shader.fragmentShader
        .replace(
          '#include <map_fragment>',
          `
          vec2 courses = vMapUv * tileLayout.xy;
          vec2 footprint = fwidth(courses);
          float detail = 1. - smoothstep(.18, .52, max(footprint.x, footprint.y));
          courses.x += .5 * mod(floor(courses.y), 2.) * (1. - tileLayout.z);
          vec2 tile = fract(courses);
          vec2 cell = floor(courses);

          // Broaden subpixel joints but conserve their integrated darkness.
          vec2 joint = mix(vec2(.025, .092), vec2(.035, .057), tileLayout.z);
          vec2 spread = max(joint, footprint);
          vec2 shade = (1. - smoothstep(vec2(0.), spread, min(tile, 1. - tile))) * joint / spread;
          vec2 depth = mix(vec2(.44, .62), vec2(.36, .48), tileLayout.z);
          float lap = dot(joint - shade, depth) + .10 * (.5 - tile.y);
          vec2 seed = fract(cell * vec2(.61803, .41421));
          float firing = fract(29.53 * seed.x * (seed.y + .115) + 17.43 * seed.y * seed.y) - .5;
          vec3 variation = mix(vec3(.44, .36, .30), vec3(.14), tileLayout.z) * firing;
          // The filtered grain survives once individual courses are too small.
          vec2 grain = mix(vec2(3.6, .245), vec2(.6, .16), tileLayout.z);
          float grit = clamp((texture2D(map, vMapUv).g - .228) * grain.x, -grain.y, grain.y);
          diffuseColor.rgb *= max(vec3(.08), 1. + grit + detail * (lap + variation));
        `
        )
        .replace(
          '#include <normal_fragment_maps>',
          `
          #include <normal_fragment_maps>
          // One shallow raised rib beside the interlock.
          float rib = tile.x - .76;
          float turn = rib * (1. - smoothstep(.05, .23, abs(rib))) * tileLayout.z;
          // The lip shields a rougher band underneath. Harder-fired
          // faces are smoother. Fade both with the very same tile edges.
          float tucked = clamp(shade.x + shade.y, 0., 1.);
          float fired = (.5 - firing) * (1. - tucked);
          roughnessFactor -= mix(.142, .078, tileLayout.z) * mix(.5, fired, detail);
          normal = normalize(normal + detail * (3.8 * turn * tbn[0] + (.09 + .05 * firing) * (.5 - tile.y) * tbn[1]));
        `
        )
    scan.call(this, shader, renderer)
  }
  return mat
}
