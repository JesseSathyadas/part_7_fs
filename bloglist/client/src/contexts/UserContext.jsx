import { createContext, useContext, useMemo, useReducer } from 'react'
import { getUser, saveUser, removeUser } from '../services/persistentUser'

const UserContext = createContext(null)
const reducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      saveUser(action.payload)
      return action.payload
    case 'LOGOUT':
      removeUser()
      return null
    default:
      return state
  }
}
export const UserProvider = ({ children }) => {
  const [user, dispatch] = useReducer(reducer, null, () => getUser())
  const value = useMemo(() => ({ user, dispatch }), [user])
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}
export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) throw new Error('useUser must be used inside UserProvider')
  return context
}
