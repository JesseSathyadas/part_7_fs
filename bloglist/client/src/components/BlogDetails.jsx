import { Link, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import api from '../services/api'
import { useUser } from '../contexts/UserContext'
import { useNotification } from '../contexts/NotificationContext'

const BlogDetails = () => {
  const { id } = useParams()
  const { user } = useUser()
  const { notify } = useNotification()
  const queryClient = useQueryClient()
  const [comment, setComment] = useState('')
  const { data: blogs = [] } = useQuery({ queryKey: ['blogs'], queryFn: api.getAll })
  const blog = blogs.find(item => item.id === id)

  const commentMutation = useMutation({
    mutationFn: text => api.addComment(id, text),
    onSuccess: updated => {
      queryClient.setQueryData(['blogs'], current => current.map(item => item.id === updated.id ? updated : item))
      setComment('')
      notify('Comment added')
    },
    onError: () => notify('Could not add comment', 'error'),
  })

  if (!blog) return <p>Blog not found. <Link to="/">Back to blogs</Link></p>
  // Deliberately access the populated owner as part of rendering; the ErrorBoundary
  // contains malformed backend records such as a missing user reference.
  const ownerName = blog.user.name
  const owned = user?.username === blog.user.username

  return (
    <main data-testid="blog-detail">
      <h2>{blog.title}</h2>
      <p>By {blog.author}</p>
      <a href={blog.url} target="_blank" rel="noreferrer">{blog.url}</a>
      <p><span>{blog.likes} likes</span> {user && <button onClick={() => api.update(id, { likes: blog.likes + 1 }).then(() => queryClient.invalidateQueries({ queryKey: ['blogs'] }))}>like</button>}</p>
      <p>Added by {ownerName}</p>
      {owned && <button onClick={() => {
        if (window.confirm(`Remove ${blog.title}?`)) api.remove(id).then(() => queryClient.invalidateQueries({ queryKey: ['blogs'] }))
      }}>remove</button>}
      <section aria-label="comments">
        <h3>Comments</h3>
        <form onSubmit={event => { event.preventDefault(); if (comment.trim()) commentMutation.mutate(comment.trim()) }}>
          <label htmlFor="comment">Comment</label>
          <input id="comment" value={comment} onChange={({ target }) => setComment(target.value)} />
          <button type="submit" disabled={commentMutation.isPending}>Add comment</button>
        </form>
        <ul>{(blog.comments || []).map((entry, index) => <li key={`${index}-${entry}`}>{entry}</li>)}</ul>
      </section>
      <Link to="/">Back to blogs</Link>
    </main>
  )
}
export default BlogDetails
