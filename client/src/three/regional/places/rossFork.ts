import { rigid } from '../../kit'
import { length, yawOf } from '../../streetPlan'
import { kerbside } from '../kerbside'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { plantedBed, streetSigns } from '../rossRoad'
import { beds, links, plate, posts, rail, signs } from './plans/rossFork'

// The junction of Ross Street and Fairfax Road. A black rail with the street name, white posts at
// a gap of 6 ft 6 in, its round sign, and islands with shrubs and bark:
// https://www.geograph.org.uk/photo/6744166 (24 June 2012). Behind the rail the picture shows no more
// than the tops of the shrubs, so their number is an estimate.
const black = '#25282a'
const ends: Record<string, number> = { w3959595: 25.7, w3959596: 23.2 }

const place: Place = {
  ribbon(k, f, index, section) {
    for (const side of [-1, 1] as const)
      kerbside(k, f, index, section, side, {
        line: links[f.id][side],
        drives: [],
        open: [
          [0, 4],
          [ends[f.id] - 3.2, ends[f.id] + 1],
        ],
      })
    streetParking(k, f.id, index)
  },
  *paint(k) {
    beds.forEach((bed, i) => plantedBed(k, bed, i === 2 ? 0.95 : 0.6, 4))
    yield
    const [a, b] = rail,
      w = length(a, b)
    rigid(k, k.ground((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), () =>
      k.at(a[0], 0, a[1], yawOf(a, b), () => {
        k.box(w / 2, 0.94, 0, w, 0.13, 0.1, black)
        for (const t of [0.02, 0.36, 0.7]) k.box(w * t, 0.45, 0, 0.1, 0.95, 0.09, black)
      })
    )
    for (const at of posts)
      rigid(k, k.ground(...at), () =>
        k.at(at[0], 0, at[1], yawOf(a, b), () => {
          k.box(0, 0.55, 0, 0.13, 1.16, 0.13, '#e9e9e4')
          k.box(0, 1.14, 0, 0.15, 0.03, 0.15, '#dcdcd6')
        })
      )
    rigid(k, k.ground(...plate.at), () =>
      k.at(plate.at[0], 0, plate.at[1], plate.yaw, () => {
        for (const x of [-0.42, 0.42]) k.box(x, 0.45, 0.1, 0.06, 0.95, 0.05, black)
        k.box(0, 0.88, 0.135, 1.02, 0.2, 0.012, '#f0f1ec')
        k.sign(0, 0.88, 0.144, 0.98, 0.17, 'FAIRFAX ROAD', '#f0f1ec', '#1d1f20', 0, {
          border: false,
          height: 0.62,
          weight: 600,
          font: 'Arial, sans-serif',
          pixelsPerMetre: 640,
        })
      })
    )
    streetSigns(k, signs)
  },
}
export default place
