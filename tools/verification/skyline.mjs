// Fixed third-person tests from just beyond the ordinary station district
// (434 m to the arcade), then across the chapels from Castle Mound.
// Keep data collection in the test page and use actual player controls.
import assert from 'node:assert/strict'
import path from 'node:path'

export const views = [
  { id: 'station', pos: [932, 986.6], view: [1354.2, 1086.7], pitch: 0.013195, walk: [1013.9, 1006] },
  { id: 'castle', pos: [-192, -896], view: [-190.6143, -891.1958], pitch: -0.075782, walk: [-197.4, -896] },
]

// Resource Timing counts each completed request, including cache hits.
// A zero transfer can still have a nonzero encoded body. In flight
// requests completed in a later phase are charged to that phase. Entries
// sort by start time, so a late completion can precede the previous last
// row. Subtract cumulative counters instead of slicing by array length.
export function transfers(previous) {
  const cursor = { totalTransfer: 0, horizonTransfer: 0, horizonBytes: 0, horizonRequests: 0 }
  for (const r of performance.getEntriesByType('resource')) {
    cursor.totalTransfer += r.transferSize
    if (!r.name.includes('/assets/horizon/') || !new URL(r.name).pathname.startsWith('/assets/horizon/'))
      continue
    cursor.horizonTransfer += r.transferSize
    cursor.horizonBytes += r.encodedBodySize
    cursor.horizonRequests++
  }
  return {
    cursor,
    totalTransfer: cursor.totalTransfer - (previous?.totalTransfer ?? 0),
    horizonTransfer: cursor.horizonTransfer - (previous?.horizonTransfer ?? 0),
    horizonBytes: cursor.horizonBytes - (previous?.horizonBytes ?? 0),
    horizonRequests: cursor.horizonRequests - (previous?.horizonRequests ?? 0),
  }
}

// In Chrome. As in continuous-walk.mjs, send standard gamepad commands via
// navigator.getGamepads. Observe poses, never write them. Steer both sticks
// using measured position/yaw and wait for each real, damped lens transition.
async function drive({ site, pose, action }) {
  const axes = [0, 0, 0, 0]
  const gamepads = [{ mapping: 'standard', index: 0, id: 'Horizon', connected: true, buttons: [], axes }]
  const send = WebSocket.prototype.send
  const b = window.bench
  const frames = []
  let deadline,
    phase = 0,
    zoomed = false
  const angle = Math.atan2(site.pos[0] - site.view[0], site.pos[1] - site.view[1])
  const wrap = (n) => Math.atan2(Math.sin(n), Math.cos(n))
  const target = action === 'zoomIn' || action === 'turn4' || action === 'steady4' ? 4 : 1
  const turn = action.startsWith('turn'),
    walk = action === 'walk',
    steady = action.startsWith('steady')
  const sweep = target === 4 ? 0.3 : 1.12
  const offsets = turn ? [sweep, -sweep, 0] : [0]
  WebSocket.prototype.send = function (data) {
    if (typeof data === 'string' && data.startsWith('42["move",')) pose = JSON.parse(data.slice(2))[1]
    return send.call(this, data)
  }
  navigator.getGamepads = () => gamepads
  try {
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    const start = performance.now()
    return await new Promise((resolve, reject) => {
      deadline = setTimeout(
        () =>
          reject(
            new Error(
              site.id + ' ' + action + ' timed out ' + JSON.stringify({ pose, phase, frame: frames.at(-1) })
            )
          ),
        40000
      )
      b.onWalkFrame = (time, change, pos, camera, renderer, scene) => {
        const { x: pitch, y: heading } = camera.rotation
        const yawDiff = wrap(heading - angle - (offsets[phase] || 0))
        const pitchDiff = pitch - site.pitch
        const zoom = camera.zoom
        const { calls, triangles } = renderer.info.render
        frames.push({
          time,
          change,
          x: pos.x,
          y: pos.y,
          z: pos.z,
          heading,
          pitch,
          zoom,
          calls,
          triangles,
          phase,
        })
        if (action.startsWith('zoom') && !zoomed) {
          zoomed = true
          renderer.domElement.dispatchEvent(
            new WheelEvent('wheel', { deltaY: target === 4 ? -600 : 600, cancelable: true, bubbles: true })
          )
          return
        }
        let complete = false
        if (steady) complete = time - start >= 1800
        else if (walk) {
          const { yaw } = pose
          const to = phase ? site.pos : site.walk
          const dx = to[0] - pose.x,
            dz = to[1] - pose.z,
            d = Math.hypot(dx, dz)
          if (d < 0.6) {
            axes[0] = axes[1] = 0
            complete = ++phase === 2
          } else {
            const scale = Math.min(1, 0.42 + d * 0.45) / d
            axes[0] = (dx * Math.cos(yaw) - dz * Math.sin(yaw)) * scale
            axes[1] = (dx * Math.sin(yaw) + dz * Math.cos(yaw)) * scale
          }
        } else if (action.startsWith('zoom')) complete = zoom === target && time - start > 1350
        else {
          const error = Math.hypot(yawDiff, pitchDiff)
          if (error < 0.0015) {
            axes[2] = axes[3] = 0
            complete = ++phase === offsets.length
          } else {
            // Invert the controller dead zone at low speeds.
            const scale = (0.18 + 0.82 * Math.min(1, error * zoom * 6)) / error
            axes[2] = yawDiff * scale
            axes[3] = pitchDiff * scale
          }
        }
        if (complete) {
          delete b.onWalkFrame
          resolve({
            frames,
            pose,
            far: camera.far,
            elapsedMs: time - start,
            haze: scene.fog?.far,
            heap: performance.memory?.usedJSHeapSize,
            ...renderer.info.memory,
          })
        }
      }
    })
  } finally {
    delete b.onWalkFrame
    clearTimeout(deadline)
    delete navigator.getGamepads
    WebSocket.prototype.send = send
  }
}

export async function skylineWalk(page, site, pose, times, cursor, pictures) {
  const phases = []
  let horizonTransfer = 0
  for (const action of ['aim', 'steady1', 'turn1', 'zoomIn', 'steady4', 'turn4', 'zoomOut', 'walk']) {
    const { frames, elapsedMs, ...meta } = await page.evaluate(drive, { site, action, pose: pose() })
    const bytes = await page.evaluate(transfers, cursor)
    cursor = bytes.cursor
    horizonTransfer += bytes.horizonTransfer
    const intervals = frames.slice(1).map((frame, i) => frame.time - frames[i].time)
    assert(intervals.length || action === 'aim', site.id + ' ' + action + ' needs more frames')
    const calls = frames.map((f) => f.calls).sort((a, b) => a - b)
    const row = {
      action,
      elapsedMs: Math.round(elapsedMs),
      frameMs: intervals.length ? times(intervals) : { count: 0 },
      callsMedian: calls[Math.floor(calls.length / 2)],
      worstAt: frames[intervals.indexOf(Math.max(...intervals))],
      last: frames.at(-1),
      ...meta,
      ...bytes,
    }
    phases.push(row)
    console.log(site.id, action, row.frameMs, 'calls', row.callsMedian, 'tile bytes', bytes.horizonTransfer)
    if (action.startsWith('steady')) {
      assert.equal(row.last.zoom, Number(action.at(-1)))
      if (pictures)
        await page.screenshot({
          path: path.join(pictures.folder, pictures.name + '-' + site.id + '-' + action.at(-1) + 'x.png'),
        })
    }
  }
  return { id: site.id, site, phases, horizonTransfer }
}
