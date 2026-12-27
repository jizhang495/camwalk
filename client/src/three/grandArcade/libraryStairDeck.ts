import { emptyDeck, rectangle, type Deck } from './levels'
import { libraryHeights, libraryStair } from './libraryPlan'

const { left, right, near, far } = libraryStair
const centre = (near + far) / 2
const middle = (left + right) / 2
const landing = 1.8
const edge = 0.035

export const libraryStairDeck: Deck = emptyDeck()
const { slabs, walls } = libraryStairDeck

// Each blue-carpeted flight rises in the same direction. The walking
// surface passes through the centres of the visible treads.
for (let i = 1; i < libraryHeights.length; i++) {
  const low = libraryHeights[i - 1]
  const high = libraryHeights[i]
  const half = (low + high) / 2
  const start = middle - landing / 2
  const end = middle + landing / 2
  function run(part: string, a: number, b: number, y: number, h: number) {
    slabs.push({
      id: 'library-stairs-' + i + '-' + part,
      points: rectangle(a, b, near, far),
      y: y === h ? y : [y, h, h, y],
      thickness: i === 1 ? 0.07 : 0.22,
    })
    for (const s of [near + 0.14, centre, far - 0.14])
      walls.push({
        a: [a, s],
        b: [b, s],
        base: y,
        endBase: h,
        top: y + 1,
        endTop: h + 1,
        guard: true,
      })
  }
  run('lower', left, start, low, half)
  run('landing', start, end, half, half)
  run('upper', end, right, half, high)
}

// Guard the floor edges independently of the sloping handrails. Both
// ends are open on level 2. Below the stairs there is no public floor.
for (const base of libraryHeights) {
  const top = base + 1.1
  for (const s of [near + edge, far - edge]) walls.push({ a: [left, s], b: [right, s], base, top, guard: true })
  if (base === libraryHeights[1]) continue
  const x = base === libraryHeights[0] ? right : left
  walls.push({ a: [x, near + edge], b: [x, far - edge], base, top, guard: true })
}

slabs.push({
  id: 'library-stairs-soffit',
  points: rectangle(left, right, near, far),
  y: libraryHeights[0] - 0.07,
  ceiling: true,
})
