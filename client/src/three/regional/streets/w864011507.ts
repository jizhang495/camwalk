import type { StreetStudy } from '../streetStudies'

// The light block paving along the taller houses meets reddish drives
// opposite. A dark grey interlocking course runs between the kerbs.
// https://www.onthemarket.com/details/19017133/
// https://www.onthemarket.com/details/16180651/
export default {
  surface: 'herringbone:#9a928a',
  walks: [
    [0, -1, 'herringbone:#b9ae96'],
    [0, 1, 'herringbone:#b57d67'],
  ],
} satisfies StreetStudy
