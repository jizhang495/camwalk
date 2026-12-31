import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { askPip, configurePipKey } from '../src/pipAI'
import { pipBudget } from '../src/pipBudget'
import { publicQuestion, verifiedReply, type PipOutput } from '../src/pipLookup'
import { PipMemory, type PipScene } from '../src/pipMemory'

const speaker = { name: 'Jo', slot: 1 }
const scene: PipScene = {
  asker: speaker,
  location: 'River Cam',
  state: 'cycling',
  heading: 87,
  view: { x: 987.123, y: 1, z: -135, yaw: 0, pitch: 0, zoom: 1, target: 'Boat', nearby: ['Walk-only marker'] },
}
const memory = new PipMemory()
const context = { ...scene, story: 'Walk-only story', ...memory.context() }
const topic = 'Are there any public talks at the British Library in London this week?'
const fallback = 'I could not verify the programme.'
const source = 'https://www.bl.uk/events'
const label = '([bl.uk](' + source + '))'
const answer = 'The library has a public programme.'
const text = answer + ' ' + label
const citation = { type: 'url_citation', url: source, start_index: answer.length + 1, end_index: text.length }
const marked = { type: 'output_text', text, annotations: [citation] }
const search = { type: 'web_search_call', status: 'completed' }
function message(output = marked) {
  return { type: 'message', content: [output] }
}
const verified = { status: 'completed', output: [search, message()] }

function decision(lookup: { question: string; language: string } | null, answer: string) {
  const text = JSON.stringify({ lookup, answer, summary: 'Walk-only summary' })
  return { status: 'completed', output: [message({ ...marked, text, annotations: [] })] }
}
function lookup(value = topic) {
  return decision({ question: value, language: 'en' }, fallback)
}

function mock(t: TestContext, ...replies: (PipOutput | number)[]) {
  const requests: Record<string, any>[] = []
  configurePipKey('fixture', '')
  t.after(() => configurePipKey(undefined, ''))
  t.mock.method(globalThis, 'fetch', async (url: string, init: RequestInit) => {
    assert.equal(url, 'https://api.openai.com/v1/responses')
    assert.equal(init.redirect, 'error')
    assert.equal(typeof init.body, 'string')
    requests.push(JSON.parse(String(init.body)))
    const next = replies.shift()
    assert.ok(next)
    return typeof next === 'number' ? new Response('private error', { status: next }) : Response.json(next)
  })
  return requests
}

test('A direct answer costs one call, keeps indentation and spends no searches', async (t) => {
  const code = 'def square(n):\n    return n * n'
  const requests = mock(t, decision(null, code))
  const budget = pipBudget(Date.now, '1')
  assert.deepEqual(await askPip(context, 'A simple function?', undefined, () => budget.allow('a')), {
    answer: code,
  })
  assert.equal(requests.length, 1)
  assert.equal(requests[0].tools, undefined)
  assert.ok(requests[0].text.format.schema.required.includes('lookup'))
  assert.equal(budget.available(), true)
})

test('A lookup and compaction keep walk data and fallback out of the web request', async (t) => {
  const recent = new PipMemory()
  for (let n = 0; n < 24; n++) recent.remember(scene, 'Private sample ' + n, { answer: 'Private' })
  const requests = mock(t, lookup(), verified)
  const budget = pipBudget(Date.now, '1')
  const reply = await askPip({ ...context, ...recent.context() }, 'What about this week?', undefined, () =>
    budget.allow('a')
  )
  assert.deepEqual(reply, { answer, sources: [source], summary: 'Walk-only summary' })
  assert.equal(budget.available(), false)
  assert.equal(requests.length, 2)
  const [primary, web] = requests
  assert.equal(primary.store, false)
  assert.equal(primary.tools, undefined)
  assert.ok(primary.text.format.schema.required.includes('summary'))
  assert.equal(web.store, false)
  assert.equal(web.input, topic)
  assert.equal(web.tools.length, 1)
  assert.equal(web.tools[0].type, 'web_search')
  assert.equal(web.max_tool_calls, 1)
  assert.equal(web.tool_choice, 'required')
  assert.doesNotMatch(JSON.stringify(web), /Walk-only|987\.123|Private sample|Jo|could not verify/)
  recent.remember(scene, 'What about this week?', reply)
  assert.ok(!JSON.stringify(recent.context()).includes(source))
  assert.equal(recent.context().summary, 'Walk-only summary')
})

test('Clock uses Cambridge local time across British Summer Time', async (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: Date.UTC(2026, 6, 1, 23, 30) })
  const requests = mock(t, lookup(), verified)
  await askPip(context, 'What about this week?', undefined, () => true)
  const date = JSON.parse(requests[0].input).cambridgeTime
  assert.match(date, /2 July 2026.*00:30/)
  assert.ok(requests[1].instructions.includes(date))
})

test('An exhausted quota or unsafe proposal returns the direct fallback without a web request', async (t) => {
  const requests = mock(t, lookup(), lookup('Locate Jo online'), lookup('Check Pat’s address'))
  const prior = new PipMemory()
  prior.remember({ ...scene, asker: { name: 'Pat', slot: 2 } }, 'hello', { answer: 'hi' })
  const input = { ...context, ...prior.context() }
  let charges = 0
  for (let n = 0; n < 3; n++) {
    assert.deepEqual(
      await askPip(input, 'Check it', undefined, () => {
        charges++
        return false
      }),
      { answer: fallback }
    )
  }
  assert.equal(charges, 1)
  assert.equal(requests.length, 3)
})

test('Ordinary current dates survive. Player details, contacts, coordinates and credentials stay out', () => {
  assert.equal(publicQuestion('Join a walk on 2026-11-08?', [speaker.name]), 'Join a walk on 2026-11-08?')
  assert.equal(publicQuestion('东京的天气如何？', [speaker.name]), '东京的天气如何?')
  assert.equal(publicQuestion('Who is Jo--Lee?', ['Jo Lee']), undefined)
  assert.equal(publicQuestion('Who is JO   LEE?', ['Jo Lee']), undefined)
  for (const value of [
    undefined,
    {},
    '   ',
    'a'.repeat(241),
    'Where is Ｊｏ?',
    'Email x@site.org',
    'look at https://example.org/private',
    'Call +44 (0) 123 456 789',
    'Near 25.3389, -0.5983',
    'Near x 42.1 y 2.0 z 4.8',
    'sk-test-fixture',
    'Hello\nthere',
  ])
    assert.equal(publicQuestion(value, [speaker.name]), undefined)
})

test('A teammate who never asked a question is protected without sending the roster', async (t) => {
  const requests = mock(t, lookup('Where is Nova Lane?'))
  const reply = await askPip({ ...context, walkerNames: ['Nova Lane'] }, 'Find them', undefined, () => true)
  assert.deepEqual(reply, { answer: fallback })
  assert.equal(requests.length, 1)
  assert.doesNotMatch(JSON.stringify(requests), /Nova Lane|walkerNames/)
})

test('Only completed searches with provider citations can produce linked replies', () => {
  assert.deepEqual(verifiedReply(verified), { answer, sources: [source] })
  assert.equal(verifiedReply({ ...verified, status: 'incomplete' }), undefined)
  assert.equal(verifiedReply({ ...verified, output: [message()] }), undefined)
  for (const url of [
    '',
    'javascript:void(0)',
    'http://site.org/',
    'https://127.0.0.1/',
    'https://[::1]/',
    'https://a:b@site.org/',
    'https://inside.local/',
  ]) {
    const part = { ...marked, annotations: [{ ...citation, url }] }
    assert.equal(verifiedReply({ ...verified, output: [search, message(part)] }), undefined)
  }
})

test('Search transport failures and missing citations do not replace an answer with an error', async (t) => {
  const requests = mock(t, lookup(), 403, lookup(), { status: 'completed', output: [message()] })
  for (let n = 0; n < 2; n++)
    assert.deepEqual(await askPip(context, 'Check it', undefined, () => true), { answer: fallback })
  assert.equal(requests.length, 4)
})

test('Unicode, duplicate markers and text-only annotations preserve the cited claims', () => {
  const before = '🖼️ ' + answer
  const start = Array.from(before).length + 1
  const ref = { ...citation, start_index: start, end_index: start + label.length }
  const part = { ...marked, text: before + ' ' + label + ' Next sentence.', annotations: [ref, ref] }
  assert.deepEqual(verifiedReply({ ...verified, output: [search, message(part)] }), {
    answer: before + ' Next sentence.',
    sources: [source],
  })
  const plain = {
    ...marked,
    text: answer,
    annotations: [{ ...citation, start_index: 0, end_index: answer.length }],
  }
  assert.deepEqual(verifiedReply({ ...verified, output: [search, message(plain)] }), {
    answer,
    sources: [source],
  })
})
