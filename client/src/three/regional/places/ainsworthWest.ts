import { rigid } from '../../kit'
import { homePlans } from '../homePlan'
import type { Place } from '../placePainters'
import { wallIvy } from '../wallIvy'

// Ivy from the front door of 87 Ainsworth Street round the corner to the end wall. Seen on
// https://capturingcambridge.org/sturton-town/ainsworth-street/87-ainsworth-street/ (online
// by March 2021), which shows the doorway only. How far it runs on the end wall is an estimate.
export default {
  paint(k) {
    const { frame, datum, wide, door } = homePlans.get('w37800281')![3]
    rigid(k, datum, () =>
      k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
        // Cut back beside the door, so that no leaf hangs before it
        const from = door + 0.62
        wallIvy(k, 5, [[from + 0.08, 0], [wide, 0], [wide, 3.9], [wide - 0.2, 3.7], [from - 0.1, 3], [from, 2.2]], '#5f7f3e', { size: 0.2, each: 16 }) // prettier-ignore
        k.at(
          wide,
          0,
          0,
          Math.PI / 2,
          () =>
          wallIvy(k, 8, [[0.02, 0], [1.9, 0], [1.6, 1.6], [0.9, 2.9], [0.3, 3.9], [0.02, 3.9]], '#5f7f3e', { size: 0.3, each: 8 }) // prettier-ignore
        )
      })
    )
  },
} satisfies Place
