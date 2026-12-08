import { useState } from 'react'

const BlogForm = ({ onCreate }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const submit = async event => {
    event.preventDefault()
    const success = await onCreate({ title, author, url })
    if (success !== false) {
      setTitle('')
      setAuthor('')
      setUrl('')
    }
  }
  return (
    <form aria-label="create blog" onSubmit={submit}>
      <h2>New blog</h2>
      <label htmlFor="blog-title">Title</label>
      <input id="blog-title" value={title} onChange={({ target }) => setTitle(target.value)} required />
      <label htmlFor="blog-author">Author</label>
      <input id="blog-author" value={author} onChange={({ target }) => setAuthor(target.value)} />
      <label htmlFor="blog-url">URL</label>
      <input id="blog-url" type="url" value={url} onChange={({ target }) => setUrl(target.value)} required />
      <button type="submit">create</button>
    </form>
  )
}
export default BlogForm
