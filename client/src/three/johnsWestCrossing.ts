import { terrainHeight } from '@camwalk/shared'
import { rigid, type Kit } from './kit'
import { frameAt } from './regional/solidSpans'

// Smb1001, Commons 111149064, 16 Oct 2021. Centre on the w3792612 node
// at w1564060113, bisect the bend and follow the tactile strip at the
// college. +X is towards the gate and +Z south along Queen's Road.
export const johnsZebra = { x: -436.66, z: -527.41, angle: -0.119, half: 1.45, offset: 0.16 }
const { x, z, angle, offset } = johnsZebra
const at = frameAt([x, z], angle)

// Northern post by the east mat. The diagonal partner is inferred and
// kept south of the west path as it turns north onto the shared track.
export const johnsBeacons = [at(4.78, -0.86), at(-4.54, 1.56)].map((pos) => ({ pos, r: 0.081, h: 4 }))

// Taller and more closely banded than the beacons along Parker Street.
// The sleeve has a flush access cover on the carriageway side.
function belisha(k: Kit) {
  const black = 'enamel:#24272a'
  k.cyl(0, 0.437, 0, 0.068, 0.081, 0.97, black, 12)
  k.cyl(0, 0.921, 0, 0.054, 0.074, 0.102, black, 12)
  k.box(0, 0.474, 0.072, 0.084, 0.342, 0.011, 'metal:#545758')
  for (let i = 0; i < 9; i++)
    k.cyl(0, 1.12 + 0.3 * i, 0, 0.044, 0.044, 0.3, i % 2 ? 'enamel:#ebe9dc' : black, 10)
  k.cyl(0, 3.675, 0, 0.097, 0.054, 0.105, black, 12)
  k.ball(0, 3.84, 0, 0.16, 0.16, 0.16, '#ffb61c')
}

export function johnsWestCrossing(k: Kit) {
  for (const { pos } of johnsBeacons) {
    const yaw = angle + ((pos[0] > x ? -1 : 1) * Math.PI) / 2
    rigid(k, terrainHeight(...pos), () => k.at(pos[0], 0, pos[1], yaw, () => belisha(k)))
  }
  k.at(x, 0, z, angle, () => {
    // Flush west apron under the edge of w80993449. The gate painter
    // already supplies the eastern apron and two rows of pink tactiles.
    k.tri([-6.32, 0.006, -1.12], [-6.32, 0.006, 1.48], [-4.04, 0.006, 1.48], 'asphalt:#aaa193')
    k.tri([-6.32, 0.006, -1.12], [-4.04, 0.006, 1.48], [-4.04, 0.006, -1.12], 'asphalt:#aaa193')
    const paint = 'marking:#dedbcf'
    function mark(u: number, v: number, w: number, d: number) {
      const l = u - w / 2,
        r = u + w / 2,
        a = v - d / 2,
        b = v + d / 2
      k.tri([l, 0, a], [l, 0, b], [r, 0, b], paint)
      k.tri([l, 0, a], [r, 0, b], [r, 0, a], paint)
    }
    for (let i = -3; i <= 3; i++) mark(1.125 * i, offset, 0.54, 2.4)
    for (const s of [-1, 1]) {
      // Square studs at each edge and short give-way dashes across the approach.
      for (let i = -7; i <= 7; i++) mark(0.52 * i, offset + s * 1.34, 0.103, 0.103)
      for (let i = 0; i < 5; i++) mark(-s * (0.39 + i * 0.79), offset + s * 2.41, 0.49, 0.18)
    }
  })
}
