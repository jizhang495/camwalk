import type { PlacePlan } from '../../places'

// Second Island w195587325. The 2024 garden visit describes a wooded
// approach opening into a glade. No individual stems are mapped here.
// Estimate six broadleaf crowns, keeping trunks off w740998416 and
// clear of both banks. Leave the southern clearing open.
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
  ],
} satisfies PlacePlan
