import { useEffect } from 'react'
import { BrowserRouter, Link, Route, Routes, useNavigate } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import api from './services/api'
import { useUser } from './contexts/UserContext'
import { useNotification } from './contexts/NotificationContext'
import Notification from './components/Notification'
import LoginForm from './components/LoginForm'
import BlogForm from './components/BlogForm'
import Blog from './components/Blog'
import BlogDetails from './components/BlogDetails'
import ErrorBoundary from './components/ErrorBoundary'
import { Users, UserDetails } from './components/Users'

const Navigation = () => {
  const { user, dispatch } = useUser()
  const { notify } = useNotification()
  const navigate = useNavigate()
  const logout = () => {
    api.setToken(null)
    dispatch({ type: 'LOGOUT' })
    notify('Logged out')
    navigate('/')
  }
  return (
    <nav className="navigation">
      <Link to="/">blogs</Link>
      {user && <><Link to="/create">new blog</Link><Link to="/users">users</Link></>}
      <span className="nav-spacer" />
      {user ? <span>Logged in as <strong>{user.name}</strong> <button onClick={logout}>logout</button></span> : <Link to="/login">login</Link>}
    </nav>
  )
}

const BlogList = () => {
  const { user } = useUser()
  const { notify } = useNotification()
  const queryClient = useQueryClient()
  const { data: blogs = [], isLoading } = useQuery({ queryKey: ['blogs'], queryFn: api.getAll })
  const createMutation = useMutation({
    mutationFn: api.create,
    onSuccess: blog => {
      queryClient.setQueryData(['blogs'], current => [...(current || []), blog])
      notify(`Added ${blog.title}`)
    },
    onError: () => notify('Could not create blog', 'error'),
  })
  const likeMutation = useMutation({
    mutationFn: ({ blog }) => api.update(blog.id, { likes: blog.likes + 1 }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['blogs'] }),
    onError: () => notify('Could not update likes', 'error'),
  })
  const removeMutation = useMutation({
    mutationFn: blog => api.remove(blog.id),
    onSuccess: (_result, blog) => {
      queryClient.setQueryData(['blogs'], current => current.filter(item => item.id !== blog.id))
      notify('Blog removed')
    },
    onError: () => notify('Could not remove blog', 'error'),
  })
  const create = async blog => {
    try { await createMutation.mutateAsync(blog); return true }
    catch { return false }
  }
  const remove = blog => {
    if (window.confirm(`Remove ${blog.title}?`)) removeMutation.mutate(blog)
  }
  return (
    <main>
      <h2>blogs</h2>
      {user && <BlogForm onCreate={create} />}
      {isLoading ? <p>Loading blogs...</p> : [...blogs].sort((a, b) => b.likes - a.likes).map(blog => (
        <Blog key={blog.id} blog={blog} user={user} onLike={blog => likeMutation.mutate({ blog })} onRemove={remove} />
      ))}
    </main>
  )
}

const LoginPage = () => {
  const { user, dispatch } = useUser()
  const { notify } = useNotification()
  const navigate = useNavigate()
  const loginMutation = useMutation({ mutationFn: api.login })
  const login = async credentials => {
    try {
      const loggedIn = await loginMutation.mutateAsync(credentials)
      api.setToken(loggedIn.token)
      dispatch({ type: 'LOGIN', payload: loggedIn })
      notify('Welcome back')
      navigate('/')
    } catch {
      notify('Invalid username or password', 'error')
    }
  }
  if (user) return <p>You are logged in.</p>
  return <LoginForm onLogin={login} />
}

const CreatePage = () => {
  const { user } = useUser()
  const navigate = useNavigate()
  const { notify } = useNotification()
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: api.create,
    onSuccess: blog => {
      queryClient.setQueryData(['blogs'], current => [...(current || []), blog])
      notify(`Added ${blog.title}`)
      navigate('/')
    },
    onError: () => notify('Could not create blog', 'error'),
  })
  if (!user) return <LoginPage />
  return <main><BlogForm onCreate={async blog => { try { await mutation.mutateAsync(blog); return true } catch { return false } }} /></main>
}

const NotFound = () => <main><h2>Page not found</h2><p>Use the navigation to return to the blog list.</p></main>

const AppRoutes = () => {
  const { user } = useUser()
  const { notification } = useNotification()
  useEffect(() => { api.setToken(user?.token || null) }, [user])
  return (
    <div className="container">
      <Navigation />
      <Notification notification={notification} />
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<BlogList />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="/blogs/:id" element={<BlogDetails />} />
          <Route path="/users" element={user ? <Users /> : <LoginPage />} />
          <Route path="/users/:id" element={user ? <UserDetails /> : <LoginPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </div>
  )
}
export default function App() {
  return <BrowserRouter><AppRoutes /></BrowserRouter>
}
