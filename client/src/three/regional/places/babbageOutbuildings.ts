import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { band, envelope, graphite, louvres, silver } from '../babbageParts'
import { garageDoor, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { panel } from '../westCambridgeLabs'

// The five anonymous university wings north of Charles Babbage Road follow
// OSM and the EA 2022 composite on b4224293. A high strip over each long
// range expresses the difference between measured lower and upper levels.
// Estimate the service bays, finishes, original use and the entire height
// of w164348323. The low isolated w1056582517 has a 5.2 m flat roof.
// https://www.openstreetmap.org/way/164365623
// https://www.openstreetmap.org/way/1056582517
function workshop(k: Kit, site: Feature, h: number, top: number, door: number, wall: string) {
  envelope(k, site, h, wall, ({ w }, i) => {
    if (i === door) garageDoor(k, 0, 0, Math.min(w - 0.87, 4.26), graphite, silver)
    if (i === 0) {
      k.box(0, (top + h) / 2, -2.64, w * 0.79, top - h, 3.13, 'metal:#898f8a')
      k.box(0, top, -2.64, w * 0.79 + 0.16, 0.147, 3.25, silver)
      k.at(0, 0, -1.075, 0, () => louvres(k, 0, (h + top) / 2, w * 0.73, (top - h) * 0.65, 6))
    }
    if (w > 7) {
      const n = Math.round(w / 3.4)
      for (let j = 0; j < n; j++) {
        const x = w * ((j + 0.5) / n - 0.5)
        band(k, x, h - 1.35, w / n - 0.58, 1.39, 2)
        if (h > 6 && i !== door) band(k, x, 1.87, w / n - 0.67, 1.71, 2)
      }
    } else if (i !== door) louvres(k, 0, 2.1, w - 1.15, 1.57, 8)
  })
}
export default {
  // The 2013 Hawk photograph shows hardstanding by the Sports Centre.
  // Estimate the two-tone entrance apron between the mapped north wall
  // and the raised footway of w230238089. Meet segments 1 and 2 at the
  // south mitre, 2.95 + 1.48 m off axis. Keep service loop w783141095 free.
  // https://www.hawksclub.co.uk/wp-content/uploads/2016/09/the_hawk_0913.pdf#page=1
  *paint(k) {
    pave(
      k,
      [
        [-2199.6, -499.3],
        [-2197.017, -509.627],
        [-2192.536, -507.776],
        [-2169.1, -504.904],
        [-2170.1, -495.758],
      ],
      0.012,
      'flags:#d4cfc5'
    )
    yield
    pave(
      k,
      [
        [-2170.1, -495.758],
        [-2169.1, -504.904],
        [-2162.3, -504.07],
        [-2163.3, -494.942],
      ],
      0.012,
      'aggregate:#baa48a'
    )
    yield
    pave(
      k,
      [
        [-2163.3, -494.942],
        [-2162.3, -504.07],
        [-2133.996, -500.601],
        [-2133.8, -491.4],
      ],
      0.012,
      'flags:#d4cfc5'
    )
    yield
  },
  homes: {
    w164348306: (k, b) => workshop(k, b, 6.5, 7.5, 3, 'brick:#b58066'),
    w164348318: (k, b) => workshop(k, b, 4.41, 7.8, 1, 'brick:#ab765d'),
    w164348323: (k, b) => workshop(k, b, 4.75, 5.72, 3, 'metal:#a8aca6'),
    w164365623: (k, b) => workshop(k, b, 6.3, 9.7, 5, 'brick:#b57b5d'),
    w164365624: (k, b) => workshop(k, b, 7.9, 9.2, 3, 'metal:#9faaa9'),
    w1056582517(k, site) {
      envelope(k, site, 5.2, 'metal:#818784', ({ w }, i) => {
        if (i === 2) garageDoor(k, 0, 0, 4.3, graphite, silver)
        if (i === 3) for (const u of [-10.2, 0, 10.2]) louvres(k, u, 2.73, 8.41, 2.8, 16)
        if (i === 1 || i === 0) band(k, 0, 3.96, w - 1.41, 1.12, Math.round(w / 1.51))
        panel(k, 0, 0.56, 0.11, w, 0.18, 'metal:#bcc2bf')
      })
    },
  },
} satisfies Place
