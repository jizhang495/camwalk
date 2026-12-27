import { fitPoint, type LibraryFit, type LibraryKind } from './libraryFit'
import { libraryFittings, libraryRoom } from './libraryLayout'
import { libraryBase, libraryLevels } from './libraryPlan'
import type { Visitor } from './visitor'

export const libraryVisitors: Visitor[] = []

function place(f: LibraryFit, u: number, v: number, turn: number, action: Visitor['action'], seat?: number) {
  const [x, s] = fitPoint(f, u, v)
  libraryVisitors.push({
    section: libraryRoom(f),
    base: libraryBase(f.level),
    x,
    s,
    yaw: f.yaw + turn,
    action,
    seat,
  })
}

// The study desks and PC banks share the same chair spacing. Readers
// hold a book, while computer users look straight at the catalogue.
function study(f: LibraryFit, chair: number) {
  const count = Math.round(f.width / 1.25)
  const u = ((chair + 0.5) / count - 0.5) * f.width
  place(f, u, 0.61, Math.PI, f.kind === 'computer' ? 'sit' : 'read', 0.466)
}

function tub(f: LibraryFit) {
  place(f, 0, 0, 0, 'read', 0.445)
}

function round(f: LibraryFit, side: -1 | 1) {
  place(f, side * 0.85, 0, (-side * Math.PI) / 2, 'read', 0.466)
}

function browse(f: LibraryFit, along: number, side: -1 | 1) {
  place(f, along, side * (f.depth / 2 + 0.66), side > 0 ? Math.PI : 0, 'browse')
}

// Walk the floor west to east, starting each group at the edge of
// its section. All poses move with the selected piece of furniture.
for (const level of libraryLevels) {
  const floor = libraryFittings.filter((f) => f.level === level).sort((a, b) => a.x - b.x || a.s - b.s)
  const first = (kind: LibraryKind, x = 0, s = 0) => floor.find((f) => f.kind === kind && f.x >= x && f.s >= s)!
  place(first('help'), 0, -0.72, 0, 'staff')
  if (level === 1) {
    // The entrance, fiction, teenage and children's reading areas.
    study(first('computer'), 1)
    tub(first('armchair'))
    browse(first('display', 93), 0.28, 1)
    browse(first('shelf', 104, 119), -0.21, 1)
    tub(first('armchair', 104))
    study(first('desk', 118), 0)
    round(first('round', 123), 1)
    round(first('round', 137), -1)
  } else if (level === 2) {
    // Periodicals, both sides of the PC bank, then quiet study.
    tub(first('armchair', 74, 122))
    study(first('computer'), 2)
    browse(first('display', 97), -0.36, -1)
    study(first('computer', 104), 0)
    study(first('computer', 109, 123), 1)
    round(first('round'), -1)
    browse(first('shelf', 133, 123), 0.27, -1)
    study(first('desk', 145), 1)
    study(first('desk', 151), 0)
  } else {
    // The Collection, the windows by the escalators and EverySpace.
    round(first('round'), 1)
    round(first('round', 84), -1)
    study(first('computer', 104), 2)
    tub(first('armchair', 112))
    study(first('desk', 119), 1)
  }
}
