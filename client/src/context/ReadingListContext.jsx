import { createContext, useContext, useEffect, useReducer } from 'react'

const STORAGE_KEY = 'readingList'

function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK':
      // Ignore a book that is already on the list
      if (state.some((book) => book.id === action.payload.id)) return state
      return [...state, action.payload]
    case 'REMOVE_BOOK':
      return state.filter((book) => book.id !== action.payload)
    case 'CLEAR_LIST':
      return []
    default:
      return state
  }
}

// Runs once, on the first draw: restore the saved list, or start empty.
function loadSavedList() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

const ReadingListContext = createContext(null)

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    [],
    loadSavedList,
  )

  // Save after every change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(readingList))
    } catch {
      // Storage can be full or blocked; the list still works for this visit.
    }
  }, [readingList])

  const value = {
    readingList,
    addBook: (book) => dispatch({ type: 'ADD_BOOK', payload: book }),
    removeBook: (id) => dispatch({ type: 'REMOVE_BOOK', payload: id }),
    clearList: () => dispatch({ type: 'CLEAR_LIST' }),
    isInList: (id) => readingList.some((book) => book.id === id),
  }

  return (
    <ReadingListContext.Provider value={value}>
      {children}
    </ReadingListContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useReadingList() {
  const context = useContext(ReadingListContext)
  if (!context) {
    throw new Error('useReadingList must be used inside ReadingListProvider')
  }
  return context
}