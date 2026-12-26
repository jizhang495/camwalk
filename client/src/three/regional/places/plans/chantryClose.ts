import type { PlacePlan } from '../../places'

// The two footpaths are separate OSM ways. The private drive between
// Chesterton Hall Crescent and the garages has flush shoulders throughout.
const ways = ['w49304879']
export default { ways, unraised: ways } satisfies PlacePlan
