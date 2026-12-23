export const initialWriteState: WriteState = { index: 0, phase: 'drawing', previews: [], nextId: 1 }

function addPreview(state: WriteState, src: string): WriteState {
  return { ...state, previews: [...state.previews, { id: state.nextId, src }], nextId: state.nextId + 1 }
}

export function writeReducer(state: WriteState, action: WriteAction): WriteState {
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
