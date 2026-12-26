import type { BuildingDetail } from './types'
import { elevation, masonry, mix } from './botolphMasonry'
import { flues, ketton, pitch, slate } from './sidneyCourts'
import { bowGable, bowPanel, eave, gardenPair, gardenPorch, hallPorch, ridge, stairWing } from './sidneyHall'

// Northern half of the paired ranges. The two centre points are shared with
// w147456514. The low rear porch and the two-storey entrance have different
// setbacks, so the ridge follows the wall behind each.
export default {
  id: 'w147456503',
  name: 'Sidney Sussex Hall Court porch',
  view: [167.445, -365.381, 185.71, -375.52, 5.957],
  wall: ketton,
  roof: slate,
  eaves: eave,
  roofRise: ridge - eave,
  mass(k, site) {
    const p = site.points
    for (const [i, j] of [
      [10, 7],
      [7, 6],
      [6, 5],
      [3, 2],
      [12, 11],
    ]) {
      elevation(k, site, p[i], p[j], (w, base) => masonry(k, w, base, eave, ketton))
    }
    elevation(k, site, p[5], p[3], (w, base) => stairWing(k, w, base, -1))
    elevation(k, site, p[2], p[0], (w, base) => {
      k.at(w / 2, 0, 0, 0, () => hallPorch(k, w, base, -1))
    })
    elevation(k, site, p[13], p[12], (w, base, grade) => {
      k.at(-w / 2, 0, 0, 0, () => gardenPorch(k, w, base, 1, grade(-w / 2)))
    })

    const bay = mix(p[11], p[10], 0.529)
    elevation(k, site, p[11], bay, (w, base) => gardenPair(k, w, base))
    elevation(k, site, bay, p[10], (w, base) => {
      bowGable(k, w, base)
      // The survey has a straight edge here. Keep the lower bow shallow
      // and carry the stone balustrade round all five lights.
      const rise = [0.018, 0.087, 0.124, 0.124, 0.087, 0.018]
      const step = (w - 0.352) / 5
      for (let i = 0; i < 5; i++) {
        const d = rise[i + 1] - rise[i]
        k.at((i - 2) * step, 0, rise[i] + d / 2, -Math.atan2(d, step), () => {
          bowPanel(k, Math.hypot(step, d), base, 2)
        })
      }
    })
    const centre = mix(p[0], p[13], 0.5)
    const court = mix(p[0], p[13], 1.375 / 18.816)
    const lawn = mix(p[13], p[0], 0.926 / 18.816)
    const end = mix(mix(p[7], p[10], 0.5), centre, 0.162)
    const turn = mix(end, centre, 0.246)
    const mid = mix(end, centre, 0.593)
    pitch(k, p[10], p[7], end, end, eave, ridge)
    pitch(k, p[7], p[6], end, turn, eave, ridge)
    pitch(k, p[6], p[5], turn, turn, eave, ridge)
    pitch(k, p[5], p[3], turn, mid, eave, ridge)
    pitch(k, p[3], court, mid, centre, eave, ridge)
    pitch(k, lawn, p[11], centre, mid, eave, ridge)
    pitch(k, p[11], p[10], mid, end, eave, ridge)
    elevation(k, site, p[11], p[10], (w) => flues(k, -w / 2 + 0.26, eave, -0.58, 2))
    elevation(k, site, p[13], p[12], (w) => flues(k, -w / 2, eave, -1.55, 3))
    return true
  },
} satisfies BuildingDetail
