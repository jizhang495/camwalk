import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { kerbside } from '../kerbside'
import { stand } from '../parkerFurniture'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { bays, kerbs, lamp, mouths, street, yellow } from './plans/christchurchStreet'

// Road, kerbs and the old lamp of Christchurch Street. The sources are in plans/christchurchStreet.ts.
const sides = { [-1]: kerbOf(kerbs[-1], mouths[-1], []), 1: kerbOf(kerbs[1], mouths[1], []) } as Record<-1 | 1, ReturnType<typeof kerbOf>>

/** Black iron column with a ladder bar and a four-sided lantern, before No. 6. */
function ironLamp(k: Kit, at: Vec2) {
  const iron = 'enamel:#1c1e20'
  stand(k, at, -0.06, () => {
    k.cyl(0, 0.12, 0, 0.13, 0.15, 0.36, iron, 8)
    k.cyl(0, 0.55, 0, 0.09, 0.115, 0.7, iron, 10)
    k.cyl(0, 0.93, 0, 0.115, 0.115, 0.06, iron, 10)
    k.cyl(0, 2.55, 0, 0.045, 0.07, 3.2, iron, 10)
    k.cyl(0, 2.3, 0, 0.08, 0.08, 0.05, iron, 10)
    k.rod(0, 3.95, -0.36, 0, 3.95, 0.36, 0.02, iron, 6)
    k.cyl(0, 4.2, 0, 0.1, 0.045, 0.12, iron, 8)
    k.cyl(0, 4.54, 0, 0.225, 0.12, 0.54, 'glass:#c3c9c2', 4, 0, Math.PI / 4)
    for (const s of [-1, 1]) for (const t of [-1, 1]) k.rod(s * 0.086, 4.27, t * 0.086, s * 0.16, 4.81, t * 0.16, 0.012, iron, 4)
    k.cyl(0, 4.92, 0, 0.06, 0.27, 0.2, iron, 4, 0, Math.PI / 4)
    k.cyl(0, 5.08, 0, 0.02, 0.06, 0.16, iron, 6)
  })
}

export default {
  ribbon(k, f, index, section) {
    kerbside(k, f, index, section, -1, sides[-1])
    kerbside(k, f, index, section, 1, sides[1])
    streetParking(k, f.id, index)
  },
  *paint(k) {
    kerbMarks(k, street, kerbs, yellow, bays, sides)
    yield
    ironLamp(k, lamp)
  },
} satisfies Place
