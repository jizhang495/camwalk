import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, course, panel, on, roof, sheet, slope, white, type Look } from '../regional/defrevilleParts'
import { grounds, onSite, pave } from '../regional/hamiltonParts'
import { metalWall, type Pane } from '../regional/modernParts'
import { downpipe, leaves } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// Hamilton Court, 21 to 23 Hamilton Road: flats of yellow-buff brick with a red
// band, white casements and dark boarded eaves. The east part has a third storey
// set back behind a strip of tiles.
// Front and east side: https://www.rightmove.co.uk/properties/162688550 and
// https://www.rightmove.co.uk/properties/96621568 (agents' photographs).
// Roofs follow the height survey of 2022. The back is an estimate.
const brick = coat('gault:#bd9d70'),
  red = coat('brick:#a4553f'),
  tiles = coat('concrete:#6d6259')
const look: Look = { brick, red, stone: white, frame: white }
const brown = '#33291f'
const split = 5.67,
  end = 13.76,
  rear = 10,
  set = 1.7
const eaves = 5.25,
  low = 7.8,
  high = 8.25,
  top = 10.2

const casement = (x: number, w: number, sill: number, head: number, lights: number): Pane => ({
  x,
  w,
  low: sill,
  top: head,
  lights,
})
const about = { frame: '#eceae4', head: false }
const band = (k: Kit, w: number, gaps: Vec2[] = []) => course(k, w, 2.52, 0.24, red, gaps)

function walls(k: Kit) {
  metalWall(
    k,
    [0, 0],
    [end, 0],
    eaves,
    look,
    [
      casement(1.38, 0.96, 1.2, 2.1, 1),
      casement(3.9, 1.8, 0.8, 2.1, 3),
      { x: 6.79, w: 0.98, low: 0.03, top: 2.14 },
      casement(9.74, 1.86, 0.8, 2.1, 3),
      casement(12.4, 0.98, 1.2, 2.1, 1),
      casement(1.38, 0.96, 4, 4.85, 1),
      casement(3.9, 1.8, 3.55, 4.86, 3),
      casement(6.82, 1.22, 3.68, 4.72, 2),
      casement(9.74, 1.86, 3.55, 4.86, 3),
    ],
    {
      ...about,
      more: (w) => {
        band(k, w)
        // Dark door with a glazed panel below a round lamp.
        sheet(k, 6.3, 7.28, 0.03, 2.14, -0.03, brown)
        leaves(k, 6.79, 0.05, 0.86, 2.02, 0, 1, '#3a2620', [
          [0.95, 1.86, true],
          [0.14, 0.8, false],
        ])
        k.ball(6.72, 2.44, 0.13, 0.13, 0.13, 0.13, '#f1eee4')
        k.sign(7.83, 1.42, 0.02, 0.9, 0.34, 'HAMILTON COURT', '#efeee9', '#34383b', 0, {
          font: 'Arial, sans-serif',
          height: 0.3,
          weight: 700,
          pixelsPerMetre: 460,
        })
        downpipe(k, 5.62, eaves - 0.2, 0, brown)
        k.box(8.28, 2.6, 0.012, 0.025, 5.1, 0.02, '#e2ddd0')
        k.box(w - 0.75, 3.15, 0.006, 0.24, 0.16, 0.02, '#a9885a')
      },
    }
  )
  // Third storey behind its strip of tiles.
  metalWall(
    k,
    [split, set],
    [end, set],
    high,
    look,
    [casement(2.65, 2.4, 6.55, 7.72, 4), casement(6.62, 0.95, 6.85, 7.72, 1)],
    {
      ...about,
      base: 5.6,
    }
  )
  const small = (x: number, sill: number): Pane => casement(x, 0.6, sill, sill + 0.85, 1)
  metalWall(
    k,
    [end, 0],
    [end, set],
    [
      [0, eaves],
      [set, 6.3],
    ],
    look,
    [],
    { ...about, more: (w) => band(k, w) }
  )
  metalWall(
    k,
    [end, set],
    [end, rear],
    [
      [0, high],
      [4.15, top],
      [rear - set, high],
    ],
    look,
    [small(1.7, 1.25), small(5.4, 1.25), small(1.7, 3.95), small(4.1, 3.95), small(1.9, 6.9), small(5.6, 6.9)],
    {
      ...about,
      more: (w) => {
        band(k, w)
        course(k, w, 5.3, 0.16, red)
      },
    }
  )
  const back = [
    casement(1.6, 1.8, 3.55, 4.86, 3),
    casement(1.6, 1.8, 0.85, 2.1, 3),
    casement(1.7, 1.8, 6.5, 7.7, 3),
    casement(5.4, 1.2, 3.68, 4.8, 2),
    casement(5.4, 1.2, 6.6, 7.7, 2),
  ]
  metalWall(k, [end, rear], [split, rear], high, look, [...back, { x: 5.3, w: 0.95, low: 0.03, top: 2.1 }], {
    ...about,
    more: (w) => {
      band(k, w)
      downpipe(k, 3.6, high - 0.2, 0, brown)
    },
  })
  metalWall(
    k,
    [split, rear],
    [0, rear],
    eaves,
    look,
    [
      casement(1.6, 1.2, 3.68, 4.8, 2),
      casement(4.2, 1.2, 3.68, 4.8, 2),
      casement(1.6, 1.2, 0.95, 2.1, 2),
      casement(4.2, 1.2, 0.95, 2.1, 2),
    ],
    {
      ...about,
      more: (w) => band(k, w),
    }
  )
  const mid = 5.1
  metalWall(
    k,
    [0, rear],
    [0, 0],
    [
      [0, eaves],
      [rear - mid, low],
      [rear, eaves],
    ],
    look,
    [small(3, 1.25), small(3, 3.95)],
    { ...about, more: (w) => band(k, w) }
  )
  // The taller part above the lower roof.
  on(k, [split, rear], [split, set], (w) => {
    panel(k, 0, w, eaves - 0.2, high, 0, brick)
    k.tri([0, high, 0], [w, high, 0], [w - 4.15, top, 0], brick.tint, undefined, [
      brick.gain,
      brick.gain,
      brick.gain,
    ])
  })
}

function roofs(k: Kit) {
  const finish = { cover: tiles, board: brown, gutter: '#231d17', verge: 0.2 }
  roof(k, {
    ...finish,
    u: [0, split],
    v: [0, rear],
    along: 'u',
    at: 5.1,
    eaves,
    ridge: low,
    ends: ['gable', 'plain'],
    over: 0.32,
  })
  roof(k, {
    ...finish,
    u: [split, end],
    v: [set, rear],
    along: 'u',
    at: set + 4.15,
    eaves: high,
    ridge: top,
    ends: ['gable', 'gable'],
    over: 0.32,
  })
  // Strip of tiles over the second storey.
  const pitch = 0.52
  slope(
    k,
    [
      [split, eaves - 0.32 * pitch, 0.32],
      [end + 0.2, eaves - 0.32 * pitch, 0.32],
      [end + 0.2, eaves + set * pitch, -set],
      [split, eaves + set * pitch, -set],
    ],
    tiles
  )
  k.box(
    (split + end) / 2 + 0.1,
    eaves + set * pitch + 0.05,
    set * -1 + 0.03,
    end - split + 0.2,
    0.16,
    0.06,
    '#8d9092'
  )
  for (const [a, b, y, z] of [
    [split, end + 0.2, eaves, 0.3],
    [0, split, eaves, 0.3],
    [split - 0.2, end + 0.2, high, 0.3 - set],
  ]) {
    // Deep dark fascia with the gutter in front of it.
    k.box((a + b) / 2, y - 0.2, z - 0.02, b - a, 0.22, 0.05, brown)
    k.box((a + b) / 2, y - 0.18, z + 0.06, b - a, 0.1, 0.11, '#231d17')
    k.box((a + b) / 2, y - 0.3, z - 0.16, b - a, 0.03, 0.32, '#4a3f33')
  }
  k.rod(end + 0.2, eaves - 0.1, 0.3, end + 0.2, eaves + set * pitch - 0.08, -set, 0.06, brown, 4)
  // Dish on the corner of the taller part.
  k.cyl(split - 0.12, high + 0.2, -set - 0.2, 0.03, 0.03, 0.7, '#a9adaf', 6)
  k.ball(split - 0.12, high + 0.62, -set - 0.05, 0.26, 0.26, 0.07, '#c4c7c8')
}

const model: BuildingDetail = {
  id: 'w166369159',
  name: 'Hamilton Court',
  aliases: ['21 to 23 Hamilton Road'],
  view: [813.2, -1155.4, 810.8, -1164.2, 4.4],
  wall: 'stock:#c7a573',
  roof: 'slate:#6d6259',
  eaves,
  mass(k) {
    onSite(k, 'court', () => {
      walls(k)
      roofs(k)
      const drive = 'aggregate:#c2b8a4'
      pave(
        k,
        [
          [1, -6.7],
          [5.4, -6.7],
          [5.4, -0.9],
          [1, -0.9],
        ],
        drive
      )
      pave(
        k,
        [
          [5.4, -6.7],
          [13.4, -8.4],
          [13.4, -1.6],
          [5.4, -1.6],
        ],
        drive
      )
      pave(
        k,
        [
          [5.8, -1.6],
          [7.7, -1.6],
          [7.7, 0],
          [5.8, 0],
        ],
        'flags:#b4aea1'
      )
    })
    grounds(k, 'court', {
      board: '#8e7f6b',
      shrubs: [
        { at: [0.5, -1.2], wide: 1.3, high: 1.1, tint: '#a9b654' },
        { at: [2.4, -0.7], wide: 0.9, high: 0.8, tint: '#8da352' },
        { at: [4.8, -0.5], wide: 0.9, high: 2.7, tint: '#6b8847' },
        { at: [8.4, -0.9], wide: 1.5, high: 0.9, tint: '#7a6a45' },
        { at: [10, -1], wide: 1.3, high: 1, tint: '#5f8440' },
        { at: [11.4, -1], wide: 1.7, high: 1.05, tint: '#6b8f45' },
        { at: [13, -0.9], wide: 1.6, high: 0.95, tint: '#b3bb4e' },
      ],
    })
    return true
  },
}
export default model
