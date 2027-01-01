import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { boundarySpan } from '../../client/src/three/regional/boundarySpan'
import type { PlacePlan } from '../../client/src/three/regional/places'
import site, { ansteyHallGround } from '../../client/src/three/regional/places/plans/ansteyHall'
import garage, {
  forecourt,
  shellTrumpingtonGround,
} from '../../client/src/three/regional/places/plans/shellTrumpington'
import station, {
  terminal,
  trumpingtonParkRideGround,
} from '../../client/src/three/regional/places/plans/trumpingtonParkRide'

const inside = ([x, z]: Vec2, ring: Vec2[]) =>
  ring.reduce((odd, [x0, z0], i) => {
    const [x1, z1] = ring[(i + 1) % ring.length]
    return z0 > z !== z1 > z && x < x0 + ((z - z0) / (z1 - z0)) * (x1 - x0) ? !odd : odd
  }, false)

const covers = (points: Vec2[][], p: Vec2) => points.some((ring) => inside(p, ring))

function guards(plan: Required<Pick<PlacePlan, 'walls' | 'solids'>>) {
  return [
    ...plan.solids.map(([, points]) => points),
    ...plan.walls.flatMap(([, points, d]) =>
      points.slice(1).map((q, i) => boundarySpan(points[i], q, d).points)
    ),
  ]
}

function checkDrive(id: string, drive: Vec2[], solid: Vec2[][]) {
  for (let i = 1; i < drive.length; i++) {
    const [x, z] = drive[i - 1],
      [a, b] = drive[i]
    const dx = a - x,
      dz = b - z,
      length = Math.hypot(dx, dz)
    for (let t = 0; t < length; t += 0.25)
      for (const side of [-1.8, 0, 1.8]) {
        const p: Vec2 = [x + (dx * t - dz * side) / length, z + (dz * t + dx * side) / length]
        assert.ok(!covers(solid, p), 'blocked ' + id + ' at ' + p)
      }
  }
}

// The open vehicle route reaches the inner courtyard under the clock.
// Its line turns immediately inside the arch and runs between bollards.
test('Anstey Hall keeps the drive through the stable open between the yards', () => {
  const { walks, ceilings } = ansteyHallGround.get('w179268382')!
  const solid = [...[...ansteyHallGround.values()].flatMap((floor) => floor.solid), ...guards(site)]
  const centre: Vec2 = [-463.68, 3446.25]
  assert.ok(covers(ceilings, centre))
  assert.ok(walks.some((w) => w.length >= 2 && w.every((p) => !covers(solid, p))))
  // The 3.6 m service road w32861783 turns at the west mouth of the arch.
  const drive: Vec2[] = [
    [-434.8, 3463.3],
    [-465.9, 3444.9],
    [-492.1, 3433.3],
  ]
  checkDrive('w32861783', drive, solid)
})

test('Only the service passage is open through the historic buildings', () => {
  const rooms: [string, Vec2][] = [
    ['w179268382', [-465.77, 3449.68]], // south of the arch
    ['w179268382', [-461.6, 3442.79]], // north of the arch
    ['w150902643', [-461.32, 3428.54]], // lodge
    ['w150902643', [-466.28, 3420.29]], // closed gate beside the lodge
    ['w32861787', [-520.48, 3457.14]], // north door
  ]
  for (const [id, p] of rooms)
    assert.ok(covers(ansteyHallGround.get(id)!.solid, p), id + ' should be closed at ' + p)
})

test('The Trumpington filling station keeps the pump lanes open and the shop closed', () => {
  const { ceilings, solid } = shellTrumpingtonGround.get('w150899993')!
  const obstacles = [...solid, ...guards(garage)]
  // w4079897 is the 3.6 m through drive on the High Street side.
  checkDrive(
    'w4079897',
    [
      [-331.4, 3463.7],
      [-339.2, 3461.6],
      [-342.2, 3455],
      [-339.8, 3397],
      [-339.4, 3387.2],
      [-336.6, 3382.2],
      [-328, 3382],
    ],
    obstacles
  )
  const { at } = forecourt
  for (const z of [-14.625, -11.441, -8.257]) {
    assert.ok(covers(ceilings, at(4, z)))
    for (let x = -1; x < 13; x += 0.25)
      assert.ok(!covers(obstacles, at(x, z)), 'blocked between pumps at ' + at(x, z))
  }
  assert.ok(covers(obstacles, [-346.739, 3425.242]), 'pump island')
  assert.ok(covers(solid, [-354.742, 3412.053]), 'shop entrance')
  assert.ok(covers(solid, [-345.088, 3412.305]), 'cash machine')
})

test('Trumpington Park & Ride keeps both waiting room doors open and the service wing closed', () => {
  const { ceilings, solid, walks } = trumpingtonParkRideGround.get('w32857850')!
  const obstacles = [...solid, ...guards(station)]
  const { at } = terminal
  // From the path behind the roof to the boarding apron, allow the
  // documented metre of clear width at the automatic doors.
  for (let z = -3; z < 19; z += 0.05) {
    for (const x of [-0.817, -0.32, 0.177]) {
      assert.ok(!covers(obstacles, at(x, z)), 'waiting room aisle blocked at ' + at(x, z))
    }
  }
  assert.ok(covers(ceilings, at(-0.32, 5)))
  assert.ok(walks.some((line) => line.length > 1 && line.every((q) => !covers(obstacles, q))))
  assert.ok(!covers(obstacles, at(5.611, 5.155)), 'public approach to counter')
  assert.ok(covers(solid, at(6.815, 5.155)), 'counter')
  assert.ok(covers(solid, at(11.94, 8.325)), 'service door')
  // The double-decker sits in a separate lay-by beside w465010889.
  checkDrive(
    'w465010889',
    [
      [-667.6, 4044.1],
      [-643.1, 4041.4],
      [-632.7, 4038.8],
    ],
    obstacles
  )
})
