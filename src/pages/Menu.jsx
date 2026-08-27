import { useEffect, useState } from "react"
import { FiSearch, FiAlertCircle } from "react-icons/fi"
import ProductCard from "../components/ProductCard"
import { getMenuItems } from "../firebase/firestoreService"
import { useCart } from "../context/CartContext"

const CATEGORIES = [
  "All",
  "Hot Coffee",
  "Iced Coffee",
  "Tea",
  "Smoothies",
  "Cakes",
  "Snacks",
]

function Menu() {
  const [menuItems, setMenuItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const [activeCategory, setActiveCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")
  const [addedItems, setAddedItems] = useState({})

  const { addToCart } = useCart()

  useEffect(() => {
    let isMounted = true

    async function fetchMenu() {
      setLoading(true)
      setError("")
      try {
        const items = await getMenuItems()
        if (isMounted) setMenuItems(items)
      } catch (err) {
        console.error("Failed to load menu items:", err)
        if (isMounted) {
          setError(
            "Unable to load the menu right now. Please try again later."
          )
        }
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    fetchMenu()
    return () => {
      isMounted = false
    }
  }, [])

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory
    const matchesSearch = (item.name || "")
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleAddToCart = (item) => {
    addToCart(item, 1)
    setAddedItems((prev) => ({ ...prev, [item.id]: true }))
    window.setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [item.id]: false }))
    }, 1500)
  }

  return (
    <div className="menu-page">
      {/* ---------- Hero / Banner ---------- */}
      <section className="menu-hero">
        <div className="menu-hero-overlay" />
        <div className="menu-hero-content">
          <span className="about-breadcrumb">Home / Menu</span>
          <h1>Our Menu</h1>
          <p>Freshly made coffee, tea, and treats - pick your favorite.</p>
        </div>
      </section>

      {/* ---------- Menu Body ---------- */}
      <section className="menu-body">
        <div className="section-container">
          <div className="menu-controls">
            <div className="menu-search">
              <FiSearch />
              <input
                type="text"
                placeholder="Search menu..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search menu items"
              />
            </div>

            <div className="menu-categories">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`menu-category-btn ${
                    activeCategory === category ? "active" : ""
                  }`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {loading && <p className="menu-status">Loading our menu...</p>}

          {!loading && error && (
            <p className="menu-status menu-status-error">
              <FiAlertCircle /> {error}
            </p>
          )}

          {!loading && !error && filteredItems.length > 0 && (
            <div className="menu-grid">
              {filteredItems.map((item) => (
                <ProductCard
                  key={item.id}
                  name={item.name}
                  price={item.price}
                  image={item.image}
                  description={item.description}
                  category={item.category}
                  featured={item.featured}
                  onAdd={() => handleAddToCart(item)}
                  added={!!addedItems[item.id]}
                />
              ))}
            </div>
          )}

          {!loading && !error && filteredItems.length === 0 && (
            <p className="menu-empty">
              No items match your search. Try a different keyword or category.
            </p>
          )}
        </div>
      </section>
    </div>
  )
}

export default Menu
