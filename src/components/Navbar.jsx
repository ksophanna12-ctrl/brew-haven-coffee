import { useState, useEffect } from "react"
import { Link, NavLink, useNavigate } from "react-router-dom"
import {
  FiMenu,
  FiX,
  FiCoffee,
  FiUser,
  FiLogOut,
  FiShoppingCart,
} from "react-icons/fi"
import { useAuth } from "../context/AuthContext"
import { useCart } from "../context/CartContext"

const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Menu", path: "/menu" },
  { label: "Gallery", path: "/gallery" },
  { label: "Services", path: "/services" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { currentUser, logout } = useAuth()
  const { itemCount } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const closeMenu = () => setIsOpen(false)

  const handleLogout = async () => {
    closeMenu()
    await logout()
    navigate("/")
  }

  return (
    <header className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <FiCoffee className="navbar-logo-icon" />
          <span>Brew Haven Coffee</span>
        </Link>

        <nav className={`navbar-links ${isOpen ? "is-open" : ""}`}>
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={closeMenu}
              end={link.path === "/"}
            >
              {link.label}
            </NavLink>
          ))}

          <NavLink
            to="/cart"
            className={({ isActive }) => (isActive ? "active" : "")}
            onClick={closeMenu}
          >
            Cart {itemCount > 0 ? `(${itemCount})` : ""}
          </NavLink>

          {currentUser ? (
            <button
              type="button"
              className="navbar-login navbar-login-mobile"
              onClick={handleLogout}
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="navbar-login navbar-login-mobile"
              onClick={closeMenu}
            >
              Login
            </Link>
          )}
        </nav>

        <div className="navbar-actions">
          <Link to="/cart" className="navbar-cart" aria-label="Cart">
            <FiShoppingCart />
            {itemCount > 0 && (
              <span className="navbar-cart-badge">{itemCount}</span>
            )}
          </Link>

          {currentUser ? (
            <div className="navbar-user">
              <span className="navbar-user-name">
                <FiUser />
                {currentUser.displayName || currentUser.email}
              </span>
              <button
                type="button"
                className="navbar-logout"
                onClick={handleLogout}
              >
                <FiLogOut />
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="navbar-login">
              Login
            </Link>
          )}
        </div>

        <button
          className="navbar-toggle"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  )
}

export default Navbar
