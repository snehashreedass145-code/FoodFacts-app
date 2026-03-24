import { NavLink } from 'react-router-dom'

function NavBar() {
  return (
    <nav>
      <h2>🥗 FoodFacts</h2>

      <div>
        <NavLink to="/">Home</NavLink> |{" "}
        <NavLink to="/saved">Saved</NavLink>
      </div>
    </nav>
  )
}

export default NavBar