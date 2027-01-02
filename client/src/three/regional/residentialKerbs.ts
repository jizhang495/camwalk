// Estimates from the gaps between the buildings and streets in the 16 December
// 2026 map. At each vertex give the offset of the left and right kerb in
// metres, positive to the right in stored order. A third value widens the
// right walk behind the kerb. [0, 0] starts a taper at that vertex. An
// omitted vertex leaves the normal short approach to the following junction.
type Offsets = [left: number, right: number, rightExtra?: number]
export type KerbFit = {
  kerbs: (Offsets | undefined)[]
  /** Metres to return to the normal line after the last fitted vertex. */
  fade?: number
  /** Extra bends between two fitted vertices, measured along each original segment. */
  bends?: Record<number, [metres: number, ...offsets: Offsets][]>
}

// Carriageway fits where a place draws its own flush footways. These
// have no raised pavement profile or walking lift.
export const flushKerbs: Record<string, KerbFit | undefined> = {
  // Huntingdon Road, the south-west kerb beyond Eddington Avenue. The
  // 11 December 2019 survey (EA TL4060) puts it 7.2 m off the axis at
  // the end of w1032682140, returning to 4 m in the next 21 m.
  w1032682138: { kerbs: [[0, 3.2]], fade: 21 },
}

export const residentialKerbs: Record<string, KerbFit | undefined> = {
  // Chesterton High Street, Nos. 194–220. The EA TL4555 and TL4560
  // crossfalls bottom out about 6 m south of the mapped axis. The
  // photographs at 204 and 212 show a parking lane against that kerb.
  // Return to the existing line before the Water Lane stop.
  w42222556: {
    kerbs: [undefined, undefined, [0, 0], [-3.38, 0], [-3.55, 0]],
    fade: 12.6,
    bends: {
      3: [
        [18.2, -3.36, 0],
        [34.6, -3.22, 0],
        [42, -3.49, 0],
      ],
    },
  },
  // At Benson Place the mapped centre line passes 2.28 m from the
  // corner of w166456176. The footway follows the flats round the
  // turn into Westfield Lane. Both roads share the same mitre there.
  w4076095: {
    kerbs: [
      [0, 0],
      [1.55, 0.05],
      [1.94, 0.04],
    ],
  },

  // Westfield Lane from Benson Place. The chapel corner is just 2.50 m
  // from the mapped line, and the shed opposite the steps is 3.59 m
  // from it. Retain the footway visible in Geograph 836621. Continue
  // past the fronts of w166456169 and w161768100 (2.65 and 2.50 m).
  // The next pinch is between w161764281 and w161768124 (2.25 and
  // 3.57 m). Keep a metre each side. Carry the last offset round the
  // 2.38 m turn at St Stephen's Place to keep the inside paving
  // from folding across itself. Widen on the final approach.
  w108508527: {
    kerbs: [
      [1.94, 0.04],
      [1.21, -0.42],
      [1.73, 0.16],
      [0.56, 0],
      [1.12, -0.46],
      [0.64, 0],
      [1.16, 0],
      [1.16, 0],
    ],
    bends: {
      0: [
        [7.9, 1.75, 0.1],
        [15.8, 1.75, 0.1],
        [23.5, 1.49, 0.24],
        [28.5, 1.41, 0.09],
      ],
      1: [
        [10.7, 1.21, -0.42],
        [16.45, 1.61, 0.15],
        [33.5, 1.65, 0.16],
      ],
      2: [
        [5.1, 1.73, 0.23],
        [18.5, 1.4, 0.18],
        [35.7, 0.73, 0.08],
      ],
      3: [
        [6.3, 0.56, 0],
        [17.85, 0.93, -0.35],
        [28.9, 1.02, -0.45],
      ],
      4: [
        [5, 1.74, -0.42],
        [18.5, 1.33, -0.36],
        [29.4, 0.44, -0.15],
      ],
      5: [
        [8, 0.82, 0],
        [21.5, 0.89, 0],
        [30.6, 1.17, 0],
        [39.6, 1.16, 0],
      ],
    },
  },

  // At Tabrum Close the lane runs about 3.7 m from the western front
  // walls. The lamp posts and the brick screen put both kerbs west of
  // the mapped centre line. Keep the old turn into the short spur.
  // https://housingcare.org/downloads/facilities/photos/7790.jpg
  w4159710: {
    kerbs: [undefined, undefined, undefined, [0, 0], [-2.06, -1.95]],
    bends: { 3: [[5.85, -2.06, -1.95]] },
  },

  // Merton Street runs west. The surveyed fronts are only 1.88 m from
  // the mapped line on the south, 5.7 m on the north. Keep both footways
  // and a 4.82 m carriageway between them. Ease the kerbs by West View.
  w3997874: {
    kerbs: [
      [0, 0],
      [2.21, 0.44, -0.54],
      [0, 0],
    ],
    bends: {
      0: [
        [6.5, 1.97, 1.17, -0.06],
        [14, 2.27, 1.19, -0.07],
        [40, 2.27, 1.19, -0.07],
        [49, 2.27, 1.19, -0.51],
        [86, 2.27, 1.19, -0.51],
        [96, 2.21, 0.44, -0.54],
      ],
    },
  },

  // Mill Way, Grantchester. Keep the first ten metres at the width of
  // the bridge ramp. The near corner of garage w201277396 is only 3.25 m
  // from the mapped line. Leave just over a metre for the pavement there,
  // then widen again past the far corner. See streets/w4159692.
  w4159692: {
    kerbs: [
      [0, 0],
      [0.42, -0.7, -0.8],
      [0.36, -0.5, -0.74],
      [0, 0],
    ],
    bends: { 0: [[10, 0, 0]] },
  },

  // Shelly Row, at the bank and rail of w1587154165. Leave 2.75–2.93 m
  // in front of the cottages, then return before the bend at Nos 8–10.
  w141699666: {
    kerbs: [undefined, [0, 0], [1.88, 0], [0, 0]],
    bends: {
      1: [
        [8.8, 0, 0],
        [16.05, 1.88, 0],
      ],
      2: [[23.05, 0.48, 0]],
    },
  },

  // Fitzwilliam Street runs west. Follow the north fronts of No 25 and
  // the pharmacy, leaving about 1.4 m to the walls at their two corners.
  // The dropped return to Trumpington Street is in fitzStreetCorner.ts.
  w3993097: {
    kerbs: [
      [0, 0],
      [0, -2.02],
    ],
    bends: {
      0: [
        [107.8, 0, 0],
        [115.22, 0, -0.56],
        [120.66, 0, -1.2],
      ],
    },
  },

  // Brooklands Avenue widens into the two arms of the junction. Follow
  // the mapped bends of w87281292 about a metre from the shared path's
  // axis on its road side (Roy Hughes, Geograph 7179848, 21 May 2022).
  w3997799: {
    kerbs: [undefined, [1.46, 0], [0.54, 0], [-2.28, 0]],
    bends: {
      1: [[3.39, 1.52, 0]],
      2: [[4.45, 0.52, 0]],
    },
  },
  w434890578: {
    kerbs: [
      [-2.28, 0],
      [-1.62, 0],
    ],
    bends: { 0: [[7.72, -1.35, 0]] },
    fade: 13,
  },

  // Gonville Place. The lowered kerb n9812656938 lies 4.90 m from the
  // axis, 27.4 m past Queen Anne Terrace. Carry the back just over the
  // parallel footway ribbons up to the fork for Mill Road. See streets/w52614856.
  w52614856: {
    kerbs: [undefined, undefined, undefined, undefined, [0, 0], [0, 1.25, 1.3], [0, 0]],
    bends: {
      4: [
        [2.6, 0, 0.75, 0.84],
        [27.4, 0, 0.9, 0.95],
        [37.8, 0, 1, 0.94],
      ],
      5: [
        [22.5, 0, 1.8, 1.99],
        [36, 0, 0],
      ],
    },
  },

  // Saxon Street runs east. The former Cross Keys (w159705519) stands on
  // the setts. The south walk follows the stepped fronts of w159705520,
  // w159707507 and w159707524, then the return of w172029700 at Panton.
  // See streets/w4040788 for the photographs and estimated width.
  w4040788: {
    kerbs: [
      [-0.55, -1.3],
      [-1.05, -1.45],
    ],
    bends: {
      0: [
        [6, -0.2, -2.03],
        [8.9, 0.22, -2.03],
        [17.7, -0.01, -2.01],
        [25.1, -0.17, -2.71],
        [56.2, -0.39, -2.85],
        [68.8, -0.52, -2.89],
        [69.6, -0.52, -2.66],
        [95.6, -0.68, -2.78],
        [98.9, -0.7, -1.6],
        [116.3, -0.8, -2.72],
      ],
    },
  },
  // Fisher Street from Carlyle Road to Victoria Road. The rear corner of
  // the New Chesterton Institute (w136615541) meets the mapped axis 25.8 m
  // past Searle Street. Fit both walks between the houses and the club.
  // The two roads share kerb positions of −4.25 m and +0.65 m at Searle.
  // See the survey and estimated pavement widths in streets/w3994569.
  w3994569: {
    kerbs: [
      [0, 0],
      [-1.6, -2],
    ],
    bends: {
      0: [
        [11.8, -1.14, -1.14],
        [17.2, -1.6, -1.6],
        [21.6, -2.28, -2.28],
        [28.9, -2.2, -2.2],
      ],
    },
  },
  w45075888: {
    kerbs: [
      [-1.8, -1.8],
      [0, 0],
    ],
    bends: {
      0: [
        [4.4, -2.1, -2.35],
        [13.8, -0.63, -1.1],
        [19.3, -0.75, -1.92],
        [25.8, -1.85, -3.66],
        [34, -0.5, -1.4],
        [42, 0, 0],
        [47, 0, 0],
        [55.4, -0.58, -1.15],
        [70, -0.65, -1],
      ],
    },
  },

  // Lower Searle Street. Follow the six stepped-back gault fronts from
  // w158220591 to w175576353. Keep the southern boundary walls in place.
  w45075887: {
    kerbs: [
      [0, 0],
      [0.9, 0],
      [0.9, 0],
    ],
    bends: {
      0: [
        [151, 0, 0],
        [156, 0.5, 0],
        [161, 0.72, 0],
        [172, 0.9, 0],
      ],
    },
  },

  // York Street at St Matthew's Piece and Sleaford Street at Vera's Way. The Beehive
  // transport assessment (Waterman, August 2024, §3.5) gives both walks as about 1.5 m.
  // https://www.greatercambridgeplanning.org/media/gjjddyy2/cd247a-appendix-131a-transport-assessment-part-1.pdf#page=21
  // Estimate short curves either side of the mapped bends. Move both edges together
  // to retain the road and pavement widths. Finish short of the drive on York Street.
  w3987016: {
    kerbs: [undefined, undefined, undefined, undefined, undefined, [0, 0], [0.17, 0.17], [0, 0]],
    bends: {
      5: [
        [13.31, 0, 0],
        [14.81, 0.04, 0.04],
      ],
      6: [
        [1.5, 0.04, 0.04],
        [3, 0, 0],
      ],
    },
  },
  w3128391: {
    kerbs: [undefined, undefined, undefined, undefined, undefined, [0, 0], [0.28, 0.28], [0, 0]],
    bends: {
      5: [
        [5.96, 0, 0],
        [7.71, 0.07, 0.07],
      ],
      6: [
        [1.75, 0.07, 0.07],
        [3.5, 0, 0],
      ],
    },
  },
  // Sidgwick Avenue before Newnham College. The mapped line runs close to the south side, only
  // 2.8 m from the Buttery. Bring that kerb in for the pavement and the planes, as in
  // https://www.geograph.org.uk/photo/5525372 (2017), with 4.6 m or more of road left.
  w3997769: {
    kerbs: [undefined, [0, 0], [0, -1.2], [0, -1.2], [0, 0]],
    bends: {
      1: [[10, 0, -1.2]],
      2: [
        [6, 0, -1.2],
        [14, -0.3, -1.6],
        [45, -0.3, -1.6],
        [55, 0, -1.2],
      ],
      3: [[30, 0, -1.2]],
    },
  },

  // Mawson Road. Ease past the east bays and the corner of w134835376.
  // Follow the west fronts and projecting bays north to the dropped
  // junction at Mill Street, with both 1.2 m walks at their full width.
  w143954794: {
    kerbs: [undefined, undefined, undefined, undefined, [0, 0], [0, -0.8], [0.33, 0], [0.57, 0], [1.58, 0]],
    bends: {
      4: [
        [8, 0, 0],
        [13.15, 0, -0.34],
        [21, 0, -0.08],
        [36, 0, -0.14],
        [42, 0, 0],
        [46, 0, 0],
      ],
      5: [
        [4.2, 0, 0],
        [8, 0, 0],
      ],
      7: [
        [1.35, 1.26, 0],
        [11, 1.29, 0],
        [17.4, 1.41, -0.83],
        [23, 1.52, -0.25],
        [26.4, 1.53, 0.16],
        [36.5, 1.08, 0.19],
        [41.5, 0.92, 0.265],
        [55, 0.8, 0.265],
        [58.5, 0.54, 0.265],
        [67.3, 1.15, 0.265],
        [71, 1.33, 0.265],
        [81, 1.42, 0.265],
        [85, 1.54, 0.265],
        [94, 1.61, 0.13],
      ],
    },
  },

  // French's Road. The front of the pub w136651678 is only 2.11 m
  // from the road axis. Keep the west kerb beside the parallel path
  // w92226209 and ease the east one back past w167062617 to nos 12–26.
  w4076027: {
    kerbs: [
      [0, 0],
      [0, -2.26],
      [0, 0],
    ],
    bends: {
      1: [
        [3, 0, -2.26],
        [11.8, 0, -2.18],
        [21.5, 0, -1.49],
        [32, 0, -0.6],
        [40, 0, -0.6],
        [45.9, 0, -0.59],
        [50, 0, 0],
      ],
    },
  },

  // Brookside. Follow the flights below No. 6 (w159706922) and the
  // Pemberton Terrace corner (w532902196). Keep the west kerb, the
  // brook crossing and the full width beside both junctions.
  w148699120: {
    kerbs: [
      [0, 0],
      [0, 0],
      [0, 0],
    ],
    bends: {
      0: [
        [79.5, 0, 0],
        [88.9, 0, -0.87],
        [93.65, 0, -0.87],
        [98.5, 0, 0],
      ],
      1: [
        [93.1, 0, 0],
        [97.9, 0, -0.22],
        [101.6, 0, -0.22],
        [106.6, 0, 0],
      ],
    },
  },

  // Panton Street, east side. The raised doors of w172026890 leave
  // as little as 0.6 m between the kerb and the bottom tread. Bring
  // the flags in past the row and return before either junction.
  w4040782: {
    kerbs: [
      [0, 0],
      [0, 0],
    ],
    bends: {
      0: [
        [60.7, 0, 0],
        [64, 0, -0.81],
        [88.9, 0, -0.81],
      ],
    },
  },

  // The garden wall at 124 Tenison Road (w134700793) crosses the west
  // walk opposite the steps at 93 and 95. Follow the visible return
  // below the gables and meet w1426085810 on the original mitre.
  w43666139: {
    kerbs: [
      [0, 0],
      [0, 0],
    ],
    bends: {
      0: [
        [6.5, 0, -1.05],
        [7.05, 0, -1.05],
        [12.6, 0, 0],
      ],
    },
  },

  // Panton Street runs north here. Fit the east side at Coronation Street,
  // then pass the west gable of the Stephen Perse school (w172029694).
  // At Pemberton Terrace the mapped width changes by 0.4 m. Allow 0.2 m
  // on each side to carry the same kerb line across the dropped junction.
  // See Geograph 6606649 (17 September 2020) and 1581851 (19 February 2009).
  w148699122: {
    kerbs: [
      [0, 0],
      [0, -0.91],
    ],
    bends: {
      0: [
        [32, 0, 0],
        [40.1, 0, -1.43],
        [49.15, 0, -1.49],
      ],
    },
  },
  w172834343: {
    kerbs: [
      [0, -0.91],
      [-0.07, -2.47],
    ],
    bends: {
      0: [
        [5.2, 0, -0.08],
        [10.3, 0, -0.08],
        [18.1, 0, -0.18],
        [34.75, 0, -0.18],
        [40.5, 0, -0.1],
        [44.3, 0, -0.75],
        [51.4, -0.07, -1.92],
      ],
    },
  },
  w51824373: {
    kerbs: [
      [-0.27, -2.27],
      [0, 0],
    ],
    bends: {
      0: [
        [1.32, -0.21, -2.34],
        [2.79, 0, -2.18],
        [5, 0, -1.84],
        [14.83, 0, -1.72],
      ],
    },
  },

  // One-way Union Road. Fit the south walk to the old school walls and
  // the setback of w172029686. Swing south past the Crystallographic
  // Data Centre (w127718948), then follow the narrow fronts between
  // Wanstead House and w169704334. See the street study for widths.
  w4040778: {
    kerbs: [
      [-0.29, 0.29],
      [-0.29, -1.25],
      [0.09, 0.09],
      [0, 0],
      [2.13, 0.58],
      [2.4, 0.34],
      [0.14, 0.25],
      [0.56, -0.89],
      [0, 0],
    ],
    bends: {
      0: [
        [2.45, -0.29, -0.77],
        [17.15, -0.29, -0.85],
        [30.1, 0.18, -1.02],
        [38.1, 0.34, -1.12],
      ],
      1: [
        [19.6, -0.21, -1.25],
        [29.75, -0.07, -1.15],
        [36.5, 0.05, -0.03],
      ],
      2: [
        [16.25, 0.76, 0],
        [23.25, 0, 0],
      ],
      4: [
        [2.1, 2.1, 0.72],
        [33.3, 2.39, 0.65],
        [35.3, 2.39, 0.56],
      ],
      5: [
        [11, 0.05, 0.32],
        [20, 0.1, 0.32],
        [39, 0, 0.28],
        [46, 0, 0.12],
        [51, 0.1, -0.35],
      ],
      6: [[2.68, 0.37, -0.86]],
      7: [
        [10, 0.65, -0.76],
        [14.3, 0.73, -0.87],
        [27.6, 0.88, -0.82],
        [32.4, 1.99, -0.72],
        [36.25, 2, -0.9],
        [45.95, 2.16, -0.62],
        [49.45, 1.67, -0.59],
        [50.7, 1.43, -0.54],
      ],
    },
  },

  // Clifton Road. The west wall of the Clifton Court workshop w135859537
  // is 3.76–3.79 m from the centre. Fit the east kerb past the wall while
  // keeping the opposite footway and the junctions in their original line.
  w23911335: {
    kerbs: [
      [0, 0],
      [0, 0],
    ],
    bends: {
      0: [
        [10, 0, 0],
        [21, 0, -0.65],
        [41, 0, -0.62],
        [52, 0, 0],
      ],
    },
  },

  // Wellbrook Way, east loop. The EA 1 m roof returns are displaced east
  // of the map, so estimate these bends from the mapped corners instead.
  // Clear w486142384 and w486142395, the gravel path and the small tree.
  w4076052: {
    kerbs: [
      [0, 0],
      [0, 0],
      [-0.4, -0.5],
      [-1.1, -1.6],
      [-1.8, -2.8],
      [-1.3, -1.95],
      [0.1, -0.6],
      [1.2, 0.1],
      [1.1, 0],
      [-0.05, 0],
      [0.45, 0],
      [1.1, 0],
      [-0.1, 0],
      [0, 0],
      [0, 0],
    ],
  },
  // Continue the clear walk past both fronts at the end of w4076053.
  // Keep one joint at w925188066 and return to the apron at the first bend.
  w1369947972: {
    kerbs: [
      [0.42, 0],
      [0.39, 0],
    ],
  },
  w679235532: {
    kerbs: [
      [0.39, 0],
      [0, 0],
    ],
  },

  // Comar Mews. The flank of w172265147 stands 2.73 m from the
  // street line. Keep the parallel gravel lane w23721098 clear, ease
  // the inside kerb round the house and meet the three steps opposite.
  w486177983: {
    kerbs: [
      [1.75, -0.85],
      [1.6, -0.7],
      [0, -0.5],
    ],
    bends: { 0: [[20.85, 2.1, -0.72]] },
  },

  // Camside. Both fronts are about 1.1 m inside the city edge, but
  // the axis lies outside. Ease out past w135697402, keep the left
  // kerb at the w4008127 turning and return after w1038236612
  // before the first lamp. Keep the Church Street junction unchanged.
  w4008131: {
    kerbs: [
      [0, 0],
      [0, -1.2],
      [0, 0],
    ],
    bends: {
      0: [
        [5.8, 0, 0],
        [15.69, -1.2, -2.38],
        [25.84, 0, -1.65],
      ],
      1: [
        [1.25, 0, -1.19],
        [7.09, 0, -1.32],
        [14, 0, 0],
      ],
    },
  },

  // Lawrence Weaver Road. Allow 1.4 m each side for the red cycle lanes.
  // Keep the mitre at the NIAB entrance, taper into the divided approach
  // at the south end and finish at the flush crossing on Galton Road.
  w155192041: {
    kerbs: [
      [-1.4, 1.4],
      [0, 0],
    ],
    bends: { 0: [[51, -1.4, 1.4]] },
  },
  w656658121: {
    kerbs: [
      [-1.4, 1.4],
      [-1.4, 1.4],
      [-1.4, 1.4],
      [-1.4, 1.4],
      [-1.4, 1.4],
      [-1.4, 1.4],
    ],
  },
  w999743746: {
    kerbs: [
      [-1.4, 1.4],
      [0, 0],
    ],
    bends: { 0: [[16, -1.4, 1.4]] },
  },

  // Bend Ayrton Avenue around the enclosure w1463190785, leaving room
  // for the five gates on the opposite side. Shift the rear lane past
  // the ends of w1463172898 and w1463172892.
  w906215734: {
    kerbs: [
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      [0, 0],
      [0.78, 0],
      [1.17, 0],
      [-1.38, -2.03],
      [-1.98, -4.16],
      [0, 0],
    ],
  },
  w1463190763: {
    kerbs: [undefined, [0, 0], [1.4, 0.6], [1.49, 0.6], [1.7, 1], [2.86, 1.6]],
  },

  // Erasmus Close. Move the single lane east at the bungalow w136867980.
  // The taper at the start also supplies the mouth of the service spur
  // w136869008. Keep the two footways between w136867985 and w430114048.
  w136869005: {
    kerbs: [
      [4.4, 1.8],
      [0.73, -0.95],
    ],
  },

  // Marshall Road. The gable of w172152135 is just 1.59 m from the
  // mapped axis. Keep the 5.8 m width and both pavements. Start after
  // the Hills Road crossing and return before the hedge at w172167281.
  w4235902: {
    kerbs: [
      [0, 0],
      [0, 0],
    ],
    bends: {
      0: [
        [11, 0, 0],
        [23, 2.89, 2.89],
        [42, 2.89, 2.89],
        [66, 0, 0],
      ],
    },
  },

  // Kingfisher Way. The 273 m straight runs in from beyond this study.
  // Only narrow the east side in e5s11, from the hut at w1029413180
  // past the terrace w161800982 and the corner house w161800991.
  w161848544: {
    kerbs: [
      [0, 0],
      [0, -2.3],
    ],
    bends: {
      0: [
        [181.6, 0, 0],
        [186, 0, -1.45],
      ],
    },
    fade: 16,
  },
  // Other arm of Longworth Avenue. Preserve the verge by the green and
  // make room on the left for the four doors w803111682 to w131412546.
  w1442546021: { kerbs: [undefined, [0, 0], [1.1, 0]] },

  // The Wellbrook Way link passes between w925188066 and w486142318.
  // Give both sets of flags room as the lane narrows from 5.4 to 4.6 m.
  w4076053: {
    kerbs: [
      [-0.15, -0.65],
      [2.42, 1.12],
    ],
  },

  // Randal Way spur. Start west of the w10n18 boundary to clear both
  // gables, w693642727 and w693642726. Leave the cycle link w885580562
  // inside the dropped end. Hold the line at the drive through w860344379
  // before easing round its corner opposite cycleway w777140726.
  w656658119: {
    kerbs: [
      [-1.6, -2.46],
      [-1.5, -1.5],
    ],
    bends: {
      0: [
        [11, -1.6, -1.6],
        [29.4, -1.57, -1.57],
        [39, -1.89, -1.89],
      ],
    },
  },

  // Lynfield Lane. Between w135695839 and w135695831 the garage walls
  // are only 5.5 m apart. Allow one car through at the narrowest point.
  // On the second arm open out past w135695845 and w135695824.
  w135673346: {
    kerbs: [
      [-0.41, -3.37],
      [-0.22, -2.91],
      [0.96, -1.27],
    ],
  },
  w135673339: {
    kerbs: [
      [1.7, -0.72],
      [0, 0],
    ],
    bends: {
      0: [
        [20, 1.4, -0.76],
        [26, 0, -0.8],
        [29.15, 0, -0.83],
        [32.25, 0, 0],
      ],
    },
  },

  // Clear the corner of w135685361 at Ransome Close and follow the bend
  // by w131311016 at New Court, keeping its tagged 5 m width.
  w65696397: {
    kerbs: [
      [0, 0],
      [2.75, 1.23],
      [0, 0],
    ],
    bends: { 1: [[24, 0, 0]] },
  },
  w4008106: {
    kerbs: [undefined, undefined, undefined, [0, 0], [0, 0]],
    bends: {
      3: [
        [7.3, -1.2, -1.2],
        [17, 0, 0],
      ],
    },
  },

  // Lady Jane Court. Clear the opposing garage row w172294564 and the
  // entrance steps of w177325027. At Magnolia Close give way to the
  // corner of w172265165 without reaching the hedge at w176973573.
  w4235906: {
    kerbs: [
      [0, 0],
      [0.56, -1.75],
      [0, -0.95],
    ],
    bends: { 0: [[6, 0, 0]] },
  },
  w4235903: {
    kerbs: [
      [0, 0],
      [2.2, -0.08],
      [1.12, 0],
      [0, 0],
    ],
  },

  // Ravensworth Gardens. Keep the long terrace at its original width
  // to the last 4.6 m. Thread the two turns between w134670096 and the
  // pair w134670101 and w134670102. Leave room beside w134668655 to the west.
  w4235438: { kerbs: [undefined, [-1, -3.58], [1.36, -1.35], [2.74, 0.14], [0, 0]] },
  w4235439: {
    kerbs: [
      [0, -1.32],
      [0, -1.05],
      [0, -1.1],
    ],
  },

  // Burlton Road. The doors of w1460179581 and its neighbours are as
  // close as 2.84 m. Keep the left kerb and the four garage fronts fixed.
  // Open the lane back out on the approach to Yeoman Drive.
  w155192006: {
    kerbs: [
      [0, -1.6],
      [0, -1.6],
    ],
  },

  // Gildenhowe. Leave the full 1.48 m of flags at the chamfered corner
  // of w993665363, returning to the line of the drives opposite.
  w585442405: {
    kerbs: [
      [2.05, 0.68],
      [0.88, 0],
    ],
  },

  // Wentworth Road. Ease the left kerb past w1419723490 and w162304969.
  // Leave the path of w161719133 opposite in place, then bring the right
  // pavement in to clear the long flank of w1549994556.
  w4076082: {
    kerbs: [
      [0, 0],
      [1.88, 0],
      [1.2, 0],
      [0, 0],
    ],
    bends: {
      2: [
        [14, 0.88, 0],
        [27, 0.58, -0.78],
        [42.5, 0.23, -1],
      ],
    },
  },

  // Marion Close. The flank of w1421973108 stands on the right and
  // w162141746 on the left farther along. Let the carriageway cross
  // between them, keeping both 1.48 m pavements.
  w4076080: {
    kerbs: [
      [0, 0],
      [-0.15, -1.9],
      [2.25, 0.4],
    ],
  },

  // Halifax Road. Keep the tarmac clear of the bay of w158280924 and
  // the opposite end wall of w158286345, returning to the existing edges
  // before the long row. Ease the inside kerb around the two short turns
  // to keep the outer course from folding over itself beside w161764283.
  w4076089: {
    kerbs: [
      [2.7, -1.83],
      [0, 0],
      [1.4, 0],
      [1.4, 0],
    ],
    bends: { 0: [[82, 0, 0]] },
  },
  w1424631447: {
    kerbs: [
      [1.4, 0],
      [2.02, -0.65],
      [1.37, -1.22],
    ],
  },

  // St Stephen’s Place. Carry the right pavement past the gables of
  // w190736503 and w190736501, sharing both kerbs at the split.
  w4076100: {
    kerbs: [
      [-0.75, -1.68],
      [-0.75, -1.8],
    ],
  },
  w953822581: {
    kerbs: [
      [-0.75, -1.8],
      [0, 0],
    ],
  },

  // Jenyns Drive. The last 20 m run 1.6 m from w1564422415, with the parallel
  // footpath w1434317724 5.54 m to the left. Start the taper at the bend 7.4 m
  // before the junction to keep both 1.8 m pavements clear of the doors.
  w1493422832: {
    kerbs: [undefined, undefined, undefined, undefined, [0, 0], [-1.7, -3.05], [-1.7, -3.05]],
  },

  // Elsworth Place runs 1.9 m from the gable of w172139895 and 7.6 m
  // from w174448439 opposite. Fit both 1.48 m footways between those
  // walls. Return to the mapped line before the first garage apron.
  w4196839: {
    kerbs: [
      [0, 0],
      [-1.8, -2.35],
      [-1.8, -2.62],
      [0, 0],
    ],
  },

  // Longworth Avenue. Keep the head of the lane at the footpath
  // w4008070. Ease both kerbs across before the first garage, 2.73 m
  // off the mapped line, and follow all eight fronts to w4008116.
  w1576149901: {
    kerbs: [
      [0, 0],
      [-0.4, -1.25],
    ],
    bends: {
      0: [
        [4.9, -1.04, -1.74],
        [7.6, -1.28, -2.13],
      ],
    },
  },

  // Grebe Court. The single right pavement passes w137335457. Both walks
  // continue on the other arm, where the bend must clear w137335467.
  w24746129: {
    kerbs: [
      [0, -2.1],
      [0, 0],
    ],
  },
  w24768267: {
    kerbs: [
      [0, 0],
      [2.95, 1.3],
      [1.45, 0],
    ],
  },

  // Gisborne Road. The corner houses w172791766 and w172788328 are 1.56 and
  // 1.52 m from the line. The survey of 2019 has them 3.5 m further back than the
  // map. Bring the kerb on their side in and leave a pavement of at least 0.8 m.
  w4196884: {
    kerbs: [
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
    ],
    bends: {
      0: [
        [27, 0, 0],
        [35.1, 0, -2.24],
        [36, 0, -2.24],
        [43.5, 0, 0],
      ],
      2: [
        [12.3, 0, 0],
        [20.5, 0, -2.28],
        [24.3, 0, -1.95],
        [32, 0, 0],
      ],
    },
  },

  // Argyle Street, the short arm behind Mill Road. The fronts from w1446979019 to
  // w133169128 are 3.8–4.2 m from the line and their bays stand out 0.6 m. The row
  // opposite has 5.5 m. Bring the kerb on the north side in past the bays.
  w44142063: {
    kerbs: [
      [0, 0],
      [0.9, 0],
      [0, 0],
    ],
    bends: {
      0: [
        [33, 0, 0],
        [38, 0.9, 0],
      ],
    },
  },

  // Mill Road at Romsey Mill Centre. The corners of w132852503 are 3.6 and 3.1 m
  // from the line, and the lawn of the Labour Club opposite has room. Move the whole
  // road south past them.
  w143755556: {
    kerbs: [...Array<undefined>(12).fill(undefined), [0, 0], [0.9, 0.9], [0, 0]],
    bends: {
      12: [
        [8, 0, 0],
        [18, 0.75, 0.75],
      ],
      13: [[16, 0, 0]],
    },
  },

  // Angus Close. The gables of w134667519 and w134667524 are 2.34 m left
  // and 5.1 m right of the line. Fit a 4.6 m carriageway between two 1.05 m
  // footways, then ease out past the parking on the left. See streets/w4235444.
  w4235444: {
    kerbs: [
      [0, 0],
      [1.85, 0.55],
      [0, 0],
    ],
    bends: {
      0: [[9, 1.85, 0.55]],
      1: [[4.2, 1.85, 0.55]],
    },
  },
}
