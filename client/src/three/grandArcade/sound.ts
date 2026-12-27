import type { Pose } from '@camwalk/shared'
import type { Excerpt } from '../../audio/marketSound'
import { sampleRate } from '../../audio/synthesis'
import { gameVolume } from '../../audio/volume'
import {
  arcadeFloor,
  doorLocal,
  doorPoint,
  hallHalf,
  hallLocal,
  hallStart,
  hallStop,
  lobbyWidth,
} from '../arcadePlan'

const [x, z] = doorPoint
const door = { x, z, y: arcadeFloor, radius: 12 }

// Fade across three metres each side of the doors. The lobby turns
// slightly into the hall, which ends at the screen under the bridges.
export function arcadeCover(p: Pose) {
  if (Math.abs(p.x - x) > hallStop || Math.abs(p.z - z) > hallStop) return 0
  if (p.y < arcadeFloor - 1 || p.y > arcadeFloor + 3) return 0
  const [u, s] = hallLocal(p.x, p.z)
  // Overlap the angled return so hugging the right jamb never admits rain.
  if (s >= hallStart - 0.5) return s <= hallStop && Math.abs(u) <= hallHalf ? 1 : 0
  const [across, depth] = doorLocal(p.x, p.z)
  if (Math.abs(across) > lobbyWidth) return 0
  const t = Math.max(0, Math.min(1, 0.5 - depth / 6))
  return t * t * (3 - 2 * t)
}

// A geared drive under the rush of air, then the rubber stop seating.
// Both directions share one short mono sample. Only closing plays its tail.
function mechanism(ctx: AudioContext, seconds: number) {
  const duration = seconds + 0.08
  const buffer = ctx.createBuffer(1, Math.ceil(sampleRate * duration), sampleRate)
  const data = buffer.getChannelData(0)
  let phase = 0,
    air = 0
  for (let i = 0; i < data.length; i++) {
    const t = i / sampleRate
    air += 0.17 * (2 * Math.random() - 1 - air)
    if (t < seconds) {
      const ramp = Math.min(1, t / 0.12, (seconds - t) / 0.17)
      const speed = ramp * ramp * (3 - 2 * ramp)
      phase += (2 * Math.PI * (118 + speed * 86)) / sampleRate
      data[i] = speed * (air + 0.145 * Math.sin(phase) + 0.047 * Math.sin(phase * 3.08))
    } else {
      const age = t - seconds
      const tap = Math.min(1, age * 400) * Math.exp(-90 * age)
      data[i] = tap * (0.54 * Math.sin(2 * Math.PI * 302 * age) + air)
    }
  }
  return { open: { buffer, offset: 0, duration: seconds }, close: { buffer, offset: 0, duration } }
}

type Play = (clip: Excerpt, level: number, site: typeof door) => AudioBufferSourceNode | undefined
let swing: ((opening: boolean, seconds: number) => void) | undefined

// Only the active walk listens. Never queue a sound while muted or loading.
export function reportArcadeDoor(opening: boolean, seconds: number) {
  try {
    swing?.(opening, seconds)
  } catch (error) {
    // A disconnected audio device must never interrupt a crossing.
    console.warn('Could not play Grand Arcade doors', error)
  }
}

export function listenToArcadeDoor(
  ctx: AudioContext,
  listener: { current: Pose },
  play: Play,
  cancel: (source: AudioBufferSourceNode) => void
) {
  let sample: ReturnType<typeof mechanism> | undefined
  let motor: AudioBufferSourceNode | undefined
  function stop() {
    if (motor) cancel(motor)
    motor = undefined
  }
  function move(opening: boolean, seconds: number) {
    stop()
    const p = listener.current
    if (document.hidden || ctx.state !== 'running' || !gameVolume.audible()) return
    if (Math.hypot(p.x - x, p.z - z) >= door.radius || seconds < 0.04) return
    // A short reversal should not evict the normal full-length stroke.
    const clip = sample?.open.duration === seconds ? sample : mechanism(ctx, seconds)
    if (!sample || seconds > sample.open.duration) sample = clip
    motor = play(opening ? clip.open : clip.close, 0.026, door)
  }
  swing = move
  return {
    stop,
    dispose() {
      stop()
      if (swing === move) swing = undefined
    },
  }
}
