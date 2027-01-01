import type { StreetStudy } from '../streetStudies'

// Blacktop on the carriageway and both walks. The opposite footpath
// w87285855 stays mapped independently for walkers and cyclists.
// https://www.greatercambridgeplanning.org/media/sr4babev/fen-causeway.pdf#page=2
// https://www.geograph.org.uk/photo/3837622
export default {
  tarmac: true,
  surface: 'asphalt:#7f7d7a',
} satisfies StreetStudy
