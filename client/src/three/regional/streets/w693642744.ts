import type { StreetStudy } from '../streetStudies'

// Patagonia Way, the three-storey side of the local centre court. The low
// EA 2022 composite range (3.7–4.6 m) predates the mapped three levels.
// The local centre report of 18 May 2016 and BDW1 update of 17 March 2021
// inform the brick palette, metalwork and roofline shared with w860344384.
// Bay spacing, stairs, balconies, colours and paved door margins estimated.
// https://democracy.cambridge.gov.uk/documents/s34066/DG1%20LC%20Final%20JDCC%20report%20May%202016.pdf
// https://www.cambridge.gov.uk/media/9161/north-west-and-west-community-forum-2021-03-17-darwin-green-update-1.pdf#page=12

export default {
  blocks: [
    [
      'w860344381',
      'cityFlats',
      {
        front: 0,
        floors: 3,
        eaves: 9.27,
        ground: 3.03,
        parapet: 0.51,
        wall: 'gault:#d2be9b',
        base: 'brick:#a07d64',
        panel: 'zinc:#67605a',
        rail: '#485455',
        slab: '#535854',
        frame: '#454b4e',
        bands: [[3.02, 0.15, 'gault:#b19679']],
        balcony: [1.29],
        head: 2.35,
        // December 2026 OSM projects w1124890816 and w1124890814
        // through the building at 36.4 and 55.2 m along edge 0. Keep
        // the service drives open all the way through to the court.
        widths: {
          0: [3.1, 3.1, 3.1, 3.1, 3.1, 3.1, 3.1, 3.1, 3.1, 3.1, 3.1, 4.6, 2.9, 2.9, 2.9, 2.9, 2.9, 4, 2.76],
        },
        sizes: { T: [3.64, 2.76, 0], F: [1.26, 2.14, 1], B: [2.05, 2.14, 3] },
        walls: {
          0: ['BwgFFBwBgwFFBwgFFBJ', 'FwDwwFFwDwFTFwDwFTw'],
          1: ['nWn', '.Wn'],
          2: ['wFwPwgwwFwFwgwwPFwgF', 'w.wLwwwwFwFw.wwPFwwF'],
          3: ['wJF', 'wFF'],
        },
      },
    ],
  ],
} satisfies StreetStudy
