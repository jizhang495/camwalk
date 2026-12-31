import type { Kit } from '../kit'
import type { roadSection } from './roadSection'

// N Chadwick, Cambridge Station, 29 Oct 2014, https://www.geograph.org.uk/photo/4303064
// and Cambridge Sorting Office, 3 Jun 2016, https://www.geograph.org.uk/photo/5224062.
// The survey keeps railway and bridge tags only. Limit raised steel and
// rusty ballast to these approaches, clear of the mapped level crossings.
export const stationTracks = new Set([
  // Platform points, including both diagonals of the crossover.
  'w707026743',
  'w406313122',
  'w406313123',
  'w707026740',
  'w707026744',
  // Through tracks and sidings beside the platforms and sorting office.
  'w4276085',
  'w105682091',
  'w342210301',
  'w342210297',
  'w34695112',
  'w105220143',
  'w105220140',
  'w1338022412',
  'w208455504',
  'w208455535',
  'w208455551',
  'w692798717',
  'w692798716',
  'w692798715',
  // Hills Road bridge and its southern approach, Geograph 7171006, 17 April 2022.
  'w208455508',
  'w208455509',
  'w208455521',
  'w208455522',
  'w311689657',
  'w311689660',
  'w707026741',
  'w1196414284',
  'w1196414285',
])

export function stationRails(
  k: Pick<Kit, 'tri' | 'groundWall'>,
  { point, half }: ReturnType<typeof roadSection>,
  y: number,
  ballast: string
) {
  // Enlarge the shared aggregate chips to an estimated 3–5 cm. Keep
  // world UVs across mitres and the overlapping beds at the points.
  const a = point(0, -half, y),
    b = point(0, half, y),
    c = point(1, half, y),
    d = point(1, -half, y)
  const uv = ([x, , z]: typeof a): [number, number] => [x * 0.25, -z * 0.25]
  k.tri(a, b, c, ballast, [uv(a), uv(b), uv(c)])
  k.tri(a, c, d, ballast, [uv(a), uv(c), uv(d)])

  // Gauge between the running faces. Estimate 60 mm of polished crown
  // over 160 mm of dark web, clipped to the same terrain as the sleepers.
  const head = y + 0.16
  for (const left of [-0.7775, 0.7175]) {
    const right = left + 0.06
    const p = point(0, left, head),
      q = point(0, right, head),
      r = point(1, right, head),
      s = point(1, left, head)
    k.tri(p, q, r, 'metal:#85837f')
    k.tri(p, r, s, 'metal:#85837f')
    k.groundWall(point(0, left, y), p, s, point(1, left, y), 'metal:#42332c')
    k.groundWall(point(1, right, y), r, q, point(0, right, y), 'metal:#42332c')
  }
}
