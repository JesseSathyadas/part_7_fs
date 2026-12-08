const STORAGE_KEY = 'bloglist-user'

export const getUser = () => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : null
  } catch {
    return null
  }
}
export const saveUser = user => window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
export const removeUser = () => window.localStorage.removeItem(STORAGE_KEY)
