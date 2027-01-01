import type { BlockOptions } from './homeBlocks'

// Private outbuildings behind the Orchard Park terraces. A blank
// elevation faces the garden even where the other side has four bays.
// The metre survey gives roof heights and orientations, not door counts.
export function courtGarage(
  front: number,
  bays: number,
  ridge: number,
  change: BlockOptions = {}
): BlockOptions {
  const walls: NonNullable<BlockOptions['walls']> = { 0: ['.'], 1: ['.'], 2: ['.'], 3: ['.'] }
  walls[front] = ['G'.repeat(bays)]
  return {
    front,
    roof: 'gable',
    eaves: 2.453,
    ridge,
    wall: 'gault:#cba97e',
    cover: 'slate:#64584f',
    trim: '#d5cbbc',
    gutter: '#403b35',
    garageDoor: '#e2ded3',
    sizes: { G: [2.285, 2.109, 1] },
    walls,
    ...change,
  }
}
