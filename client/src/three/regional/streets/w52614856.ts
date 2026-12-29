import type { StreetStudy } from '../streetStudies'

// Gonville Place, Donkey’s Common side. One continuous tarmac walk between
// the rails, seen along it by Keith Edkins on 3 July 2015 and across it by
// N Chadwick on 29 August 2018. Mr Addlepated shows the same railings and
// the separate slab path by the pool on 21 August 2026.
// https://www.geograph.org.uk/photo/4551971
// https://www.geograph.org.uk/photo/6003620
// https://www.geograph.org.uk/photo/8416077
// https://www.geograph.org.uk/photo/8414893
// Estimate tint and width. The roadside parts of w1548317014, w484357364
// and w1069011492 lie under this walk. Keep the paving stones where the
// latter two turn away towards Parkside Pools and Mill Road.
export default {
  walks: [
    [4, 1, 'asphalt:#b2aba4'],
    [5, 1, 'asphalt:#b2aba4'],
    // Parker's Piece side, under the guard rail. Mr Ignavy, 27 October 2025.
    // https://www.geograph.org.uk/photo/8220138
    [5, -1, 'asphalt:#9d9688'],
  ],
} satisfies StreetStudy
