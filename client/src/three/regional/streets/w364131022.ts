import type { StreetStudy } from '../streetStudies'

// The parking court and turning apron are continuous weathered blocks.
// Allow the adjoining bend and its short red crossing to retain their
// own surface. The distant approach to this arm is an estimate.
// https://www.rightmove.co.uk/house-prices/details/62ce3b84-9c2d-49a2-b62c-0cc1407e287d
// https://www.rightmove.co.uk/house-prices/details/c7111775-cbcf-4cdb-8de6-00b7ea1fd033
export default { surface: 'herringbone:#b29886' } satisfies StreetStudy
