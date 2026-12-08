import { useNavigate } from 'react-router'
import { useAnecdotes, useField } from '../hooks'

const CreateNew = () => {
  const content = useField('text')
  const author = useField('text')
  const info = useField('url')
  const navigate = useNavigate()
  const { addAnecdote } = useAnecdotes()

  const resetFields = () => {
    content.reset()
    author.reset()
    info.reset()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      await addAnecdote({
        content: content.value,
        author: author.value,
        info: info.value,
        votes: 0,
      })
      resetFields()
      navigate('/')
    } catch (error) {
      console.error('Could not create anecdote:', error)
    }
  }

  return (
    <div>
      <h2>create a new anecdote</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="content">content</label>
          <input id="content" name="content" {...content.inputProps} />
        </div>
        <div>
          <label htmlFor="author">author</label>
          <input id="author" name="author" {...author.inputProps} />
        </div>
        <div>
          <label htmlFor="info">url for more info</label>
          <input id="info" name="info" {...info.inputProps} />
        </div>
        <button type="submit">create</button>
        <button type="button" onClick={resetFields}>reset</button>
      </form>
    </div>
  )
}

export default CreateNew
