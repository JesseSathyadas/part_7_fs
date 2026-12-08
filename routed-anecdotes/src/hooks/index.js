import { useEffect, useState } from 'react'
import anecdoteService from '../services/anecdotes'

export const useField = (type) => {
  const [value, setValue] = useState('')

  const onChange = (event) => setValue(event.target.value)
  const reset = () => setValue('')

  return {
    type,
    value,
    onChange,
    reset,
    inputProps: { type, value, onChange },
  }
}

export const useAnecdotes = () => {
  const [anecdotes, setAnecdotes] = useState([])

  useEffect(() => {
    let isActive = true

    anecdoteService.getAll()
      .then(data => {
        if (isActive) setAnecdotes(data)
      })
      .catch(error => console.error('Could not load anecdotes:', error))

    return () => {
      isActive = false
    }
  }, [])

  const addAnecdote = async (anecdote) => {
    const created = await anecdoteService.createNew(anecdote)
    setAnecdotes(current => current.concat(created))
    return created
  }

  const deleteAnecdote = async (id) => {
    await anecdoteService.deleteById(id)
    setAnecdotes(current => current.filter(anecdote => anecdote.id !== id))
  }

  return { anecdotes, addAnecdote, deleteAnecdote }
}
