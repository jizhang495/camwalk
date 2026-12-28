import { bicycleSpeed, clamp, type BicyclePose } from '@camwalk/shared'

// Speeds are in m/s. Opposing the pedals brakes before the bike can reverse.
// At walking speed the rider can shuffle the bike around in a narrow space.
export function pedal(
  bike: BicyclePose,
  forward: number,
  right: number,
  walkingSpeed: number,
  fast: boolean,
  dt: number
) {
  const target = clamp(forward, -1, 1) * (forward < 0 ? 2.2 : bicycleSpeed(walkingSpeed, fast))
  const braking = target * bike.speed < 0
  const acceleration = braking ? 10 : !target ? 3.8 : 5
  // Keep the time to accelerate and brake consistent at faster settings.
  const scale = bike.speed > 0 || target > 0 ? Math.max(1, walkingSpeed / 4) : 1
  const change = acceleration * scale * dt
  bike.speed += clamp((braking ? 0 : target) - bike.speed, -change, change)
  const steer = -clamp(right, -1, 1)
  const speed = Math.abs(bike.speed)
  const rate = Math.min(1.95, 1.15 + speed * 0.38, 12 / Math.max(1, speed))
  const turn = (bike.speed < 0 ? -1 : 1) * steer * rate * dt
  const bank = steer && speed ? steer * 0.21 * Math.min(1, speed / 6) : 0
  bike.lean += (bank - bike.lean) * (1 - Math.exp(-7 * dt))
  if (Math.abs(bank - bike.lean) < 0.0001) bike.lean = bank
  return turn
}
