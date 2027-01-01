import * as T from 'three'
import { rng } from '../art/pixel'

// Close-cut straw as on the Red Lion, Grantchester. The cut ends have
// short, broken shadows up the slope. The longer reeds along the ridge
// and the deep overhanging eaves belong to the model.
export function thatchMap() {
  const n = 128
  const random = rng(108883430)
  const tips = new Uint8Array(n * n)
  for (let i = 0; i < tips.length; i++) tips[i] = random(256)
  const at = (x: number, y: number) => tips[((y + n) % n) * n + ((x + n) % n)]

  // Tangent slope and brightness share a filtered texel. Average
  // along the straw to keep each tip visible for a few centimetres.
  const data = new Uint8Array(n * n * 4)
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const i = (y * n + x) * 4
      const below = at(x, y - 1),
        above = at(x, y + 1)
      data[i] = 128 + ((at(x - 1, y) - at(x + 1, y)) >> 1)
      data[i + 1] = 128 + ((below - above) >> 1)
      data[i + 2] = 255
      data[i + 3] = (4 * at(x, y) + above + below + 3) / 6
    }
  }
  const map = new T.DataTexture(data, n, n)
  map.repeat.setScalar(1 / (n * 0.008))
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.minFilter = T.LinearMipmapLinearFilter
  map.magFilter = T.LinearFilter
  map.generateMipmaps = true
  map.anisotropy = 4
  map.userData.shared = true
  map.needsUpdate = true
  return map
}

// Kit triangles carry metre UVs. Sample the same grain at two scales
// for the individual tips and the broader, unevenly weathered tufts.
export function thatch(mat: T.MeshStandardMaterial) {
  mat.roughness = 0.92
  mat.normalScale.setScalar(0.43)
  mat.customProgramCacheKey = () => 'cambridge-thatch'
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <normal_fragment_maps>',
      `
      vec4 straw = texture2D(normalMap, vNormalMapUv) * 2. - 1.;
      vec4 tuft = texture2D(normalMap, vNormalMapUv * vec2(.23, .09)) * 2. - 1.;
      vec2 pixel = fwidth(vNormalMapUv);
      float detail = 1. - smoothstep(.05, .20, max(pixel.x, pixel.y));
      diffuseColor.rgb *= (1. + .66 * detail * straw.a) * (1. + vec3(.34, .29, .25) * detail * tuft.a);
      roughnessFactor -= .06 * detail * straw.a;
      vec2 slope = (straw.xy + .38 * tuft.xy) * normalScale * detail;
      normal = normalize(tbn * vec3(slope, straw.z));`
    )
  }
  return mat
}
