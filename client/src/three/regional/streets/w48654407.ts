import type { StreetStudy } from '../streetStudies'

// High Street, Grantchester. Dark paving at The Footpath and warm exposed
// aggregate at Wrights Row. Keep the opposite pavement at the church and
// the intervening stretch unchanged where the photographs don't reach.
// John Sutton, 20 December 2021 https://www.geograph.org.uk/photo/7048576
// 22 March 2022 https://www.geograph.org.uk/photo/7125292
// 30 October 2023 https://www.geograph.org.uk/photo/7639892
export default {
  walks: [
    [0, 1, 'asphalt:#999185'],
    [1, 1, 'asphalt:#999185'],
    [11, -1, 'asphalt:#a19b93'],
    [11, 1, 'asphalt:#aaa298'],
    [12, -1, 'asphalt:#a19b93'],
    [12, 1, 'asphalt:#aaa298'],
    [13, -1, 'asphalt:#b5ac9e'],
    [13, 1, 'asphalt:#aaa298'],
    [14, -1, 'asphalt:#b5ac9e'],
    [14, 1, 'asphalt:#aaa298'],
    [15, -1, 'asphalt:#b5ac9e'],
    [15, 1, 'asphalt:#aaa298'],
    [16, -1, 'asphalt:#b5ac9e'],
    [16, 1, 'asphalt:#aaa298'],
  ],
} satisfies StreetStudy
