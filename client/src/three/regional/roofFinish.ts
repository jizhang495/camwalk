import { Vector3, type MeshStandardMaterial } from 'three'

// On small double-lapped tiles the joints shade part of the painted
// face even after their pattern fades. Use the same linear average for
// the skyline and the street. Pantiles keep the rolled clay scan mean.
const exposedClay = 1 - 0.025 * 0.44 - 0.092 * 0.62
const clayMean = [exposedClay, exposedClay, exposedClay] as const
export const roofMeans = {
  slate: [0.16331, 0.15637, 0.1384],
  plainClay: clayMean,
  agedClay: clayMean,
  mossyClay: clayMean,
  concreteTile: [1, 1, 1],
  pantile: [0.2553, 0.1871, 0.1303],
} as const

// Nominal exposed width and gauge along the slope in metres. Plain tiles
// are double lapped, laid to half bond. Concrete interlocks in straight runs.
const plain = [0.165, 0.1] as const
const gauges = { plainClay: plain, agedClay: plain, mossyClay: plain, concreteTile: [0.3, 0.32] } as const
export type TiledRoof = keyof typeof gauges
export function isTiledRoof(name: string): name is TiledRoof {
  return Object.hasOwn(gauges, name)
}

// Weathering follows the small staggered tiles on Magdalene's russet
// roofs and the mossy eaves of Jakenett's Almshouses. The lap disappears
// first. Blend the neighbouring tile colours across each pixel footprint
// so the mottling survives beyond it without aliasing into stripes.
const weathering = `
  vec2 p = vMapUv * tileLayout.xy - .5;
  vec2 row = floor(p.y) + vec2(0., 1.);
  vec2 columns = p.x + .5 * mod(row, 2.);
  vec4 x = fract((floor(columns).xxyy + vec4(0., 1., 0., 1.)) * .75487767);
  vec4 y = fract(row.xxyy * .56984029);
  vec4 tone = fract((x + .17) * (y + .33) * 31.87 + 12.63 * y);
  vec2 edge = clamp(.5 * footprint, .01, .5);
  vec2 across = smoothstep(.5 - edge.x, .5 + edge.x, fract(columns));
  vec2 pair = mix(tone.xz, tone.yw, across);
  float up = smoothstep(.5 - edge.y, .5 + edge.y, fract(p.y));
  float size = max(footprint.x, footprint.y);
  float mottling = (mix(pair.x, pair.y, up) - .5) * (1. - smoothstep(.6, 1.8, size));

  // A second scale of the same mip-filtered grain breaks up the edges
  // of the growth. The tint still describes the whole roof from afar.
  float flecks = texture2D(map, vMapUv * vec2(.042, .083)).g - .228;
  float resolved = 1. - smoothstep(.8, 2.5, size);
  float patches = clamp(flecks * 5., -.38, .38) * resolved;
  float damp = 1. - smoothstep(.25, 3.2, courses.y * ${plain[1]});
  float moss = clamp(.7 * mottling + patches + .35 * (damp - .4) * resolved, -.34, .65);
  // On bare clay the lower edge catches the light and the next row
  // shades the head. Keep the light and dark halves in balance. Narrow
  // courses lose their relief before individual tile colours disappear.
  float relief = 1. - smoothstep(.33, .79, footprint.y);
  float lip = 1. - 4. * abs(fract(tile.y + .25) - .5);
  float firingTint = mottling * (1. - smoothstep(.58, 1.4, size));
  vec3 worn = vec3(.47, 1.02, .86) * firingTint + .19 * patches + .53 * lip * relief;
  vec3 olive = vec3(.45, .64, -.87) * moss + vec3(.53) * mottling;
  diffuseColor.rgb *= max(vec3(.22), 1. + mix(worn, olive, roofMoss));
  float porous = resolved * mix(.5 - mottling, .34 + moss, roofMoss);
`

/** Reuse the aggregate grain, roughness and normal from the street at
 * the foot of the house. The two opt-in aged finishes share a program
 * without adding work to the ordinary clay and concrete roofs. */
export function tileMaterial(name: TiledRoof, mat: MeshStandardMaterial) {
  const [width, gauge] = gauges[name]
  const aged = name === 'agedClay' || name === 'mossyClay'
  const { x, y } = mat.map!.repeat
  const layout = new Vector3(1 / (width * x), 1 / (gauge * y), name === 'concreteTile' ? 1 : 0)
  mat.color.fromArray(roofMeans[name])
  mat.normalScale.setScalar(0.24)
  mat.roughness = name === 'concreteTile' ? 0.96 : 1
  mat.envMapIntensity = 0.84
  const scan = mat.onBeforeCompile
  mat.customProgramCacheKey = () => (aged ? 'aged-roof' : 'coursed-roof')
  mat.onBeforeCompile = function (shader, renderer) {
    shader.uniforms.tileLayout = { value: layout }
    if (aged) shader.uniforms.roofMoss = { value: name === 'mossyClay' ? 1 : 0 }
    shader.fragmentShader =
      'uniform vec3 tileLayout;\n' +
      (aged ? 'uniform float roofMoss;\n' : '') +
      shader.fragmentShader
        .replace(
          '#include <map_fragment>',
          `
          vec2 courses = vMapUv * tileLayout.xy;
          vec2 footprint = fwidth(courses);
          float detail = 1. - smoothstep(${aged ? '.26, .86' : '.18, .52'}, max(footprint.x, footprint.y));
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
          ${aged ? weathering : ''}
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
          ${aged ? 'roughnessFactor = min(.99, roughnessFactor + .11 * porous);' : ''}
          normal = normalize(normal + detail * (3.8 * turn * tbn[0] + (.09 + .05 * firing) * (.5 - tile.y) * tbn[1]));
        `
        )
    scan.call(this, shader, renderer)
  }
  return mat
}
