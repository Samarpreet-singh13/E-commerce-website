import { Link } from "react-router-dom"
import Container from "./Container"

export default function Navbar() {
  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <Container>
        <div className="flex items-center justify-between h-16">

          <Link to="/" className="text-xl font-bold">
            ShopPro
          </Link>

          <nav className="flex gap-6">
            <Link to="/" className="hover:text-blue-600">
              Home
            </Link>
            <Link to="/shop" className="hover:text-blue-600">
              Shop
            </Link>
            <Link to="/cart" className="hover:text-blue-600">
              Cart
            </Link>
          </nav>

          <button className="bg-black text-white px-4 py-2 rounded">
            Login
          </button>

        </div>
      </Container>
    </header>
  )
}
