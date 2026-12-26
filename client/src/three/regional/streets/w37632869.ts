import type { StreetStudy } from '../streetStudies'

// Gilbert Road, south side. Interwar pairs on deep plots with a few wider detached fronts.
// Red rustic brick and the first houses on Gilbert Road in the resident account on p14
// https://capturingcambridge.org/wp-content/uploads/2021/06/1315CCR100AMC217AnneCooper7.pdf#page=14
// Buff brick, bays, hipped tiles and drives informed by the 2023 sales particulars
// https://assets.savills.com/properties/GBCARSCAS230172/CAS230172_RPT23060931.PDF
// Unmeasured w165396586 and w165739821 take heights from neighbouring houses.
// Simplify the stepped plans at w165396556 and w165739817 to full-width roofs
// with projecting bays to keep the garden paths clear of the wings.
// Footprints and mapped levels from the regional OSM extract (16 December 2026).
// Eaves and ridges use the regional Environment Agency survey where available.
// Flight date unverified. Party lines, doors, individual finishes, boundaries
// and unseen rear elevations are estimates.

export default {
  homes: [
    {
      type: 'tiledSemi',
      homes: [
        [
          'w165396561',
          'LR',
          {
            edge: 1,
            eaves: 5.6,
            ridge: 8,
            depth: 8.8,
            glazing: 'top',
            garden: 'privet',
            drive: 'side',
            each: {
              '0': { garden: 'beds', paint: '#375046', paving: 'gravel' },
              '1': { paint: '#513431', doorStyle: 'stained' },
            },
          },
        ],
        [
          'w165396573',
          'LR',
          {
            edge: 1,
            eaves: 5.7,
            ridge: 8.1,
            depth: 10.3,
            cover: 'plain:#6c4b3e',
            garden: 'hedge',
            drive: 'front',
            each: {
              '0': { paint: '#762d25', loft: ['lights'] },
              '1': { paint: '#284752', garden: 'wall', paving: 'block' },
            },
          },
        ],
        [
          'w165739827',
          'LR',
          {
            edge: [10, 11],
            eaves: 5.9,
            ridge: 8.5,
            depth: 10.5,
            garden: 'wall',
            drive: 'side',
            rear: [2.7, 3.5, 'hip'],
            each: {
              '0': { paint: '#30443b', garden: 'privet' },
              '1': { paint: '#6d332d', doorStyle: 'stained' },
            },
          },
        ],
        [
          'w165739839',
          'LR',
          {
            edge: 3,
            eaves: 5.8,
            ridge: 8.6,
            depth: 9.8,
            garden: 'hedge',
            drive: 'side',
            wall: 'brick:#88513f',
            each: {
              '0': { paint: '#4d3630', loft: ['light'] },
              '1': { paint: '#304548', garden: 'wall', paving: 'block' },
            },
          },
        ],
        [
          'w165739837',
          'LR',
          {
            edge: 5,
            eaves: 6,
            ridge: 8.6,
            depth: 10.1,
            garden: 'privet',
            drive: 'front',
            wall: 'brick:#88513f',
            rear: 2.9,
            each: {
              '0': { paint: '#703731', garden: 'open' },
              '1': { paint: '#314239', doorStyle: 'stained' },
            },
          },
        ],
      ],
    },
    {
      type: 'quoinedSemi',
      homes: [
        [
          'w165396560',
          'LR',
          {
            edge: 5,
            eaves: 5.6,
            ridge: 7.9,
            depth: 8.3,
            wall: 'gault:#b8a077',
            garden: 'wall',
            drive: 'side',
            rear: [2.5, 3.4, 'lean'],
            each: { '0': { paint: '#374135' }, '1': { garden: 'privet', paint: '#4c3329' } },
          },
        ],
        [
          'w165739811',
          'R',
          {
            edge: 3,
            eaves: 6.2,
            ridge: 8.2,
            depth: 10.8,
            garden: 'wall',
            drive: 'front',
            paving: 'block',
            paint: '#394439',
            rear: [
              [3.5, [5.1, 6.4, 'gable']],
              [3.2, 2.75],
            ],
          },
        ],
        [
          'w165739816',
          'LR',
          {
            edge: 1,
            eaves: 6.4,
            ridge: 8.7,
            depth: 8.9,
            garden: 'privet',
            drive: 'front',
            glazing: 'top',
            wall: 'gault:#b49d79',
            each: { '0': { paint: '#364752', paving: 'gravel' }, '1': { paint: '#773324', garden: 'hedge' } },
          },
        ],
      ],
    },
    {
      type: 'baySemi',
      homes: [
        [
          'w165396570',
          'L',
          {
            edge: 3,
            eaves: 5.7,
            ridge: 8,
            depth: 8.9,
            garden: 'hedge',
            drive: 'front',
            wall: 'brick:#925744',
            paint: '#713228',
            rear: [2.55, 3.5, 'hip'],
          },
        ],
        [
          'w906651775',
          'R',
          {
            edge: 1,
            eaves: 5.4,
            ridge: 8,
            depth: 8.9,
            garden: 'privet',
            drive: 'front',
            wall: 'brick:#925744',
            paint: '#263944',
            rear: 2.8,
            paving: 'block',
          },
        ],
        [
          'w165739825',
          'R',
          {
            edge: [3, 5],
            eaves: 6,
            ridge: 8.4,
            depth: 9.9,
            fill: true,
            garden: 'privet',
            drive: 'side',
            wall: 'brick:#915642',
            rear: 2.8,
            paint: '#3c4938',
          },
        ],
      ],
    },
    {
      type: 'tallBaySemi',
      homes: [
        [
          'w165396566',
          'R',
          {
            edge: 5,
            eaves: 5.3,
            ridge: 7.9,
            depth: 10.8,
            garden: 'beds',
            drive: 'side',
            wall: 'brick:#965b48',
            upper: 'dash:#dbd4c3',
            paint: '#523534',
            rear: [2.45, 3.5, 'lean'],
          },
        ],
        [
          'w906651776',
          'L',
          {
            edge: 3,
            eaves: 5.9,
            ridge: 8.2,
            depth: 10.8,
            drive: 'side',
            garden: 'privet',
            wall: 'brick:#965b48',
            upper: 'dash:#e5e1d5',
            paint: '#34483c',
            rear: 2.9,
          },
        ],
      ],
    },
    {
      type: 'gabledDetached',
      homes: [
        [
          'w165396586',
          'R',
          {
            edge: 5,
            depth: 10.7,
            eaves: 5.6,
            ridge: 8.1,
            drive: 'side',
            garden: 'wall',
            divider: 'hedge',
            side: { garage: true, eaves: 2.5 },
            rear: 2.85,
            paint: '#444a3d',
          },
        ],
        [
          'w165739836',
          'R',
          {
            edge: [1, 3],
            eaves: 5.8,
            ridge: 7.8,
            depth: 8.8,
            fill: true,
            garden: 'beds',
            drive: 'side',
            paint: '#394451',
            paving: 'block',
          },
        ],
      ],
    },
    {
      type: 'detached',
      homes: [
        [
          'w165396556',
          'R',
          {
            edge: [1, 5],
            eaves: 5.1,
            ridge: 7.7,
            depth: 8.6,
            wall: 'dash:#e0dacb',
            bay: {
              shape: 'canted',
              storeys: 2,
              wide: 3.6,
              out: 0.65,
              at: 0.42,
              top: 'gable',
              gable: 'render:#e6decc',
              apron: 'tile:#905442',
            },
            lower: [[0.84, 1.82, 3]],
            upperWindows: [
              [0.17, 1.75, 3],
              [0.83, 1.75, 3],
            ],
            garden: 'hedge',
            drive: 'front',
            paving: 'gravel',
            paint: '#2d3941',
            fill: true,
          },
        ],
        [
          'w165739812',
          'L',
          {
            edge: 3,
            eaves: 5.6,
            ridge: 7.1,
            depth: 10.5,
            wall: 'brick:#9b6149',
            upper: 'dash:#ded5bf',
            garden: 'hedge',
            flank: 'hedge',
            drive: 'side',
            rear: [
              [4.4, [4.9, 6.3, 'gable']],
              [4.4, 2.8],
            ],
            paint: '#723329',
          },
        ],
        [
          'w165739821',
          'R',
          {
            edge: 1,
            depth: 10.6,
            eaves: 5.5,
            ridge: 7.8,
            garden: 'wall',
            drive: 'front',
            wall: 'brick:#97593f',
            upper: 'render:#e5e0d5',
            rear: [2.5, 3.4, 'lean'],
            paint: '#323e49',
          },
        ],
      ],
    },
    {
      type: 'paleSemi',
      homes: [
        [
          'w165396565',
          'R',
          {
            edge: [1, 3],
            eaves: 5.7,
            ridge: 7.3,
            depth: 9.2,
            fill: true,
            garden: 'open',
            drive: 'front',
            wall: 'render:#dfdace',
            paint: '#284450',
            rear: [2.6, 3.45, 'lean'],
            paving: 'block',
          },
        ],
        [
          'w165739822',
          'L',
          {
            edge: 1,
            eaves: 5.3,
            ridge: 6.8,
            depth: 9.6,
            garden: 'privet',
            drive: 'front',
            paint: '#4c4036',
            cover: 'plain:#69483b',
            rear: [2.45, 3.4, 'lean'],
          },
        ],
      ],
    },
    {
      type: 'baySemi',
      homes: [
        [
          'w165739817',
          'LR',
          {
            edge: [7, 15],
            eaves: 5.5,
            ridge: 7.7,
            depth: 9.8,
            garden: 'wall',
            drive: 'front',
            upper: 'dash:#e1d9c9',
            rear: [2.6, 3.75, 'lean'],
            each: { '0': { paint: '#692925', paving: 'block' }, '1': { paint: '#414539', garden: 'privet' } },
            fill: true,
          },
        ],
      ],
    },
    {
      type: 'timberedSemi',
      homes: [
        [
          'w165739841',
          'LR',
          {
            edge: 7,
            eaves: 5.9,
            ridge: 8.7,
            depth: 9.3,
            garden: 'hedge',
            drive: 'side',
            rear: [2.6, 3.5, 'hip'],
            each: {
              '0': { paint: '#534036', doorStyle: 'stained' },
              '1': { paint: '#303f45', garden: 'beds', paving: 'gravel' },
            },
          },
        ],
        [
          'w165739829',
          'LR',
          {
            edge: 1,
            eaves: 5.8,
            ridge: 8.7,
            depth: 10.2,
            garden: 'privet',
            drive: 'front',
            wall: 'brick:#935a42',
            cover: 'plain:#734f41',
            rear: 2.85,
            each: { '0': { paint: '#762f2a', loft: ['light'] }, '1': { paint: '#374036', garden: 'wall' } },
          },
        ],
      ],
    },
    {
      type: 'gabletSemi',
      homes: [
        [
          'w165739826',
          'R',
          {
            edge: 1,
            eaves: 5.6,
            ridge: 8.4,
            depth: 10.8,
            wall: 'brick:#965c45',
            garden: 'hedge',
            drive: 'side',
            glazing: 'bars',
            doorStyle: 'stained',
            paint: '#7c352d',
          },
        ],
        [
          'w165739835',
          'L',
          {
            edge: 3,
            eaves: 5.2,
            ridge: 8,
            depth: 9.7,
            wall: 'brick:#965c45',
            garden: 'beds',
            drive: 'front',
            rear: 2.65,
            paint: '#344249',
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
