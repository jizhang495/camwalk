import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test, type TestContext } from 'node:test'
import { marketStalls, rizzImpactMs, type Pose } from '@camwalk/shared'
import { streetSound, type Listening } from '../../client/src/audio/streetSound'
import { durations, sampleRate, synthesise } from '../../client/src/audio/synthesis'
import { gameVolume, voiceVolume } from '../../client/src/audio/volume'
import { arcadeFloor, arcadePoint, doorPoint, hallPoint } from '../../client/src/three/arcadePlan'
import { arcadeDeck, shafts } from '../../client/src/three/grandArcade/decks'
import { jlStreetDeck, jlStreetEntrances, jlStreetPoint } from '../../client/src/three/grandArcade/jlStreetPlan'
import { libraryDoor, libraryFloor, libraryHeights } from '../../client/src/three/grandArcade/libraryPlan'
import { liftStroke } from '../../client/src/three/grandArcade/liftMotion'
import { liftPoint } from '../../client/src/three/grandArcade/liftPlan'
import { church, fisher, north, petty, rise } from '../../client/src/three/grandArcade/plan'
import {
  arcadeCover,
  reportArcadeDoor,
  reportJohnLewisDoor,
  reportLibraryDoor,
  reportLiftDoor,
} from '../../client/src/three/grandArcade/sound'
import { saxCorner } from '../../client/src/three/life/saxCorner'
import { reportStreetSound } from '../../client/src/three/life/sources'

const pose = (x: number, z: number): Pose => ({ x, z, y: 0, pitch: 0, yaw: 0 })
const dock = pose(-108, 268.8)
const sax = pose(saxCorner.x, saxCorner.z)
const stall = marketStalls.find((s) => s.kind === 'bakery')!
const shop = pose(stall.x + Math.sin(stall.yaw), stall.z + Math.cos(stall.yaw))
const settle = () => new Promise<void>((resolve) => setImmediate(resolve))

// Capture the last envelope sent to each Web Audio node. Advancing the
// context clock separately from the timer simulates a slow render.
class Param {
  value = 0
  target = { value: 0, at: 0, time: 0 }
  cancelScheduledValues() {}
  linearRampToValueAtTime(value: number) {
    this.value = value
  }
  setValueAtTime(value: number, at: number) {
    this.target = { value, at, time: 0 }
  }
  setTargetAtTime(value: number, at: number, time: number) {
    this.target = { value, at, time }
  }
}

class Output {
  input?: Output
  next?: Output
  connect(to: Output) {
    to.input = this
    this.next = to
    return to
  }
  disconnect() {}
}
class Gain extends Output {
  gain = new Param()
}
class Source extends Output {
  playbackRate = new Param()
  loop = false
  buffer?: { file: string; frames?: number; getChannelData?: () => Float32Array }
  when = 0
  offset?: number
  duration?: number
  end?: number
  start(when: number, offset?: number, duration?: number) {
    this.when = when
    this.offset = offset
    this.duration = duration
  }
  stop(end: number) {
    this.end = end
  }
  get gain() {
    const node = this.next instanceof Gain ? this.next : this.next?.next
    assert.ok(node instanceof Gain)
    return node.gain.target
  }
  get pan() {
    const node = this.next?.next
    assert.ok(node && 'pan' in node && node.pan instanceof Param)
    return node.pan
  }
}

async function setup(t: TestContext, start: Pose) {
  let tick: () => void
  const timers = {
    setInterval(run: () => void) {
      tick = run
      return 1
    },
    clearInterval() {},
  }
  const page = Object.assign(new EventTarget(), { hidden: false })
  class Worker {
    onmessage!: (message: unknown) => void
    constructor() {
      queueMicrotask(() =>
        this.onmessage({
          data: Object.entries(durations).map(([name, seconds]) => [
            name,
            new Float32Array(Math.ceil(seconds * sampleRate)),
          ]),
        })
      )
    }
  }
  class OfflineAudioContext {
    async decodeAudioData(file: string) {
      return { duration: 18, file }
    }
  }
  t.mock.method(globalThis, 'fetch', async (url: URL) => ({ ok: true, arrayBuffer: async () => url.pathname }))
  for (const [key, value] of Object.entries({ window: timers, document: page, Worker, OfflineAudioContext })) {
    const old = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { value, configurable: true })
    t.after(() => {
      if (old) Object.defineProperty(globalThis, key, old)
      else Reflect.deleteProperty(globalThis, key)
    })
  }
  const clips: Source[] = []
  const ctx = {
    state: 'running',
    currentTime: 0,
    destination: new Output(),
    async decodeAudioData(file: string) {
      return { duration: 0.36, file }
    },
    createBuffer(_channels: number, frames: number) {
      const data = new Float32Array(frames)
      return { file: '', frames, getChannelData: () => data }
    },
    createBufferSource() {
      const source = new Source()
      clips.push(source)
      return source
    },
    createGain() {
      return Object.assign(new Gain(), { context: this })
    },
    createBiquadFilter: () => Object.assign(new Output(), { Q: new Param(), frequency: new Param() }),
    createStereoPanner: () => Object.assign(new Output(), { pan: new Param() }),
  }
  const ear = { current: start }
  const weather: Listening = { night: false, rain: false, talking: false }
  const orders = new Map<number, number>()
  const stop = streetSound(ctx as unknown as AudioContext, ear, { current: weather }, orders)
  await settle()
  const jump = weather.onJump!
  assert.ok(jump)
  function move(now: number, to?: Pose) {
    ctx.currentTime = now
    if (to) {
      jump(to)
      ear.current = to
    } else tick()
  }
  move(0)
  await settle()
  const bed = (hz: number) =>
    clips.find((s) => s.loop && s.next && 'frequency' in s.next && (s.next.frequency as Param).value === hz)!
  return { clips, move, ctx, page, jump, stop, weather, orders, bed, ear }
}

const lobby = { ...pose(...arcadePoint(0, -2)), y: arcadeFloor }
const hall = { ...pose(...hallPoint(0, 16)), y: arcadeFloor }

test('Grand Arcade shelters the listener gradually and releases the street mix on exit', async (t) => {
  const { bed, ear, move, weather, stop } = await setup(t, lobby)
  weather.rain = true
  const rain = bed(3600)
  const road = bed(159)
  const air = bed(245)
  const vehicle = () => reportStreetSound('car', lobby.x, lobby.z, 8)
  vehicle()
  move(0.08)
  const wet = rain.gain.value
  const traffic = road.gain.value
  ear.current = { ...pose(...doorPoint), y: arcadeFloor }
  move(0.16)
  assert.ok(rain.gain.value > 0.4 * wet && rain.gain.value < 0.65 * wet)
  assert.equal(rain.gain.time, 0.26)
  move(0.24, hall)
  vehicle()
  move(0.32)
  assert.ok(rain.gain.value < 0.1 * wet)
  assert.ok(road.gain.value > 0 && road.gain.value < 0.1 * traffic)
  assert.equal(rain.gain.time, 0.09)
  assert.ok(air.gain.value > 0)
  move(1, lobby)
  vehicle()
  move(1.08)
  assert.ok(rain.gain.value > 0.9 * wet && road.gain.value === traffic)
  move(2, { ...pose(...arcadePoint(0, 5)), y: arcadeFloor })
  assert.ok(rain.gain.value > 0.9 * wet, 'Outside the arcade walls')
  stop()
})

test('Grand Arcade and Lion Yard share continuous cover up to the four open street passages', () => {
  const cover = (x: number, s: number, height = 0) =>
    arcadeCover({ ...pose(...hallPoint(x, s)), y: arcadeFloor + rise(x, s) + height })
  // Under the bridges, both lift lobbies, the rising link and all three Lion Yard arms.
  for (const [x, s] of [
    [0, 63.5],
    [0, 78],
    [-9.2, 97],
    [12, 87],
    [41, 92],
    [70.7, 115],
    [72, 131.6],
    [72.75, 99.7],
    [83, 99.7],
    [104, 102],
    [98, 72],
    [145, 107.5],
    [97.3, 124],
  ])
    assert.equal(cover(x, s), 1, 'Gap at ' + [x, s])
  assert.equal(cover(88.7, 131.1), 0, 'Fisher Square between the two passages')
  assert.equal(cover(83, 99.7, 6), 0, 'Above the deck')

  for (const [[x, s], [u, v]] of [
    [north[3], north[4]],
    [fisher[3], fisher[4]],
    [church[2], church[3]],
    [petty[2], petty[3]],
  ]) {
    const width = Math.hypot(u - x, v - s)
    const at = (depth: number) =>
      cover((x + u) / 2 + (depth * (v - s)) / width, (s + v) / 2 + (depth * (x - u)) / width)
    assert.equal(at(-1), 0)
    assert.ok(at(0) < 0.001)
    assert.ok(Math.abs(at(2) - 0.5) < 0.001)
    assert.equal(at(4.5), 1)
  }
})

test('Indoor sound follows each gallery, sales floor, stair, escalator and lift between floors', () => {
  const cover = (x: number, s: number, y: number) =>
    arcadeCover({ ...pose(...hallPoint(x, s)), y: arcadeFloor + y })
  for (const slab of arcadeDeck.slabs) {
    if (slab.ceiling || jlStreetDeck.slabs.includes(slab)) continue
    const [a, b, c, d] = slab.points
    const x = (a[0] + b[0] + c[0] + d[0]) / 4
    const s = (a[1] + b[1] + c[1] + d[1]) / 4
    const y = typeof slab.y === 'number' ? slab.y : slab.y.reduce((sum, h) => sum + h, 0) / 4
    assert.equal(cover(x, s, y), 1, slab.id)
  }
  for (const lift of shafts) {
    const [x, s] = liftPoint(lift, 0, -0.86)
    for (let y = lift.stops[0]; y <= lift.stops.at(-1)!; y += 0.25)
      assert.equal(cover(x, s, y), 1, lift.id + ' at ' + y)
    assert.equal(cover(x, s, lift.stops.at(-1)! + 5), 0)
  }
})

test('John Lewis street doors share a sample, with independent strokes at the two thresholds', async (t) => {
  const { clips, move, stop } = await setup(t, lobby)
  let sample: Source['buffer']
  for (const [i, entry] of jlStreetEntrances.entries()) {
    const at = (depth: number) => ({
      ...pose(...hallPoint(...jlStreetPoint(entry, 0, -depth))),
      y: arcadeFloor + entry.base,
    })
    assert.equal(arcadeCover(at(-1)), 0)
    assert.equal(arcadeCover(at(-0.2)), 0, 'Street apron')
    assert.ok(Math.abs(arcadeCover(at(2)) - 0.5) < 0.001)
    assert.equal(arcadeCover(at(5)), 1)
    move(1 + i, at(-2))
    const before = clips.length
    reportJohnLewisDoor(true, 0.6, entry.id)
    const open = clips.at(-1)!
    assert.equal(open.duration, 0.6)
    if (sample) assert.equal(open.buffer, sample)
    sample = open.buffer
    reportArcadeDoor(true, 0.6)
    reportJohnLewisDoor(false, 0.6, entry.id === 'downing' ? 'andrews' : 'downing')
    assert.equal(clips.length, before + 1)
    assert.equal(open.end, undefined, 'A remote player used a different door')
    reportJohnLewisDoor(false, 0.6, entry.id)
    assert.equal(open.gain.value, 0)
    assert.ok(clips.at(-1)!.duration! > 0.6)
  }
  stop()
})

test('Grand Arcade doors follow the threshold, cancel on reversal and respect mute', async (t) => {
  const { clips, ctx, ear, move, page, stop } = await setup(t, lobby)
  t.after(() => gameVolume.set(100))
  const before = clips.length
  const stroke = 0.6
  reportArcadeDoor(true, stroke)
  const open = clips.at(-1)!
  assert.equal(clips.length, before + 1)
  assert.equal(open.duration, stroke)
  assert.ok(open.pan.value < 0)
  ear.current = { ...lobby, yaw: Math.PI }
  move(0.08)
  assert.ok(open.pan.target.value > 0)
  move(1)
  reportArcadeDoor(false, stroke)
  const close = clips.at(-1)!
  assert.equal(close.buffer, open.buffer)
  assert.ok(close.duration! > open.duration, 'Only the closing stroke plays the catch')
  move(1.2)
  reportArcadeDoor(true, 0.2)
  const reversal = clips.at(-1)!
  assert.equal(close.gain.value, 0)
  assert.ok(close.end! < 1.25)
  assert.equal(reversal.duration, 0.2)
  page.hidden = true
  move(1.21)
  assert.equal(reversal.gain.value, 0)
  assert.ok(reversal.end! < 1.26, 'A suspended door must not resume in mid-stroke')
  page.hidden = false
  move(1.22)
  reportArcadeDoor(false, stroke)
  const departure = clips.at(-1)!
  move(1.25, dock)
  assert.equal(departure.gain.value, 0)
  const count = clips.length
  reportArcadeDoor(false, stroke)
  ear.current = hall
  page.hidden = true
  reportArcadeDoor(true, stroke)
  page.hidden = false
  ctx.state = 'suspended'
  reportArcadeDoor(true, stroke)
  ctx.state = 'running'
  gameVolume.set(0)
  reportArcadeDoor(true, stroke)
  gameVolume.set(100)
  stop()
  reportArcadeDoor(true, stroke)
  assert.equal(clips.length, count)
})

test('The quiet library slider follows its landing, cancels reversals and stays silent when muted', async (t) => {
  const [x, z] = hallPoint(libraryDoor.x, libraryDoor.s)
  const entry = { ...pose(x - 1, z), y: arcadeFloor + libraryFloor }
  const { clips, ctx, ear, move, page, stop } = await setup(t, entry)
  t.after(() => gameVolume.set(100))
  reportLibraryDoor(true, 0.48)
  const open = clips.at(-1)!
  assert.equal(open.duration, 0.48)
  assert.ok(open.next instanceof Gain && open.next.gain.value > 0 && open.next.gain.value <= 0.013)
  assert.ok(open.pan.value > 0)
  move(0.6)
  reportLibraryDoor(false, 0.68)
  const close = clips.at(-1)!
  assert.ok(close.duration! > 0.68, 'The closing leaf seats against its seal')
  move(0.8)
  reportLibraryDoor(true, 0.15)
  assert.ok(close.end! < 0.85)
  const reverse = clips.at(-1)!
  assert.equal(reverse.duration, 0.15)
  reportLibraryDoor(false, 0)
  assert.ok(reverse.end! < 0.85)
  reportLibraryDoor(true, 0.48)
  assert.equal(clips.at(-1)!.buffer, open.buffer)
  const count = clips.length
  for (const height of [0, libraryHeights[1]]) {
    ear.current = { ...entry, y: arcadeFloor + height }
    reportLibraryDoor(true, 0.48)
  }
  ear.current = { ...entry, x: x + 8 }
  reportLibraryDoor(true, 0.48)
  ear.current = entry
  page.hidden = true
  reportLibraryDoor(true, 0.48)
  page.hidden = false
  ctx.state = 'suspended'
  reportLibraryDoor(false, 0.68)
  ctx.state = 'running'
  gameVolume.set(0)
  reportLibraryDoor(true, 0.48)
  gameVolume.set(100)
  stop()
  reportLibraryDoor(true, 0.48)
  assert.equal(clips.length, count)
})

test('Lift arrivals share one spatial bell and slide across shafts and floors', async (t) => {
  const { clips, ear, move, stop } = await setup(t, hall)
  let sample: Source['buffer']
  for (const lift of shafts) {
    const [x, z] = hallPoint(lift.x, lift.s)
    for (const [floor, height] of lift.stops.entries()) {
      ear.current = { ...pose(x - 1, z), y: arcadeFloor + height }
      const before = clips.length
      reportLiftDoor(lift, (floor + 1) % lift.stops.length, true)
      assert.equal(clips.length, before, 'Muted on another floor')
      reportLiftDoor(lift, floor, true)
      const arrival = clips.at(-1)!
      assert.equal(clips.length, before + 1, lift.id + ' ' + lift.labels[floor])
      assert.equal(arrival.offset, 0)
      assert.equal(arrival.duration, liftStroke)
      assert.ok(arrival.next instanceof Gain && arrival.next.gain.value > 0 && arrival.next.gain.value <= 0.026)
      assert.ok(arrival.pan.value > 0)
      if (sample) assert.equal(arrival.buffer, sample)
      sample = arrival.buffer
    }
  }
  const last = clips.at(-1)!
  ear.current = { ...ear.current, yaw: Math.PI }
  move(0.1)
  assert.ok(last.pan.target.value < 0)
  const data = sample!.getChannelData!()
  const frames = Math.round(sampleRate * last.duration!)
  assert.equal(data.length, 2 * frames)
  // Subtract the shared runner noise. Only the opening should have a
  // short, audible attack, with no second strike before the doors stop.
  const bell = data.slice(0, frames).map((v, i) => Math.abs(v - data[frames + i]))
  assert.ok(bell.slice(0, frames / 4).some((v) => v > 0.25))
  assert.ok(bell.slice(frames / 2).every((v) => v < 0.04))
  assert.ok(data.slice(frames).some((v) => Math.abs(v) > 0.05))
  for (const i of [0, frames - 1, frames, 2 * frames - 1]) assert.ok(Math.abs(data[i]) < 0.0001)
  stop()
})

test('Lift safety reversals slide without a second bell and respect distance and game audio', async (t) => {
  const lift = shafts[0]
  const landing = { ...pose(...hallPoint(...liftPoint(lift, 0, -0.8))), y: arcadeFloor + lift.stops[0] }
  const { clips, ctx, ear, move, page, stop } = await setup(t, landing)
  t.after(() => gameVolume.set(100))
  reportLiftDoor(lift, 0, false)
  const close = clips.at(-1)!
  assert.equal(close.offset, liftStroke)
  assert.equal(close.duration, liftStroke)
  move(0.3)
  reportLiftDoor(lift, 0, true)
  const reverse = clips.at(-1)!
  assert.equal(close.gain.value, 0)
  assert.ok(close.end! < 0.35)
  assert.equal(reverse.buffer, close.buffer)
  assert.equal(reverse.offset, close.offset)
  move(2)
  reportLiftDoor(lift, 0, true)
  const arrival = clips.at(-1)!
  assert.equal(arrival.offset, 0)
  const count = clips.length
  reportLiftDoor(lift, -1, true)
  assert.equal(arrival.end, undefined)
  page.hidden = true
  move(2.1)
  assert.ok(arrival.end! < 2.16)
  reportLiftDoor(lift, 0, true)
  page.hidden = false
  ctx.state = 'suspended'
  reportLiftDoor(lift, 0, true)
  ctx.state = 'running'
  gameVolume.set(0)
  reportLiftDoor(lift, 0, false)
  gameVolume.set(100)
  ear.current = { ...landing, x: landing.x + 14 }
  reportLiftDoor(lift, 0, true)
  ear.current = landing
  stop()
  reportLiftDoor(lift, 0, true)
  assert.equal(clips.length, count)
})

test('Game and voice levels stay independent of each other and the street mix', async (t) => {
  const { ctx, move, weather, stop } = await setup(t, dock)
  t.after(() => {
    gameVolume.set(100)
    voiceVolume.set(100)
  })
  const audio = ctx as unknown as AudioContext
  const game = ctx.destination.input
  assert.ok(game instanceof Gain && game.input instanceof Gain)
  assert.equal(game.gain.value, 1)
  gameVolume.set(35)
  voiceVolume.set(60)
  const voice = voiceVolume.output(audio)
  assert.equal(voice.gain.value, 0.6, 'A new peer starts at the saved volume')
  weather.talking = true
  move(0.1)
  assert.equal(game.input.gain.target.value, 0.21)
  assert.equal(game.gain.value, 0.35)
  voiceVolume.set(0)
  assert.equal(voice.gain.value, 0)
  assert.equal(game.gain.value, 0.35)
  assert.equal(gameVolume.output(audio), game)
  assert.equal(voiceVolume.output(audio), voice)
  stop()
})

test('Travel crossfades the sax and river immediately and reuses the loop on return', async (t) => {
  const { ctx, clips, move, stop, weather, bed, jump } = await setup(t, sax)
  reportStreetSound('car', sax.x, sax.z, 8)
  move(0.08)
  const songs = () => clips.filter((clip) => clip.buffer?.file.endsWith('after-the-rain.mp3'))
  const song = songs()[0]
  const water = bed(795)
  const tyres = bed(640)
  assert.ok(song.gain.value > 0 && tyres.gain.value > 0)
  assert.equal(water.gain.value, 0)
  move(0.1, dock)
  assert.deepEqual(song.gain, { value: 0, at: 0.1, time: 0.09 })
  assert.equal(tyres.gain.value, 0)
  assert.ok(water.gain.value > 0)
  assert.equal(water.gain.time, song.gain.time)
  assert.equal(water.gain.at, song.gain.at)
  move(0.24, sax)
  assert.equal(songs().length, 1)
  assert.ok(song.gain.value > 0)
  assert.equal(song.end, undefined)
  weather.talking = true
  move(0.33, dock)
  const master = ctx.destination.input?.input
  assert.ok(master instanceof Gain)
  assert.equal(master.gain.target.value, 0.21)
  move(0.81)
  assert.ok(song.end !== undefined)
  assert.equal(water.gain.time, 0.26)
  assert.equal(clips.filter((s) => s.loop).length, 7)
  stop()
  assert.equal(weather.onJump, undefined)
  const before = song.gain
  jump(sax)
  assert.equal(song.gain, before)
})

test('A vertical teleport crossfades the soundscape even at identical map coordinates', async (t) => {
  const path = { ...pose(564, -1017.6), y: 1.16 }
  const { move, stop, bed } = await setup(t, path)
  const water = bed(795)
  move(0.1, { ...path, y: path.y + 0.8 })
  assert.notEqual(water.gain.at, 0.1)
  move(0.2, { ...path, y: 5.1 })
  assert.equal(water.gain.at, 0.2)
  assert.equal(water.gain.time, 0.09)
  stop()
})

test('A nearby follow keeps the queue, a jump fades the market and cancels the delayed thank you', async (t) => {
  const { clips, orders, move, stop, ctx, page } = await setup(t, shop)
  orders.set(stall.id, Date.now() / 1000)
  move(0.08)
  const calls = () => clips.filter((s) => s.buffer?.file.endsWith('/stalls.mp3') && s.when > 0.5)
  const thanks = calls()[0]
  const crowds = () => clips.filter((s) => s.buffer?.file.endsWith('/market.mp3'))
  const crowd = crowds()[0]
  assert.ok(thanks && crowd)
  move(0.1, pose(shop.x + 1, shop.z))
  assert.equal(thanks.end, undefined)
  move(0.2, dock)
  assert.equal(thanks.end, ctx.currentTime)
  assert.equal(crowd.gain.value, 0)
  assert.equal(crowd.end, ctx.currentTime + 0.45)
  move(0.3, shop)
  await settle()
  move(0.38)
  assert.equal(calls().length, 1)
  assert.equal(crowd.gain.value, 0)
  assert.equal(crowds().length, 2)
  page.hidden = true
  page.dispatchEvent(new Event('visibilitychange'))
  const before = clips.length
  move(0.4, dock)
  assert.equal(clips.length, before)
  assert.equal(crowds()[1].end, undefined)
  page.hidden = false
  move(0.5)
  assert.equal(crowds()[1].end, ctx.currentTime)
  stop()
})

test('A frozen audio clock cannot replay a queued reply on resume, even after an immediate return', async (t) => {
  const { clips, orders, move, stop, ctx } = await setup(t, shop)
  orders.set(stall.id, Date.now() / 1000)
  move(0.08)
  const thanks = () => clips.filter((s) => s.buffer?.file.endsWith('/stalls.mp3') && s.when > 0.5)
  const master = ctx.destination.input?.input
  assert.ok(master instanceof Gain)
  assert.equal(thanks().length, 1)
  ctx.state = 'suspended'
  move(0.1, dock)
  assert.deepEqual(master.gain.target, { value: 0, at: 0.1, time: 0 })
  assert.equal(thanks()[0].end, 0.1)
  move(0.1, shop)
  move(0.1)
  ctx.state = 'running'
  // The audio device may already have rendered a block before the next timer.
  assert.deepEqual(master.gain.target, { value: 0, at: 0.1, time: 0 })
  move(0.18)
  assert.deepEqual(master.gain.target, { value: 0.68, at: 0.18, time: 0.15 })
  assert.equal(thanks().length, 1)
  stop()
})

test('A suspended reversal cuts both the current song and the previous crowd still fading out', async (t) => {
  const { clips, move, stop, ctx } = await setup(t, shop)
  move(0.08)
  const crowd = clips.find((s) => s.buffer?.file.endsWith('/market.mp3'))!
  move(0.1, sax)
  await settle()
  move(0.18)
  const song = clips.find((s) => s.buffer?.file.endsWith('after-the-rain.mp3'))!
  assert.ok(song.gain.value > 0)
  assert.equal(crowd.end, 0.55)
  ctx.state = 'suspended'
  move(0.2, shop)
  assert.equal(song.end, 0.2)
  assert.equal(crowd.end, 0.2)
  stop()
})

test('Motor notes glide up and down without a high-frequency buzz', () => {
  // Relative sample-to-sample change rises with pitch, regardless of gain.
  // A 630 Hz sine at 22.05 kHz has a ratio of about 0.18.
  function slope(pcm: Float32Array) {
    let signal = 0
    let change = 0
    for (let i = 1; i < pcm.length; i++) {
      signal += pcm[i] ** 2
      change += (pcm[i] - pcm[i - 1]) ** 2
    }
    return Math.sqrt(change / signal)
  }
  for (const part of ['lift', 'pickup', 'settle'] as const) {
    const pcm = synthesise(part)
    const early = slope(pcm.subarray(0, pcm.length / 3))
    const late = slope(pcm.subarray(-pcm.length / 3))
    assert.ok(slope(pcm) < 0.18, part)
    assert.ok(part === 'settle' ? early > late : early < late, part)
  }
})

test('Blink plays one centred gust and respects the street sound controls', async (t) => {
  const { clips, weather, page, ctx, stop } = await setup(t, dock)
  const blink = weather.onBlink!
  const before = clips.length
  blink()
  const gust = clips.at(-1)!
  assert.equal(gust.buffer?.frames, Math.ceil(sampleRate * durations.blink))
  assert.equal(clips.length, before + 1)
  assert.equal(gust.pan.value, 0)
  assert.equal(gust.when, ctx.currentTime)
  page.hidden = true
  blink()
  page.hidden = false
  ctx.state = 'suspended'
  blink()
  ctx.state = 'running'
  stop()
  assert.equal(weather.onBlink, undefined)
  blink()
  assert.equal(clips.length, before + 1)
})

const pixieDust = new URL('../../client/src/audio/pixie-dust.wav', import.meta.url)

test('Pixie Dust is a 360 ms stereo PCM clip that fits between Rizz impacts', () => {
  const wav = readFileSync(pixieDust)
  assert.equal(wav.toString('ascii', 0, 4), 'RIFF')
  assert.equal(wav.toString('ascii', 8, 16), 'WAVEfmt ')
  assert.equal(wav.readUInt16LE(20), 1) // PCM
  assert.equal(wav.readUInt16LE(22), 2)
  assert.equal(wav.readUInt32LE(24), 44100)
  assert.equal(wav.readUInt16LE(34), 16)
  assert.equal(wav.toString('ascii', 36, 40), 'data')
  assert.equal(wav.readUInt32LE(40), wav.length - 44)
  const durationMs = ((wav.length - 44) * 1000) / (44100 * 2 * 2)
  assert.equal(durationMs, 360)
  assert.ok(durationMs < rizzImpactMs)
})

test('Rizz reuses Pixie Dust at 90% gain for each follow-up and respects mute and suspension', async (t) => {
  const { clips, weather, page, ctx, stop } = await setup(t, dock)
  const rizz = weather.onRizz!
  const before = clips.length
  const interval = rizzImpactMs / 1000
  function impact(at: number, gain: number) {
    ctx.currentTime = at
    rizz()
    const chime = clips.at(-1)!
    assert.equal(chime.when, at)
    assert.equal(chime.buffer?.file, pixieDust.pathname)
    assert.equal(chime.buffer, clips[before].buffer)
    assert.equal(chime.pan.value, 0)
    assert.equal(chime.playbackRate.value, 1)
    assert.ok(chime.next instanceof Gain)
    assert.equal(chime.next.gain.value, gain)
  }
  impact(0, 0.18)
  impact(interval, 0.18 * 0.9)
  impact(interval * 2, 0.18 * 0.9)
  impact(interval * 2 + 1, 0.18)
  page.hidden = true
  rizz()
  page.hidden = false
  ctx.state = 'suspended'
  rizz()
  ctx.state = 'running'
  stop()
  assert.equal(weather.onRizz, undefined)
  rizz()
  assert.equal(clips.length, before + 4)
})

test('The traveller hears a centred lift and the return starts at full gain on the audio clock', async (t) => {
  const { weather, clips, move, ctx, page, stop } = await setup(t, dock)
  const play = weather.onTeleport!
  const before = clips.length
  const cancel = play('rise')
  assert.equal(clips.length, before + 1)
  const lift = clips.at(-1)!
  assert.equal(lift.buffer?.frames, Math.ceil(sampleRate * durations.lift))
  assert.equal(lift.pan.value, 0)
  ctx.currentTime = 0.14
  cancel!()
  assert.equal(lift.gain.value, 0)
  assert.ok(lift.end! > 0.14 && lift.end! < 0.2)
  move(0.65, shop)
  play('fall')
  const fall = clips.at(-1)!
  assert.equal(fall.buffer?.frames, Math.ceil(sampleRate * durations.settle))
  assert.equal(fall.when, 0.65)
  assert.ok(fall.next instanceof Gain && fall.next.gain.value > 0)
  page.hidden = true
  assert.equal(play('rise'), undefined)
  page.hidden = false
  ctx.state = 'suspended'
  assert.equal(play('fall', shop), undefined)
  ctx.state = 'running'
  stop()
  assert.equal(weather.onTeleport, undefined)
  assert.equal(play('rise'), undefined)
  assert.equal(clips.at(-1), fall)
})

test('Nearby witnesses hear both motor notes at the original spot, including when facing away', async (t) => {
  const { weather, clips, move, stop } = await setup(t, dock)
  const play = weather.onTeleport!
  const before = clips.length
  assert.equal(play('rise', shop), undefined)
  assert.equal(play('fall', shop), undefined)
  assert.equal(clips.length, before)
  const traveller = pose(dock.x + 5, dock.z)
  const cancel = play('rise', traveller)!
  assert.equal(clips.length, before + 2)
  const [lift, tail] = clips.slice(-2)
  assert.equal(lift.buffer?.frames, Math.ceil(sampleRate * durations.lift))
  assert.equal(tail.buffer?.frames, Math.ceil(sampleRate * durations.settle))
  assert.ok(lift.pan.value > 0.4 && tail.pan.value === lift.pan.value)
  assert.ok(tail.when > 0.3 && tail.when < durations.lift)
  Object.assign(traveller, shop)
  move(0.1, { ...dock, yaw: Math.PI })
  move(0.11)
  assert.ok(lift.pan.target.value < -0.4 && tail.pan.target.value === lift.pan.target.value)
  assert.ok(lift.gain.value > tail.gain.value && tail.gain.value > 0)
  cancel()
  assert.equal(tail.end, 0.11)
  assert.equal(lift.gain.value, 0)
  play('fall', dock)
  const [pickup, settle] = clips.slice(-2)
  assert.equal(pickup.buffer?.frames, Math.ceil(sampleRate * durations.pickup))
  assert.equal(settle.buffer?.frames, Math.ceil(sampleRate * durations.settle))
  assert.ok(settle.when > pickup.when && settle.when - pickup.when < durations.pickup)
  stop()
})
