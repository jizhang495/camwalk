import { forbesArcade } from '../regional/forbesArcade'
import { forbesOctagon } from '../regional/forbesOctagon'
import type { BuildingDetail } from './types'

// Forbes Mellon Library, Clare College. Sir Philip Dowson of Arup Associates,
// begun in July 1984 and opened in the Easter term of 1986. It divides the court of
// Sir Giles Gilbert Scott: a pale arcade faces Ashby Court and half an octagon in
// his brick and stone faces Memorial Court.
const model: BuildingDetail = {
  id: 'w98523431',
  name: 'Forbes Mellon Library, Clare College',
  aliases: ['Forbes Mellon Library', 'Ashby Court'],
  // On the gravel of Ashby Court, on the axis of the arch.
  view: [-568.9, -121.4, -545.9, -121.65, 4.4],
  eaves: 7.1,
  roofRise: 2,
  mass(k) {
    forbesArcade(k)
    forbesOctagon(k)
    return true
  },
}
export default model
