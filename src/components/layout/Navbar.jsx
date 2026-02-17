import { Link } from "react-router-dom"
import Container from "./Container"
import { useContext } from "react"
import { CartContext } from "../../context/CartContext"
import { AuthContext } from "../../context/AuthContext"

export default function Navbar() {
  // Cart context se cart state le rahe hain
  const { cart } = useContext(CartContext)
  // ✅ FIX — Auth context se user aur dispatch lena zaroori hai
  const { user, dispatch } = useContext(AuthContext)

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <Container>
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="text-xl font-bold">
            ShopPro
          </Link>
          {/* Navigation Links */}
          <nav className="flex gap-6">
            <Link to="/" className="hover:text-blue-600">
              Home
            </Link>
            <Link to="/shop" className="hover:text-blue-600">
              Shop
            </Link>
            {/* Cart with badge */}
            <Link to="/cart" className="relative">
              Cart
              <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs px-2 rounded-full">
                {
                  cart.items.reduce(
                    (total, item) =>
                      total + item.quantity,

                    0
                  )
                }
              </span>
            </Link>
          </nav>
          {/* Auth button */}
          {
            user ?
              <button
                onClick={() =>
                  dispatch({
                    type: "LOGOUT"
                  })
                }
               className="bg-black text-white px-4 py-2 rounded"
              >
                Logout
              </button>
              :
              <Link to="/login">
                Login
              </Link>
          }
        </div>
      </Container>
    </header>
  )
}
