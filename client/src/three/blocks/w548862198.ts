import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { lights, onEdge, opening, pipe, sill, wall, type Site } from '../regional/gwydirParts'
import { coat, sheet } from '../regional/homeFinish'
import { facultyBlock } from './aruCampus'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

const frame = 'metal:#49484a'
const silver = 'metal:#a49f95'
const charcoal = '#383739'
const pale = '#d9d6c9'
const blue = '#456074'
const oak = '#aa8c65'

// Only the entrance lobby is visible. The ground floor consulting
// rooms remain screened. Layout estimated from the 2011 submission
// and the current university description of dispensing services.
// https://www.aru.ac.uk/community-engagement/university-eye-clinic
function lobby(k: Kit) {
  k.box(32.708, 0.064, -2.151, 11.221, 0.22, 4.284, '#99958e')
  k.box(32.709, 3.455, -2.151, 11.282, 0.174, 4.34, pale)
  k.box(32.709, 1.776, -4.197, 11.224, 3.39, 0.127, pale)
  for (const x of [27.098, 38.319]) k.box(x, 1.767, -2.102, 0.11, 3.404, 4.189, '#aca698')
  for (const x of [28.528, 31.315, 34.093, 36.865]) {
    k.box(x, 3.327, -2.259, 0.987, 0.092, 0.372, 'light:#ebe6cf')
    if (x < 31) continue
    k.box(x, 1.219, -4.082, 1.088, 2.15, 0.091, oak)
    k.box(x, 1.749, -4.021, 0.432, 0.721, 0.038, 'glass:#6f7777')
    k.box(x + 0.356, 1.181, -3.966, 0.131, 0.034, 0.069, silver)
  }

  // Two heights at the reception counter, including a lowered end.
  k.box(35.357, 0.706, -2.659, 2.511, 1.071, 0.629, oak)
  k.box(35.357, 1.262, -2.659, 2.607, 0.087, 0.713, pale)
  k.box(33.627, 0.511, -2.659, 0.937, 0.682, 0.608, blue)
  k.box(33.627, 0.888, -2.659, 0.978, 0.071, 0.711, pale)
  for (const x of [34.759, 35.931]) {
    k.box(x, 1.403, -2.713, 0.049, 0.278, 0.113, charcoal)
    k.box(x, 1.556, -2.713, 0.433, 0.264, 0.044, charcoal, -0.103)
  }

  for (const x of [28.033, 28.661, 29.289, 29.917]) {
    for (const n of [-1, 1]) k.box(x + n * 0.207, 0.381, -1.987, 0.041, 0.415, 0.462, silver)
    k.box(x, 0.599, -1.987, 0.546, 0.098, 0.482, blue)
    k.box(x, 0.878, -2.239, 0.544, 0.522, 0.082, blue, -0.106)
  }
  // Display of frames on a pale backing near the waiting seats.
  k.box(28.613, 1.62, -4.031, 2.174, 1.696, 0.186, oak)
  k.box(28.613, 1.62, -3.915, 2.087, 1.611, 0.073, pale)
  for (let i = 0; i < 5; i++) {
    const y = 1.044 + i * 0.273
    k.box(28.613, y, -3.813, 2.072, 0.025, 0.138, silver)
    for (let j = 0; j < 7; j++) {
      const x = 27.752 + 0.287 * j
      const colour = [charcoal, '#70382c', blue][(i * 5 + j) % 3]
      k.box(x, y + 0.041, -3.771, 0.154, 0.014, 0.016, colour)
      for (const n of [-1, 1]) k.box(x + 0.043 * n, y + 0.032, -3.773, 0.061, 0.035, 0.01, colour)
    }
  }
}

// 21 August 2026, looking towards East Road. The three long openings
// are recessed into the wall. A dark sight line separates the lower
// render and the slightly overhanging buff brickwork.
// https://www.geograph.org.uk/photo/8389178
function street(k: Kit, s: Site, datum: number) {
  const wide = opening(14.878, 16.618, 1.04, 2.445, 0.131)
  const upper = [opening(9.926, 7.423, 4.761, 6.128, 0.147), opening(25.338, 17.752, 4.761, 6.128, 0.147)]
  const entry = opening(33.447, 9.488, 0.171, 3.362, 0.084)
  const crown = 14.688 - 7.15
  wall(k, s, s.ring[1], s.ring[2], {
    base: s.foot(s.ring[1], s.ring[2]) - datum,
    tops: crown,
    bands: [
      [0.301, coat('brick:#60534a')],
      [3.418, coat('render:#bbbab3')],
      [crown, coat('gault:#c0af8d')],
    ],
    ops: [wide, ...upper, entry],
  })
  for (const [i, o] of [wide, ...upper].entries()) {
    lights(k, o, { frame, parts: [9, 5, 11][i], glass: i === 0 ? 'glass:#c2c1af' : 'glass:#aebdbc' })
    sill(k, o, frame, 0.076, 0.043, 0.021)
    k.box(o.x, o.top + 0.029, 0.038, o.w + 0.124, 0.053, 0.112, frame)
  }
  k.box(s.width / 2, crown - 0.012, 0.038, s.width + 0.049, 0.107, 0.167, frame)
  k.box(s.width / 2, 3.495, 0.087, s.width + 0.061, 0.184, 0.246, 'metal:#827d6e')
  for (let j = 0; j < 13; j++) sheet(k, j * 3.11, j * 3.11 + 0.017, 3.41, 3.579, 0.213, '#4e4a42')
  pipe(k, 25.397, -0.044, 3.009, 0.106, 'metal:#62676a', 0.064)
  k.box(17.248, 2.852, 0.063, 0.194, 0.163, 0.135, silver)
  k.box(17.248, 2.817, 0.132, 0.141, 0.057, 0.043, charcoal)
  for (const y of [0.438, 2.86]) k.box(25.397, y, 0.099, 0.175, 0.037, 0.146, silver)
  k.box(26.735, 3.169, 0.103, 0.195, 0.259, 0.153, '#b68241')

  // The ground floor glass has a central horizontal rail. The shut
  // entrance leaves sit flush with the threshold, clear of the walk.
  lights(k, entry, { frame, parts: 8, transom: 2.247, glass: clearPane })
  k.box(entry.x, 1.039, -0.014, entry.w, 0.071, 0.088, frame)
  for (const side of [-1, 1]) k.box(entry.x + side * 0.122, 1.297, 0.058, 0.033, 0.527, 0.089, silver)
  k.box(entry.x, 0.164, 0.016, entry.w, 0.058, 0.291, frame)
  k.sign(35.758, 4.27, 0.107, 1.552, 0.461, 'ARU', 'transparent', '#f1efe2', 0, { border: false })
  k.sign(35.758, 3.892, 0.107, 2.437, 0.179, 'University Eye Clinic', 'transparent', '#f1efe2', 0, {
    border: false,
  })
  lobby(k)
}

export default {
  id: 'w548862198',
  name: 'University Eye Clinic',
  aliases: ['ARU Optometry Clinic'],
  view: [1064.239, 49.193, 1054.864, 54.224, 3.7408],
  mass(k, site) {
    return facultyBlock(k, site, 1, [1], (s) => {
      const datum = 7.15 - foundationLevel(site)
      k.at(0, datum, 0, 0, () => street(k, s, datum))
      // The rear elevation uses upright timber between the windows.
      // Keep both existing closed service doors on Bradmore Lane.
      onEdge(k, s.ring[3], s.ring[0], (w) => {
        for (let j = 1; j < 11; j++) {
          const x = (w * j) / 11
          k.box(x, 2.989, 0.027, 0.517, 5.48, 0.068, '#795e42')
          for (let i = -2; i <= 2; i++) k.box(x + i * 0.096, 2.989, 0.073, 0.074, 5.48, 0.029, '#987757')
        }
      })
    })
  },
} satisfies BuildingDetail
