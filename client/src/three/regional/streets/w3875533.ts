import type { HomeChange, WallPlan } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Sleaford Street. Two rows end on Vera's Way below the Beehive.
// Ian Dias, daylight evidence May 2025 §8.100, and the inspector's
// report, decision 9 Dec 2025 §§2.18, 8.120–121, describe back-to-back
// houses with two main storeys, rooms under the roof and flank windows.
// https://greatercambridgeplanning-uat.azurewebsites.net/media/5eqimegq/cd701-lpa-daylight-and-sunlight-proof-of-evidence-ian-dias.pdf#page=54
// https://assets.publishing.service.gov.uk/media/69382737cfacd5e888491c5d/251209_Combined_DL_IR_RtoC_-_Beehive_Centre_Cambridge__3360616_.pdf#page=24
//
// December 2026 OSM divides each terrace at the ridge. Raise each
// half towards that common line. EA 1 m ranges (flight date unknown)
// put most crests at 8.6–9.1 m. The one longer sample, w48468267,
// suggests eaves at 5.8 m. Carry these heights over the blank samples.
// Buff brick, red dressings and dark gabled dormers continue the
// neighbouring estate study (w3987015, 6015847f). Individual openings,
// dormers, colour and the short slab paths into each close are estimates.
// Keep the unrecorded garden divisions open.
const slate = '#3b4c5b'
const holly = '#3c5547'
const wine = '#763f3c'
const white = '#eae6dc'
const blank: WallPlan = { lower: [], upper: [] }
const flank: WallPlan = { lower: [[0.57, 1.23, 2]], upper: [[0.57, 1, 2]] }
const narrow: WallPlan = { upper: [[0.4, 0.77, 1]] }
const underRoof: HomeChange = {
  dormers: [[0.5, 2.22, 3, 7.32, 0.9]],
  dormerRoof: 'gable',
  dormerWall: 'board:#373638',
}
const slope: HomeChange = {
  mono: 'rear',
  floors: 2,
  eaves: 5.8,
  ridge: 8.91,
  overhang: 0.13,
  cover: 'slate:#676561',
  crest: '#9f957d',
  wall: 'gault:#c9a874',
  lintel: 'brick:#a25e42',
  sill: '#9a523d',
  gutter: '#454545',
  trim: '#383232',
  frame: '#413d3b',
  door: 0.96,
  porch: 'gable',
  hood: 'slate:#615e59',
  doorStyle: 'panel',
  stack: 'none',
  glazing: 'top',
  lower: [[0.699, 1.58, 2]],
  upperWindows: [
    [0.24, 0.82, 1],
    [0.69, 1.37, 2],
  ],
  heads: [2.2, 5.03],
  tall: [1.28, 1.29],
  walls: { rear: blank },
  garden: 'open',
  plot: 1.65,
  paving: 'flags',
  drive: 'none',
  screen: false,
  bins: false,
  thrift: true,
  flatBacks: true,
}
const lower: HomeChange = {
  ...slope,
  wall: 'gault:#c3a16e',
  ridge: 8.83,
  cover: 'slate:#62615e',
  porch: 'canopy',
  lower: [[0.69, 1.61, 3]],
  plot: 1.93,
}
export default {
  homes: [
    // Six pairs on the diagonal at the end of Sleaford Street.
    {
      type: 'postWarSemi',
      ...slope,
      edge: 1,
      homes: [
        ['w134426102', 'R', { ...underRoof, paint: slate, walls: { right: flank, rear: blank } }],
        ['w134426100', 'L', { paint: white, loft: ['light'] }],
        ['w134426099', 'L', { ...underRoof, paint: holly, porch: 'canopy' }],
        ['w134426101', 'R', { ...underRoof, paint: wine, porch: 'canopy' }],
        ['w134426098', 'R', { paint: holly, loft: ['light'], paving: 'block' }],
        ['w134426097', 'L', { ...underRoof, paint: slate, walls: { left: narrow, rear: blank } }],
      ],
    },
    {
      type: 'postWarSemi',
      ...slope,
      road: 'w3128391',
      edge: 3,
      homes: [
        ['w48468213', 'L', { ...underRoof, paint: wine, walls: { left: flank, rear: blank } }],
        ['w48468275', 'R', { paint: holly, loft: ['light'], paving: 'block' }],
        ['w48468276', 'R', { ...underRoof, paint: slate }],
        ['w48468277', 'L', { ...underRoof, paint: white, porch: 'canopy' }],
        ['w48468278', 'L', { paint: wine, loft: ['light'] }],
        ['w48468279', 'R', { ...underRoof, paint: holly, walls: { right: narrow, rear: blank } }],
      ],
    },
    // The next return angles further south, with a narrower gap by the bend.
    {
      type: 'postWarSemi',
      ...lower,
      edge: 1,
      homes: [
        ['w48468268', 'R', { ...underRoof, paint: holly, walls: { right: flank, rear: blank } }],
        ['w48468269', 'L', { paint: slate, porch: 'hood', loft: ['light'] }],
        ['w48468270', 'L', { ...underRoof, paint: wine }],
        ['w48468272', 'R', { ...underRoof, paint: white, walls: { left: narrow, rear: blank } }],
      ],
    },
    {
      type: 'postWarSemi',
      ...lower,
      road: 'w3128391',
      edge: 3,
      homes: [
        ['w48468267', 'L', { ...underRoof, paint: slate, walls: { left: flank, rear: blank } }],
        ['w48468274', 'R', { paint: white, loft: ['light'], porch: 'hood' }],
        ['w48468273', 'R', { ...underRoof, paint: holly, paving: 'block' }],
      ],
    },
  ],
} satisfies StreetStudy
