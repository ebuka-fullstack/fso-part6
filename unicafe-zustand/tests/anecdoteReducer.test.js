import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import anecdoteReducer from '../reducers/anecdoteReducer'
import filterReducer from '../reducers/filterReducer'
import notificationReducer from '../reducers/notificationReducer'
import AnecdoteList from '../components/AnecdoteList'

// helper to create test store
const createTestStore = (preloadedState) => {
  return configureStore({
    reducer: {
      anecdotes: anecdoteReducer,
      filter: filterReducer,
      notification: notificationReducer
    },
    preloadedState
  })
}

describe('AnecdoteList', () => {

  test('renders anecdotes sorted by votes (6.13)', () => {
    const store = createTestStore({
      anecdotes: [
        { id: '1', content: 'low vote', votes: 1 },
        { id: '2', content: 'high vote', votes: 10 },
        { id: '3', content: 'medium vote', votes: 5 }
      ],
      filter: '',
      notification: ''
    })

    const { container } = render(
      <Provider store={store}>
        <AnecdoteList />
      </Provider>
    )

    const items = container.querySelectorAll('div')

    // first rendered should be highest votes
    expect(items[0].textContent).toContain('high vote')
    expect(items[1].textContent).toContain('medium vote')
    expect(items[2].textContent).toContain('low vote')
  })


  test('filters anecdotes correctly (6.14)', () => {
    const store = createTestStore({
      anecdotes: [
        { id: '1', content: 'react is great', votes: 0 },
        { id: '2', content: 'redux is hard', votes: 0 }
      ],
      filter: 'react',
      notification: ''
    })

    const { container } = render(
      <Provider store={store}>
        <AnecdoteList />
      </Provider>
    )

    expect(container.textContent).toContain('react is great')
    expect(container.textContent).not.toContain('redux is hard')
  })

})