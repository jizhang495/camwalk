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
            // Borrow the smooth world-space drift from wallWear. Keep the
            // clefts of the filtered scan, without tracing its folded grid.
            wall += vec2(.072, .055) * mapN.xy;
            wall.y += .058 * patina;
            float lift = floor(wall.y / .23);
            // The two courses share a bed. Vary its height gradually between
            // neighbouring stones, with different breaks in each lift.
            float run = wall.x * 1.43 + .61803 * lift;
            vec2 knots = fract((floor(run) + vec2(0., 1.)) * .75487767 + lift * .56984);
            knots = fract(knots * (knots + .33) * 31.87);
            float split = .053 + .124 * mix(knots.x, knots.y, smoothstep(0., 1., fract(run)));
            float y = wall.y - .23 * lift;
            float high = step(split, y);
            float row = lift * 2. + high;
            float h = mix(split, .23 - split, high);
            y -= high * split + .5 * h;
            // Trinity Lane has short runs of stones laid on edge, with
            // upright joints between the broader, flatter pieces.
            vec3 course = fract((row + .37) * vec3(.6823, .75231, .4362));
            course = fract(course * (course + .33) * 31.87);
            float tipped = step(.69, course.x);
            float span = (.405 + .322 * course.y) * (1. - .55 * tipped);
            float lean = (course.z - .5) * (.48 + .64 * tipped);
            float u = (wall.x + y * lean) / span + fract(.3883 * row);
            float index = floor(u);
            float cut = .155 + .69 * fract(index * .61803 + row * .8912);
            float side = step(cut, fract(u));
            float w = span * mix(cut, 1. - cut, side);
            vec2 centre = vec2((fract(u) - .5 * (cut + side)) * span, y);
            float pick = fract(index * .41421 + row * .7711 + side * .573);
            vec2 gap = .5 * vec2(w, h) - abs(centre);
            float chip = fract(7.13 * pick);
            gap -= vec2(.003 * (1. - chip), .012 * chip)
                 * (1. + 2. * centre.yx * sign(centre) / vec2(h, w));
            float corner = .7071 * (gap.x + gap.y - .009 - .038 * pick);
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
            tint *= (1. + grain + .58 * (pick - .5) * face) * (1. + .21 * bevel.y);
            diffuseColor.rgb *= mix(vec3(1.), tint, resolved);
            mapN.xy += .49 * resolved * bevel;
            roughnessFactor = mix(roughnessFactor, .97, resolved * (1. - face));
            roughnessFactor -= .11 * resolved * face * max(grain, 0.);
          }
        }`
      )
  }
}
