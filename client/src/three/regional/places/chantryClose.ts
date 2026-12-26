import type { Place } from '../placePainters'
import { strip } from '../ruralParts'

// Chantry Close, south of the last pair on the Crescent. Measured across
// w49304879 in OSM at b4224293, the corner of w190914068 is 4.21 m left
// and the bungalows w166372195 and w166372199 come within 2.77 and 2.35 m
// on the right. The usual raised pavements would run through the walls.
// The council's June 2011 site sheet records garages and parking here:
// https://democracy.cambridge.gov.uk/documents/s6692/West%20Chesterton.pdf
// Estimate flush paving and a 3.45 m single lane, opening into an apron
// along the six estimated doors of w190914200, clear of both private paths.
export default {
  ribbon(k, _way, _index, s) {
    const mouth = 5.6 / s.d
    const narrow = 12 / s.d
    const yard = 48.25 / s.d
    const lane = 'asphalt:#908e89'
    const edge = 'pavers:#bab5a7'
    strip(k, s, -3.75, -2.55, edge, -0.018, 3.75 / s.d, mouth)
    strip(k, s, -2.55, 2.55, lane, -0.013, 0, mouth)
    strip(k, s, 2.55, 3.75, edge, -0.018, 3.75 / s.d, mouth)
    strip(k, s, -3.75, [-2.55, -2.5], edge, -0.018, mouth, narrow)
    strip(k, s, [-2.55, -2.5], [2.55, 0.95], lane, -0.013, mouth, narrow)
    strip(k, s, [2.55, 0.95], [3.75, 2.2], edge, -0.018, mouth, narrow)
    strip(k, s, -3.75, -2.5, edge, -0.018, narrow, yard)
    strip(k, s, -2.5, 0.95, lane, -0.013, narrow, yard)
    strip(k, s, 0.95, 2.2, edge, -0.018, narrow, yard)

    // Meet edge 3 of the garage block, which is slightly skew to the drive.
    const north = s.point(yard, -3.75, -0.016)
    const south = s.point(yard, 12.45, -0.016)
    const apron = 'asphalt:#afa99d'
    k.tri(north, south, [934.6, -0.016, -1380.1], apron)
    k.tri(north, [934.6, -0.016, -1380.1], [930.9, -0.016, -1396.1], apron)
  },
} satisfies Place
