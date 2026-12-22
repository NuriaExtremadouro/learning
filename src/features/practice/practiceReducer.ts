export const initialPracticeState: PracticeState = { index: 0, phase: 'drawing', previews: [], nextId: 1 }

function addPreview(state: PracticeState, src: string): PracticeState {
  return { ...state, previews: [...state.previews, { id: state.nextId, src }], nextId: state.nextId + 1 }
}

export function practiceReducer(state: PracticeState, action: PracticeAction): PracticeState {
  switch (action.type) {
    case 'drawNext':
      return state.phase === 'drawing' ? addPreview(state, action.src) : state
    case 'deletePreview':
      return { ...state, previews: state.previews.filter((preview) => preview.id !== action.id) }
    case 'done': {
      if (state.phase !== 'drawing') return state
      const withPending = action.pendingSrc ? addPreview(state, action.pendingSrc) : state
      return { ...withPending, phase: 'revealed' }
    }
    case 'nextWord':
      return { ...state, index: state.index + 1, phase: 'drawing', previews: [] }
  }
}
