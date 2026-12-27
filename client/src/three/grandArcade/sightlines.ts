import { Frustum, Matrix4, Sphere, Vector3, type Camera } from 'three'
import { arcadeFloor, hallEnd, hallHalf, hallPoint } from '../arcadePlan'
import { church, court, link, north, petty } from './plan'
import type { Vec2 } from '../../geo'

export const wings = ['hall', 'court', 'mall', 'north', 'yard', 'church', 'petty'] as const
export type Wing = (typeof wings)[number]

// The passages form a tree. A view through several of them has to fit
// through every opening along the way. Clip the view to the two jambs
// in plan. A sphere covers the height for the camera test.
function opening(a: Wing, b: Wing, from: Vec2, to: Vec2, h: number) {
  const u = (from[0] + to[0]) / 2
  const s = (from[1] + to[1]) / 2
  const width = Math.hypot(from[0] - to[0], from[1] - to[1]) / 2 + 0.65
  const [x, z] = hallPoint(u, s)
  const bounds = new Sphere(new Vector3(x, arcadeFloor + h / 2, z), Math.hypot(width, h / 2 + 1))
  return { a, b, u, s, width, bounds, du: to[0] - u, ds: to[1] - s }
}
const connections = [
  opening('hall', 'court', [-hallHalf, hallEnd], [hallHalf, hallEnd], 15),
  opening('court', 'mall', court[7], court[6], 15),
  opening('mall', 'north', north[0], north[6], 4),
  opening('mall', 'yard', link[0], link[1], 4),
  opening('yard', 'church', church[0], church[1], 10),
  opening('yard', 'petty', petty[0], petty[1], 10),
]

function room(x: number, s: number): Wing {
  if (s < hallEnd && x < 48) return 'hall'
  if (x < 12) return 'court'
  if (x < 89 && s > 105.5) return 'north'
  if (x < 72) return 'mall'
  if (x > petty[0][0] && (s >= church[0][1] || x > 132)) return 'petty'
  return s < church[0][1] ? 'church' : 'yard'
}

export function sightlines() {
  const view = new Frustum()
  const clip = new Matrix4()
  const visible = new Set<Wing>()
  const prepare = new Set<Wing>()
  return (x: number, s: number, camera?: Camera) => {
    if (camera)
      view.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
    visible.clear()
    prepare.clear()

    function visit(here: Wing, draw: boolean, previous?: Wing, heading = 0, span = Math.PI) {
      prepare.add(here)
      if (draw) visible.add(here)
      for (const gate of connections) {
        const next = gate.a === here ? gate.b : gate.b === here ? gate.a : undefined
        if (!next || next === previous) continue
        const dx = gate.u - x,
          ds = gate.s - s
        const distance = Math.hypot(dx, ds)
        const inView = draw && (!camera || view.intersectsSphere(gate.bounds))
        // Keep both neighbours at a turn. Do not narrow the view when
        // the camera is within the opening itself.
        if (distance < gate.width + 1) {
          visit(next, inView, here, heading, span)
          continue
        }
        if (distance < gate.width + 14) prepare.add(next)
        // Use the actual end points for oblique views. A bounding circle
        // alone lets the long gallery show through the shops on the turn.
        const cross = dx * gate.ds - ds * gate.du
        const dot = dx * gate.du + ds * gate.ds
        const edgeA = Math.atan2(cross, distance ** 2 + dot)
        const edgeB = Math.atan2(-cross, distance ** 2 - dot)
        const pad = 0.7 / (distance - gate.width)
        const angle = Math.atan2(ds, dx)
        const delta = angle - heading
        // Express both bearings about the current one across ±π.
        const offset = span < Math.PI ? Math.atan2(Math.sin(delta), Math.cos(delta)) : 0
        const left = Math.max(-span, offset + Math.min(edgeA, edgeB) - pad)
        const right = Math.min(span, offset + Math.max(edgeA, edgeB) + pad)
        if (left <= right) {
          visit(next, inView, here, (span < Math.PI ? heading : angle) + (left + right) / 2, (right - left) / 2)
        } else if (left - right < 2 / distance) prepare.add(next)
      }
    }
    visit(room(x, s), true)
    // Both Fisher Square entrances face the same small landing.
    if (s > 127 && x > 84) {
      visit('north', true)
      visit('yard', true)
    }
    return { visible, prepare }
  }
}
