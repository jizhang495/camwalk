import { Color, Vector2, Vector3, type Material, type Texture } from 'three'

// The colour on a Kit piece multiplies the material. In a home plan the
// same field is a target and coat() divides it by this effective mean.
// Keep the source statistics offline. Both the shader and skyline use
// these linear values, never an average of sRGB bytes.
const stock = {
  mean: [0.37, 0.285, 0.206],
  face: [0.33342, 0.21134, 0.1101],
  joint: [0.58271, 0.45165, 0.34127],
  coverage: 0.275,
} as const

export const bonds = {
  courtBrick: {
    mean: [0.37, 0.285, 0.206],
    face: [0.34396, 0.26271, 0.18544],
    joint: [0.49335, 0.39561, 0.30357],
    coverage: 0.17432,
  },
  libraryBrick: {
    mean: [0.37, 0.285, 0.206],
    face: [0.32629, 0.24856, 0.17441],
    joint: [0.58269, 0.46882, 0.36223],
    coverage: 0.16959,
  },
  stock,
  mixedStock: stock,
  brick: {
    // Columns and courses per repeat of the stretcher bake. Other bonds
    // have headers or irregular gauges and must not inherit this grid.
    stretchers: [13, 40],
    mean: [0.437, 0.195, 0.103],
    face: [0.4602, 0.18913, 0.09093],
    joint: [0.33104, 0.22495, 0.16137],
    coverage: 0.18024,
  },
} as const

export type Bond = keyof typeof bonds
export type Pointing = { joint: Color; variation: number }

// stock:#rrggbb:#rrggbb:0.6 — multiplier, mortar target, face variation.
// Without the suffix, the whole texture keeps its original tint.
export function readPointing(finish: string, joint?: string, grain?: string): Pointing | undefined {
  if (!Object.hasOwn(bonds, finish) || (joint === undefined && grain === undefined)) return
  const variation = grain === undefined ? 1 : Number(grain)
  if (!joint || !/^#[a-f0-9]{6}$/i.test(joint) || grain?.trim() === '' || !(variation >= 0 && variation <= 1))
    throw new Error('Expected a mortar colour #rrggbb and variation from 0 to 1')
  return { joint: new Color(joint), variation }
}

// One optional normalised attribute. A zero fourth byte leaves the existing
// shader path unchanged on ungraded neighbours in the very same batch.
// Encode the square root to keep dark pointing and shaded reveals precise.
export function writePointing(data: Uint8Array, i: number, p: Pointing, light = 1) {
  const byte = (x: number) => Math.round(255 * Math.sqrt(Math.min(1, Math.max(0, x * light))))
  data[i] = byte(p.joint.r)
  data[i + 1] = byte(p.joint.g)
  data[i + 2] = byte(p.joint.b)
  data[i + 3] = 1 + Math.round(254 * p.variation)
}

// Six stretcher/header pairs per two metres, following the stock bake in
// tools/materials/courses.ts. Resolve against the narrower header first.
const flemishCourse = `
            float x = fract(bed.x);
            bed.x = floor(bed.x) * 2. + max(1.5 * x, 3. * x - 1.);
`

// Dark fired, grey, rose and buff faces. The weighted offsets cancel in
// linear light so the average tracks the plain stock colour on the skyline.
const mixedFiring = `
            vec3 offset = fire < .05 ? vec3(-.76, -.73, -.66)
                        : fire < .30 ? vec3(-.36, -.19, -.035)
                        : fire < .55 ? vec3( .33, -.15, -.23)
                                     : vec3( .1011, .27, .2206);
            diffuseColor.rgb *= 1. + offset * resolvedCourse * grain * face * (1. - mortar);
`

const redFiring = `
            float tone = (.333333 - fire * fire) * resolvedCourse * grain * face * (1. - mortar);
            diffuseColor.rgb *= 1. + vec3(.48, .43, .37) * tone;
`

// Only the mixed stock opts into a separate program. All other pointed
// walls retain their existing shared shader and maps.
export function applyPointing(mat: Material, name: Bond, mask: Texture, instanced: boolean) {
  const previous = mat.onBeforeCompile
  const profile = bonds[name]
  const mixed = name === 'mixedStock'
  const key = instanced ? 'masonry-instances' : 'masonry-faces'
  mat.customProgramCacheKey = () => (mixed ? key + '-mixed' : key)
  mat.onBeforeCompile = (shader, renderer) => {
    previous.call(mat, shader, renderer)
    shader.uniforms.jointMap = { value: mask }
    shader.uniforms.faceMean = { value: new Vector3(...profile.face) }
    shader.uniforms.jointMean = { value: new Vector3(...profile.joint) }
    shader.uniforms.wallMean = { value: new Vector3(...profile.mean) }
    shader.uniforms.jointCoverage = { value: profile.coverage }
    const grid = new Vector2()
    if ('stretchers' in profile) grid.set(...profile.stretchers)
    if (mixed) grid.set(6, 26)
    shader.uniforms.firingGrid = { value: grid }
    shader.vertexShader =
      'attribute vec4 pointing; varying vec4 vPointing;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        vPointing = vec4(pointing.rgb * pointing.rgb, pointing.a);
      `
      )
    // Use the filtered joint coverage even at coarse mips. Normalise by
    // the same mixture of source means, so the colour stays put on zoom.
    shader.fragmentShader =
      'varying vec4 vPointing; uniform sampler2D jointMap; uniform float jointCoverage; uniform vec2 firingGrid; uniform vec3 faceMean, jointMean, wallMean;\n' +
      shader.fragmentShader
        .replace(
          '#include <color_fragment>',
          `
        #include <color_fragment>
        // The 16px colour preview and 1px pointing estimate can arrive
        // independently. Resolve the bond only when both maps agree.
        bool resolved = textureSize(map, 0).x > 16 && textureSize(jointMap, 0).x > 1;
        float mortar = resolved ? texture2D(jointMap, vMapUv).r : jointCoverage;
        float grain = resolved ? (vPointing.a * 255.0 - 1.0) / 254.0 : 0.;
        // Courses are baked top to bottom. Keep the cell index unwrapped
        // so the same fired faces don't recur on each texture repeat.
        vec2 bed = vec2(vMapUv.x, -vMapUv.y) * firingGrid;
        // Looking along a wall, the ends of each brick can be too
        // narrow to resolve even while the courses are still distinct.
        vec2 footprint = fwidth(bed);
        ${mixed ? 'footprint.x *= 3.;' : ''}
        float resolvedCourse = 1. - smoothstep(.18, .46, max(footprint.x, footprint.y));
        if (vPointing.a > 0.0) {
          vec3 target = mix(wallMean * vColor.rgb, vPointing.rgb, mortar);
          vec3 base = mix(faceMean, jointMean, mortar);
          diffuseColor.rgb = target * mix(vec3(1.0), sampledDiffuseColor.rgb / base, max(0.0, grain));
          if (firingGrid.x > 0. && resolvedCourse > 0. && grain > 0.) {
            bed.x += .5 * mod(floor(bed.y), 2.);
            ${mixed ? flemishCourse : ''}
            vec2 cell = floor(bed);
            vec2 seed = fract(cell * vec2(.75487767, .56984029));
            float fire = fract((seed.x + .17) * (seed.y + .33) * 31.87 + 12.63 * seed.y);
            // Feather into the displaced bed and perpend joints.
            vec2 edge = min(fract(bed), 1. - fract(bed));
            float face = smoothstep(.025, .095, min(edge.x, edge.y * .5));
            ${mixed ? mixedFiring : redFiring}
          }
          ${instanced ? 'diffuseColor.rgb *= mix(.48, 1., smoothstep(-.05, .95, aboveStreet + diffuseColor.r*.18));' : ''}
        }
      `
        )
        .replace(
          'mapN.xy *= normalScale;',
          'mapN.xy *= normalScale * (vPointing.a == 0. ? 1. : mix(.46, 1., max(0., grain)));'
        )
  }
}
