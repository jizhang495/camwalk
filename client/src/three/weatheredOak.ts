import * as T from 'three'
import { rng } from '../art/pixel'

let grain: T.DataTexture | undefined

// One 1.28 × 1.92 m tile, 5 mm across the grain and 15 mm along per texel.
// The doors already have boards and seams. Break up the fibres along their
// length so that a dark strand never runs all the way up the gate.
function oakGrain() {
  const width = 256,
    height = 128
  const random = rng(151179441)
  function field(cols: number, rows: number) {
    const grid = Float32Array.from({ length: cols * rows }, () => random(2) - 1)
    const at = (x: number, y: number) => grid[(y % rows) * cols + (x % cols)]
    return (x: number, y: number) => {
      const u = (1 + x / width) * cols,
        v = (y / height) * rows
      const i = Math.floor(u),
        j = Math.floor(v)
      const a = T.MathUtils.lerp(at(i, j), at(i + 1, j), u - i)
      const b = T.MathUtils.lerp(at(i, j + 1), at(i + 1, j + 1), u - i)
      return T.MathUtils.lerp(a, b, v - j)
    }
  }
  const drift = field(13, 7)
  const fibres = field(125, 17)
  const wear = field(48, 39)
  const data = new Uint8Array(width * height)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const u = x + 2.7 * drift(x, y)
      const value = 65 * fibres(u, y) + 46 * wear(u, y) + random(28) - 14
      data[y * width + x] = 128 + Math.round(value)
    }
  }
  const bias = Math.round(data.reduce((sum, v) => sum + v, 0) / data.length) - 128
  for (let i = 0; i < data.length; i++) data[i] -= bias
  const map = new T.DataTexture(data, width, height, T.RedFormat)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.magFilter = T.LinearFilter
  map.minFilter = T.LinearMipmapLinearFilter
  map.anisotropy = 4
  map.generateMipmaps = true
  map.userData.shared = true
  map.needsUpdate = true
  return map
}

// Kit triangles carry local metre UVs, with V running up the boards.
// The mean is the supplied vertex tint, also used directly for export.
export function weatheredOak() {
  const mat = new T.MeshStandardMaterial({ roughness: 0.83 })
  mat.customProgramCacheKey = () => 'weathered-oak'
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.oakGrain = { value: (grain ??= oakGrain()) }
    const varying = 'varying vec2 oakMetres;\n'
    shader.vertexShader =
      varying + shader.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\noakMetres = uv;')
    shader.fragmentShader =
      varying +
      'uniform sampler2D oakGrain;\n' +
      shader.fragmentShader.replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        vec2 pixel = fwidth(oakMetres);
        float detail = 1. - smoothstep(.012, .055, max(pixel.x, pixel.y));
        float fibre = texture2D(oakGrain, oakMetres / vec2(1.28, 1.92)).r;
        float variation = detail * (fibre * 255. - 128.) / 128.;
        diffuseColor.rgb *= 1. + variation;
        roughnessFactor -= .055 * variation;`
      )
  }
  return mat
}

export function releaseWeatheredOak() {
  grain?.dispose()
}
