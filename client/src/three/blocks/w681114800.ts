import type { Vec2 } from '../../geo'
import { buildingLevel } from '../foundations'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { laneLamp } from './laneWindows'
import { face } from './trinityGreatCourt'
import type { BuildingDetail } from './types'

// Hans Wolff, 30 March 2008, looking east. The office turret on the
// right is blind to the court, with a lantern over its broad plinth.
// https://commons.wikimedia.org/wiki/File:Great_Gate,_Trinity_College,_Cambridge_(inside).jpg
const brick = 'brick:#bc8973'
const ashlar = 'stone:#d2c5b8'
const pale = 'stone:#e0d6c9'
const shaded = 'stone:#ac9e93'

function turretFace(k: Kit, w: number, outer: boolean) {
  // The four ground-floor faces are the very same walls as w151179441.
  // Follow each short cant and change only the visible surface.
  if (outer) {
    panel(k, 0, 4.489, 0.023, w, 7.227, brick)
    k.box(0, 0.404, -0.005, w + 0.121, 1.324, 0.327, ashlar)
    k.box(0, 1.104, 0.023, w + 0.148, 0.116, 0.389, pale, 0.138)
  }
  k.box(0, 13.343, -0.123, w + 0.051, 10.728, 0.256, brick)
  // Alternate long and short quoins into the brickwork. The cross walls
  // enclose the back of the octagon until it clears the gatehouse roof.
  const foot = outer ? 1.131 : 15.505
  for (const side of [-1, 1]) {
    panel(k, side * (w / 2 - 0.078), (foot + 18.624) / 2, 0.033, 0.163, 18.624 - foot, ashlar)
    for (let i = 0; i < 21; i++) {
      const y = 1.417 + i * 0.821
      if (y < foot) continue
      const width = Math.min(w * 0.269, 0.33 + 0.09 * Math.cos(i * 4.613 + side))
      panel(k, side * (w / 2 - width / 2), y, 0.046, width, 0.373, i % 3 === 1 ? pale : ashlar)
    }
  }
  for (const y of [5.12, 9.12, 13.84, 18.65]) {
    if (y < foot) continue
    k.box(0, y - 0.097, 0.028, w + 0.126, 0.073, 0.224, shaded)
    k.box(0, y, 0.041, w + 0.147, 0.133, 0.257, ashlar)
  }
  k.box(0, 18.987, -0.084, w + 0.061, 0.571, 0.281, ashlar)
  k.box(0, 19.282, -0.088, w + 0.087, 0.058, 0.315, shaded)
  for (const side of [-1, 1]) {
    const x = side * (w / 2 - 0.156)
    k.box(x, 19.479, -0.078, 0.369, 0.439, 0.308, ashlar)
    k.box(x, 19.726, -0.078, 0.397, 0.079, 0.352, shaded)
  }
}

export default {
  id: 'w681114800',
  name: 'Trinity College · Great Gate office turret',
  view: [-18.7, -341.42, -1.585, -344.051, 8.5],
  mass(k, { points: p }) {
    // Layer 1 overlaps the gatehouse. Its main body and both street
    // towers are already drawn by TrinityPhoto. Keep their foundation.
    const delta = k.scope === 'district' ? buildingLevel('w151179441') - buildingLevel('w681114800') : 0
    k.at(0, delta, 0, 0, () => {
      // Only the rear three corners disappear into the existing shell.
      const ring: Vec2[] = [
        p[15],
        p[14],
        p[13],
        p[12],
        p[11],
        [1.468, -343.513],
        [1.39, -345.028],
        [0.496, -345.95],
      ]
      for (let i = 0; i < ring.length; i++) {
        const a = ring[i],
          b = ring[(i + 1) % ring.length]
        face(k, a, b, (w) => {
          turretFace(k, w, i < 4)
          if (i === 1) laneLamp(k, 0, 3.618)
        })
        k.tri([-0.125, 18.712, -344.235], [a[0], 18.712, a[1]], [b[0], 18.712, b[1]], 'metal:#67605e')
      }
    })
    return true
  },
} satisfies BuildingDetail
