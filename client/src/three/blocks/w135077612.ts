import type { Kit } from '../kit'
import { door, opening, sash, sill, wall, type Site } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import { facultyBlock } from './aruCampus'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

const pale = '#e1ded3'
const iron = 'metal:#393535'

// Two upper lights in the view down the passage. The common rail and
// the shallow fitting inside are visible through the small white panes.
function studio(k: Kit, x: number) {
  k.box(x, 3.28, -3.188, 2.61, 3.684, 0.133, '#7a7162')
  for (const y of [1.444, 5.038]) k.box(x, y, -1.649, 2.783, 0.121, 3.062, '#bcb2a3')
  for (const s of [-1, 1]) k.box(x + s * 1.342, 3.258, -1.651, 0.093, 3.728, 3.061, '#a29486')
  k.box(x, 4.851, -1.966, 1.573, 0.062, 0.235, 'light:#f1eedb')
  k.box(x, 2.296, -1.124, 1.791, 0.075, 0.741, '#9c835d')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.668, 1.891, -1.135, 0.079, 0.773, 0.624, '#605c53')
    k.box(x + s * 0.407, 2.353, -1.138, 0.537, 0.039, 0.362, '#ded5bd')
  }
}

// Chris Reeve's photo for ARU, 6 June 2018. The Swinhoe path looks
// directly onto the gridded west windows and the tall offset flue.
// https://www.aru.ac.uk/student-life/accommodation/accommodation-in-cambridge/swinhoe-hall
function returnWall(k: Kit, s: Site) {
  const a = s.ring[8],
    b = s.ring[9]
  const entries = [4.5, 9.5].map((bay) => {
    const x = (s.width * bay) / 14,
      ground = s.grade(x, 0.127)
    return opening(x, 1.168, ground + 0.019, ground + 2.16, 0.159)
  })
  const bays = [
    1.967, 4.687, 7.409, 10.132, 12.85, 18.069, 20.737, 23.404, 26.072, 28.739, 31.406, 36.299, 39.05, 41.801,
    44.55, 47.3,
  ]
  const grilles = bays.filter((x) => x < 31).map((x) => opening(x, 1.574, -0.628, 0.746, 0.166))
  const upper = bays.flatMap((x) => [
    opening(x, 1.614, 2.153, 4.658, 0.169),
    opening(x, 1.614, 6.249, 8.844, 0.169),
  ])
  const brick = coat('brick:#ab6246')
  wall(
    k,
    s,
    a,
    b,
    {
      tops: 10.19,
      bands: [
        [1.066, coat('brick:#7d4337')],
        [10.19, brick],
      ],
      ops: [...entries, ...grilles, ...upper],
    },
    (w) => {
      for (const o of entries)
        door(k, o, {
          paint: '#513933',
          kind: 'glazed',
          over: 0.224,
          glass: 'glass:#334047',
          frame: pale,
          step: false,
        })
      for (const o of grilles) sash(k, o, { frame: '#c7c2b8', lights: 3, rows: 2, glass: 'glass:#333635' })
      for (const o of upper) {
        const visible = o.low < 3 && o.x > 22 && o.x < 27
        if (visible) studio(k, o.x)
        sash(k, o, { frame: pale, lights: 4, rows: 3, glass: visible ? clearPane : undefined })
        sill(k, o, pale, 0.056, 0.074, 0.113)
        k.box(o.x, o.top + 0.079, -0.053, o.w + 0.061, 0.158, 0.135, 'brick:#a45c41')
      }
      k.box(w / 2, 1.116, 0.028, w, 0.085, 0.076, '#693d32')
      k.box(w / 2, 10.182, -0.057, w + 0.073, 0.083, 0.302, '#644c42')
      for (const x of [3.457, 11.487, 19.403, 27.402, 37.689, 46.034]) {
        k.cyl(x, 4.742, 0.091, 0.072, 0.072, 10.853, iron, 6)
        k.box(x, 9.637, 0.116, 0.237, 0.347, 0.246, iron)
        for (const y of [1.158, 4.776, 8.963]) k.box(x, y, 0.093, 0.169, 0.049, 0.218, iron)
      }
      const flue = 'metal:#c2c0ba'
      k.cyl(24.772, 8.934, 0.287, 0.184, 0.184, 7.042, flue, 10)
      k.cyl(24.772, 5.441, 0.287, 0.193, 0.189, 0.239, flue, 10)
      k.rod(24.699, 5.49, 0.287, 25.988, 4.868, 0.287, 0.193, flue, 10)
      k.rod(25.872, 4.926, 0.289, 25.872, 4.926, -0.064, 0.199, flue, 10)
      for (const y of [5.727, 8.424, 10.335, 11.639]) k.cyl(24.772, y, 0.287, 0.207, 0.207, 0.067, iron, 10)
    }
  )
}

export default {
  id: 'w135077612',
  name: 'Ruskin Building, west wing',
  view: [1173.756, 118.381, 1178.728, 121.545, 4.329],
  mass(k, site) {
    return facultyBlock(k, site, 8, [8], (s) => returnWall(k, s))
  },
} satisfies BuildingDetail
