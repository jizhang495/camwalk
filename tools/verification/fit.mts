// Fit an eye and lens to marked corners in a real photograph, without a renderer.
// See README.md for the field order and units of the seven camera parameters.
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { photoSites } from './photo.mjs'

type Landmark = [world: [x: number, z: number, elevation: number], column: number, row: number, sigma?: number]
type Controls = { id: string; landmarks: Landmark[]; uncertainty: number[] }
const radians = Math.PI / 180
const dot = (a: number[], b: number[]) => a.reduce((sum, x, i) => sum + x * b[i], 0)

// The camera in verify.tsx turns from north, pitches about local X and rolls
// about local Z. Image rows run downwards. Reject points behind the eye.
function project(pose: number[], [u, v, y]: Landmark[0], width: number, height: number) {
  const [x, z, bearing, pitch, vfov, roll, eye] = pose
  const h = bearing * radians
  const r = roll * radians
  const forward = (u - x) * Math.sin(h) - (v - z) * Math.cos(h)
  const depth = forward * Math.cos(pitch) + (y - eye) * Math.sin(pitch)
  if (depth <= 0) return [Infinity, Infinity]
  const scale = height / (2 * Math.tan(vfov * radians * 0.5) * depth)
  const side = scale * ((u - x) * Math.cos(h) + (v - z) * Math.sin(h))
  const down = scale * (forward * Math.sin(pitch) - (y - eye) * Math.cos(pitch))
  return [
    width / 2 + side * Math.cos(r) - down * Math.sin(r),
    height / 2 + side * Math.sin(r) + down * Math.cos(r),
  ]
}

// Solve the damped normal equations for one Levenberg–Marquardt step.
// The prior adds an identity block to the Jacobian. Even a flat facade
// leaves the small system positive definite.
function step(columns: number[][], errors: number[], damping: number) {
  const rows = columns.map((a, i) => [
    ...columns.map((b, j) => dot(a, b) * (i === j ? 1 + damping : 1)),
    -dot(a, errors),
  ])
  for (let i = 0; i < rows.length; i++) {
    const divisor = rows[i][i]
    rows[i] = rows[i].map((v) => v / divisor)
    for (let j = 0; j < rows.length; j++) {
      if (j === i) continue
      const factor = rows[j][i]
      rows[j] = rows[j].map((v, k) => v - factor * rows[i][k])
    }
  }
  return rows.map((row) => row.at(-1)!)
}

export function fitPhoto<T extends Controls>({ landmarks, uncertainty, ...source }: T) {
  const [site] = photoSites([source])
  const { id, pos, heading, pitch, vfov, rollDeg = 0, eyeY, viewport } = site
  assert(eyeY !== undefined, id + ' needs an absolute starting eyeY')
  const start: number[] = [...pos, heading, pitch, vfov, rollDeg, eyeY]
  assert(
    Array.isArray(uncertainty) &&
      uncertainty.length === start.length &&
      uncertainty.every((v) => Number.isFinite(v) && v >= 0),
    id + ' needs seven non-negative camera uncertainties'
  )
  assert(Array.isArray(landmarks) && landmarks.length, id + ' needs image landmarks')
  assert(
    2 * landmarks.length >= uncertainty.filter((v) => v > 0).length,
    id + ' needs more landmarks or fixed camera parameters'
  )
  for (const [point, x, y, sigma = 1] of landmarks) {
    assert(
      Array.isArray(point) && point.length === 3 && [...point, x, y, sigma].every(Number.isFinite) && sigma > 0,
      id + ' needs finite world and image coordinates and positive pixel errors'
    )
  }

  // Optimize in units of the supplied uncertainties. A zero fixes that
  // parameter. The initial pose breaks ties between lens and distance.
  const camera = (offset: number[]) => start.map((v, i) => v + uncertainty[i] * offset[i])
  const pixels = (pose: number[]) =>
    landmarks.map(([point]) => project(pose, point, viewport.width, viewport.height))
  function residuals(offset: number[]) {
    return pixels(camera(offset))
      .flatMap(([x, y], i) => {
        const [, u, v, sigma = 1] = landmarks[i]
        return [(x - u) / sigma, (y - v) / sigma]
      })
      .concat(offset)
  }
  let offset = start.map(() => 0)
  let errors = residuals(offset)
  assert(errors.every(Number.isFinite), id + ' has a landmark behind the starting camera')
  let damping = 0.001
  for (let n = 0; n < 60; n++) {
    const columns = offset.map((_, i) => {
      const point = offset.slice()
      point[i] += 1e-5
      return residuals(point).map((v, j) => (v - errors[j]) * 1e5)
    })
    const delta = step(columns, errors, damping)
    if (dot(delta, delta) < 1e-14) break
    const trial = offset.map((v, i) => v + delta[i])
    const [, , , tilt, field] = camera(trial)
    const next = residuals(trial)
    if (Math.abs(tilt) < Math.PI / 2 && field > 0 && field < 180 && dot(next, next) < dot(errors, errors)) {
      offset = trial
      errors = next
      damping = Math.max(1e-9, damping / 3)
    } else damping *= 10
  }
  const pose = camera(offset)
  const [x, z, bearing, tilt, field, roll, eye] = pose
  const photo = {
    ...source,
    pos: [x, z],
    heading: ((bearing % 360) + 360) % 360,
    pitch: tilt,
    vfov: field,
    rollDeg: roll,
    eyeY: eye,
  }
  const distances = pixels(pose).map(([u, v], i) => Math.hypot(u - landmarks[i][1], v - landmarks[i][2]))
  return { photo, distances, rms: Math.sqrt(dot(distances, distances) / distances.length) }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const [, , input, output] = process.argv
  assert(input && output, 'Use node --import tsx tools/verification/fit.mts controls.json cameras.json')
  const entries = JSON.parse(readFileSync(input, 'utf8').trimStart())
  photoSites(entries)
  const cameras = entries.map((entry: Controls) => {
    const { photo, distances, rms } = fitPhoto(entry)
    const worst = distances.indexOf(Math.max(...distances))
    console.log(
      `${entry.id} · ${rms.toFixed(2)} px RMS · point ${worst + 1} misses by ${distances[worst].toFixed(2)} px`
    )
    return photo
  })
  photoSites(cameras)
  writeFileSync(output, JSON.stringify(cameras, null, 2) + '\n', { flag: 'wx' })
}
