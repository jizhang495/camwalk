import { rigid } from '../../kit'
import type { Place } from '../placePainters'
import { lampColumn, shrub } from '../placeParts'
import { strip, thicket, tuft } from '../ruralParts'
import { lamp, opposite, scrub, vent, verge } from './plans/skatersMeadow'

// https://www.geograph.org.uk/photo/6892937 (9 July 2021) shows the
// restored green vent, its fluted cap, the lamp and the woodland beyond.
// The South Newnham Neighbourhood Plan Evidence Base pp. 20–21 records
// the ash and mixed woodland to the right, beyond the newly seeded verge.
const iron = 'metal:#294a3a'

export default {
  ribbon(k, _way, index, section) {
    // Grade 1 gravel track. Keep the wide mouth and taper the rutted
    // margins down towards the path beyond the wood.
    const widths = [2.1, 2.62, 2.33, 1.25]
    const a = widths[index],
      b = widths[index + 1]
    strip(k, section, [-a, -b], [a, b], 'aggregate:#988470', -0.021)
    for (const side of [-1, 1]) {
      const u = side * a,
        v = side * b
      strip(k, section, [u, v], [u + side * 0.38, v + side * 0.23], 'aggregate:#867356', -0.031)
    }
  },
  *paint(k) {
    rigid(k, k.ground(...vent), () => {
      const [x, z] = vent
      k.cyl(x, 4.59, z, 0.079, 0.103, 9.34, iron, 12)
      k.cyl(x, 0.44, z, 0.15, 0.172, 1.2, iron, 12)
      for (const h of [0.97, 1.08, 3.67, 7.24, 9.1]) k.cyl(x, h, z, 0.122, 0.122, 0.058, iron, 12)
      k.cyl(x, 9.2, z, 0.148, 0.119, 0.197, iron, 12)
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6
        k.cyl(x + 0.141 * Math.cos(a), 9.255, z + 0.141 * Math.sin(a), 0.019, 0.01, 0.17, iron, 5)
      }
    })
    lampColumn(k, ...lamp, 0.55, 5.62)
    yield
    // The July photograph shows low regrowth behind the lamp, with the
    // vent still on the open strip. The taller shrubs start farther west.
    thicket(k, verge, 1.45, 1.38, { sprays: 4.3, rough: 0.26 })
    shrub(k, -781.7, 1264.8, 2.19, '#668037')
    shrub(k, -789.8, 1268.77, 3.4, '#657640')
    shrub(k, -797.8, 1270.3, 4.9, '#596f36')
    thicket(k, scrub, 2.2, 3.16, { sprays: 2.4, size: 1.25 })
    thicket(k, opposite, 1.6, 1.84, { sprays: 2.5 })
    yield
    for (let i = 0; i < 52; i++) {
      const x = -773.8 - i * 0.422
      const z = 1261.88 + i * 0.246 + Math.sin(i * 0.83) * 0.38
      tuft(k, x, z, 0.42 + (i % 5) * 0.081, i % 3 ? '#779341' : '#7c8035')
    }
  },
} satisfies Place
