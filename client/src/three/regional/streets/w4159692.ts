import type { StreetStudy } from '../streetStudies'

// Mill Way, Grantchester. The pond-side pavement narrows to one walker
// between the garage and the double yellow line. The profile tapers from
// the wider bridge in residentialKerbs. Keep the far bends unchanged.
// John Sutton, 17 May 2022 https://www.geograph.org.uk/photo/7174370
export default {
  walks: [
    [0, 1, 'asphalt:#b9afa1'],
    [1, 1, 'asphalt:#aaa193'],
    [2, 1, 'asphalt:#ada495'],
  ],
} satisfies StreetStudy
