import { createContext, useCallback, useContext, useMemo, useReducer } from 'react'

const NotificationContext = createContext(null)
const reducer = (_state, action) => {
  if (action.type === 'SHOW') return action.payload
  if (action.type === 'CLEAR') return null
  return _state
}
export const NotificationProvider = ({ children }) => {
  const [notification, dispatch] = useReducer(reducer, null)
  const notify = useCallback((message, type = 'success') => {
    dispatch({ type: 'SHOW', payload: { message, type } })
    window.setTimeout(() => dispatch({ type: 'CLEAR' }), 4000)
  }, [])
  const value = useMemo(() => ({ notification, notify }), [notification, notify])
  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>
}
export const useNotification = () => {
  const context = useContext(NotificationContext)
  if (!context) throw new Error('useNotification must be used inside NotificationProvider')
  return context
}
