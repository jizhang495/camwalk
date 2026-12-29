import type { StreetStudy } from '../streetStudies'

// North from Charles Babbage Road. The paths w511023103 and w527098190
// run behind the tree rows. Estimate grass up to the kerb for their
// first 114 m. The road beyond the second bend retains the default.
// Hugh Venables, 26 June 2014, https://www.geograph.org.uk/photo/4124452
// See also the December 2019 survey in places/plans/babbageAvenue.ts.
const verge = 'grass:#84994d'
export default {
  walks: [
    [0, -1, verge],
    [0, 1, verge],
    [1, -1, verge],
    [1, 1, verge],
  ],
} satisfies StreetStudy
