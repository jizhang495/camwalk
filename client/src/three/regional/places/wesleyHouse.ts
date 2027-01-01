import type { Place } from '../placePainters'
import { hedge, pave } from '../placeParts'
import { clipped } from './plans/wesleyHouse'

// The east end of the West Court walks, meeting westCourtReception on the
// west. The two garden doors, the chapel door and the gate stay shut.
// https://www.cowpergriffith.co.uk/wesley-college/ (CGA-WH-0054 and 0013)
// https://www.archdaily.com/888128/jesus-college-niall-mclaughlin-architects/5a722060f197cc7f6e00012f-jesus-college-niall-mclaughlin-architects-site-plan
const flags = 'flags:#cbc0ae'
export default {
  *paint(k) {
    // The open path on the west side of the clipped hedge runs parallel
    // to the lawn. Join it to the apron of the former lodge.
    pave(
      k,
      [
        [301.09, -531.7],
        [302.14, -531.59],
        [302.35, -556.34],
        [300.95, -556.47],
        [301.12, -531.99],
      ],
      0.012,
      flags
    )
    pave(
      k,
      [
        [300.95, -556.47],
        [301.09, -558.97],
        [303.4, -558.8],
        [314.9, -557.9],
        [315.7, -556.7],
        [311.9, -555.2],
        [302.35, -556.34],
      ],
      0.012,
      flags
    )
    // Follow the mapped corners of lawn w408880836. Steps at the two
    // doors sit above this path, without new kerbs or obstacles.
    pave(
      k,
      [
        [311.9, -555.2],
        [315.7, -556.7],
        [312.8, -542.2],
        [312.5, -542.3],
        [311.1, -537.6],
        [311, -535.3],
        [308.6, -534.2],
      ],
      0.012,
      flags
    )
    pave(
      k,
      [
        [311, -535.3],
        [311.4, -535.2],
        [310.5, -530.7],
        [302.14, -531.59],
        [302.15, -533.08],
        [302.86, -533.08],
        [309.19, -537.96],
        [308.6, -534.2],
      ],
      0.012,
      'flags:#c9c1b1'
    )
    hedge(k, clipped, 1.38, 0.76, '#6b853b')
    yield
    // A short spur from the path in Fellows Garden runs up to the green
    // garden gate. The iron rail and dug bed are part of w408943016.
    pave(
      k,
      [
        [338.65, -580.55],
        [339.98, -579.42],
        [338.47, -576.07],
        [339.85, -575.45],
        [339.17, -573.96],
        [336.3, -575.25],
      ],
      0.005,
      'flags:#b9ad96'
    )
  },
} satisfies Place
