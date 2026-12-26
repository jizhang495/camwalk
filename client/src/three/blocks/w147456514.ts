import { buildingLevel, foundationLevel } from '../foundations'
import { at, elevation, masonry, mix, opening } from './botolphMasonry'
import { casement, crowsteps, flues, honey, ketton, merlons, pale, pitch, slate } from './sidneyCourts'
import { bowGable, bowPanel, eave, gardenPair, gardenPorch, hallPorch, ridge, stairWing } from './sidneyHall'
import type { BuildingDetail } from './types'

export default {
  id: 'w147456514',
  name: 'Sidney Sussex Lodge garden balconies',
  view: [223.5, -391, 208.9, -372, 6.4],
  wall: ketton,
  roof: slate,
  eaves: eave,
  roofRise: ridge - eave,
  mass(k, site) {
    const p = site.points
    const dy = k.scope === 'district' ? buildingLevel('w147456503') - foundationLevel(site) : 0
    k.at(0, dy, 0, 0, () => {
      for (const [i, j] of [
        [21, 20],
        [19, 18],
        [15, 13],
        [2, 1],
      ]) {
        elevation(k, site, p[i], p[j], (w, base) => masonry(k, w, base - dy, eave, ketton))
      }
      elevation(k, site, p[23], p[21], (w, base) => k.at(-w / 2, 0, 0, 0, () => hallPorch(k, w, base - dy, 1)))
      elevation(k, site, p[20], p[19], (w, base) => stairWing(k, w, base - dy, 1))
      // The middle of this wall is behind the archway from Sidney Street.
      // Only the last two bays emerge in Chapel Court.
      elevation(k, site, p[18], p[15], (w, base) => {
        const windows = [
          opening(-1.078, 1.692, 1.044, 2.659),
          opening(-1.078, 1.873, 4.509, 6.465),
          opening(-1.078, 1.337, 8.43, 9.81),
          opening(1.387, 1.077, 4.653, 6.362),
          opening(1.387, 1.064, 8.43, 9.81),
        ]
        masonry(k, w, base - dy, eave, ketton, windows)
        for (const [i, o] of windows.entries()) casement(k, o, i < 2 ? 3 : 2, i === 1)
        for (const y of [4.37, 10.32]) k.box(0, y, 0.042, w, 0.124, 0.197, honey)
        merlons(k, 0, eave, w, 4)
        crowsteps(k, -1.078, eave, 3.431, 4)
        flues(k, 1.943, eave, -0.69, 2)
      })
      // The southern gable is visible above the single-storey Mong gallery.
      elevation(k, site, p[13], p[11], (w, base) => {
        const windows = [
          opening(-0.244, 3.922, 5.617, 7.625),
          opening(-0.259, 2.437, 8.94, 10.264),
          opening(1.997, 0.806, 8.94, 9.839),
        ]
        masonry(k, w, base - dy, eave, ketton, windows)
        casement(k, windows[0], 6, true)
        casement(k, windows[1], 4, false, false)
        casement(k, windows[2], 1)
        crowsteps(k, -0.24, eave, 6.758, 7)
        casement(k, opening(-0.24, 1.12, 11.481, 12.393, -0.125), 2)
        for (const s of [-1, 1]) {
          k.box(-0.24 + s * 1.641, 11.78, 0.187, 4.329, 0.133, 0.179, pale, 0, 0, -s * 0.725)
          flues(k, s * (w / 2 - 0.49), eave, -0.816, 1)
        }
      })
      elevation(k, site, p[11], p[8], (w, base) => gardenPair(k, w, base - dy))
      elevation(k, site, p[8], p[3], (w, base) => bowGable(k, w, base - dy))
      for (let i = 8; i > 3; i--) {
        elevation(k, site, p[i], p[i - 1], (w, base) => bowPanel(k, w, base - dy, 2))
        k.tri(at(p[i], 6.997), at(p[i - 1], 6.997), at(mix(p[8], p[3], 0.5), 6.997), 'flags:#c5b89e')
      }
      elevation(k, site, p[3], p[2], (w, base) => {
        gardenPair(k, w, base - dy)
        flues(k, w / 2 - 0.237, eave, -0.642, 2)
      })
      elevation(k, site, p[1], p[0], (w, base, grade) =>
        k.at(w / 2, 0, 0, 0, () => gardenPorch(k, w, base - dy, -1, grade(w / 2) - dy))
      )

      const centre = mix(p[23], p[0], 0.5)
      const court = mix(p[23], p[0], 1.375 / 18.816)
      const lawn = mix(p[0], p[23], 0.926 / 18.816)
      const end = mix(mix(p[15], p[11], 0.5), centre, 0.164)
      const mid = mix(centre, end, 0.307)
      const far = mix(centre, end, 0.772)
      pitch(k, court, p[20], centre, mid, eave, ridge)
      pitch(k, p[20], p[15], mid, end, eave, ridge)
      pitch(k, p[15], p[11], end, end, eave, ridge)
      pitch(k, p[11], p[8], end, far, eave, ridge)
      pitch(k, p[8], p[3], far, mid, eave, ridge)
      pitch(k, p[3], p[2], mid, mid, eave, ridge)
      pitch(k, p[2], lawn, mid, centre, eave, ridge)
    })
    return true
  },
} satisfies BuildingDetail
