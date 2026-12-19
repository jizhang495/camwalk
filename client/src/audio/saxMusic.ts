import type { Pose } from '@camwalk/shared'
import { saxCorner, songOffset, songSeconds } from '../three/life/saxCorner'
import { direction } from './places'
import { decode } from './recordings'

const song = new URL('./music/after-the-rain.mp3', import.meta.url)
const radius = 40

function start(ctx: AudioContext, master: GainNode, buffer: AudioBuffer) {
  const play = ctx.createBufferSource()
  const tone = ctx.createBiquadFilter()
  const gain = ctx.createGain()
  const position = ctx.createStereoPanner()
  play.buffer = buffer
  play.loop = true
  play.loopEnd = Math.min(buffer.duration, songSeconds)
  tone.type = 'lowpass'
  tone.Q.value = 0
  gain.gain.value = 0
  play.connect(tone).connect(gain).connect(position).connect(master)
  play.onended = () => {
    play.disconnect()
    tone.disconnect()
    gain.disconnect()
    position.disconnect()
  }
  play.start(ctx.currentTime, songOffset(Date.now()))
  return {
    set(level: number, pan: number, distanceSq: number) {
      const now = ctx.currentTime
      gain.gain.setTargetAtTime((0.36 * level) / Math.sqrt(1 + distanceSq / 110), now, 0.09)
      position.pan.setTargetAtTime(pan, now, 0.07)
      tone.frequency.setTargetAtTime(1600 + 7400 * level, now, 0.14)
    },
    stop() {
      gain.gain.setTargetAtTime(0, ctx.currentTime, 0.025)
      play.stop(ctx.currentTime + 0.15)
    },
  }
}

// Called at street control rate. Preload within a few steps of earshot.
// A completed download alone can't start playback after a mute or teleport.
export function saxMusic(ctx: AudioContext, master: GainNode, load = decode) {
  let buffer: AudioBuffer | undefined
  let player: ReturnType<typeof start> | undefined
  let retry = 0
  return (ear?: Pick<Pose, 'x' | 'z' | 'yaw'>, moved = true) => {
    const { x, z } = saxCorner
    const d2 = ear ? (x - ear.x) ** 2 + (z - ear.z) ** 2 : Infinity
    if (ear && d2 < 48 ** 2 && !buffer && ctx.currentTime >= retry) {
      retry = Infinity
      load(song).then(
        (audio) => {
          buffer = audio
          retry = 0
        },
        () => {
          retry = ctx.currentTime + 30
        }
      )
    }
    if (!ear || d2 >= radius ** 2) {
      player?.stop()
      player = undefined
      // Release the 6.5 MiB mono buffer once well clear of the junction.
      if (d2 > 70 ** 2) buffer = undefined
    } else if (buffer && (!player || moved)) {
      player ??= start(ctx, master, buffer)
      const { level, pan } = direction(ear, x, z, radius)
      player.set(level, pan, d2)
    }
  }
}
