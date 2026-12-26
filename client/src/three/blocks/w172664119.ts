import {
  box,
  bayLine,
  coat,
  door,
  hipped,
  lichfieldHouse,
  panel,
  pipeBlack,
  sheet,
  white,
  type Body,
  type House,
} from '../regional/lichfieldHouses'
import { bays, houses } from '../regional/lichfieldHousesPlan'
import { spandrels } from '../regional/homeFronts'

// 30 Lichfield Road, a detached house of the same years as the pairs around it, in
// cream render under brown hipped tiles. A tall bay with a small white-edged gable
// stands at the left, the front door in a white round arch beside it. A red-brick wing
// and a flat-roofed garage with white doors join it on the right. From this view, which
// matches the outline by its place in the bend and not by a number:
// https://www.geograph.org.uk/photo/7585285 (1 September 2023)
// Roofs follow the Environment Agency survey of 11 December 2019. Estimates: the side
// towards No 30a, the garden side, the door inside the porch and all tints, since the
// view was taken in evening light.
const cream = coat('render:#ecd8b0'),
  brick = coat('brick:#9a5b45'),
  tiles = coat('plain:#5f5046')
const soldier = coat('brick:#7f4c3c').tint
const w = 6.74,
  d = 10.8,
  step = 4.3,
  side = 9.49,
  end = 8.7,
  gate = 2.82
const edge = 5.08,
  over = 0.35,
  pitch = 0.62,
  soffit = edge - 0.2,
  small = 1.05,
  half = 1.58

/** White arch round the porch, with the door in its shade. */
function porch(h: House, x: number, g: number) {
  const { k } = h
  const r = 0.5,
    spring = g + 1.62,
    deep = 0.85,
    n = 14
  spandrels(k, x, spring, r, cream)
  const at = (radius: number, i: number, z: number): [number, number, number] => {
    const t = (i * Math.PI) / n
    return [x + radius * Math.cos(t), spring + radius * Math.sin(t), z]
  }
  for (let i = 0; i < n; i++) {
    const [a, b, c, e] = [at(r - 0.005, i, 0.05), at(r - 0.005, i + 1, 0.05), at(r + 0.17, i + 1, 0.05), at(r + 0.17, i, 0.05)]
    k.tri(a, e, c, white)
    k.tri(a, c, b, white)
    // Edge of the moulding, and the round ceiling behind it.
    const [f, m] = [at(r + 0.17, i, 0), at(r + 0.17, i + 1, 0)]
    k.tri(e, f, m, '#dcdad2')
    k.tri(e, m, c, '#dcdad2')
    const [p, q] = [at(r - 0.005, i, -deep), at(r - 0.005, i + 1, -deep)]
    k.tri(b, a, p, '#c9c3b2')
    k.tri(b, p, q, '#a8a293')
  }
  for (const s of [-1, 1]) {
    k.box(x + s * (r + 0.082), (g + spring) / 2, 0.025, 0.175, spring - g, 0.052, white)
    k.box(x + s * (r + 0.085), spring, 0.035, 0.22, 0.07, 0.075, white)
  }
  panel(k, x - r, x + r, g, spring + r, -deep, { ...cream, gain: 0.62 * cream.gain })
  door(k, x, g + 0.02, 0.92, 2.02, -deep + 0.01, {
    paint: '#e4e2da',
    panels: [
      [0.14, 0.46, 0.06, 0.42],
      [0.54, 0.86, 0.06, 0.42],
    ],
    panes: [[0.18, 0.82, 0.5, 0.92]],
  })
  k.box(x, g - 0.05, -deep / 2 + 0.1, 2 * r - 0.02, 0.1, deep + 0.3, '#8c5442')
}

function garage(h: House) {
  const { k } = h
  const top = 2.62,
    [l, r] = [w, side]
  const g = h.ground([8.1, gate - 0.4]) + 0.02
  h.side([l, gate], [r, gate], {
    top,
    wall: brick,
    lights: [{ at: 1.42, w: 2.24, low: g, top: 2.12, open: true, deep: 0.1 }],
    more() {
      const z = -0.1
      for (const s of [-1, 1]) {
        const c = 1.42 + s * 0.555
        k.box(c, (g + 2.12) / 2, z + 0.03, 1.09, 2.12 - g, 0.05, '#ecebe5')
        for (let i = 1; i < 8; i++) sheet(k, c - 0.545 + i * 0.136 - 0.005, c - 0.545 + i * 0.136 + 0.005, g + 0.04, 2.08, z + 0.057, '#c4c2ba')
        // Black strap hinges.
        for (const y of [g + 0.35, 1.8]) k.box(c + s * 0.27, y, z + 0.065, 0.55, 0.05, 0.014, '#232426')
      }
      k.box(1.42, 1.02, z + 0.07, 0.16, 0.05, 0.03, '#232426')
      // Bricks on end over the doors and along the top.
      const n = 36
      for (const [y, t] of [
        [2.12, 2.345],
        [top - 0.21, top],
      ])
        for (let i = 0; i < n; i++) {
          const w = (r - l) / n
          k.box((i + 0.5) * w, (y + t) / 2, 0.004, w - 0.01, t - y - 0.01, 0.022, i % 3 ? brick.tint : soldier)
        }
    },
  })
  h.side([r, gate], [r, step], { top, wall: brick })
  h.side([r, step], [r, end], { top: soffit + 0.03, wall: brick, lights: [{ at: 2, w: 0.8, low: 3.7, top: 4.7 }] })
  k.box((l + r) / 2, top + 0.03, -(gate + step) / 2, r - l + 0.06, 0.07, step - gate + 0.08, '#5b5d5e')
}

function paint(h: House): Body[] {
  const { k } = h
  const { render } = bays
  const x = 4.95,
    g = h.ground([x, -0.3]) + 0.07
  h.side([0, 0], [w, 0], {
    top: soffit + 0.03,
    lights: [
      { at: x, w: 1, low: g, top: g + 2.12, open: true, deep: 0.85 },
      { at: x + 0.05, w: 0.72, low: 3.32, top: 4.74, glazing: 'top' },
    ],
    more: () => porch(h, x, g),
  })
  h.bay(render, [0.42, 2.36, 3.3, soffit - 0.02], { apron: cream, ledge: '#e4dcc4' })
  h.gablet(render.at, half, edge, small, { z: render.out, out: 0.2, fill: cream, board: white })
  const line = bayLine(render)
  for (let i = 2; i < line.length; i++)
    k.tri(
      [line[0][0], soffit - 0.01, 0],
      [line[i - 1][0], soffit - 0.01, -line[i - 1][1]],
      [line[i][0], soffit - 0.01, -line[i][1]],
      '#e4e1d8'
    )
  // South-western side with its black pipes, as far as the brick wing.
  h.side([w, 0], [w, step], {
    top: soffit + 0.03,
    lights: [{ at: 2.75, w: 0.62, low: 3.88, top: 4.72, glazing: 'mixed' }],
    more() {
      h.pipe(0.42, edge - 0.05, h.ground([w + 0.2, 0.4]), over + 0.04)
      const x = 0.95
      k.rod(x, 5.9, 0.4, x, edge - 0.2, 0.42, 0.055, pipeBlack, 8)
      k.rod(x, edge - 0.2, 0.42, x, edge - 0.6, 0.08, 0.05, pipeBlack, 8)
      k.rod(x, edge - 0.6, 0.08, x, h.ground([w + 0.2, 0.9]), 0.08, 0.05, pipeBlack, 8)
      k.rod(x, 2.72, 0.08, x + 1.35, 2.78, 0.08, 0.03, pipeBlack, 8)
      k.rod(x, 2.75, 0.08, x - 0.28, 2.8, 0.08, 0.03, pipeBlack, 8)
      k.rod(x - 0.28, 2.8, 0.08, x - 0.28, 2.96, 0.08, 0.03, pipeBlack, 8)
    },
  })
  garage(h)
  h.side([w, step], [side, step], {
    top: soffit + 0.03,
    base: 2.5,
    wall: brick,
    lights: [{ at: 1.5, w: 1.75, low: 3.45, top: 4.74, lights: 3 }],
  })
  h.side([side, end], [6.63, end], {
    top: soffit + 0.03,
    wall: brick,
    lights: [
      { at: 1.4, w: 1.2, low: 3.6, top: 4.7, lights: 2 },
      { at: 1.4, w: 0.95, low: 0.1, top: 2.1, glazing: 'plain' },
    ],
  })
  h.side([6.66, end], [6.66, d], { top: soffit + 0.03 })
  h.side([6.66, d], [0, d], {
    top: soffit + 0.03,
    lights: [
      { at: 1.6, w: 1.5, low: 3.5, top: 4.7, lights: 2 },
      { at: 4.9, w: 1.5, low: 3.5, top: 4.7, lights: 2 },
      { at: 2, w: 2.2, low: 0.1, top: 2.15, lights: 3, glazing: 'plain' },
      { at: 5.2, w: 1.2, low: 1, top: 2.15, lights: 2 },
    ],
  })
  h.side([0, d], [0, 0], {
    top: soffit + 0.03,
    lights: [
      { at: 3.2, w: 0.7, low: 3.7, top: 4.7 },
      { at: 7.4, w: 0.6, low: 3.7, top: 4.7 },
    ],
    more: () => h.pipe(10.4, edge - 0.05, h.ground([-0.2, 0.4]), over + 0.04),
  })
  const bodies: Body[] = [
    { ring: box([0, w], [0, d], over), pitch, edge, over },
    { ring: box([3, side], [step, end], [over, over, over, 0]), pitch: [pitch, pitch, pitch, 0], edge, over },
    { ring: box([render.at - half, render.at + half], [-render.out - 0.2, 3.6]), pitch: [0, small, 0, small], edge, over: 0.1 },
  ]
  hipped(k, bodies, { deep: 0.2, paint: tiles, crest: '#665548', ridge: 0.09, board: '#eceae3' })
  // Low stack behind the bay with one black flue.
  h.stack([0.8, 4.4], [0.42, 0.42], 5.4, 6.85, brick, { n: 1, tint: '#3a3634', high: 0.3 }, '#6a5a50')
  h.pave([[-0.3, 0], [-0.3, -3.35], [3.2, -3.5], [3.2, 0]], 'aggregate:#cbb592')
  h.pave([[3.2, 0], [3.2, -3.5], [10.3, -3.15], [10.3, gate], [w, gate], [w, 0]], 'aggregate:#dcd5c6')
  return bodies
}

export default lichfieldHouse(
  houses.thirty,
  '30 Lichfield Road',
  [2089.2, 1553.4, 2100, 1564.2, 3.2],
  { wall: cream, frame: white, sill: '#e8e2d0', trim: '#eceae3', eaves: edge, rise: 2.3, roof: 'plain:#5f5046' },
  paint
)
