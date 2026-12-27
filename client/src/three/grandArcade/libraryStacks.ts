import { fit, type LibraryFit } from './libraryFit'
import { libraryBase, libraryHead } from './libraryPlan'

// The floor directory and AccessAble photographs establish the sections
// and fittings. The precise bay positions and numbers of seats are estimates.
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/central-library-cambridge
export const libraryStacks: LibraryFit[] = []

type Floor = 1 | 2
const across = Math.PI / 2

function column(level: Floor, x: number, s: number, label: string) {
  const height = libraryHead(level) - libraryBase(level)
  libraryStacks.push(fit(level, 'column', x, s, 0.5, 0.5, height, -across, label))
}

function books(
  level: Floor,
  kind: 'shelf' | 'low' | 'display',
  x: number,
  s: number,
  width: number,
  yaw = across,
  label = ''
) {
  const depth = kind === 'display' ? 0.85 : 0.68
  const height = kind === 'display' ? 1.18 : kind === 'low' ? 0.9 : 1.48
  const rack = fit(level, kind, x, s, width, depth, height, yaw, label)
  libraryStacks.push(rack)
  return rack
}

function table(level: Floor, kind: 'desk' | 'computer', x: number, s: number, seats: number, yaw: number) {
  libraryStacks.push(fit(level, kind, x, s, seats * 1.25, 2.05, kind === 'desk' ? 1 : 1.28, yaw))
}

function seat(level: Floor, x: number, s: number, yaw: number) {
  libraryStacks.push(fit(level, 'armchair', x, s, 0.88, 0.87, 0.8, yaw))
}

// Alternating columns mark the long aisle without interrupting the view
// between the escalator landing, the children's library and quiet study.
for (const level of [1, 2] as const) {
  column(level, 104.4, 115.7, level === 1 ? 'Quick pick' : 'Reference')
  column(level, 112.4, 119.05, level === 1 ? 'Fiction' : 'Computers')
  column(level, 120.4, 115.7, level === 1 ? 'Large print' : 'Non-fiction')
  column(level, 128.4, 119.05, level === 1 ? 'Teenage' : 'History')

  // Face-out racks and a short bank of workstations by the mall glazing.
  books(level, 'display', 95.95, 114.45, 2.25, across - 0.12, level === 1 ? 'New books' : 'Newspapers')
  books(level, 'display', 98.45, 114.45, 2.25, across - 0.12, level === 1 ? '' : 'Magazines')
  table(level, 'computer', 102.25, 113.1, 3, Math.PI)

  // Break up the long wall of end panels with a window desk.
  const bay = level === 1 ? [111.55, 115.35] : [112.1, 114.8]
  for (const x of [106.7, 109.4, ...bay, 117.5]) books(level, 'shelf', x, 114.4, 3.05)
  table(level, 'desk', 120.4, 113.1, 2, Math.PI)
  for (const x of [123.3, 126, 128.7]) books(level, 'shelf', x, 114.4, 3.05)
}

// Fiction. A tub chair looks out through the glass between the shelves.
// Two shorter ranges opposite leave a second aisle leading into Teenage.
seat(1, 113.45, 113.3, 0)
books(1, 'display', 131.4, 114.4, 2.5, across + 0.12)
for (const x of [106.7, 109.4, 114.8, 117.5, 120.2]) {
  books(1, 'shelf', x, 120, 2.5)
  books(1, 'shelf', x, 123.95, 2.5)
}
seat(1, 112.1, 120.95, -across + 0.22)
table(1, 'desk', 112.1, 123.95, 2, 0)

// Lower, darker bookcases open onto a group of tables and loose seats
// behind the yellow Teenage banner.
for (const x of [123, 132.55]) {
  books(1, 'low', x, 120, 2.25).finish = 'charcoal'
  books(1, 'shelf', x, 123.95, 2.5).finish = 'charcoal'
}
books(1, 'display', 125.7, 119.95, 2.25, -0.12).finish = 'charcoal'
table(1, 'desk', 125.8, 123.9, 2, 0)
libraryStacks.push(fit(1, 'round', 129.55, 123.9, 2.46, 1.1, 1))
seat(1, 128.35, 121.1, across - 0.2)
seat(1, 130.5, 119.95, -across - 0.45)

// Level two. The back-to-back computer desks share a centre line of
// screens, with the chairs on the outside and the printer at the end.
for (const x of [106.95, 110.75, 114.55]) {
  table(2, 'computer', x, 121.5, 2, 0)
  table(2, 'computer', x, 123.6, 2, Math.PI)
}
libraryStacks.push(fit(2, 'printer', 117.95, 120.46, 0.9, 0.84, 1.24))
table(2, 'desk', 117.95, 123.6, 1, 0)

column(2, 136.4, 115.7, 'Maps & atlases')
column(2, 144.4, 119.05, 'Quiet study')
for (const x of [131.4, 134.1, 139.55, 142.15, 144.75]) books(2, 'shelf', x, 114.4, 3.05)
table(2, 'desk', 136.8, 113.1, 2, Math.PI)
for (const x of [120.4, 123.1, 125.8, 131.2, 133.9, 136.6, 139.3, 142]) {
  books(2, x === 136.6 ? 'display' : 'shelf', x, 120, 2.5)
  books(2, x === 142 ? 'low' : 'shelf', x, 123.95, 2.5)
}
libraryStacks.push(fit(2, 'round', 128.5, 123.95, 2.46, 1.1, 1))
seat(2, 128.5, 121, -across + 0.3)

// The far end has no through traffic or computer screens. Keep the
// individual desks facing the windows and the longer tables in pairs.
table(2, 'desk', 147.6, 113.1, 2, Math.PI)
table(2, 'desk', 152, 113.1, 3, Math.PI)
for (const [x, seats] of [
  [147.2, 2],
  [151.9, 3],
]) {
  table(2, 'desk', x, 120.4, seats, 0)
  table(2, 'desk', x, 124.1, seats, Math.PI)
}
