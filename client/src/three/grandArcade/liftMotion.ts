type Phase = 'closed' | 'opening' | 'open' | 'closing' | 'moving'
type Sensors = {
  occupied?: boolean // Local passenger, clear of the sill
  blocked?: boolean // Anyone crossing this car's doorway
  remoteY?: number // Another passenger's feet, in the same frame as stops
}

export const liftStroke = 0.8
const dwell = 3
function ease(t: number) {
  return t * t * (3 - 2 * t)
}

// Each shaft has one independent car. Floor numbers are indices into its
// ascending stops, so a lower ground floor needs no special treatment.
export function liftMotion(stops: readonly number[], initial = 0) {
  const calls = new Set<number>()
  let choice: number | undefined
  let door = 0
  let hold = 0
  let from = stops[initial]
  let travel = 0
  const car = {
    y: from,
    floor: initial,
    target: initial,
    phase: 'closed' as Phase,
    get open() {
      return ease(door)
    },
    get passable(): boolean {
      return car.phase === 'open'
    },
    get idle(): boolean {
      return car.phase === 'closed' && !calls.size && choice === undefined
    },
    get indicator(): number {
      return nearest(car.y)
    },
    called(floor: number) {
      return calls.has(floor)
    },
    call(floor: number) {
      if (!valid(floor)) return false
      if (floor !== car.floor || !car.passable) calls.add(floor)
      if (car.phase !== 'moving' && car.floor === floor) openDoors()
      return true
    },
    choose(floor: number) {
      if (!car.passable || !valid(floor)) return false
      car.target = floor
      choice = floor === car.floor ? undefined : floor
      hold = dwell
      return true
    },
    step,
  }

  function valid(floor: number) {
    return Number.isInteger(floor) && floor >= 0 && floor < stops.length
  }

  function nearest(y: number) {
    for (let i = 1; i < stops.length; i++) {
      if (y < (stops[i - 1] + stops[i]) / 2) return i - 1
    }
    return stops.length - 1
  }

  function openDoors() {
    hold = dwell
    car.phase = door === 1 ? 'open' : 'opening'
  }

  function depart(floor: number) {
    from = car.y
    travel = 0
    car.target = floor
    car.phase = 'moving'
  }

  // Poses carry no button events. An observer can follow a rider between
  // landings, then coast to the next landing if the rider disconnects.
  function follow(y: number) {
    const landing = nearest(y)
    if (Math.abs(y - stops[landing]) < 0.06) {
      if (car.floor !== landing) door = 0
      car.floor = car.target = landing
      car.y = stops[landing]
      openDoors()
      return
    }
    const above = y < stops[landing] ? landing : landing + 1
    const down = y < car.y || (y === car.y && car.target < car.floor)
    car.floor = down ? above : above - 1
    car.y = y
    door = 0
    depart(down ? above - 1 : above)
  }

  function step(dt: number, { occupied, blocked, remoteY }: Sensors = {}) {
    if (!(dt > 0) || !Number.isFinite(dt)) return
    // A reconnect can restore the passenger inside a parked car.
    if (occupied && choice === undefined && car.phase === 'closed') openDoors()
    const remote =
      !occupied &&
      !blocked &&
      choice === undefined &&
      remoteY !== undefined &&
      remoteY >= stops[0] - 0.05 &&
      remoteY <= stops[stops.length - 1] + 0.05
    if (remote) {
      follow(remoteY)
      if (car.phase === 'moving') return
    }

    // Carry time across phase boundaries so slower frames don't lengthen
    // the ride. A passenger waiting to choose a floor holds the car.
    for (;;) {
      const wait = blocked || remote || (occupied && choice === undefined)
      if (car.phase === 'closed') {
        if (wait || (choice === undefined && !calls.size)) return
        const next = choice ?? calls.values().next().value
        if (next === undefined) return
        depart(next)
      }
      if (dt <= 0) return
      if (car.phase === 'moving') {
        const distance = stops[car.target] - from
        const duration = 1 + Math.abs(distance) / 2
        if (dt < duration - travel) {
          travel += dt
          car.y = from + distance * ease(travel / duration)
          return
        }
        dt -= duration - travel
        car.y = stops[car.target]
        car.floor = car.target
        choice = undefined
        openDoors()
        continue
      }

      // Reverse a closing stroke without resetting its position.
      if (wait && car.phase === 'closing') openDoors()
      if (car.phase === 'open') {
        if (wait) {
          hold = dwell
          return
        }
        if (choice !== undefined) hold = 0
        if (dt < hold) {
          hold -= dt
          return
        }
        dt -= hold
        car.phase = 'closing'
      }
      const opening = car.phase === 'opening'
      const remaining = (opening ? 1 - door : door) * liftStroke
      if (dt < remaining) {
        door += opening ? dt / liftStroke : -dt / liftStroke
        return
      }
      dt -= remaining
      door = opening ? 1 : 0
      car.phase = opening ? 'open' : 'closed'
      // A remote pose can pass through a landing height without stopping.
      if (opening) calls.delete(car.floor)
    }
  }
  return car
}

export type LiftMotion = ReturnType<typeof liftMotion>
