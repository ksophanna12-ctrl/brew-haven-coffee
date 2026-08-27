import { Link } from 'react-router-dom'
import {
  FiCoffee,
  FiAward,
  FiSmile,
  FiHome,
  FiStar,
} from 'react-icons/fi'
import SectionTitle from '../components/SectionTitle'
import ProductCard from '../components/ProductCard'
import menuData from '../data/menuData'

const WHY_CHOOSE_US = [
  {
    icon: <FiCoffee />,
    title: 'Fresh Coffee',
    description: 'Beans roasted in small batches and brewed fresh all day.',
  },
  {
    icon: <FiAward />,
    title: 'Quality Ingredients',
    description: 'Only premium, ethically sourced beans and ingredients.',
  },
  {
    icon: <FiSmile />,
    title: 'Friendly Service',
    description: 'A warm team that remembers your name and your order.',
  },
  {
    icon: <FiHome />,
    title: 'Comfortable Environment',
    description: 'A cozy space designed for work, chats, or quiet moments.',
  },
]

const REVIEWS = [
  {
    name: 'Sophea Ly',
    role: 'Regular Customer',
    quote:
      'Brew Haven has the best cappuccino in town. The atmosphere is so cozy, I end up staying for hours.',
  },
  {
    name: 'Daniel Kim',
    role: 'Freelance Designer',
    quote:
      'My go-to spot for meetings. Great coffee, fast wifi, and the staff are always friendly.',
  },
  {
    name: 'Maria Chan',
    role: 'Food Blogger',
    quote:
      'The caramel macchiato is outstanding, and the pastries are always fresh. Highly recommended!',
  },
]

function Home() {
  const popularItems = menuData.filter((item) => item.popular).slice(0, 6)

  return (
    <div className="home">
      {/* ---------- Hero Section ---------- */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1>Fresh Coffee, Warm Moments</h1>
          <p>
            Handcrafted coffee, cozy vibes, and moments worth savoring -
            all in one cup at Brew Haven Coffee.
          </p>
          <div className="hero-actions">
            <Link to="/menu" className="btn btn-primary">
              View Our Menu
            </Link>
            <Link to="/contact" className="btn btn-outline-light">
              Order Now
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Welcome Section ---------- */}
      <section className="welcome">
        <div className="welcome-container">
          <div className="welcome-image">
            <img
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80"
              alt="Freshly roasted coffee beans"
              loading="lazy"
            />
          </div>
          <div className="welcome-text">
            <SectionTitle
              title="Welcome to Brew Haven Coffee"
              subtitle="Where every cup tells a story"
            />
            <p>
              Since our very first brew, Brew Haven Coffee has been a place
              to slow down, connect, and enjoy the little rituals that make
              the day better. From single-origin beans to house-made syrups,
              every detail is crafted with care.
            </p>
            <Link to="/about" className="btn btn-secondary">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Popular Menu ---------- */}
      <section className="popular-menu">
        <div className="section-container">
          <SectionTitle
            title="Popular Menu"
            subtitle="Customer favorites, brewed to perfection"
          />
          <div className="popular-menu-grid">
            {popularItems.map((item) => (
              <ProductCard
                key={item.id}
                name={item.name}
                price={item.price}
                image={item.image}
                description={item.description}
                actionLabel="View Menu"
                actionTo="/menu"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Why Choose Us ---------- */}
      <section className="why-choose-us">
        <div className="section-container">
          <SectionTitle
            title="Why Choose Us"
            subtitle="What makes Brew Haven Coffee special"
          />
          <div className="why-choose-grid">
            {WHY_CHOOSE_US.map((item) => (
              <div className="why-choose-card" key={item.title}>
                <div className="why-choose-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Special Offer ---------- */}
      <section className="special-offer">
        <div className="special-offer-overlay" />
        <div className="special-offer-content">
          <span className="special-offer-tag">Limited Time</span>
          <h2>Buy 1 Get 1 Free on All Iced Coffees</h2>
          <p>Every weekday from 2 PM to 5 PM. Bring a friend, save together.</p>
          <Link to="/contact" className="btn btn-primary">
            Order Now
          </Link>
        </div>
      </section>

      {/* ---------- Customer Reviews ---------- */}
      <section className="reviews">
        <div className="section-container">
          <SectionTitle
            title="Customer Reviews"
            subtitle="Hear it from our coffee-loving community"
          />
          <div className="reviews-grid">
            {REVIEWS.map((review) => (
              <div className="review-card" key={review.name}>
                <div className="review-stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FiStar key={i} />
                  ))}
                </div>
                <p className="review-quote">&ldquo;{review.quote}&rdquo;</p>
                <div className="review-author">
                  <span className="review-name">{review.name}</span>
                  <span className="review-role">{review.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Call To Action ---------- */}
      <section className="cta">
        <div className="cta-content">
          <h2>Come and Enjoy Your Perfect Cup</h2>
          <Link to="/contact" className="btn btn-primary">
            Visit Us
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
