import {
  bicycleHomes,
  bicycleReach,
  poseDistance,
  terrainHeight,
  type BicycleState,
  type Pose,
} from '@camwalk/shared'
import type { Connection } from '../App'

type Slot = {
  saved: BicycleState
  live: BicycleState
  place?: (state: BicycleState) => void
  lastPush: number
}

function moved(a: BicycleState, b: BicycleState) {
  return Math.hypot(a.x - b.x, a.z - b.z) > 0.025 || Math.cos(a.yaw - b.yaw) < 0.9995
}

export function bicycleFleet(me: string, socket: Connection) {
  const slots: Slot[] = bicycleHomes.map(({ x, z, yaw }, id) => {
    const home = { id, x, y: terrainHeight(x, z), z, yaw }
    return { saved: home, live: home, lastPush: -Infinity }
  })

  // Mounts and dismounts are predicted locally. Ignore a snapshot in flight
  // from before the command until the server confirms it or corrects the pose.
  let pending: { id: number; mounted: boolean } | undefined
  function warp() {
    pending = undefined
  }
  function place(slot: Slot, state: BicycleState) {
    slot.saved = slot.live = state
    slot.place?.(state)
  }
  function sync(states: BicycleState[]) {
    for (const state of states) {
      const slot = slots[state.id]
      if (!slot) continue
      if (pending?.id === state.id) {
        if (pending.mounted !== (state.rider === me)) continue
        pending = undefined
      }
      // A full snapshot can reflect an unrelated bike moving. Don't
      // cancel an ongoing local push or wake the other parked bicycles.
      const old = slot.saved
      if (state.rider === old.rider && (state.rider || (!moved(old, state) && old.y === state.y))) continue
      place(slot, state)
    }
  }
  function connect() {
    socket.on('bicycles', sync)
    socket.on('warp', warp)
    socket.emit('bicycles')
    return () => {
      socket.off('bicycles', sync)
      socket.off('warp', warp)
    }
  }

  function attach(id: number, update: (state: BicycleState) => void) {
    const slot = slots[id]
    slot.place = update
    update(slot.live)
    return () => {
      slot.place = undefined
    }
  }

  function nearest(p: Pose) {
    let best: BicycleState | undefined
    let reach = bicycleReach
    for (const { live } of slots) {
      if (live.rider || Math.abs(live.y - p.y) >= 1) continue
      const distance = poseDistance(p, live)
      if (distance > reach) continue
      reach = distance
      best = live
    }
    return best
  }

  function push(slot: Slot, now: number) {
    if (!moved(slot.saved, slot.live)) return
    socket.emit('pushBicycle', slot.live)
    slot.saved = slot.live
    slot.lastPush = now
  }
  function roll(p: Pose, state: BicycleState, now: number) {
    const slot = slots[state.id]
    if (slot.saved.rider) return false
    // Only the nearby walker simulates a push. Once out of reach, leave
    // the frame at the last shared position rather than on a private roll.
    if (
      p.bike ||
      p.seated ||
      p.punt ||
      poseDistance(p, slot.saved) > bicycleReach ||
      Math.abs(p.y - state.y) >= 1 ||
      poseDistance(slot.saved, state) > 1.4
    ) {
      // Changing a sleeping body's transform can wake it for a single
      // step. Don't reset it every frame for a sub-centimetre correction.
      if (moved(slot.saved, state) || Math.abs(slot.saved.y - state.y) > 0.2) place(slot, slot.saved)
      return false
    }
    slot.live = state
    if (now - slot.lastPush >= 100) push(slot, now)
    return true
  }

  function mount(id: number) {
    const slot = slots[id]
    push(slot, performance.now())
    pending = { id, mounted: true }
    place(slot, { ...slot.live, rider: me })
  }
  function park(state: BicycleState) {
    pending = { id: state.id, mounted: false }
    place(slots[state.id], state)
  }
  return { connect, sync, nearest, attach, roll, mount, park }
}

export type BicycleFleet = ReturnType<typeof bicycleFleet>
