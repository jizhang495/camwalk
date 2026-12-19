import type { Pose } from '@camwalk/shared'
import type { Conditions } from '../three/life/conditions'
import { listenToStreet, type StreetSource } from '../three/life/sources'
import { direction, strides, surroundings, type Focus } from './places'
import { sampleRate, type Effect } from './synthesis'

export type Listening = Conditions & { talking: boolean }
const random = (lo: number, hi: number) => lo + Math.random() * (hi - lo)
const ranges = { car: 40, bus: 44, cycle: 19, punt: 26 }
type Moving = Focus & { speed: number; time: number }
const silent: Moving = { level: 0, pan: 0, speed: 0, time: -Infinity }

// The unmuted game keeps one bank (<1.3 MiB) across room changes. No
// microphone or remote audio is sampled. Worker failure leaves voice and
// normal control sounds available, and the next unmute retries loading.
let bank: Promise<Map<Effect, AudioBuffer>> | undefined
function loadBank(ctx: AudioContext) {
  return new Promise<Map<Effect, AudioBuffer>>((resolve, reject) => {
    const worker = new Worker(new URL('./effects.worker.ts', import.meta.url), { type: 'module' })
    worker.onerror = reject
    worker.onmessage = ({ data }: MessageEvent<[Effect, Float32Array][]>) => {
      const sounds = new Map<Effect, AudioBuffer>()
      for (const [name, pcm] of data) {
        const buffer = ctx.createBuffer(1, pcm.length, sampleRate)
        buffer.getChannelData(0).set(pcm)
        sounds.set(name, buffer)
      }
      resolve(sounds)
    }
  })
}

export function streetSound(
  ctx: AudioContext,
  listener: { current: Pose },
  conditions: { current: Listening }
) {
  let stopped = false
  let stop: (() => void) | undefined
  bank ??= loadBank(ctx)
  bank.then(
    (samples) => {
      if (!stopped) stop = mixStreet(ctx, listener, conditions, samples)
    },
    () => {
      bank = undefined
    }
  )
  return () => {
    stopped = true
    stop?.()
  }
}

// Voice chat stays on its own graph. Only game sounds pass through this
// gain. Everything below uses the AudioContext clock.
function mixStreet(
  ctx: AudioContext,
  listener: { current: Pose },
  conditions: { current: Listening },
  samples: Map<Effect, AudioBuffer>
) {
  const master = ctx.createGain()
  master.gain.value = 0
  master.connect(ctx.destination)
  const active = new Set<AudioBufferSourceNode>()
  type Anchor = 'market' | 'square' | 'parade' | 'mary' | 'trinity'
  const anchored = new Map<AudioBufferSourceNode, (now: number) => void>()
  let field: ReturnType<typeof surroundings>
  function source(kind: Effect, pan: number, level: number) {
    const play = ctx.createBufferSource(),
      position = ctx.createStereoPanner(),
      gain = ctx.createGain()
    play.buffer = samples.get(kind)!
    position.pan.value = pan
    gain.gain.value = level
    gain.connect(position).connect(master)
    active.add(play)
    play.onended = () => {
      active.delete(play)
      anchored.delete(play)
      play.disconnect()
      gain.disconnect()
      position.disconnect()
      if (!active.size) master.disconnect()
    }
    return { play, gain, position }
  }
  function shot(kind: Effect, volume: number, where: number | Anchor, pitch = 1, delay = 0) {
    const anchor = typeof where === 'number' ? undefined : field[where]
    const level = volume * (anchor?.level ?? 1)
    if (level < 0.0003 || active.size >= 24) return
    const { play, gain, position } = source(kind, typeof where === 'number' ? where : field[where].pan, level)
    // Long bell tails and voices stay at their source as the listener turns
    // or changes location, including delayed replies after a teleport.
    if (typeof where !== 'number')
      anchored.set(play, (now) => {
        gain.gain.setTargetAtTime(volume * field[where].level, now, 0.1)
        position.pan.setTargetAtTime(field[where].pan, now, 0.08)
      })
    play.connect(gain)
    play.playbackRate.value = pitch
    play.start(ctx.currentTime + delay)
  }
  // One shared noise buffer. Filter and crossfade beds at control rate,
  // including their stereo image as the listener turns.
  function bed(hz: number, type: BiquadFilterType = 'lowpass') {
    const { play, gain, position } = source('noise', 0, 0)
    const filter = ctx.createBiquadFilter()
    filter.type = type
    filter.frequency.value = hz
    filter.Q.value = 0.65
    play.loop = true
    play.playbackRate.value = random(0.79, 1.12)
    play.connect(filter).connect(gain)
    play.start(0, random(0, 3))
    let previous = 0,
      balance = 0,
      frequency = hz
    return (level: number, pan = 0, freq = hz) => {
      const t = ctx.currentTime
      if (level !== previous) gain.gain.setTargetAtTime(level, t, 0.26)
      previous = level
      if (!level) return
      if (pan !== balance) position.pan.setTargetAtTime(pan, t, 0.14)
      if (freq !== frequency) filter.frequency.setTargetAtTime(freq, t, 0.23)
      balance = pan
      frequency = freq
    }
  }
  const wind = bed(245),
    trees = bed(1500, 'bandpass'),
    shower = bed(3600, 'bandpass')
  const river = bed(795),
    roads = bed(159),
    tyres = bed(640, 'bandpass')
  const moving: Record<StreetSource, Moving> = { car: silent, bus: silent, cycle: silent, punt: silent }
  const stopListening = listenToStreet((kind, x, z, speed) => {
    const f = direction(listener.current, x, z, ranges[kind])
    const t = ctx.currentTime
    if (t - moving[kind].time > 0.025 || f.level >= moving[kind].level) moving[kind] = { ...f, speed, time: t }
  })
  const nearby = (kind: StreetSource) => (ctx.currentTime - moving[kind].time < 0.32 ? moving[kind] : silent)
  const step = strides()
  let side = 1
  let last: Pose | undefined
  const start = ctx.currentTime
  let nextSplash = 0,
    nextQuack = start + 2,
    nextSong = start + random(1, 5),
    nextVoice = 0
  let nextBell = start + random(8, 19),
    nextBike = start + 2,
    nextPunt = 0
  let gain = 0
  function tick() {
    const now = ctx.currentTime
    const { night, rain, talking } = conditions.current
    const target = document.hidden || ctx.state !== 'running' ? 0 : talking ? 0.21 : 0.68
    if (target !== gain) {
      gain = target
      master.gain.setTargetAtTime(target, now, target ? 0.15 : 0.035)
    }
    if (!gain) return
    const p = listener.current
    if (!last || last.x !== p.x || last.z !== p.z || last.yaw !== p.yaw) {
      field = surroundings(p)
      for (const follow of anchored.values()) follow(now)
    }
    last = p
    const { water, leaves, traffic, market, square, parade, mary, trinity, ducks } = field
    const car = nearby('car'),
      bus = nearby('bus'),
      cycle = nearby('cycle'),
      punt = nearby('punt')
    const motor = car.level > bus.level ? car : bus
    const pass = motor.level * Math.min(1, motor.speed / 7)
    const gust = 0.55 + 0.17 * Math.sin(now * 0.56) + 0.23 * Math.sin(now * 0.177 + 0.55 * Math.sin(now * 0.44))
    wind(0.021 + (rain ? 0.047 : 0.021) * gust, 0.2 * Math.sin(now * 0.21), 180 + gust * 170)
    trees(leaves.level * (0.007 + 0.019 * gust), leaves.pan * 0.55, 840 + gust * 1150)
    shower(rain ? 0.038 + 0.023 * gust : 0, 0.09 * Math.sin(now * 0.63))
    river(water.level * (0.04 + 0.014 * Math.sin(now * 1.45)), water.pan * 0.75)
    roads(
      (night ? 0.041 : 0.08) * traffic.level + 0.047 * motor.level,
      motor.level ? motor.pan : traffic.pan * 0.6,
      150 + 130 * pass
    )
    tyres(
      0.036 * pass + 0.013 * cycle.level * Math.min(1, cycle.speed / 4),
      pass > 0.1 ? motor.pan : cycle.pan,
      pass > 0.1 ? 730 : 1700
    )
    if (step(p, now)) {
      const ground = field.wood.level ? 'wood' : field.grit.level ? 'grit' : 'stone'
      shot(ground, random(0.114, 0.154), side * 0.105, random(0.86, 1.12))
      if (rain) shot('lap', 0.022, side * 0.1, 1.85)
      side = -side
    }
    if (water.level && now >= nextSplash) {
      shot('lap', water.level * random(0.045, 0.073), water.pan, random(0.7, 1.45))
      nextSplash = now + random(0.38, 2.1)
    }
    if (punt.level && punt.speed > 0.16 && now >= nextPunt) {
      shot('lap', punt.level * 0.12, punt.pan, 0.76)
      nextPunt = now + random(2.1, 3.9)
    }
    if (ducks.level && now >= nextQuack) {
      const pitch = random(0.82, 1.13)
      shot('duck', 0.044 * ducks.level, ducks.pan, pitch)
      if (Math.random() < 0.58) shot('duck', 0.03 * ducks.level, ducks.pan, pitch * 0.92, 0.27)
      nextQuack = now + random(7, 21) * (night ? 3 : 1)
    }
    if (!night && leaves.level && now >= nextSong) {
      const pitch = random(0.67, 1.22)
      const level = leaves.level * (rain ? 0.008 : 0.017)
      shot('bird', level, leaves.pan, pitch)
      shot('bird', level * 0.74, leaves.pan, pitch * random(0.84, 1.27), random(0.14, 0.34))
      if (Math.random() < 0.47) shot('bird', level * 0.66, leaves.pan, pitch * 0.88, 0.49)
      nextSong = now + random(3.3, 10) * (rain ? 2 : 1)
    }
    if (cycle.level > 0.38 && cycle.speed > 1 && now >= nextBike) {
      shot('ring', 0.05 * cycle.level, cycle.pan, random(0.9, 1.1))
      nextBike = now + random(17, 42)
    }
    if (now >= nextVoice) {
      const hub = market.level > square.level ? 'market' : 'square'
      const crowd = field[hub].level > parade.level ? hub : 'parade'
      if (field[crowd].level) {
        shot('voices', night ? 0.018 : rain ? 0.062 : 0.112, crowd, random(0.81, 1.14))
        nextVoice = now + random(1.15, 2.25) * (night ? 4 : 1)
      }
    }
    // Condensed, illustrative clock calls. Trinity replies on a higher bell.
    if (!night && now >= nextBell && (mary.level || trinity.level)) {
      const college = trinity.level > mary.level
      const at = college ? 'trinity' : 'mary'
      shot('bell', 0.051, at, college ? 0.69 : 0.92)
      shot('bell', 0.043, at, college ? 1.17 : 0.73, 1.42)
      nextBell = now + random(78, 146)
    }
  }
  const timer = window.setInterval(tick, 80)
  document.addEventListener('visibilitychange', tick)
  return () => {
    stopListening()
    window.clearInterval(timer)
    document.removeEventListener('visibilitychange', tick)
    const now = ctx.currentTime
    master.gain.setTargetAtTime(0, now, 0.012)
    for (const node of active) node.stop(now + 0.08)
  }
}
