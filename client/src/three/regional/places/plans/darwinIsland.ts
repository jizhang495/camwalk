import type { PlacePlan } from '../../places'

// Second Island w195587325. The 2024 garden visit describes a wooded
// approach opening into a glade. No individual stems are mapped here.
// Six broadleaf crowns follow the approach, clear of w740998416 and
// both banks. Leave the opening between them and the far tip clear.
// https://cambridgeshiregardenstrust.org.uk/wp-content/uploads/2024/11/emailcgtnewsletter57.pdf#page=16
export default {
  bounds: [-228, 404, -214, 430],
  trees: [
    [-224.8, 406.1, 8.2, 7.4],
    [-221.3, 412.1, 8.4, 7.9],
    [-226.1, 415.2, 12.6, 10.6],
    [-217, 420.5, 13.8, 12.3],
    [-224.5, 421.6, 8.5, 7.8],
    [-220.3, 430.9, 11.6, 10.8],
    // Far tip in the Mill Pond view, beyond the glade. TL4055 peaks at
    // [-191.16, 466.52] and [-187.05, 462.64]. Set the trunks back on dry
    // ground inside the island ring. Crown spreads are estimates.
    // https://www.geograph.org.uk/photo/8337682 (John Sutton, 9 June 2026)
    [-191.3, 464.8, 18.8, 9.4],
    [-186.6, 461.2, 12.8, 7.8],
  ],
} satisfies PlacePlan
