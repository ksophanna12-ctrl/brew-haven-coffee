import { useEffect, useState } from 'react'
import {
  FiSearch,
  FiX,
  FiCalendar,
  FiUser,
  FiAlertCircle,
} from 'react-icons/fi'
import { getBlogPosts } from '../firebase/firestoreService'

const CATEGORIES = [
  'All',
  'Coffee',
  'Brewing Tips',
  'Cafe News',
  'Recipes',
  'Lifestyle',
]

function Blog() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [activeCategory, setActiveCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPost, setSelectedPost] = useState(null)

  useEffect(() => {
    let isMounted = true

    async function fetchPosts() {
      setLoading(true)
      setError('')
      try {
        const data = await getBlogPosts()
        if (isMounted) setPosts(data)
      } catch (err) {
        console.error('Failed to load blog posts:', err)
        if (isMounted) {
          setError(
            'Unable to load blog posts right now. Please try again later.'
          )
        }
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    fetchPosts()
    return () => {
      isMounted = false
    }
  }, [])

  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      activeCategory === 'All' || post.category === activeCategory
    const query = searchTerm.trim().toLowerCase()
    const matchesSearch =
      (post.title || '').toLowerCase().includes(query) ||
      (post.description || '').toLowerCase().includes(query)
    return matchesCategory && matchesSearch
  })

  const openPost = (post) => setSelectedPost(post)
  const closePost = () => setSelectedPost(null)

  useEffect(() => {
    if (!selectedPost) return undefined

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closePost()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedPost])

  const renderContent = (content) => {
    if (!content) return null
    return content
      .split('\n\n')
      .filter((paragraph) => paragraph.trim().length > 0)
      .map((paragraph, index) => <p key={index}>{paragraph}</p>)
  }

  return (
    <div className="blog-page">
      {/* ---------- Hero / Banner ---------- */}
      <section className="blog-hero">
        <div className="blog-hero-overlay" />
        <div className="blog-hero-content">
          <span className="about-breadcrumb">Home / Blog</span>
          <h1>Blog &amp; News</h1>
          <p>Brewing tips, recipes, and stories from Brew Haven Coffee.</p>
        </div>
      </section>

      {/* ---------- Blog Body ---------- */}
      <section className="blog-body">
        <div className="section-container">
          <div className="menu-controls">
            <div className="menu-search">
              <FiSearch />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search blog posts"
              />
            </div>

            <div className="menu-categories">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`menu-category-btn ${
                    activeCategory === category ? 'active' : ''
                  }`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {loading && <p className="menu-status">Loading articles...</p>}

          {!loading && error && (
            <p className="menu-status menu-status-error">
              <FiAlertCircle /> {error}
            </p>
          )}

          {!loading && !error && filteredPosts.length > 0 && (
            <div className="blog-grid">
              {filteredPosts.map((post) => (
                <article className="blog-card" key={post.id}>
                  <div className="blog-card-image-wrap">
                    <img src={post.image} alt={post.title} loading="lazy" />
                    <span className="blog-card-category">
                      {post.category}
                    </span>
                  </div>
                  <div className="blog-card-body">
                    <span className="blog-card-date">
                      <FiCalendar /> {post.date}
                    </span>
                    <h3>{post.title}</h3>
                    <p>{post.description}</p>
                    <button
                      type="button"
                      className="blog-read-more"
                      onClick={() => openPost(post)}
                    >
                      Read More
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {!loading && !error && filteredPosts.length === 0 && (
            <p className="menu-empty">
              No articles match your search. Try a different keyword or
              category.
            </p>
          )}
        </div>
      </section>

      {/* ---------- Blog Detail Modal ---------- */}
      {selectedPost && (
        <div className="blog-modal" onClick={closePost}>
          <div
            className="blog-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="blog-modal-close"
              onClick={closePost}
              aria-label="Close"
            >
              <FiX />
            </button>

            <img
              src={selectedPost.image}
              alt={selectedPost.title}
              className="blog-modal-image"
            />

            <div className="blog-modal-body">
              <span className="blog-card-category">
                {selectedPost.category}
              </span>
              <h2>{selectedPost.title}</h2>

              <div className="blog-modal-meta">
                <span>
                  <FiCalendar /> {selectedPost.date}
                </span>
                {selectedPost.author && (
                  <span>
                    <FiUser /> {selectedPost.author}
                  </span>
                )}
              </div>

              {renderContent(selectedPost.content)}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Blog
