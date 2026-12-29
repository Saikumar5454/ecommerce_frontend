import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav>
      <Link to="/"><strong>Shop</strong></Link>
      <Link to="/add">Add product</Link>
    </nav>
  )
}
