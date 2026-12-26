import type { StreetStudy } from '../streetStudies'

// Union Road from Panton Street to Hills Road. The 16 December 2026
// outlines leave about 5.1 m between the flank of Wanstead House
// (w345304724) and w169704334. Allow an estimated 1.02 m per pavement and
// keep at least 3 m for the one-way carriageway at the tightest point.
// Follow the kerb fits in residentialKerbs. The west end has wider
// paved aprons in the school grounds.
//
// The New Town appraisal, p. 16, places the Crystallographic Data Centre
// and the Unilever building against the street. See also the elevations
// in w1551594091 (Geograph 5781973, February 2018) and the flank of
// Wanstead House (Geograph 4303103, October 2014).
// https://democracy.cambridge.gov.uk/documents/s9318/New%20Town%20Glisson%20Road%20Draft%20Appraisal%20-%20Appendix%202.pdf#page=16
export default { footway: 1.02 } satisfies StreetStudy
