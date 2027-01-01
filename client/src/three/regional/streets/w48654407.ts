import type { StreetStudy } from '../streetStudies'

// High Street, Grantchester. Dark paving at The Footpath and warm exposed
// aggregate at Wrights Row. The green reaches the High Street kerb
// opposite the distillery, with a pole beside the path across it.
// https://www.geograph.org.uk/photo/7077248 and /7565274.
// Keep the opposite pavement at the church and
// the intervening stretch unchanged where the photographs don't reach.
// John Sutton, 20 December 2021 https://www.geograph.org.uk/photo/7048576
// 22 March 2022 https://www.geograph.org.uk/photo/7125292
// 30 October 2023 https://www.geograph.org.uk/photo/7639892
export default {
  walks: [
    [0, 1, 'asphalt:#999185'],
    [1, 1, 'asphalt:#999185'],
    [10, -1, 'asphalt:#a89e92'],
    [10, 1, 'grass:#95a560'],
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
