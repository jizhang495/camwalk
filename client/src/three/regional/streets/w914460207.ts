import type { WallPlan } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Coldhams Lane around Brampton Road. The 2017 report on the corner records a
// two-storey semi with a side entrance to the garden and garage access behind.
// https://democracy.cambridge.gov.uk/documents/s40317/171249FUL%20-%20Report.pdf#page=1
// Bay fronts and deep drives elsewhere on the lane, e.g. https://www.onthemarket.com/details/17448673/
// Follow OSM party walls and the EA 1 m roof returns. Where a return is missing
// or high, follow its neighbour. Front details, exact era, garden layouts and
// the subdivision of the long single terrace outline are estimates.

const redBrick = 'brick:#975f4c'
const buffBrick = 'gault:#bda476'
const cream = 'render:#e8ddc2'
const warmWhite = 'render:#eeeade'
const soot = '#373a38'

const landing: WallPlan = { lower: [[0.68, 0.76, 1]], upper: [[0.52, 0.86, 1]] }
const endWindows: WallPlan = {
  lower: [[0.34, 1.22, 2]],
  upper: [
    [0.28, 0.84, 1],
    [0.67, 0.96, 2],
  ],
}
const rearWindows: WallPlan = {
  door: 0.29,
  lower: [[0.7, 1.85, 3]],
  upper: [
    [0.26, 1.22, 2],
    [0.7, 1.8, 3],
  ],
}

export default {
  homes: [
    // Set well back at the Cromwell Road junction. Keep the return open by the lane.
    {
      type: 'baySemi',
      edge: 1,
      depth: 8.7,
      eaves: 6.3,
      ridge: 8.2,
      upper: 'dash:#c6b79b',
      bay: { wide: 2.55, apron: cream },
      cover: 'plain:#6d5042',
      gutter: soot,
      stackHigh: 0.93,
      homes: [
        [
          'w133371769',
          'R',
          {
            paint: '#304556',
            drive: 'front',
            paving: 'gravel',
            garden: 'open',
            screen: false,
            walls: { right: endWindows, rear: rearWindows },
          },
        ],
        [
          'w430376272',
          'L',
          { paint: '#703631', garden: 'privet', drive: 'side', doorStyle: 'stained', paving: 'block' },
        ],
      ],
    },
    // Narrower forecourts below the change in alignment.
    {
      type: 'baySemi',
      edge: 1,
      depth: 8.5,
      eaves: 6.35,
      ridge: 8.2,
      upper: 'dash:#c1af94',
      bay: { wide: 2.52, apron: cream },
      cover: 'plain:#624b40',
      gardenWall: redBrick,
      pipe: soot,
      homes: [
        [
          'w133371753',
          'R',
          { paint: '#354937', garden: 'wall', drive: 'side', paving: 'concrete', walls: { right: landing } },
        ],
        [
          'w430376277',
          'L',
          {
            paint: '#465566',
            drive: 'front',
            paving: 'block',
            garden: 'open',
            glazing: 'plain',
            frame: '#efede5',
            loft: ['light'],
          },
        ],
      ],
    },
    // A shared hip over two shorter plans. Small tiled hoods over the doors.
    {
      type: 'tiledSemi',
      edge: 1,
      depth: 8,
      eaves: 6.25,
      ridge: 8.15,
      wall: 'brick:#935e4a',
      sides: buffBrick,
      bay: { wide: 2.48, apron: 'tile:#884b36' },
      cover: 'plain:#735043',
      gutter: soot,
      homes: [
        [
          'w133371757',
          'R',
          { paint: '#663a34', garden: 'hedge', drive: 'side', paving: 'gravel', doorStyle: 'fan' },
        ],
        [
          'w430376286',
          'L',
          {
            paint: '#324c54',
            drive: 'front',
            paving: 'flags',
            garden: 'wall',
            gardenWall: redBrick,
            walls: { left: landing, rear: rearWindows },
          },
        ],
      ],
    },
    // The ridge holds as the eaves drop. Arches and roughcast above red brick.
    {
      type: 'baySemi',
      edge: 1,
      depth: 8,
      eaves: 5.9,
      ridge: 8.05,
      wall: redBrick,
      upper: 'dash:#cdbf9e',
      sides: buffBrick,
      bay: { apron: 'render:#ebe3d1' },
      stackWall: redBrick,
      cover: 'plain:#614d43',
      homes: [
        [
          'w133371752',
          'R',
          {
            paint: '#614435',
            drive: 'front',
            paving: 'block',
            garden: 'open',
            frame: '#e1dbcc',
            loft: ['lights'],
          },
        ],
        [
          'w430376292',
          'L',
          {
            paint: '#253f49',
            garden: 'privet',
            drive: 'side',
            paving: 'concrete',
            doorStyle: 'stained',
            walls: { rear: rearWindows },
          },
        ],
      ],
    },
    // Steeper slopes on this pair and the next. Keep the shared stacks at the ridge.
    {
      type: 'gabletSemi',
      edge: 1,
      depth: 8.2,
      eaves: 5.55,
      ridge: 8,
      wall: redBrick,
      upper: 'render:#e5dec6',
      cover: 'plain:#735043',
      bay: { wide: 2.45, out: 0.58 },
      stackWall: redBrick,
      gutter: soot,
      gardenWall: redBrick,
      homes: [
        [
          'w133371758',
          'R',
          { paint: '#32483b', garden: 'wall', drive: 'side', doorStyle: 'fan', paving: 'flags' },
        ],
        [
          'w430376297',
          'L',
          {
            paint: '#3c4755',
            drive: 'front',
            paving: 'gravel',
            garden: 'fence',
            upper: 'render:#f0f0e9',
            glazing: 'plain',
            walls: { left: landing },
          },
        ],
      ],
    },
    // Render returns between the red corner bricks, both set behind low garden edges.
    {
      type: 'tallBaySemi',
      edge: 1,
      depth: 8.15,
      eaves: 5.75,
      ridge: 8.05,
      wall: warmWhite,
      sides: buffBrick,
      bay: { wide: 2.48, base: redBrick },
      cover: 'plain:#695147',
      gutter: soot,
      gardenWall: redBrick,
      homes: [
        [
          'w133371764',
          'R',
          {
            paint: '#3d5050',
            drive: 'front',
            paving: 'block',
            garden: 'wall',
            glazing: 'mixed',
            walls: { rear: rearWindows },
          },
        ],
        [
          'w430376305',
          'L',
          {
            paint: '#782f2e',
            garden: 'beds',
            drive: 'side',
            paving: 'gravel',
            wall: cream,
            doorStyle: 'panel',
          },
        ],
      ],
    },
    // Wider northern corner at Brampton Road. Leave a side path below the landing window.
    {
      type: 'tiledSemi',
      edge: 1,
      depth: 8.6,
      eaves: 5.7,
      ridge: 7.85,
      wall: redBrick,
      cover: 'plain:#674739',
      bay: { wide: 2.86, at: 0.67, apron: 'tile:#824635' },
      upperWindows: [[0.22, 1.3, 2]],
      sides: 'brick:#936d58',
      gutter: soot,
      homes: [
        [
          'w133371754',
          'R',
          {
            paint: '#34414a',
            drive: 'front',
            paving: 'block',
            garden: 'beds',
            glazing: 'mixed',
            frame: '#dcd8c9',
            loft: ['light'],
          },
        ],
        [
          'w430376311',
          'L',
          {
            paint: '#284742',
            garden: 'hedge',
            drive: 'none',
            paving: 'flags',
            flank: 'hedge',
            doorStyle: 'stained',
            walls: { left: endWindows, rear: rearWindows },
          },
        ],
      ],
    },
    // Southern corner. A low canted bay leaves room for two casements above.
    {
      type: 'paleSemi',
      edge: 1,
      depth: 8.55,
      eaves: 5.85,
      ridge: 7.85,
      bay: { wide: 2.52, top: 'hip', base: redBrick },
      wall: cream,
      sides: 'gault:#c3aa80',
      upperWindows: [
        [0.2, 0.98, 2],
        [0.69, 1.82, 3],
      ],
      cover: 'plain:#624a3e',
      gutter: soot,
      homes: [
        [
          'w133371767',
          'R',
          {
            paint: '#354858',
            garden: 'hedge',
            drive: 'none',
            paving: 'flags',
            flank: 'fence',
            walls: { right: endWindows, rear: rearWindows },
          },
        ],
        [
          'w430376317',
          'L',
          {
            paint: '#884534',
            drive: 'front',
            paving: 'gravel',
            garden: 'open',
            wall: warmWhite,
            doorStyle: 'panel',
          },
        ],
      ],
    },
    // The building line draws in again.
    {
      type: 'paleSemi',
      edge: 1,
      depth: 8,
      eaves: 5.95,
      ridge: 8.1,
      bay: { wide: 2.46, top: 'hip', base: redBrick },
      wall: 'render:#e3deca',
      sides: buffBrick,
      upperWindows: [
        [0.21, 1, 2],
        [0.68, 1.84, 3],
      ],
      cover: 'plain:#735747',
      gardenWall: redBrick,
      homes: [
        [
          'w133371762',
          'R',
          { paint: '#3a5953', garden: 'wall', drive: 'side', paving: 'block', doorStyle: 'stained' },
        ],
        [
          'w430376323',
          'L',
          {
            paint: '#293843',
            drive: 'front',
            paving: 'concrete',
            garden: 'picket',
            glazing: 'plain',
            loft: ['light'],
            walls: { left: landing },
          },
        ],
      ],
    },
    // Take the lower eaves return of the pair beneath the common ridge.
    {
      type: 'baySemi',
      edge: 1,
      depth: 8.75,
      eaves: 5.9,
      ridge: 8.15,
      upper: 'dash:#c2b192',
      bay: { wide: 2.54, apron: cream },
      cover: 'plain:#694b3e',
      gutter: soot,
      stackWall: redBrick,
      homes: [
        [
          'w133371768',
          'R',
          {
            paint: '#604039',
            drive: 'front',
            paving: 'tarmac',
            garden: 'wall',
            gardenWall: redBrick,
            porch: 'hood',
            walls: { rear: rearWindows },
          },
        ],
        [
          'w430376329',
          'L',
          {
            paint: '#2b3942',
            wall: redBrick,
            upper: warmWhite,
            garden: 'hedge',
            drive: 'side',
            paving: 'flags',
            doorStyle: 'panel',
          },
        ],
      ],
    },
    // A slightly broader pair. A short ridge with a painted apron below each upper bay.
    {
      type: 'baySemi',
      edge: 1,
      depth: 8.35,
      eaves: 6.1,
      ridge: 8.2,
      upper: 'render:#dfd7bd',
      bay: { wide: 2.62, apron: cream },
      sides: buffBrick,
      cover: 'plain:#634a40',
      pipe: soot,
      homes: [
        [
          'w133371763',
          'R',
          { paint: '#813e30', drive: 'side', garden: 'privet', doorStyle: 'stained', paving: 'concrete' },
        ],
        [
          'w430376337',
          'L',
          {
            paint: '#3e4e4a',
            drive: 'front',
            paving: 'block',
            garden: 'beds',
            glazing: 'plain',
            loft: ['lights'],
            walls: { left: landing, rear: rearWindows },
          },
        ],
      ],
    },
    // Shorter roof depth at the start of the curve.
    {
      type: 'baySemi',
      edge: 1,
      depth: 7.65,
      eaves: 6.1,
      ridge: 8.2,
      upper: 'dash:#cdbb9c',
      bay: { wide: 2.5, apron: warmWhite },
      sides: buffBrick,
      cover: 'plain:#735043',
      stackWall: redBrick,
      gardenWall: redBrick,
      homes: [
        [
          'w133371761',
          'R',
          {
            paint: '#334857',
            drive: 'front',
            paving: 'gravel',
            garden: 'wall',
            walls: { right: landing, rear: rearWindows },
          },
        ],
        [
          'w430376341',
          'L',
          {
            paint: '#383735',
            drive: 'side',
            garden: 'hedge',
            paving: 'flags',
            doorStyle: 'fan',
            upper: 'render:#f0f0e9',
          },
        ],
      ],
    },
    // Last complete narrow pair here. Set back behind the outside of the bend.
    {
      type: 'tallBaySemi',
      edge: 1,
      depth: 8.7,
      eaves: 5.8,
      ridge: 7.9,
      wall: cream,
      sides: buffBrick,
      cover: 'plain:#685349',
      bay: { wide: 2.45, out: 0.58, base: redBrick },
      pipe: soot,
      gardenWall: redBrick,
      homes: [
        [
          'w133371759',
          'R',
          {
            paint: '#354645',
            drive: 'front',
            paving: 'concrete',
            garden: 'fence',
            doorStyle: 'panel',
            loft: ['light'],
          },
        ],
        [
          'w430376350',
          'L',
          {
            paint: '#733530',
            drive: 'side',
            garden: 'wall',
            wall: warmWhite,
            paving: 'block',
            walls: { left: endWindows, rear: rearWindows },
          },
        ],
      ],
    },
    // Detached footprint behind the curve with a broad three-light upper window.
    {
      type: 'detached',
      edge: 1,
      depth: 9.6,
      eaves: 5.8,
      ridge: 7.3,
      wall: 'render:#e2ddc9',
      sides: redBrick,
      cover: 'concrete:#625b56',
      bay: { wide: 2.84, at: 0.67, top: 'hip', base: redBrick },
      upperWindows: [
        [0.21, 1.2, 2],
        [0.67, 2.32, 3],
      ],
      stack: 'middle',
      pipe: soot,
      homes: [
        [
          'w133371760',
          'L',
          {
            paint: '#305157',
            drive: 'front',
            paving: 'block',
            garden: 'privet',
            doorStyle: 'stained',
            walls: { left: landing, right: endWindows, rear: rearWindows },
          },
        ],
      ],
    },
    // Lower eaves and a shorter plan at the edge of the study.
    {
      type: 'paleSemi',
      edge: 1,
      depth: 7.2,
      eaves: 4.95,
      ridge: 7.4,
      wall: warmWhite,
      cover: 'plain:#715346',
      sides: buffBrick,
      bay: { wide: 2.45, top: 'hip' },
      upperWindows: [
        [0.2, 1, 2],
        [0.7, 1.64, 3],
      ],
      homes: [
        [
          'w133371765',
          'R',
          { paint: '#603b2f', garden: 'fence', drive: 'side', paving: 'gravel', walls: { right: landing } },
        ],
      ],
    },
    // Other side. Eight inferred 5.62 m fronts across 45 m, following the module on Stourbridge Grove.
    // The Grove passes very close to both end walls. Face the two end doors and paths away from the corner.
    {
      type: 'councilRow',
      edge: 3,
      depth: 8.2,
      eaves: 6.1,
      ridge: 8.3,
      wall: 'gault:#c6ae83',
      sides: 'gault:#bda57e',
      bay: { wide: 2.19, out: 0.55 },
      cover: 'plain:#5d4b40',
      gutter: soot,
      stackHigh: 1.02,
      stack: 'door',
      drive: 'none',
      garden: 'hedge',
      screen: false,
      homes: [
        [
          'w133366942',
          'RLRLRLRL',
          {
            each: {
              '0': { paint: '#7e4436', garden: 'fence', walls: { left: landing, rear: rearWindows } },
              '1': {
                paint: '#284950',
                drive: 'front',
                paving: 'concrete',
                garden: 'open',
                doorStyle: 'panel',
                glazing: 'plain',
              },
              '2': { paint: '#5c6d5a', paving: 'flags', garden: 'privet', wall: cream },
              '3': { paint: '#733635', garden: 'picket', doorStyle: 'fan', loft: ['light'] },
              '4': {
                paint: '#314150',
                drive: 'front',
                paving: 'block',
                garden: 'wall',
                gardenWall: buffBrick,
                glazing: 'top',
              },
              '5': {
                paint: '#873f30',
                drive: 'front',
                paving: 'gravel',
                garden: 'beds',
                wall: 'painted:#dfdbca',
                walls: { rear: rearWindows },
              },
              '6': { paint: '#313a38', paving: 'concrete', garden: 'hedge', doorStyle: 'half' },
              '7': {
                paint: '#354f5c',
                paving: 'flags',
                garden: 'open',
                bins: false,
                bay: false,
                lower: [[0.62, 1.84, 3]],
                walls: { right: endWindows },
                glazing: 'bars',
              },
            },
          },
        ],
      ],
    },
    // Beyond the Grove. Use the shared pitch across the four wider plots. The last 10/10 m return is isolated.
    {
      type: 'councilPlain',
      edge: 3,
      depth: 7.95,
      eaves: 6.3,
      ridge: 8.2,
      wall: 'gault:#c2aa81',
      sides: buffBrick,
      cover: 'plain:#604e43',
      stack: 'door',
      porch: 'hood',
      hood: '#58534b',
      lower: [[0.65, 2.24, 3]],
      upperWindows: [
        [0.22, 1.21, 2],
        [0.68, 1.76, 3],
      ],
      drive: 'none',
      garden: 'hedge',
      homes: [
        [
          'w133366944',
          'R',
          {
            paint: '#413f37',
            garden: 'open',
            bins: false,
            paving: 'flags',
            walls: { left: endWindows, rear: rearWindows },
          },
        ],
        [
          'w430376258',
          'L',
          {
            paint: '#2b5147',
            drive: 'front',
            paving: 'block',
            garden: 'fence',
            wall: 'render:#ddd6c0',
            loft: ['light'],
          },
        ],
        ['w430376259', 'R', { paint: '#733d31', garden: 'picket', paving: 'concrete', doorStyle: 'panel' }],
        [
          'w430376260',
          'L',
          {
            paint: '#344956',
            drive: 'front',
            paving: 'gravel',
            garden: 'beds',
            glazing: 'plain',
            frame: '#dfe1db',
            walls: { right: landing },
          },
        ],
      ],
    },
    // A pair back at the narrower module.
    {
      type: 'councilRow',
      edge: 3,
      depth: 8.4,
      eaves: 6.4,
      ridge: 8.3,
      wall: 'gault:#bea577',
      cover: 'plain:#655245',
      gutter: soot,
      bay: { wide: 2.2, out: 0.53, base: buffBrick },
      stackWall: buffBrick,
      homes: [
        [
          'w133366938',
          'L',
          { paint: '#3c5a4c', garden: 'hedge', drive: 'none', paving: 'flags', walls: { left: landing } },
        ],
        [
          'w430376263',
          'R',
          {
            paint: '#833f33',
            drive: 'front',
            paving: 'concrete',
            garden: 'open',
            wall: 'render:#dfd9c7',
            doorStyle: 'half',
            walls: { rear: rearWindows },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
