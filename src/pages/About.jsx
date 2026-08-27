import { Link } from 'react-router-dom'
import {
  FiTarget,
  FiEye,
  FiCheckCircle,
  FiFeather,
  FiUsers,
  FiHeart,
  FiAward,
  FiCoffee,
} from 'react-icons/fi'
import SectionTitle from '../components/SectionTitle'

const WHY_BREW_HAVEN = [
  {
    icon: <FiFeather />,
    title: 'Ethically Sourced Beans',
    description: 'Direct partnerships with farmers who share our standards.',
  },
  {
    icon: <FiAward />,
    title: 'Skilled Baristas',
    description: 'Trained craftspeople who treat every cup as a small art.',
  },
  {
    icon: <FiUsers />,
    title: 'Community Focused',
    description: 'A neighborhood space built around real connection.',
  },
  {
    icon: <FiHeart />,
    title: 'Consistent Quality',
    description: 'The same great cup, every single time you visit.',
  },
]

const QUALITY_POINTS = [
  'Small-batch roasted in-house every week',
  'Single-origin beans from trusted growers',
  'Ground fresh for every order, never pre-ground',
  'Water filtered and calibrated for the perfect extraction',
]

const TEAM_MEMBERS = [
  {
    name: 'Sokha Chan',
    role: 'Founder & Head Roaster',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Lena Sok',
    role: 'Head Barista',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Marco Reyes',
    role: 'Store Manager',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80',
  },
]

const STATS = [
  { number: '10+', label: 'Years Experience' },
  { number: '50+', label: 'Coffee Products' },
  { number: '10,000+', label: 'Happy Customers' },
  { number: '20+', label: 'Team Members' },
]

function About() {
  return (
    <div className="about-page">
      {/* ---------- Hero / Banner ---------- */}
      <section className="about-hero">
        <div className="about-hero-overlay" />
        <div className="about-hero-content">
          <span className="about-breadcrumb">Home / About</span>
          <h1>About Brew Haven Coffee</h1>
          <p>A story brewed with passion, one cup at a time.</p>
        </div>
      </section>

      {/* ---------- Our Story ---------- */}
      <section className="about-story">
        <div className="section-container about-story-grid">
          <div className="about-story-image">
            <img
              src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=800&q=80"
              alt="Brew Haven Coffee shop interior"
              loading="lazy"
            />
          </div>
          <div className="about-story-text">
            <SectionTitle
              title="Our Story"
              subtitle="How Brew Haven Coffee began"
            />
            <p>
              Brew Haven Coffee started as a small neighborhood cart with a
              single goal: serve a genuinely great cup of coffee to anyone
              who needed a warm moment in their day. What began with one
              espresso machine has grown into a beloved local shop, but the
              heart behind it hasn't changed.
            </p>
            <p>
              Today, we roast our own beans, train every barista by hand,
              and keep our doors open as a place for the community to
              gather, work, and unwind - one cup at a time.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Mission & Vision ---------- */}
      <section className="mission-vision">
        <div className="section-container mission-vision-grid">
          <div className="value-card">
            <div className="value-icon">
              <FiTarget />
            </div>
            <h3>Our Mission</h3>
            <p>
              To craft exceptional coffee experiences using quality
              ingredients, skilled hands, and genuine care - while building a
              warm space our community is proud to call their own.
            </p>
          </div>
          <div className="value-card">
            <div className="value-icon">
              <FiEye />
            </div>
            <h3>Our Vision</h3>
            <p>
              To be the coffee shop people think of first - known not just
              for great coffee, but for the comfort, connection, and quality
              we bring to every visit.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Why Choose Brew Haven ---------- */}
      <section className="about-why">
        <div className="section-container">
          <SectionTitle
            title="Why Choose Brew Haven"
            subtitle="The things we never compromise on"
          />
          <div className="why-choose-grid">
            {WHY_BREW_HAVEN.map((item) => (
              <div className="why-choose-card" key={item.title}>
                <div className="why-choose-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Coffee Quality ---------- */}
      <section className="quality-section">
        <div className="section-container quality-grid">
          <div className="quality-text">
            <SectionTitle
              title="Coffee Quality, Always"
              subtitle="From bean to cup, nothing is left to chance"
            />
            <ul className="quality-list">
              {QUALITY_POINTS.map((point) => (
                <li key={point}>
                  <FiCheckCircle />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="quality-image">
            <img
              src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=800&q=80"
              alt="Barista pouring latte art"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ---------- Team ---------- */}
      <section className="team-section">
        <div className="section-container">
          <SectionTitle
            title="Meet Our Team"
            subtitle="The people behind every cup"
          />
          <div className="team-grid">
            {TEAM_MEMBERS.map((member) => (
              <div className="team-card" key={member.name}>
                <img
                  src={member.image}
                  alt={member.name}
                  className="team-photo"
                  loading="lazy"
                />
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <span>{member.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Stats ---------- */}
      <section className="stats-section">
        <div className="section-container stats-grid">
          {STATS.map((stat) => (
            <div className="stat-item" key={stat.label}>
              <span className="stat-number">{stat.number}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Call To Action ---------- */}
      <section className="cta">
        <div className="cta-content">
          <FiCoffee className="cta-icon" />
          <h2>Ready to Taste the Difference?</h2>
          <Link to="/contact" className="btn btn-primary">
            Visit Us
          </Link>
        </div>
      </section>
    </div>
  )
}

export default About
