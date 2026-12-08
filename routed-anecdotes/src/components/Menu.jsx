import { Link } from 'react-router'

const Menu = () => (
  <nav>
    <Link to="/">anecdotes</Link>{' '}
    <Link to="/create">create new</Link>{' '}
    <Link to="/about">about</Link>
  </nav>
)

export default Menu
