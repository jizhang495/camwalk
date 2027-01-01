import type { Vec2 } from '../../geo'
import type { Frame } from './solidSpans'
import type { Edge, Quad, Yard } from './yardPlan'

export const head = 2.354
export const width = 2.968
const coping = 'brick:#914934'

export function span(f: Frame, a: number, b: number, front: number, back: number): Quad {
  const l = Math.min(a, b),
    r = Math.max(a, b)
  return [f(l, front), f(r, front), f(r, back), f(l, back)]
}

export function forecourts() {
  const paving: NonNullable<Yard['paving']> = []
  const edges: Edge[] = []
  const fence = (...line: Vec2[]) => edges.push({ kind: 'board', height: 1.831, tint: '#866748', line })
  const wall = (...line: Vec2[]) =>
    edges.push({ kind: 'wall', height: 1.891, tint: 'gault:#d3b286', coping, line })
  function bay(
    f: Frame,
    start: number,
    end: number,
    front: number,
    depth: number,
    open: boolean,
    apron: number
  ) {
    const hand = Math.sign(end - start),
      back = front - depth
    const edge = start + hand * width
    const shell = span(f, start, end, front, back)
    const bay = span(f, start + hand * 4.918, end, front + 1.312, front)
    const body = span(f, open ? edge : start, end, front, back)
    const column = span(f, start, start + hand * 0.308, front, back)
    const drive = span(f, start, edge, front, back)
    const ring =
      hand === 1
        ? [body[0], bay[3], bay[0], bay[1], body[2], body[3]]
        : [bay[0], bay[1], bay[2], body[1], body[2], body[3]]
    const cut = {
      corners: 4,
      ring: ring.flat(),
      ...(open
        ? { parts: [column.flat()], above: [[head, 8.217, drive.flat()]] as [number, number, number[]][] }
        : {}),
    }
    paving.push({
      ring: span(f, start, edge, front + apron, front - 0.062),
      finish: 'aggregate:#86766a',
      y: -0.011,
    })
    const door = start + hand * 3.942
    paving.push({
      ring: span(f, door - 0.59, door + 0.59, front + apron, front - 0.026),
      finish: 'flags:#c2af8b',
      y: -0.007,
    })
    if (open) {
      // The covered drive is playable to the timber gate, with the same
      // outline for the soffit, sides and roof in the painter.
      const gate = back - 0.877
      fence(f(start, back), f(start, gate), f(edge, gate), f(edge, back))
      paving.push({
        ring: span(f, start, edge, front - 0.062, gate - 0.046),
        finish: 'aggregate:#816d5b',
        y: -0.012,
      })
    }
    return { cut, shell, body, drive, column, bay, hand, open, depth, door }
  }
  return { paving, edges, fence, wall, bay }
}
export type BayHouse = ReturnType<ReturnType<typeof forecourts>['bay']>
