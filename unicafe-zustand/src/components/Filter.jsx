import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setFilter } from '../reducers/filterReducer'

const Filter = () => {
  const dispatch = useDispatch()
  const [value, setValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(setFilter(value))
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit">filter</button>
    </form>
  )
}

export default Filter