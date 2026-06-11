import { createSlice } from '@reduxjs/toolkit'
import anecdoteService from '../services/anecdotes'

const anecdoteSlice = createSlice({
  name: 'anecdotes',
  initialState: [],
  reducers: {
    setAnecdotes(state, action) {
      return action.payload
    },

    appendAnecdote(state, action) {
      state.push(action.payload)
    },

    voteAnecdote(state, action) {
      const id = action.payload.id

      return state.map(anecdote =>
        anecdote.id === id
          ? action.payload
          : anecdote
      )
    }
  }
})

export const {
  setAnecdotes,
  appendAnecdote,
  voteAnecdote
} = anecdoteSlice.actions

export const initializeAnecdotes = () => {
  return async dispatch => {
    const anecdotes = await anecdoteService.getAll()
    dispatch(setAnecdotes(anecdotes))
  }
}

export const createAnecdote = content => {
  return async dispatch => {
    const newAnecdote =
      await anecdoteService.createNew(content)

    dispatch(appendAnecdote(newAnecdote))
  }
}

export const voteFor = anecdote => {
  return async dispatch => {
    const changedAnecdote = {
      ...anecdote,
      votes: anecdote.votes + 1
    }

    const returnedAnecdote =
      await anecdoteService.update(changedAnecdote)

    dispatch(voteAnecdote(returnedAnecdote))
  }
}

export default anecdoteSlice.reducer