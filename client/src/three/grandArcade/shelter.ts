import { arcadeDoor, arcadeFloor, arcadeLip, arcadeYaw, hallEnd, hallPoint, hallYaw } from '../arcadePlan'

// Rain follows the camera. Reject individual drops under the roof, so it
// still rains across the pavement when looking back through the doors.
// Allow for the skew entrance and the view through to the covered atrium.
const [x, z] = hallPoint(0, 0)
export const arcadeShelter = `
  vec3 drop = (modelMatrix * vec4(position, 1.)).xyz;
  vec2 offset = drop.xz - vec2(${x}, ${z});
  vec2 right = vec2(${Math.cos(hallYaw)}, ${-Math.sin(hallYaw)});
  vec2 outward = vec2(${Math.sin(arcadeYaw)}, ${Math.cos(arcadeYaw)});
  if (abs(dot(offset, right)) < 5.3 &&
      dot(offset, vec2(right.y, -right.x)) < ${hallEnd + 14} &&
      dot(drop.xz - vec2(${arcadeDoor.join(',')}), outward) < ${arcadeLip} &&
      drop.y < ${arcadeFloor + 16.6}) alpha = 0.;
`
