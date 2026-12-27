import { fit, type LibraryFit } from './libraryFit'
import { libraryBase, libraryHead, type LibraryLevel } from './libraryPlan'

// The three curved counters, lift and borrowing machines follow the
// AccessAble survey. Desk bearings, seating and shelf runs are estimates.
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/central-library-cambridge
const west = -Math.PI / 2
const south = Math.PI

function column(level: LibraryLevel, x: number, s: number, label: string, yaw = 0) {
  return fit(level, 'column', x, s, 0.5, 0.5, libraryHead(level) - libraryBase(level), yaw, label)
}

function table(level: LibraryLevel, kind: 'desk' | 'computer', x: number, s: number, seats: number, yaw = 0) {
  return fit(level, kind, x, s, 1.25 * seats, 2.05, kind === 'desk' ? 1 : 1.28, yaw)
}

export const libraryFoyer: LibraryFit[] = [
  // The entrance aisle looks past the row of self-service pods to the
  // counter, about 13 m from the sliding doors. The lift is on its right.
  ...[111.4, 112.97, 114.54].map((s, i) =>
    fit(1, 'kiosk', 77.8, s, 1.28, 0.84, 1.6, west, i === 1 ? 'Borrow & return' : '')
  ),
  column(1, 77.8, 115.64, 'Borrow & return', west),
  fit(1, 'help', 78.15, 122.2, 3.1, 2.15, 1.24),
  fit(1, 'printer', 81.59, 122.7, 0.9, 0.84, 1.24),
  column(1, 82.45, 122.7, 'Enquiries'),
  table(1, 'desk', 76.63, 126.54, 2),
  table(1, 'computer', 81.45, 126.54, 3),

  // Browse either side of the freestanding cases along the glass.
  fit(1, 'display', 81.37, 111.48, 3.45, 0.85, 1.18, south, 'New books'),
  fit(1, 'shelf', 86.02, 111.48, 3.1, 0.68, 1.48, south, 'Quick pick'),
  fit(1, 'armchair', 89.55, 110.46, 0.88, 0.87, 0.8, south - 0.34),
  fit(1, 'armchair', 91.59, 110.46, 0.88, 0.87, 0.8, south + 0.34),
  fit(1, 'low', 90.4, 119.48, 3, 0.68, 0.9),
  fit(1, 'round', 90.28, 122.72, 2.46, 1.1, 1),
  column(1, 92.45, 118.85, 'Fiction', west),

  // Level two has reference and periodicals, with a second bank of
  // computers at the windows and a short walk from lift to help desk.
  fit(2, 'help', 80.5, 122.05, 3.1, 2.15, 1.24),
  fit(2, 'printer', 82.66, 121.9, 0.9, 0.84, 1.24),
  column(2, 82.45, 122.7, 'Enquiries'),
  fit(2, 'armchair', 75.45, 121.1, 0.88, 0.87, 0.8, -west + 0.24),
  fit(2, 'armchair', 75.45, 123.15, 0.88, 0.87, 0.8, -west - 0.24),
  table(2, 'desk', 76.63, 126.54, 2),
  table(2, 'desk', 81.45, 126.54, 3),
  table(2, 'computer', 78.93, 111.4, 3, south),
  fit(2, 'kiosk', 77.8, 114.55, 1.28, 0.84, 1.6, west),
  column(2, 77.8, 115.64, 'Computers', west),
  fit(2, 'shelf', 84, 111.78, 3.4, 0.68, 1.48, south, 'Non-fiction'),
  fit(2, 'low', 88.5, 111.78, 2.9, 0.68, 0.9),
  fit(2, 'display', 90.4, 119.48, 3, 0.85, 1.18, 0, 'Magazines'),
  table(2, 'computer', 90.55, 122.65, 3),
  column(2, 92.45, 118.85, 'Reference', west),

  // The cyan counter looks onto the cross aisle beside the escalator.
  // Keep the room beyond the aisle for the Cambridgeshire Collection.
  fit(3, 'help', 78.1, 114.9, 3.1, 2.15, 1.24, south),
  table(3, 'computer', 78.93, 111.4, 3, south),
  column(3, 82.43, 111.73, 'Enquiries', south),
  fit(3, 'round', 85.3, 111.06, 2.46, 1.1, 1),
  fit(3, 'round', 90.05, 111.06, 2.46, 1.1, 1),
  table(3, 'computer', 90.26, 121.36, 2),
  column(3, 92.45, 118.85, 'EverySpace', west),
]
