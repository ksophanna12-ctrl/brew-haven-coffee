import { Link } from 'react-router-dom'
import {
  FiHome,
  FiShoppingBag,
  FiMonitor,
  FiTruck,
  FiCalendar,
  FiUsers,
  FiWifi,
  FiBriefcase,
  FiCheckCircle,
  FiClock,
  FiSmile,
  FiCoffee,
} from 'react-icons/fi'
import SectionTitle from '../components/SectionTitle'

const SERVICES = [
  {
    icon: <FiHome />,
    title: 'Dine-In',
    description:
      'Relax in our cozy seating area and enjoy your coffee freshly served at the table.',
  },
  {
    icon: <FiShoppingBag />,
    title: 'Takeaway',
    description:
      'Grab your favorite drink to go, packed quickly without compromising on quality.',
  },
  {
    icon: <FiMonitor />,
    title: 'Online Ordering',
    description:
      'Order ahead from your phone or computer and skip the wait when you arrive.',
  },
  {
    icon: <FiTruck />,
    title: 'Coffee Delivery',
    description:
      'Get your coffee and pastries delivered fresh, right to your doorstep.',
  },
  {
    icon: <FiCalendar />,
    title: 'Event Catering',
    description:
      'Coffee carts and catering packages for meetings, parties, and celebrations.',
  },
  {
    icon: <FiUsers />,
    title: 'Private Events',
    description:
      'Book our space for private gatherings with a custom menu just for you.',
  },
  {
    icon: <FiWifi />,
    title: 'Free Wi-Fi',
    description:
      'Stay connected with fast, complimentary Wi-Fi available for every visitor.',
  },
  {
    icon: <FiBriefcase />,
    title: 'Workspace',
    description:
      'A quiet, comfortable corner designed for working, studying, or meetings.',
  },
]

const WHY_OUR_SERVICES = [
  {
    icon: <FiCheckCircle />,
    title: 'Convenient Options',
    description: 'Dine in, takeaway, delivery, or order online - your choice.',
  },
  {
    icon: <FiClock />,
    title: 'Reliable & On Time',
    description: 'Every order and booking handled promptly, every time.',
  },
  {
    icon: <FiSmile />,
    title: 'Professional Staff',
    description: 'A trained team dedicated to making your visit effortless.',
  },
  {
    icon: <FiUsers />,
    title: 'Flexible for Any Occasion',
    description: 'From a quiet solo coffee to a full private event.',
  },
]

function Services() {
  return (
    <div className="services-page">
      {/* ---------- Hero / Banner ---------- */}
      <section className="services-hero">
        <div className="services-hero-overlay" />
        <div className="services-hero-content">
          <span className="about-breadcrumb">Home / Services</span>
          <h1>Our Services</h1>
          <p>
            More than just coffee - convenient ways to enjoy Brew Haven,
            wherever you are.
          </p>
        </div>
      </section>

      {/* ---------- Services Grid ---------- */}
      <section className="services-grid-section">
        <div className="section-container">
          <SectionTitle
            title="What We Offer"
            subtitle="Flexible options built around how you like your coffee"
          />
          <div className="services-grid">
            {SERVICES.map((service) => (
              <div className="service-card" key={service.title}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link to="/contact" className="service-link">
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Why Choose Our Services ---------- */}
      <section className="why-choose-services">
        <div className="section-container">
          <SectionTitle
            title="Why Choose Our Services"
            subtitle="Built around convenience, quality, and care"
          />
          <div className="why-choose-grid">
            {WHY_OUR_SERVICES.map((item) => (
              <div className="why-choose-card" key={item.title}>
                <div className="why-choose-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Call To Action ---------- */}
      <section className="cta">
        <div className="cta-content">
          <FiCoffee className="cta-icon" />
          <h2>Need Something Special? Let's Make It Happen</h2>
          <Link to="/contact" className="btn btn-primary">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Services
