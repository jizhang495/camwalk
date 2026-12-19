import { useRef, useEffect, useLayoutEffect, useState, type MutableRefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import { MathUtils } from 'three'
import { PlayScene } from './three/PlayScene'
import { beginTextureDetail, updateTextureDetail } from './three/textureDetail'
import { DroppedItems } from './three/MarketLife'
import { Footprints, Plus, Settings, UserRound, View } from 'lucide-react'
import { type Player, type Pose, type Room } from '@camwalk/shared'
import { type Connection } from './App'
import type { CameraPreferences } from './CameraSettings'
import { chime } from './sound'
import { Avatar, type Effects } from './three/Characters'
import type { Travel } from './three/navigation'
import { Pilot, samplePose, type Pad } from './three/Pilot'
import type { Place } from './three/layout'
import { HirePunt } from './three/life/HirePunt'
import type { PuntMode, VisitingPunts } from './three/life/selfHire'

type WorldProps = {
  travel: Travel | null
  finishTravel: (id: number, message?: string) => void
  notify: (text: string) => void
  socket: Connection
  room: Room
  me: Player
  nearby: Player[]
  rain: boolean
  night: boolean
  paused: boolean
  hudHidden: boolean
  speaking: ReadonlySet<string>
  preferences: CameraPreferences
  settings: () => void
  canvas: MutableRefObject<HTMLCanvasElement | null>
  interact: (place: Place) => void
  localMove: (p: Pose) => void
}
const noEffects = () => ({ bell: -Infinity, sip: -Infinity, sparkle: -Infinity })

function StreetDetail() {
  useFrame(updateTextureDetail, 2)
  return null
}

function Visitor({
  player,
  socket,
  pose,
  third,
  hudHidden,
  speaking,
  visitors,
}: {
  visitors: VisitingPunts
  hudHidden: boolean
  speaking: boolean
  player: Player
  socket: Connection
  pose?: MutableRefObject<Pose>
  third: MutableRefObject<number>
}) {
  const remote = useRef(samplePose(player)),
    target = useRef<Pose>(player)
  const ages = useRef<Effects>(noEffects())
  const [aboard, setAboard] = useState(!!player.punt)
  useEffect(() => {
    target.current = player
    setAboard(!!player.punt)
  }, [player])
  useEffect(() => {
    if (pose || !aboard) return
    visitors.add(remote)
    return () => {
      visitors.delete(remote)
    }
  }, [pose, aboard, visitors])
  useEffect(() => {
    const moved = (id: string, p: Pose) => {
      if (player.id === id) {
        if (!!p.punt !== !!target.current.punt) setAboard(!!p.punt)
        target.current = p
      }
    }
    const effect = (id: string, kind: keyof Effects) => {
      if (player.id === id) {
        const now = performance.now() / 1000
        if (kind === 'bell' && now - ages.current.bell < 6) {
          // Extend an ongoing visit without replaying the entrance or chime.
          ages.current.bell = Math.max(ages.current.bell, now - 0.25)
          return
        }
        ages.current[kind] = now
        if (kind === 'bell') chime([784, 1046, 1318])
      }
    }
    socket.on('effect', effect)
    socket.on('moved', moved)
    return () => {
      socket.off('effect', effect)
      socket.off('moved', moved)
    }
  }, [socket, player.id])
  useFrame((_, dt) => {
    if (pose) return
    const p = remote.current,
      to = target.current
    const blend = Math.hypot(p.x - to.x, p.z - to.z) > 5 ? 1 : 1 - Math.exp(-15 * dt)
    for (const key of ['x', 'y', 'z', 'pitch'] as const) p[key] = MathUtils.lerp(p[key], to[key], blend)
    const d = to.yaw - p.yaw
    p.yaw += Math.atan2(Math.sin(d), Math.cos(d)) * blend
    p.bodyYaw = to.bodyYaw ?? to.yaw
    p.seated = to.seated
    const b = p.punt,
      goal = to.punt
    if (!goal) p.punt = undefined
    else if (!b || goal.control !== b.control) p.punt = { ...goal }
    else {
      for (const key of ['x', 'z', 'speed', 'steer', 'low'] as const)
        b[key] = MathUtils.lerp(b[key], goal[key], blend)
      const turn = goal.yaw - b.yaw
      b.yaw += Math.atan2(Math.sin(turn), Math.cos(turn)) * blend
      const reset = b.drive !== goal.drive || goal.phase < b.phase
      b.drive = goal.drive
      b.phase = MathUtils.lerp(b.phase, goal.phase, reset ? 1 : blend)
      b.stroke = MathUtils.lerp(b.stroke, goal.stroke, reset ? 1 : blend)
      if (b.control) p.bodyYaw = b.yaw
    }
  }, -2)
  return (
    <>
      {(pose || aboard) && <HirePunt pose={pose ?? remote} visitors={pose ? visitors : undefined} />}
      <Avatar
        player={player}
        pose={pose ?? remote}
        local={!!pose}
        third={third}
        ages={ages}
        hudHidden={hudHidden}
        speaking={speaking}
      />
    </>
  )
}

export function World({
  travel,
  finishTravel,
  room,
  notify,
  socket,
  me,
  nearby,
  night,
  rain,
  paused,
  hudHidden,
  speaking,
  preferences,
  settings,
  canvas,
  interact,
  localMove,
}: WorldProps) {
  useLayoutEffect(beginTextureDetail, [])
  const { comfort, sensitivity } = preferences
  const pose = useRef(samplePose(me))
  const third = useRef(1)
  const [follow, setFollow] = useState(true)
  useEffect(() => {
    if (comfort) setFollow(true)
  }, [comfort])
  const [capture, lock] = useState<'idle' | 'locked' | 'unavailable'>('idle')
  const [zoom, setZoom] = useState(1)
  const [target, show] = useState<Place>()
  const [deck, onDeck] = useState<PuntMode>()
  const visitors = useRef<VisitingPunts>(new Set()).current
  const pad = useRef<Pad>({ x: 0, z: 0, jump: false, use: false, paused })
  // The HUD and the Three canvas commit separately. Resume input as the
  // dialog leaves the DOM, even if the canvas is still drawing its last frame.
  useLayoutEffect(() => {
    pad.current.paused = paused
    pad.current.onPauseChange?.(paused)
  }, [paused])
  const toggle = () => setFollow((v) => !v)
  function stick(e: React.PointerEvent<HTMLDivElement>) {
    if (e.type === 'pointerdown') e.currentTarget.setPointerCapture(e.pointerId)
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    const box = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - box.left) / box.width) * 2 - 1,
      z = ((e.clientY - box.top) / box.height) * 2 - 1
    const scale = Math.max(1, Math.hypot(x, z))
    pad.current.x = x / scale
    pad.current.z = z / scale
    e.currentTarget.style.setProperty('--sx', pad.current.x * 28 + 'px')
    e.currentTarget.style.setProperty('--sy', pad.current.z * 28 + 'px')
  }
  return (
    <div className="world">
      <PlayScene canvas={canvas} night={night} rain={rain} suspended={!!room.lobby}>
        <StreetDetail />
        <DroppedItems socket={socket} />
        <Pilot
          {...{ travel, finishTravel }}
          walkingSpeed={preferences.walkingSpeed}
          visitors={visitors}
          onDeck={onDeck}
          centred={preferences.centred}
          notify={notify}
          {...{ socket, pose, third, follow, toggle, pad, lock, show, localMove, interact }}
          sensitivity={(sensitivity / 100) * (comfort ? 0.6 : 1)}
          onZoom={setZoom}
        />
        {[...room.members, ...nearby].map((p) => (
          <Visitor
            key={p.id}
            player={p}
            visitors={visitors}
            socket={socket}
            third={third}
            hudHidden={hudHidden}
            speaking={speaking.has(p.id)}
            pose={p.id === me.id ? pose : undefined}
          />
        ))}
      </PlayScene>
      {!paused && !hudHidden && (
        <>
          {!deck && (
            <div className={'reticle' + (target ? ' aimed' : '')} aria-hidden="true">
              <Plus className="reticle-outline" strokeWidth={6} size={20} />
              <Plus strokeWidth={3} size={20} />
            </div>
          )}
          {target && (
            <button
              className={'action primary prompt' + (deck ? ' punt-action' : '')}
              onClick={() => {
                pad.current.use = true
              }}
            >
              <kbd>E</kbd>
              {target.label}
            </button>
          )}
          <div className="view-tools">
            <button
              className="tool"
              title="Camera settings"
              aria-label="Camera settings"
              aria-haspopup="dialog"
              onClick={settings}
            >
              <Settings />
            </button>
            <button
              className="tool"
              title={follow ? 'First person (V)' : 'Third person (V)'}
              aria-pressed={follow}
              onClick={toggle}
            >
              {follow ? <View /> : <UserRound />}
            </button>
            {deck ? (
              <div className="punt-tip control-tip" role="status">
                {deck === 'helm' || deck === 'moor' ? (
                  <>
                    <span>W to push off · S to reverse · A / D to steer</span>
                    <span>Stick up / down to pole · Left / right to steer</span>
                  </>
                ) : deck === 'berth' ? (
                  'Walk back to step ashore'
                ) : deck === 'bow' ? (
                  'Step ashore at the bow · Steer from the stern'
                ) : deck === 'till' ? (
                  'Return to Mill Lane to step ashore'
                ) : (
                  'Walk to the striped rear deck to take control'
                )}
              </div>
            ) : (
              <span className="control-tip" role="status">
                {zoom > 1
                  ? zoom.toFixed(1) + '× · Wheel to zoom · 0 to reset'
                  : capture === 'unavailable'
                    ? 'Drag or arrows to look · Wheel to zoom'
                    : capture === 'locked'
                      ? 'Wheel to zoom · Esc for cursor · V for view'
                      : 'Click scene to look · Esc for cursor · V for view'}
              </span>
            )}
          </div>
          <div
            className="stick"
            onPointerDown={stick}
            onPointerMove={stick}
            onLostPointerCapture={(e) => {
              pad.current.x = pad.current.z = 0
              e.currentTarget.style.cssText = ''
            }}
          >
            <span />
          </div>
          {!deck && (
            <button
              className="tool jump"
              title="Jump"
              onPointerDown={() => {
                pad.current.jump = true
              }}
            >
              <Footprints />
            </button>
          )}
        </>
      )}
    </div>
  )
}
