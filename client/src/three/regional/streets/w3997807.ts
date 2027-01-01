import type { StreetStudy } from '../streetStudies'

// Lammas Field. Both walks are mapped in asphalt. The staggered end
// house on Grantchester Street leaves just over 1.1 m at the corner.
// https://www.cambridge.gov.uk/media/e2zlk1ns/south-newnham-neighbourhood-plan-street-appraisal-area-a.pdf#page=8
export default { tarmac: true, footway: 1.06 } satisfies StreetStudy
