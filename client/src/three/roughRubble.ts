import type { MeshStandardMaterial } from 'three'

// Mean linear reflectance of both rubble finishes, including the scan gain.
export const rubbleMean = [0.1751, 0.1377, 0.0888] as const

// Trinity Lane, Geograph 7790588. Flat pieces alternate with shorter
// stones laid on edge. Keep the rubble scan's linear mean and 2.5 m UVs.
export function roughRubble(mat: MeshStandardMaterial, instanced: boolean) {
  const scan = mat.onBeforeCompile
  mat.customProgramCacheKey = () => (instanced ? 'rough-rubble-instances' : 'rough-rubble-faces')
  mat.onBeforeCompile = function (shader, renderer) {
    scan.call(this, shader, renderer)
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <map_fragment>',
        `
        // Fold all three maps within the broad central stone. This keeps
        // the scan's old rectangular mortar lines out of the new courses.
        vec2 fold = fract(mat2(.936,-.352,.352,.936) * vMapUv * vec2(2.67,6.33)) - .5;
        vec2 rubbleGrain = vec2(.37,.48) + vec2(.70,.294) * abs(fold);
        vec4 sampledDiffuseColor = texture2D(map, rubbleGrain);
        diffuseColor.rgb *= vec3(.0771, .0562, .0316);`
      )
      .replace('roughnessMap, vRoughnessMapUv', 'roughnessMap, rubbleGrain')
      .replaceAll('normalMap, vNormalMapUv', 'normalMap, rubbleGrain')
      .replace(
        'mapN.xy *= normalScale;',
        `
        mapN.xy *= normalScale;
        mapN.xy = mat2(.936,.352,-.352,.936) * (mapN.xy * sign(fold));
        {
          vec2 wall = vMapUv * 2.5;
          vec2 pixel = fwidth(wall);
          // The long bed joints are still legible at a grazing angle
          // after the shorter upright joints have begun to blur.
          float resolved = 1. - smoothstep(.012, .062, max(.55 * pixel.x, pixel.y));
          if (resolved > 0.) {
            // Break the beds along the clefts of the same filtered scan.
            wall += vec2(.072, .055) * mapN.xy;
            wall.y += .052 * abs(fract(dot(wall, vec2(1.27, .47))) - .5);
            // Split each 230 mm lift into one thicker and one thinner bed.
            float lift = floor(wall.y / .23);
            float split = .071 + .088 * fract(.61803 * lift);
            float y = wall.y - .23 * lift;
            float high = step(split, y);
            float row = lift * 2. + high;
            float h = mix(split, .23 - split, high);
            y -= high * split + .5 * h;
            // Unequal pairs, independent broken ends and slanted joints.
            float tipped = smoothstep(.65, .78, fract(.6823 * row));
            float span = (.42 + .26 * fract(.75231 * row)) * (1. - .5 * tipped);
            float lean = fract(.4362 * row) - .5 + 1.3 * tipped;
            float u = (wall.x + y * lean) / span + fract(.3883 * row);
            float index = floor(u);
            float cut = .23 + .54 * fract(index * .67613 + row * .8912);
            float side = step(cut, fract(u));
            float w = span * mix(cut, 1. - cut, side);
            vec2 centre = vec2((fract(u) - .5 * (cut + side)) * span, y);
            float pick = fract(index * .3254 + row * .7711 + side * .573);
            vec2 gap = .5 * vec2(w, h) - abs(centre);
            gap.y -= .014 * fract(7.13 * pick) * (1. + 2. * centre.x * sign(y) / w);
            float corner = .7071 * (gap.x + gap.y - .017 - .024 * pick);
            float edge = min(gap.x, gap.y);
            vec2 axis = mix(vec2(0., 1.), vec2(1., 0.), step(gap.x, gap.y));
            axis = mix(axis, vec2(.7071), step(corner, edge));
            float blur = .004 + .46 * dot(pixel, axis);
            float d = min(edge, corner);
            float face = smoothstep(.006 - blur, .009 + blur, d);
            float lip = smoothstep(-blur, .011 + blur, d) * (1. - smoothstep(.009, .035 + blur, d));
            vec2 bevel = axis * sign(centre) * lip;

            // Dark grey recesses, warm high points and paler worn edges.
            // Balance the scan mean at 64% exposed face coverage.
            float grain = clamp(13. * (sampledDiffuseColor.g - .0562), -.34, .43);
            vec3 tint = mix(vec3(.35, .42, .52), vec3(1.39, 1.35, 1.295), face);
            tint *= (1. + grain + .58 * (pick - .5) * face) * (1. + .68 * bevel.y - .23 * bevel.x);
            diffuseColor.rgb *= mix(vec3(1.), tint, resolved);
            mapN.xy += .49 * resolved * bevel;
            roughnessFactor = mix(roughnessFactor, .97, resolved * (1. - face));
            roughnessFactor -= .11 * resolved * face * max(grain, 0.);
          }
        }`
      )
  }
}
