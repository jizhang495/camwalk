import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PipSpeech, pipWav, type PipSpeechEvent } from '../../client/src/audio/pipSpeech'

function mic(rate = 48000) {
  const events: Exclude<PipSpeechEvent, Int16Array>[] = []
  const clips: Int16Array[] = []
  const speech = new PipSpeech(rate, (value) =>
    value instanceof Int16Array ? clips.push(value) : events.push(value)
  )
  function play(ms: number, level = 0) {
    const input = new Float32Array(128).fill(level)
    for (let remaining = Math.round((rate * ms) / 1000); remaining > 0; remaining -= 128)
      speech.process(remaining >= 128 ? input : input.subarray(0, remaining))
  }
  return { play, events, clips }
}

test('Pip ignores silence and short clicks, and keeps a pause inside one utterance', () => {
  const { play, events, clips } = mic()
  play(2000, 0.003)
  play(40, 0.1)
  play(1400)
  assert.deepEqual(events, [])
  play(200, 0.1)
  play(1100)
  play(260, 0.05)
  play(1180)
  assert.deepEqual(events, [true])
  assert.equal(clips.length, 0)
  play(20)
  assert.deepEqual(events, [true, false])
  assert.equal(clips.length, 1)
  assert.ok(clips[0].length >= 1.56 * 16000 && clips[0].length < 2 * 16000)
  play(300, 0.15)
  play(1200)
  assert.deepEqual(events, [true, false, true, false])
  assert.equal(clips.length, 2)
})

test('A quiet continuation after a pause stays with the first part of the question', () => {
  const { play, clips } = mic()
  play(8000, 0.08)
  play(1000)
  play(6500, -0.007)
  play(1200)
  assert.equal(clips.length, 1)
  assert.ok(clips[0][0] > 0)
  assert.ok(clips[0][15 * 16000] < 0)
})

test('An uneven first syllable can start a question without three consecutive loud frames', () => {
  const { play, clips, events } = mic()
  play(800, 0.003)
  for (let i = 0; i < 12; i++) {
    for (const level of [0.008, 0.005, 0.009, 0.009, 0.011, 0.013]) play(20, level)
  }
  play(1200)
  assert.deepEqual(events, [true, false])
  assert.equal(clips.length, 1)
  assert.ok(clips[0].length >= 1.44 * 16000)
})

test('Room noise and a brief puff stay local while short words and sustained quiet speech get through', () => {
  const { play, clips, events } = mic()
  play(1800, 0.008)
  play(140, 0.08)
  play(1500, 0.008)
  play(280, 0.012)
  play(1500, 0.008)
  assert.deepEqual(events, [])
  assert.equal(clips.length, 0)
  play(220, 0.05)
  play(1300, 0.008)
  play(460, 0.012)
  play(1300, 0.008)
  assert.deepEqual(events, [true, false, true, false])
  assert.equal(clips.length, 2)
})

test('Pip queues the complete clip before signalling the end of speech', () => {
  const events: (boolean | string)[] = []
  const speech = new PipSpeech(16000, (value) => events.push(value instanceof Int16Array ? 'clip' : value))
  speech.process(new Float32Array(8000).fill(0.1))
  speech.process(new Float32Array(19200))
  assert.deepEqual(events, [true, 'clip', false])
})

test('Pip encodes mobile and desktop mic rates as 16 kHz mono PCM WAV', async () => {
  for (const rate of [16000, 44100, 48000]) {
    const { play, clips } = mic(rate)
    play(1000, -0.5)
    play(1220)
    assert.equal(clips.length, 1)
    const data = clips[0]
    assert.equal(data.length, 16000 + 6 * 320)
    assert.equal(data[0], -16383)
    assert.equal(data[15999], -16383)
    assert.equal(data[16000], 0)
    const blob = pipWav(data)
    assert.equal(blob.type, 'audio/wav')
    const bytes = await blob.arrayBuffer()
    const view = new DataView(bytes)
    assert.equal(view.getUint32(0), 0x52494646)
    assert.equal(view.getUint32(4, true), bytes.byteLength - 8)
    assert.equal(view.getUint32(8), 0x57415645)
    assert.equal(view.getUint32(12), 0x666d7420)
    assert.equal(view.getUint16(20, true), 1)
    assert.equal(view.getUint16(22, true), 1)
    assert.equal(view.getUint32(24, true), 16000)
    assert.equal(view.getUint16(34, true), 16)
    assert.equal(view.getUint32(36), 0x64617461)
    assert.equal(view.getUint32(40, true), data.byteLength)
    assert.equal(view.getInt16(44, true), data[0])
  }
})

test('A full 20 seconds of speech fits after waiting for the first word and before the final pause', () => {
  const { play, clips, events } = mic()
  play(3000)
  play(10000, 0.1)
  play(10000, -0.1)
  play(1180)
  assert.deepEqual(events, [true])
  assert.equal(clips.length, 0)
  play(20)
  assert.deepEqual(events, [true, false])
  assert.equal(clips.length, 1)
  assert.equal(pipWav(clips[0]).size, 640044)
  assert.ok(clips[0][0] > 0)
  assert.ok(clips[0].at(-1)! < 0)
})

test('Overlong speech is discarded once and a new question can start after a pause', () => {
  const { play, clips, events } = mic()
  play(42000, 0.2)
  play(1100)
  play(1000, 0.2)
  assert.deepEqual(events, [true, 'too-long', false])
  assert.equal(clips.length, 0)
  play(1200)
  play(220, 0.2)
  play(1200)
  assert.deepEqual(events, [true, 'too-long', false, true, false])
  assert.equal(clips.length, 1)
  assert.ok(clips[0].length < 0.5 * 16000)
})
