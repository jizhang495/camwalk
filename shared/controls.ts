import { blinkRange } from './lobby'

// The Help dialog and Pip use the same desktop controls.
export const shortcuts = [
  ['WASD', 'Walk'],
  ['Arrow keys', 'Look around'],
  ['Shift', 'Move faster'],
  ['Space', 'Jump'],
  ['Mouse wheel', 'Zoom the camera'],
  ['0 / Middle-click', 'Reset camera zoom to 1×'],
  ['M', 'Open the map'],
  ['T', 'Open map / teleport to selected pin or teammate'],
  ['Alt + click', 'Ping your team on the map for one minute'],
  ['E', 'Interact, sit, ride or park a bicycle, or order food and drinks'],
  ['F', 'Eat or drink'],
  ['G', 'Drop an item permanently'],
  ['Enter', 'Open chat, send or close if empty'],
  ['Shift + Enter', 'Open Team chat'],
  ['H', 'Hide or show names and controls. A live public mic stays visible.'],
  ['P', 'Open or close Pip'],
  ['Tab / Esc / Right-click', 'Release the cursor'],
  ['Right-click', 'Walk to a spot or change course'],
  ['B', `Blink up to ${blinkRange} m`],
  ['Z/X/C', 'Rizz'],
] as const
