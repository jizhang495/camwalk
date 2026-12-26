// Finds room for people on a mapped way, and checks the people already placed in
// client/src/three/life/streets. Run it from the repository root.
//
// node --import tsx tools/streets/life.mts w3994600 w3993178   clear stretches of these ways
// node --import tsx tools/streets/life.mts "Union Lane"        the same for every way of that name
// node --import tsx tools/streets/life.mts near 1239 1060 120  ways and people within 120 m of a place
// node --import tsx tools/streets/life.mts check               people left out, or too close to each other
//
// Each stretch is printed as [segment, offset, from, to], ready for the walks of a
// street file. A star marks one with room for two people side by side. The limits
// are a little stricter than those of server/test/districtRoster.test.ts, so that a
// small change to a pavement later does not break a walk.
import { readdir } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import type { Feature } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { districtRoster, streetCast, type StreetLife } from '../../client/src/three/life/districtRoster'
import { motion } from '../../client/src/three/life/pedestrians'
import { pavementLift } from '../../client/src/three/pavementHeight'
import { unraised } from '../../client/src/three/regional/places'
import { footWidth, profiles, roadSection } from '../../client/src/three/regional/roadSection'
import { nearest, roadWidth, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

export type Stretch = { segment: number; offset: number; from: number; to: number; pair: boolean }
export const step = 0.25
const shoulders = 0.52 // the test asks for 0.44 m of clear ground around each person
const pairLane = 0.46

const folder = new URL('../../client/src/three/life/streets/', import.meta.url)
export async function streetFiles() {
  const sources: Record<string, StreetLife> = {}
  for (const file of (await readdir(folder)).filter((f) => /^w.*\.ts$/.test(f)))
    sources[file] = (await import(new URL(file, folder).href)).default
  return sources
}
export const wayOf = (id: string) => region.roads.find((f) => f.id === id)

/** Metres from the nearest part of the middle line of a way. */
const across = (way: Feature, x: number, z: number) =>
  Math.sqrt(Math.min(...way.points.slice(1).map((b, i) => nearest(x, z, way.points[i], b))))

export const isPath = ({ tags }: Feature) => /^(footway|path)$/.test(tags.highway)
export const isShared = ({ tags }: Feature) =>
  tags.highway === 'cycleway' && /^(designated|yes|permissive)$/.test(tags.foot)

/** Offsets from the middle line where somebody can walk. Paths have both signs, pavements one side each. */
export function offsets(way: Feature, side: -1 | 1) {
  const half = roadWidth(way) / 2
  let from = half + 0.41,
    to = half + footWidth(way) - 0.37
  if (way.tags.highway === 'pedestrian') [from, to] = [0.4, half - 0.5]
  else if (isPath(way)) [from, to] = [0, half - 0.38]
  else if (isShared(way)) [from, to] = [0.7, half - 0.42]
  else if (way.tags.sidewalk === (side < 0 ? 'right' : 'left') || /^(no|separate)$/.test(way.tags.sidewalk))
    return []
  const list: number[] = []
  for (let r = from; r <= to + 1e-6; r += 0.1) list.push((side * Math.round(r * 100)) / 100)
  return list
}

/** Whether a person can stand here without touching a wall, a kerb or the carriageway. */
export function free(way: Feature, x: number, z: number, before?: number) {
  if (!streetClear(x, z, shoulders)) return false
  const y = walkHeight(x, z)
  if (before !== undefined && Math.abs(y - before) > 0.05) return false
  if (way.tags.highway === 'pedestrian') return true
  const gap = across(way, x, z) - roadWidth(way) / 2
  if (isPath(way)) return gap < -0.36
  if (isShared(way)) return gap < -0.4 && gap > 0.66 - roadWidth(way) / 2
  if (gap < 0.37 || gap > footWidth(way) - 0.33) return false
  // Pavements dip where another street joins. A place can lay its own flush paving.
  return !profiles.has(way) || unraised.has(way.id) || pavementLift(x, z) > 0.03
}

/** Every clear, straight stretch at one offset along one segment of a way. */
export function clearRuns(way: Feature, segment: number, offset: number, lanes = [0], least = 6) {
  const { d, point } = roadSection(way, segment)
  const [ax, , az] = point(0, offset, 0),
    [bx, , bz] = point(1, offset, 0)
  const run = Math.hypot(bx - ax, bz - az)
  const u = (bz - az) / run,
    v = (ax - bx) / run
  const found: [number, number][] = []
  let start = -1
  const heights = lanes.map((): number | undefined => undefined)
  const n = Math.floor((d - 1) / step)
  for (let i = 0; i <= n + 1; i++) {
    const s = 0.5 + i * step
    const good =
      i <= n &&
      lanes.every((lane, k) => {
        const [x, , z] = point(s / d, offset, 0)
        const [px, pz] = [x + u * lane, z + v * lane]
        const ok = free(way, px, pz, start < 0 ? undefined : heights[k])
        heights[k] = walkHeight(px, pz)
        return ok
      })
    if (good && start < 0) start = s
    if (!good && start >= 0) {
      if (s - step - start >= least) found.push([start, s - step])
      start = -1
    }
  }
  return found
}

/** The stretches of one side of a way, by segment and offset. */
export function stretches(way: Feature, side: -1 | 1, least = 6): Stretch[] {
  const found: Stretch[] = []
  for (let segment = 0; segment < way.points.length - 1; segment++) {
    if (roadSection(way, segment).d < least + 1) continue
    for (const offset of offsets(way, side)) {
      if (!offset && side < 0) continue
      const wide = clearRuns(way, segment, offset, [-pairLane, pairLane], least)
      for (const [from, to] of clearRuns(way, segment, offset, [0], least))
        found.push({ segment, offset, from, to, pair: wide.some(([a, b]) => a <= from + 1 && b >= to - 1) })
    }
  }
  return found
}

/** People of the given streets who come within 0.74 m of each other in ten minutes. */
export function meetings(sources: Record<string, StreetLife>, only?: (id: string) => boolean) {
  const actors = Object.entries(sources).flatMap(([file, scene]) => {
    const way = wayOf(file.slice(0, -3))
    return way
      ? streetCast(way, scene).map((p, n) => ({
          id: way.id + ' ' + p.action + ' ' + n,
          p,
          at: motion(p),
          box: [
            Math.min(p.x, p.x + p.dx),
            Math.max(p.x, p.x + p.dx),
            Math.min(p.z, p.z + p.dz),
            Math.max(p.z, p.z + p.dz),
          ],
        }))
      : []
  })
  const close: string[] = []
  actors.forEach((a, i) => {
    for (const b of actors.slice(0, i)) {
      if (only && !only(a.id) && !only(b.id)) continue
      if (a.p.speed + b.p.speed === 0 && Math.hypot(a.p.x - b.p.x, a.p.z - b.p.z) > 0.74) continue
      const [w, e, n, s] = a.box,
        [W, E, N, S] = b.box
      if (w > E + 1 || W > e + 1 || n > S + 1 || N > s + 1) continue
      for (let t = 0; t < 600; t += 0.2) {
        const { x, z } = a.at(t),
          q = b.at(t)
        if ((x - q.x) ** 2 + (z - q.z) ** 2 > 0.74 ** 2) continue
        close.push(a.id + ' meets ' + b.id + ' at ' + t.toFixed(1) + ' s')
        break
      }
    }
  })
  return close
}

async function main([word, ...rest]: string[]) {
  if (word === 'check') {
    const sources = await streetFiles()
    const problems = [...districtRoster(sources).missing, ...meetings(sources)]
    console.log(problems.join('\n') || Object.keys(sources).length + ' streets, everybody has room')
    if (problems.length) process.exitCode = 1
    return
  }
  if (word === 'near') {
    const [x, z, r = 120] = rest.map(Number)
    const roster = districtRoster(await streetFiles()).at(x, z)
    const people = [...(roster?.values() ?? [])].filter(
      ({ plan: p }) => Math.sqrt(nearest(x, z, [p.x, p.z], [p.x + p.dx, p.z + p.dz])) < r
    )
    console.log(people.length + ' people from the street files')
    for (const way of region.roads)
      if (across(way, x, z) < r) console.log([way.id, way.tags.highway, way.tags.name ?? ''].join('\t'))
    return
  }
  const ways = [word, ...rest].flatMap((s) => region.roads.filter((f) => f.id === s || f.tags.name === s))
  if (!ways.length) throw Error('Give a way, a street name, near or check')
  for (const way of ways) {
    console.log([way.id, way.tags.highway, way.tags.name ?? '', way.tags.sidewalk ?? ''].join('\t'))
    for (const side of [-1, 1] as const) {
      // The kerb side, the middle and the back of the pavement are enough to choose from.
      const all = offsets(way, side)
      const shown = new Set([0, all.length >> 1, all.length - 1].map((i) => all[i]))
      for (const { segment, offset, from, to, pair } of stretches(way, side, 12))
        if (shown.has(offset))
          console.log('  [' + [segment, offset, from, to].join(', ') + ']' + (pair ? ' *' : ''))
    }
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  await main(process.argv.slice(2))
