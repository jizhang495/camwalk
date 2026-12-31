import { blinkRange } from './lobby'
import { bicycleReturnMs } from './bicycles'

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

// Each paragraph is both player-facing Help and a rule Pip can use. Asterisks
// mark labels and keys in the dialog. The server removes them for plain text.
export function playGuide(exclusive = false) {
  return {
    movement: [
      'Left-click to look around. If the cursor stays visible, drag to look. To free the cursor, right-click or press *Esc* or *Tab*. Right-click open ground to walk there.',
      'Use *WASD* to walk, arrows to look and *Shift* to speed up. Tap *Space* or the touchscreen jump button to hop. Hold either to jump higher.',
      `Press *E* beside a teal bicycle with a flower basket to ride it. Use *W* to pedal, *A / D* to steer and *S* to brake or back up. You can Blink while riding. Press *E* again to park. An unused bicycle returns to its rack after ${bicycleReturnMs / 1000} seconds.`,
      'Scroll the mouse wheel to zoom. Middle-click or press *0* to reset. Use the gear for speed, sensitivity and *Comfort Mode*. On touchscreens, use the stick, swipe to look and pinch to zoom.',
    ],
    controller: [
      'Use the left stick to walk and the right stick to look. Hold *RT / R2* to sprint. Tap *A / Cross* for a hop or hold it for a higher jump. Press *Y / Triangle* to interact and *B / Circle* to blink. Hold *X / Square* to charge Rizz, then release to cast. The range steps up from 2 m to 5 m and then 8 m.',
      'At a market stall, use the left stick or D-pad to browse dishes, *A / Cross* to order and *B / Circle* to close the menu. Use *LB / L1* to eat or drink and *RB / R1* to drop what you’re holding permanently.',
      'Press *View / Create / Share* to open or close the map. *B / Circle* closes the map when it’s open.',
      'On the map, use the right stick to pan and *LT / L2* or *RT / R2* to zoom out or in. Aim at a map label to highlight it or browse with the left stick or D-pad. Press *A / Cross* to select a place or confirm a travel action. Press up from the first place to return to the travel buttons. *X / Square* drops a pin at the map centre. *Y / Triangle* teleports to the selected destination when the Teleport button is shown. Otherwise it centres on you.',
      'Press *Menu / Options* to open settings. Use the D-pad or left stick to move between controls and adjust sliders. Press *A / Cross* to select and *B / Circle* or *Menu / Options* to close.',
    ],
    pip: [
      'Press *P* or tap *Pip* for a short story (*1*) or to ask about the view (*2*). Press *P* again to close Pip.',
      'With AI on, type a question or choose *Let Pip listen* to share speech. Opening your own panel again resumes listening until you stop or mute. OpenAI receives your display name, question, game area and view labels. Pip may look up public facts online.',
      'Your team sees replies. Pip keeps the conversation when you reopen it. Pip forgets when the walk ends, the team changes or you change who shares speech after a voice question.',
    ],
    friends: [
      'Use *Friends* for invites, messages and adding walkers by ID. Choose *Invisible* to appear offline to friends.',
      exclusive
        ? 'Only invited friends can join this city. Team chat and voice stay available when you’re alone.'
        : 'To walk alone or with just your team, choose *Create a walk*, then *Start exclusive walk*.',
    ],
    chat: [
      exclusive
        ? 'Press *Enter* to chat with your team. To talk to Pip, turn on your mic and choose *Let Pip listen*.'
        : '*Global* chat reaches public walks and also displays your own team’s private messages. *Nearby* voice covers 25 m. Use *Team* for teammates only.',
      'The mic ring shows your volume. Use the gear to adjust *Game volume* and *Voice volume* separately. Open Chat to mute players.',
    ],
  }
}
