// Fixed bends from walkingRoute(), rounded to 0.1 m. Keep both builds on the
// same line even if their route planners differ. The final control is a 203 m
// straight walk along w3128389 to trigger successive minimap patch refreshes.
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { open } from 'node:fs/promises'

export const streets = [
  {
    id: 'sturton',
    name: 'Sturton Street',
    legs: 4,
    path: [
      [1561.1, -9.4],
      [1561.2, 3.6],
      [1564.8, 7.2],
      [1564.8, 22.8],
      [1566, 24],
      [1566, 25.2],
      [1567.2, 26.4],
      [1567.2, 31.2],
      [1569.6, 33.6],
      [1569.6, 44.4],
      [1574.4, 49.2],
      [1574.3, 60.2],
    ],
  },
  {
    id: 'mill',
    name: 'Mill Road',
    legs: 2,
    path: [
      [1128.6, 299],
      [1132.8, 298.8],
      [1146, 312],
      [1155.6, 312],
      [1168.8, 325.2],
      [1177.2, 325.2],
      [1179.6, 327.6],
      [1182, 327.6],
      [1200, 345.6],
      [1208.4, 345.6],
      [1225.2, 362.4],
      [1227.8, 361.8],
    ],
  },
  {
    id: 'sturton-north',
    name: 'Sturton Street north',
    legs: 1,
    path: [
      [1561.1, -9.4],
      [1517.1, -207.7],
    ],
  },
]

// Inside Chrome. Steer with the standard left stick at full travel. This
// exercises ordinary collision and streaming without setting player positions,
// planning another route or sending a Playwright command on every frame.
async function drive({ street, pose, tracing }) {
  const { path, legs, id } = street
  const axes = [0, 0]
  const pads = [{ connected: true, id: 'Walk', mapping: 'standard', index: 0, buttons: [], axes }]
  const frames = []
  const turns = []
  const radarMs = tracing ? [] : undefined
  const pen = CanvasRenderingContext2D.prototype
  const fill = pen.fillRect
  const send = WebSocket.prototype.send
  WebSocket.prototype.send = function (data) {
    if (typeof data === 'string' && data.startsWith('42["move",')) pose = JSON.parse(data.slice(2))[1]
    return send.call(this, data)
  }
  navigator.getGamepads = () => pads
  let timeout
  try {
    // The controller must be neutral for at least one frame after a menu.
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    const start = performance.mark('walk:' + id + ':start').startTime
    if (tracing) {
      // atlas.ts radar() paints a 336 m square at 3 px/m via paper().
      pen.fillRect = function (x, y, w, h) {
        if (w === 1008 && h === 1008 && this.canvas.width === w && this.canvas.height === h)
          radarMs.push(Math.round(performance.mark('walk:radar').startTime - start))
        return fill.call(this, x, y, w, h)
      }
    }
    await new Promise((resolve, reject) => {
      timeout = setTimeout(() => reject(new Error(id + ' walk stalled at ' + JSON.stringify(pose))), 90000)
      let index = 1
      window.bench.onWalkFrame = (time, change, camera) => {
        const { x, z, yaw } = pose
        frames.push({ time, change, x: camera.x, z: camera.z, playerX: x, playerZ: z, leg: turns.length + 1 })
        let dx = path[index][0] - x
        let dz = path[index][1] - z
        // Move messages arrive roughly every 50 ms (0.4 m at 8 m/s).
        if (Math.hypot(dx, dz) < 0.6) {
          if (index === 0 || index === path.length - 1) {
            turns.push({ elapsedMs: Math.round(time - start), x, z })
            performance.mark('walk:' + id + ':leg-' + turns.length)
            if (turns.length === legs) return resolve()
          }
          index += turns.length % 2 ? -1 : 1
          dx = path[index][0] - x
          dz = path[index][1] - z
        }
        const distance = Math.hypot(dx, dz)
        axes[0] = (dx * Math.cos(yaw) - dz * Math.sin(yaw)) / distance
        axes[1] = (dx * Math.sin(yaw) + dz * Math.cos(yaw)) / distance
      }
    })
    return { frames, turns, startMs: start, radarMs }
  } finally {
    clearTimeout(timeout)
    delete window.bench.onWalkFrame
    delete navigator.getGamepads
    WebSocket.prototype.send = send
    if (tracing) pen.fillRect = fill
  }
}

// Match the teleport map-open clock, but isolate the input after the walk.
async function openMap(page) {
  await page.evaluate(() => {
    window.bench.mapOpenMs = null
    window.addEventListener(
      'keydown',
      () => {
        const start = performance.mark('walk:map-open').startTime
        requestAnimationFrame(function check() {
          if (document.querySelector('.city-atlas[open]')) {
            window.bench.mapOpenMs = Math.round(performance.mark('walk:map-ready').startTime - start)
          } else requestAnimationFrame(check)
        })
      },
      { capture: true, once: true }
    )
  })
  await page.keyboard.press('m')
  await page.waitForFunction(() => window.bench.mapOpenMs !== null)
  await page.keyboard.press('Escape')
  await page.locator('.city-atlas[open]').waitFor({ state: 'detached' })
  return page.evaluate(() => window.bench.mapOpenMs)
}

async function saveTrace(cdp, file) {
  const complete = once(cdp, 'Tracing.tracingComplete')
  await cdp.send('Tracing.end')
  const [{ stream, dataLossOccurred }] = await complete
  const output = await open(file, 'w')
  try {
    for (;;) {
      const { data, base64Encoded, eof } = await cdp.send('IO.read', { handle: stream })
      await output.writeFile(Buffer.from(data, base64Encoded ? 'base64' : 'utf8'))
      if (eof) break
    }
  } finally {
    await output.close()
    await cdp.send('IO.close', { handle: stream })
  }
  assert(!dataLossOccurred, 'Incomplete Chrome trace: ' + file)
}

export async function continuousWalk(page, cdp, street, pose, trace) {
  if (trace) {
    await cdp.send('Tracing.start', {
      categories:
        'toplevel,renderer.scheduler,devtools.timeline,blink.user_timing,v8,disabled-by-default-v8.gc',
      transferMode: 'ReturnAsStream',
      streamCompression: 'gzip',
    })
  }
  const { frames, startMs, turns, radarMs } = await page.evaluate(drive, { street, pose, tracing: !!trace })
  const mapOpenMs = await openMap(page)
  if (trace) await saveTrace(cdp, trace)
  const durationMs = Math.round(frames.at(-1).time - frames[0].time)
  assert(durationMs >= 25000, 'Walk shorter than 25 s')
  // Report both camera and last emitted player position immediately before
  // each gap. elapsedMs is relative to the walk:<street>:start trace marker.
  const gaps = []
  for (let i = 0; i < frames.length - 1; i++) {
    const ms = Math.round((frames[i + 1].time - frames[i].time) * 10) / 10
    if (ms <= 50) continue
    const { time, ...position } = frames[i]
    gaps.push({ elapsedMs: Math.round(time - startMs), ms, ...position })
  }
  return { frames, durationMs, startMs, turns, gaps, mapOpenMs, trace, radarMs }
}
