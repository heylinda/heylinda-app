import reducer, { manualEntry } from '../meditationSlice'

describe('manual meditation entries', () => {
  const timestamp = 1609459200000
  const entry = manualEntry({ timestamp, duration: 60000 })

  it('records the duration at the supplied timestamp', () => {
    const state = reducer(undefined, entry)
    expect(state.activity).toEqual({ [timestamp]: { duration: 60000 } })
  })

  it('replaces a duration at the same timestamp without changing the previous state', () => {
    const previous = reducer(undefined, entry)
    const state = reducer(previous, manualEntry({ timestamp, duration: 120000 }))

    expect(state.activity).toEqual({ [timestamp]: { duration: 120000 } })
    expect(previous.activity[timestamp].duration).toBe(60000)
  })

  it('removes only the selected entry when its duration is set to zero', () => {
    const other = timestamp + 86400000
    const previous = reducer(
      reducer(undefined, entry),
      manualEntry({ timestamp: other, duration: 90000 })
    )
    const state = reducer(previous, manualEntry({ timestamp, duration: 0 }))

    expect(state.activity).toEqual({ [other]: { duration: 90000 } })
  })
})
