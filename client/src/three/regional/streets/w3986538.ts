import type { StreetStudy } from '../streetStudies'

// Long Road at Mill Cottages. The north walk is continuous asphalt with
// a dark crossover at the Orangery. Keep the stock kerbs and junction.
// https://www.geograph.org.uk/photo/8292185
// https://www.geograph.org.uk/photo/644073
export default {
  tarmac: true,
  // The mapped cottages pinch the walk east of the drive. Keep a clear
  // paved strip here, including the approach from the driveway.
  walks: [
    [3, -1, 'asphalt:#898882'],
    [4, -1, 'asphalt:#878482'],
    [5, -1, 'asphalt:#84817f'],
    [6, -1, 'asphalt:#92908a'],
  ],
} satisfies StreetStudy
