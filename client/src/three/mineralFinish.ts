import { Vector4, type MeshStandardMaterial } from 'three'
import { roofMeans } from './regional/roofFinish'

// Linear colour means, including the material gain, before lighting or
// weathering. Home plans and skyline tiles must use the same values.
export const ashlarMeans = {
  stone: [0.37744, 0.29019, 0.17596],
  portland: [0.6228, 0.55716, 0.42582],
} as const

// tools/materials/measure.mts includes the lime bed and colour correction on the delivered scan.
export const flintMean = [0.41067, 0.42243, 0.42622] as const

// The Wilson houses on Grantchester Road have 16 × 8 inch blocks,
// laid half a block apart in alternating courses. Use the concrete's
// existing fine relief, with a slightly paler joint and recessed edges.
export function blockFinish(mat: MeshStandardMaterial, instanced: boolean, repeat: number) {
  const concrete = mat.onBeforeCompile
  mat.customProgramCacheKey = () => (instanced ? 'block-instances' : 'block-faces')
  mat.onBeforeCompile = function (shader, renderer) {
    concrete.call(this, shader, renderer)
    shader.fragmentShader = shader.fragmentShader.replace(
      'mapN.xy *= normalScale;',
      `mapN.xy *= normalScale;
      vec2 unit = vec2(.4064, .2032);
      vec2 metres = vNormalMapUv * ${repeat};
      // Measure before staggering, so odd rows don't cause a false
      // derivative across the bed joint. Fade below a few pixels per course.
      vec2 pixel = fwidth(metres);
      float resolved = 1. - smoothstep(.013, .055, max(pixel.x, pixel.y));
      vec2 block = metres / unit;
      block.x += .5 * mod(floor(block.y), 2.);
      vec2 edge = (fract(block + .5) - .5) * unit;
      vec2 width = .003 + .5 * pixel;
      vec2 groove = 1. - smoothstep(.004 - width, .004 + width, abs(edge));
      float joint = max(groove.x, groove.y);
      float shade = fract(dot(floor(block), vec2(.38197, .73205))) - .5;
      diffuseColor.rgb *= 1. + resolved * mix(.086 * shade, .135, joint);
      roughnessFactor = mix(roughnessFactor, .96, resolved * joint);
      mapN.xy -= .095 * resolved * sign(edge) * groove * (1. - groove);`
    )
  }
}

// Mean tangent XY (signed), raw roughness and linear green. The two
// scans have an appreciable sideways lean even on their broad flat faces.
// Leave the slope of a roof to the model and keep the local cleft edges.
const ashlar = new Vector4(120.4 / 127.5 - 1, 119.5 / 127.5 - 1, 0.506, ashlarMeans.stone[1])
const slate = new Vector4(111.6 / 127.5 - 1, 114.8 / 127.5 - 1, 1, roofMeans.slate[1])

// Estimated dry face roughness, response to pale patches, grain contrast
// and normal scale. The pale scabs on the slate are rougher than the bed.
// Worn stone has smoother high spots and a broken, more porous arris.
const response = {
  stone: new Vector4(0.76, -1.4, 1.65, 1.32),
  portland: new Vector4(0.824, -1.15, 1.25, 1.05),
  slate: new Vector4(0.704, 1.05, 0.12, 0.67),
}

export function mineralFinish(mat: MeshStandardMaterial, finish: keyof typeof response, instanced: boolean) {
  const scan = mat.onBeforeCompile
  const profile = response[finish]
  mat.normalScale.setScalar(profile.w)
  mat.customProgramCacheKey = () => (instanced ? 'mineral-instances' : 'mineral-faces')
  mat.onBeforeCompile = function (shader, renderer) {
    scan.call(this, shader, renderer)
    shader.uniforms.mineralMean = { value: finish === 'slate' ? slate : ashlar }
    shader.uniforms.mineralResponse = { value: profile }
    // Use the already filtered texels. The three upgrades can arrive in
    // any order. Never subtract a scan's offset from the flat preview.
    shader.fragmentShader =
      'uniform vec4 mineralMean, mineralResponse;\n' +
      shader.fragmentShader.replace(
        'mapN.z = sqrt',
        `
        if (textureSize(normalMap, 0).x > 1) mapN.xy -= mineralMean.xy;
        float cleft = smoothstep(.0016, .0625, dot(mapN.xy, mapN.xy));
        float pale = clamp(sampledDiffuseColor.g - mineralMean.w, -.12, .12);
        float pores = textureSize(roughnessMap, 0).x > 1 ? texelRoughness.r - mineralMean.z : 0.;
        float bed = mineralResponse.x + mineralResponse.y * pale + 2.1 * pores;
        roughnessFactor = roughness * clamp(bed + .12 * cleft, .56, .995);
        diffuseColor.rgb *= 1. + mineralResponse.z * pale - .075 * cleft;
        mapN.z = sqrt`
      )
  }
}
