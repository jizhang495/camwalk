import { tap, type TestEvent } from 'node:test/reporters'

const kinds = ['tests', 'suites', 'pass', 'fail', 'cancelled', 'skipped', 'todo'] as const
export type Counts = Record<(typeof kinds)[number], number>
export const none = (): Counts => ({
  tests: 0,
  suites: 0,
  pass: 0,
  fail: 0,
  cancelled: 0,
  skipped: 0,
  todo: 0,
})
/** What a process says about its files, in this order for each file. A remark can come at any time. */
export type Message =
  | { start: string }
  | { file: string; text: string; counts: Counts; failed: string[] }
  | { remark: string }
  | { done: true }

/** The usual text for some events. */
export async function write(events: TestEvent[]) {
  async function* all() {
    yield* events
  }
  let text = ''
  for await (const part of tap(all())) if (!part.startsWith('TAP version')) text += part
  return text
}
export const failure = (name: string, error: Error, duration_ms = 0) =>
  ({
    type: 'test:fail',
    data: { name, nesting: 0, testNumber: 1, details: { duration_ms, error } },
  }) as TestEvent

// With a pattern most files have no test to run.
const filtered = process.execArgv.some((option) => /^--test-(name|skip|only)/.test(option))

/** Sends the results of each file as soon as it has finished, as if it had run on its own. */
export default async function* report(source: AsyncIterable<TestEvent>): AsyncGenerator<string> {
  let events: TestEvent[] = [],
    counts = none(),
    failed: string[] = []
  function count(event: TestEvent) {
    if (event.type !== 'test:pass' && event.type !== 'test:fail') return
    const { name, details, skip, todo } = event.data
    if (details.type === 'suite') return void counts.suites++
    counts.tests++
    const { failureType } = ('error' in details ? details.error : {}) as { failureType?: string }
    if (skip !== undefined) counts.skipped++
    else if (todo !== undefined) counts.todo++
    else if (event.type === 'test:pass') counts.pass++
    else {
      counts[/^(cancelled|test(Aborted|Timeout))/.test(failureType ?? '') ? 'cancelled' : 'fail']++
      failed.push(name)
    }
  }
  for await (const event of source) {
    const { type, data } = event
    if (!data || !('nesting' in data)) continue
    if (data.nesting) {
      // The suite of the file does not show.
      if (type === 'test:plan' && data.nesting === 1) continue
      events.push({ type, data: { ...data, nesting: data.nesting - 1 } } as TestEvent)
      count(event)
    } else if (type === 'test:diagnostic') {
      // The sums of this process are of no interest, but an error between two tests is.
      if (/^(Error|Warning)/.test(data.message)) process.send!({ remark: data.message } satisfies Message)
    } else if (type === 'test:pass' || type === 'test:fail') {
      const { name, details } = data
      const error =
        type === 'test:fail' ? (details as { error: Error & { failureType?: string } }).error : undefined
      // The file itself can fail as well, when it does not load or one of its hooks fails.
      const wrong =
        error && !(error.failureType === 'subtestsFailed' && failed.length)
          ? error
          : !events.length && !filtered && new Error('This file has no tests')
      if (wrong) {
        const own = failure(name, wrong, details.duration_ms)
        events.push(own)
        count(own)
      }
      const text = await write(events)
      process.send!({ file: name, text, counts, failed } satisfies Message)
      ;[events, counts, failed] = [[], none(), []]
    }
  }
}
