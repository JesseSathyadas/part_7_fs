import { useState } from 'react'
import { Link } from 'react-router-dom'

const Blog = ({ blog, user, onLike, onRemove }) => {
  const [visible, setVisible] = useState(false)
  const owned = user?.username === blog.user?.username
  return (
    <article className="blog" data-testid="blog">
      <div className="blog-summary">
        <strong><Link to={`/blogs/${blog.id}`}>{blog.title}</Link></strong>
        <span>{blog.author}</span>
        <button type="button" onClick={() => setVisible(value => !value)}>{visible ? 'hide' : 'view'}</button>
      </div>
      {visible && <div className="blog-details">
        <a href={blog.url} target="_blank" rel="noreferrer">{blog.url}</a>
        <p><span>{blog.likes} likes</span> {user && <button type="button" onClick={() => onLike(blog)}>like</button>}</p>
        <p>Added by {blog.user?.name || blog.user?.username || 'unknown'}</p>
        {owned && <button type="button" onClick={() => onRemove(blog)}>remove</button>}
      </div>}
    </article>
  )
}
export default Blog
