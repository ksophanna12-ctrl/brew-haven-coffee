import { Link } from 'react-router-dom'
import {
  FiCoffee,
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
} from 'react-icons/fi'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col footer-brand">
          <Link to="/" className="footer-logo">
            <FiCoffee className="footer-logo-icon" />
            <span>Brew Haven Coffee</span>
          </Link>
          <p>
            A cozy corner for coffee lovers - freshly roasted beans, warm
            pastries, and a welcoming space to slow down and enjoy the moment.
          </p>
          <div className="footer-social-icons">
            <a href="#" aria-label="Facebook"><FiFacebook /></a>
            <a href="#" aria-label="Instagram"><FiInstagram /></a>
            <a href="#" aria-label="Twitter"><FiTwitter /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact Us</h4>
          <ul className="footer-contact">
            <li>
              <FiMapPin />
              <span>123 Coffee Lane, Phnom Penh, Cambodia</span>
            </li>
            <li>
              <FiPhone />
              <span>+855 12 345 678</span>
            </li>
            <li>
              <FiMail />
              <span>hello@brewhavencoffee.com</span>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Opening Hours</h4>
          <ul className="footer-hours">
            <li>
              <FiClock />
              <div>
                <span className="footer-hours-days">Mon - Fri</span>
                <span>7:00 AM - 9:00 PM</span>
              </div>
            </li>
            <li>
              <FiClock />
              <div>
                <span className="footer-hours-days">Sat - Sun</span>
                <span>8:00 AM - 10:00 PM</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {year} Brew Haven Coffee. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
