import { pipSpeechSeconds } from '@camwalk/shared/lobby'

// Mono PCM for completed utterances. Count samples instead of game
// frames so a slow frame cannot clip a word or lengthen the listening window.
const rate = 16000
const frame = rate / 50 // 20 ms
const onsetFrames = 10 // 200 ms to catch the start of an uneven syllable
const pauseFrames = 60 // 1.2 seconds to finish a thought
const startPower = 0.01 ** 2 // same threshold as the voice meter
const maxSamples = pipSpeechSeconds * rate

export type PipSpeechEvent = boolean | Int16Array | 'too-long'

export class PipSpeech {
  // Neither the lead-in nor the final pause should eat into the time to ask a question.
  private buffer = new Int16Array(maxSamples + (onsetFrames + pauseFrames) * frame)
  private size = 0
  private energy = 0
  private background = 0
  private onset = new Uint8Array(onsetFrames)
  private lead = 0
  private voiced = 0
  private clearFrames = 0
  private quiet = 0
  private active = false
  private waitForQuiet = false
  private readonly ratio: number
  private remaining: number
  private sum = 0

  constructor(
    sampleRate: number,
    private emit: (event: PipSpeechEvent) => void
  ) {
    this.ratio = this.remaining = sampleRate / rate
  }

  // Average fractional intervals across render quanta, including at 44.1 kHz.
  process(input: Float32Array) {
    for (let i = 0; i < input.length; i++) {
      const sample = input[i]
      let width = 1
      while (this.remaining <= width) {
        const value = (this.sum + sample * this.remaining) / this.ratio
        this.buffer[this.size++] = Math.round(Math.max(-1, Math.min(1, value)) * 32767)
        this.energy += value * value
        if (this.size % frame === 0) this.checkFrame()
        width -= this.remaining
        this.remaining = this.ratio
        this.sum = 0
      }
      this.sum += sample * width
      this.remaining -= width
    }
  }

  private get confirmed() {
    // Accept short, clear words after 200 ms. Require 360 ms for a faint sound.
    return this.voiced >= 10 && (this.clearFrames >= 2 || this.voiced >= 18)
  }

  private checkFrame() {
    const power = this.energy / frame
    this.energy = 0
    // Learn room noise only between words. A softer ending can still be speech.
    if (!this.active && power <= startPower && !this.onset.includes(2))
      this.background += (power - this.background) * 0.1
    const continuePower = Math.min(startPower, Math.max(0.006 ** 2, this.background * 2))
    const loud = power > (this.active ? continuePower : startPower)
    const confirmed = this.confirmed
    if (loud) {
      this.voiced++
      if (power > startPower * 2) this.clearFrames++
      this.quiet = 0
    } else this.quiet++

    // Don't submit unending background noise as a stream of paid turns.
    if (this.waitForQuiet) {
      this.size = this.voiced = this.clearFrames = 0
      if (this.quiet >= pauseFrames) this.waitForQuiet = false
      return
    }

    if (!this.active) {
      // Start on three consecutive loud frames, or four peaks in a quiet room
      // with at least one above the usual threshold.
      this.onset.copyWithin(0, 1)
      const near = this.background < 0.004 ** 2 && power > 0.008 ** 2
      this.onset[onsetFrames - 1] = loud ? 2 : Number(near)
      if (!loud) this.voiced = this.clearFrames = 0
      let peaks = 0
      if (this.onset.includes(2)) {
        for (const value of this.onset) if (value) peaks++
      }
      if (this.voiced < 3 && peaks < 4) {
        // Keep only the onset of a possible word. Isolated clicks never upload.
        if (this.size > onsetFrames * frame) {
          this.buffer.copyWithin(0, this.size - onsetFrames * frame, this.size)
          this.size = onsetFrames * frame
        }
        return
      }
      this.lead = this.size - (onsetFrames - this.onset.findIndex(Boolean)) * frame
      this.onset.fill(0)
      this.voiced = peaks
      this.quiet = 0
      this.active = true
    }
    if (!confirmed && this.confirmed) this.emit(true)

    const end = this.size - this.quiet * frame
    this.waitForQuiet = end - this.lead > maxSamples
    if (!this.waitForQuiet && this.quiet < pauseFrames) return
    if (this.confirmed) {
      // Never upload a cut-off question. Leave up to 120 ms of trailing silence
      // on completed clips and queue the audio before ending the speaking signal.
      if (this.waitForQuiet) this.emit('too-long')
      else {
        const start = Math.max(0, end - maxSamples)
        this.emit(this.buffer.slice(start, Math.min(end + 6 * frame, start + maxSamples)))
      }
      this.emit(false)
    }
    this.size = this.voiced = this.quiet = this.clearFrames = 0
    this.active = false
  }
}

export function pipWav(samples: Int16Array) {
  const header = new DataView(new ArrayBuffer(44))
  header.setUint32(0, 0x52494646) // RIFF
  header.setUint32(4, 36 + samples.byteLength, true)
  header.setUint32(8, 0x57415645) // WAVE
  header.setUint32(12, 0x666d7420) // fmt
  header.setUint32(16, 16, true)
  header.setUint16(20, 1, true) // PCM
  header.setUint16(22, 1, true) // mono
  header.setUint32(24, rate, true)
  header.setUint32(28, rate * 2, true)
  header.setUint16(32, 2, true)
  header.setUint16(34, 16, true)
  header.setUint32(36, 0x64617461) // data
  header.setUint32(40, samples.byteLength, true)
  return new Blob([header, samples], { type: 'audio/wav' })
}
