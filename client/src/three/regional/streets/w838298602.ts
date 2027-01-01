import type { StreetStudy } from '../streetStudies'

// The tight bend at the garage doors and the side drives outside 7
// and 9 share dark block paving. Keep the grass at the bend only.
// Mr Ignavy, 7 October 2023, https://www.geograph.org.uk/photo/7675774
export default {
  surface: 'herringbone:#858282',
  walks: [
    [1, -1, 'flags:#c7c4b8'],
    [1, 1, 'flags:#c7c4b8'],
    [2, -1, 'flags:#c9c8bf'],
    [2, 1, 'grass:#78854b'],
    [3, 1, 'flags:#c8c4bb'],
  ],
} satisfies StreetStudy
