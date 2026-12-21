import { createDexieRepository, createInMemoryRepository, setProgressRepository, useProgressStore } from '../shared/db'

/** Connects progress to IndexedDB and loads it before the first render, so checkboxes never flash unticked. */
export async function loadSavedProgress() {
  try {
    setProgressRepository(createDexieRepository())
    await useProgressStore.getState().loadProgress()
  } catch (error) {
    // IndexedDB can be unavailable (e.g. some private browsing modes): the app still works, without saving.
    console.warn('Progress storage unavailable; progress will not be saved.', error)
    setProgressRepository(createInMemoryRepository())
  }
  // Ask the browser not to evict our data under storage pressure (helps on Safari). Best effort.
  navigator.storage?.persist?.().catch(() => undefined)
}
