import {
  DataTexture,
  DoubleSide,
  LinearFilter,
  LinearMipmapLinearFilter,
  MeshStandardMaterial,
  RedFormat,
  RepeatWrapping,
} from 'three'

// Texture coordinates stay in survey metres, so no bough turns to follow
// the camera. A single 16 KiB noise field breaks up all the distant crowns.
// Its grey mips close the tiny gaps again as the leaf groups recede.
export function horizonFoliage(range: { value: number }) {
  const n = 128
  const data = new Uint8Array(n * n)
  let seed = 19321
  for (let i = 0; i < data.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    data[i] = seed >>> 24
  }
  const pattern = new DataTexture(data, n, n, RedFormat)
  pattern.wrapS = pattern.wrapT = RepeatWrapping
  pattern.generateMipmaps = true
  pattern.minFilter = LinearMipmapLinearFilter
  pattern.magFilter = LinearFilter
  pattern.needsUpdate = true
  const mat = new MeshStandardMaterial({
    roughness: 1,
    vertexColors: true,
    flatShading: true,
    side: DoubleSide,
  })
  mat.name = 'Distant boughs'
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.crownNoise = { value: pattern }
    shader.uniforms.crownRange = range
    shader.vertexShader =
      'varying vec3 vCrown;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      vCrown=(modelMatrix*vec4(position,1.)).xyz;
    `
      )
    shader.fragmentShader =
      'uniform sampler2D crownNoise; uniform float crownRange; varying vec3 vCrown;\n' +
      shader.fragmentShader
        .replace(
          '#include <color_fragment>',
          `
      #include <color_fragment>
      vec2 branch=vec2(dot(vCrown,vec3(.83,.12,.55)),dot(vCrown,vec3(-.24,1.,.39)));
      vec2 tip=vec2(dot(vCrown,vec3(-.46,.15,.87)),dot(vCrown,vec3(.66,1.,.27)));
      float cluster=texture2D(crownNoise,branch*(.84/128.)).r;
      float spray=texture2D(crownNoise,tip*(3.13/128.)).r;
      float leaf=texture2D(crownNoise,branch*(7.63/128.)).r;
      // At a metre per pixel only groups of leaves break the silhouette.
      // Keep the smaller openings as the player zooms in.
      float broad=smoothstep(.18,.88,length(fwidth(vCrown)));
      float detail=1.-smoothstep(.72*crownRange,crownRange,length(vViewPosition));
      if(vColor.g>vColor.r){
        float coverage=mix(.24*cluster+.38*spray+.38*leaf,.47*cluster+.33*spray+.20*leaf,broad);
        if(coverage<.39*detail)discard;
        float tone=clamp(.99+(cluster-.5)*1.65+(spray-.5)*1.46+(leaf-.5)*1.06,.48,2.42);
        diffuseColor.rgb*=mix(1.,tone,detail);
      }
    `
        )
        .replace(
          '#include <opaque_fragment>',
          `
        // A bough contains leaves facing in many directions. Retain part
        // of the sun response and let the baked gradient carry its volume.
        if(vColor.g>vColor.r)outgoingLight=mix(outgoingLight,diffuseColor.rgb*vec3(.68,.72,.65),.72*detail);
        #include <opaque_fragment>
      `
        )
  }
  mat.addEventListener('dispose', () => pattern.dispose())
  return mat
}
