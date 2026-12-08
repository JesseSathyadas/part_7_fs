import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import api from '../services/api'

export const Users = () => {
  const { data: users = [] } = useQuery({ queryKey: ['users'], queryFn: api.getUsers })
  return (
    <main>
      <h2>Users</h2>
      <table>
        <thead><tr><th>User</th><th>Blogs created</th></tr></thead>
        <tbody>{users.map(user => <tr key={user.id}>
          <td><Link to={`/users/${user.id}`}>{user.name}</Link></td>
          <td>{user.blogs.length}</td>
        </tr>)}</tbody>
      </table>
    </main>
  )
}

export const UserDetails = () => {
  const { id } = useParams()
  const { data: users = [] } = useQuery({ queryKey: ['users'], queryFn: api.getUsers })
  const user = users.find(entry => entry.id === id)
  if (!user) return <p>User not found. <Link to="/users">users</Link></p>
  return (
    <main>
      <h2>{user.name}</h2>
      <h3>Added blogs</h3>
      <ul>{user.blogs.map(blog => <li key={blog.id}>{blog.title}</li>)}</ul>
    </main>
  )
}
