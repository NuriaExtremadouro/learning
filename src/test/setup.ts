// Must come first: Dexie looks for IndexedDB when it is first imported.
import 'fake-indexeddb/auto'
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'
import { useProgressStore } from '../shared/db'

// jsdom has no canvas: a no-op 2D context, and a unique fake image per toDataURL() call.
let drawingCount = 0
HTMLCanvasElement.prototype.getContext = function getContext() {
  return new Proxy({}, { get: () => () => undefined, set: () => true })
} as unknown as typeof HTMLCanvasElement.prototype.getContext
HTMLCanvasElement.prototype.toDataURL = () => `data:image/png;base64,drawing-${++drawingCount}`

afterEach(() => {
  cleanup()
  useProgressStore.getState().resetProgress()
})
