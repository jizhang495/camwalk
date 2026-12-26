import type { BuildingDetail } from './types'
import {
  apron,
  attic,
  cornice,
  courtBay,
  ketton,
  lights,
  mainCourses,
  pediment,
  plainTile,
  quoin,
  stack,
} from './cathsCourts'
import { drain } from './garretWindows'

// The return to Trumpington Street faces the decorated east end of the
// chapel. The two stair doors are the third and sixth bays from the east.
// https://www.geograph.org.uk/photo/2124328
// https://darkhearttravel.com/st-catharines-college/ (view back to Corpus)
export default {
  id: 'w157588858',
  name: 'St Catharine’s Ramsden range facing Main Court',
  view: [-38, 110, -34, 130.94, 6.45],
  wall: 'brick:#cb917d',
  roof: plainTile,
  facade(k, { w, h, x, yaw }) {
    if (Math.cos(yaw) < -0.94) {
      // One eight-bay rhythm across both measured wall segments. The
      // survey changes direction by one degree beside the fourth window.
      const east = x > -32
      const start = east ? 0 : 13.6
      const mid = start + w / 2
      mainCourses(k, w, h)
      apron(k, w, h, 2.931, east, false)
      quoin(k, ((east ? -1 : 1) * w) / 2, h)
      for (let i = 0; i < 8; i++) {
        const s = (i + 0.5) * 3.75
        if (s >= start && s < start + w) courtBay(k, s - mid, i === 2 || i === 5, true)
      }
      for (const s of [4.625, 8.775, 12.925, 17.075, 21.225, 25.375]) {
        if (s >= start && s < start + w) attic(k, s - mid, h, 'gable')
      }
      for (const s of east ? [5.63, 11.25] : [18.75, 24.37]) stack(k, s - mid, 17.665, -4.968)
      drain(k, east ? -w / 2 + 0.773 : w / 2 - 0.753, h)
    } else if (Math.sin(yaw) > 0.94) {
      // A shallow pediment and blind panels echo the adjacent chapel.
      cornice(k, w, h)
      for (const s of [-1, 1]) {
        quoin(k, (s * w) / 2, h)
        k.box((s * w) / 4, 8.605, 0.058, 0.21, 7.261, 0.155, ketton)
        k.box(s * 2.473, 14.476, -0.151, 5.625, 0.157, 0.752, ketton, 0, 0, -s * 0.408)
      }
      k.tri([-w / 2, h, 0.03], [w / 2, h, 0.03], [0, h + 2.133, 0.03], 'brick:#cb917d')
      k.box(0, 5.059, 0.072, w, 0.21, 0.173, ketton)
      k.box(0, 12.212, 0.061, w / 2, 0.21, 0.169, ketton)
      for (const s of [-1, 1]) {
        lights(k, s * 1.047, 8.663, 1.853, 5.077, 1, ketton, true, 'portland:#cbb083')
        lights(k, s * 3.543, 9.083, 1.412, 2.976, 1, ketton, false, 'portland:#c8ab78')
      }
      pediment(k, 11.434, 0.159, 4.375, true, ketton, 0.383)
    } else if (w > 20) {
      k.box(0, 1.031, 0.051, w, 0.132, 0.143, ketton)
      k.box(0, 5.067, 0.05, w, 0.179, 0.182, ketton)
      cornice(k, w, h)
      apron(k, w, h, 2.931, false, true)
      quoin(k, w / 2, h)
      for (let i = -3; i <= 3; i++) {
        const u = i * 3.684
        lights(k, u, 2.934, 1.604, 2.35)
        lights(k, u, 7.287, 1.604, 2.713)
        lights(k, u, 11.151, 1.604, 1.815)
        if (i % 2 === 0 || Math.abs(i) === 3) attic(k, u, h, 'gable')
      }
      for (const u of [-9.21, 12.198]) drain(k, u, h)
    } else if (w > 3 && w < 5) {
      // The short bevel facing Sherlock Court has a blind stone frame.
      cornice(k, w, h)
      quoin(k, -w / 2, h)
      for (const s of [-1, 1]) {
        k.box(s * 1.083, 6.589, 0.092, 0.181, 11.167, 0.208, ketton)
        k.box(0, 6.589 + s * 5.522, 0.063, 2.33, 0.177, 0.198, ketton)
      }
    }
    return true
  },
} satisfies BuildingDetail
