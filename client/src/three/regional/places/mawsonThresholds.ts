import type { Place } from '../placePainters'
import { pave } from '../placeParts'

// West side of Mawson Road between Cross Street and Mill Street. The
// fitted kerb of w143954794 clears the painted bays, leaving a strip
// between the footway and the doors. Carry the flags through that gap.
// The house fronts and bays follow the 2020 views in the block studies.
// https://capturingcambridge.org/petersfield/mawson-road/38-mawson-road/
// https://capturingcambridge.org/petersfield/mawson-road/28-mawson-road/
// Widths estimated from the December 2026 map. Match the adjacent flags.
export default {
  *paint(k) {
    // Meet the short runs of flags in front of w134834424.
    pave(
      k,
      [
        [1215.26, 500.13],
        [1222.56, 485.13],
        [1222.87, 485.28],
        [1222.49, 486.21],
        [1216.57, 498.34],
        [1215.65, 500.33],
      ],
      -0.033,
      'flags:#b9afa0'
    )
    yield
    // The paired doors of w134834428 and the separate entrance to
    // w134834429. Leave the gap between the two buildings open.
    pave(
      k,
      [
        [1222.57, 483.99],
        [1227.97, 474.79],
        [1228.48, 475.04],
        [1228.3, 475.36],
        [1223.82, 482.96],
        [1223.26, 484.33],
      ],
      -0.033,
      'flags:#b9b1a6'
    )
    pave(
      k,
      [
        [1228.47, 473.99],
        [1230.77, 470.19],
        [1231.04, 470.32],
        [1230.11, 472.13],
        [1228.94, 474.22],
      ],
      -0.033,
      'flags:#c6bbad'
    )
    yield
    // The pair in w134834423 already has a deeper paved forecourt.
    pave(
      k,
      [
        [1230.01, 468.74],
        [1234.28, 460.19],
        [1235.87, 460.98],
        [1234.66, 463.22],
        [1231.53, 469.36],
      ],
      -0.033,
      'flags:#c9bba6'
    )
    yield
  },
} satisfies Place
