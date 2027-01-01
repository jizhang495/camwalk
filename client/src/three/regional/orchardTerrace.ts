import type { BlockOptions } from './homeBlocks'

// The three-storey terraces on both sides of Circus Drive and along
// Chieftain Way share dark frames, close black Juliet rails, shallow
// sills, buff brick on the party stacks and pale painted eaves.
export const orchardTerrace = {
  floors: 3,
  roof: 'gable',
  ridges: 'along',
  eaves: 8.23,
  ridge: 11.17,
  overhang: 0.204,
  wall: 'gault:#deb582',
  cover: 'slate:#716f69',
  trim: '#efe8d8',
  sill: '#565454',
  frame: '#3b3b39',
  gutter: '#343534',
  rail: 'bars',
  glazing: 'plain',
  canopy: 'none',
  head: 2.203,
  openProfiles: true,
  stackWall: 'gault:#cbae88',
  usual: ['ww', 'wF'],
  sizes: {
    w: [1.074, 1.281, 2],
    J: [1.297, 2.103, 2],
    s: [0.491, 0.488, 1],
    n: [0.627, 1.191, 1],
    W: [1.852, 1.35, 3],
    F: [1.588, 2.014, 2],
  },
} satisfies BlockOptions

// The continuous dark panel below the eaves in the view from No. 103
// is punctured by projecting, guarded pairs of French doors.
// https://alto-live.s3.amazonaws.com/f9K3ToAXQleAQ29SV9AeSrFLnMI/iCydPbaGOnsu7zFGBgDa8wN9F88/Brochure/%5B0%5D/UaO8EtzloEGeDDIs8yWc5A.pdf#page=1
export function eastRow(door: string, end = false): BlockOptions {
  return {
    ...orchardTerrace,
    front: 2,
    eaves: 8.41,
    ridge: 11.09,
    door,
    canopy: 'slab',
    slab: '#ddd3bb',
    walls: end ? { 1: ['.w.', '...'], 2: ['Jw', 'Jw', 'wd'] } : { 2: ['wwJ', 'wwJ', 'wdw'] },
    widths: { 2: end ? [3.01, 2.34] : [2.51, 2.52, 3.19] },
    finishes: { t: 'plank:#856e56' },
    clad: { 2: end ? ['tt', '..', '..'] : ['ttt', '...', '...'] },
    stacks: [[end ? 1.06 : 1.761, 3.976, 2]],
    fences: end
      ? [['hedge', [0.087, -2.42], [3.254, -2.42], 0.944, '#69723c']]
      : [
          ['hedge', [0.063, -2.42], [2.886, -2.42], 0.942, '#778241'],
          ['hedge', [4.576, -2.42], [8.107, -2.42], 0.947, '#788346'],
        ],
  }
}
