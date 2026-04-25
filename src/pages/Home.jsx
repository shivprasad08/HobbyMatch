import { useEffect, useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronRight, Dumbbell, Palette, Music, Utensils, BookOpen, Users, Camera, Globe } from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import ActivityCard from '../components/ActivityCard.jsx'
import HeroCarousel from '../components/HeroCarousel.jsx'
import { useAppContext } from '../context/AppContext.jsx'
import api from '../utils/api.js'

const categories = [
  { icon: Dumbbell, label: 'Sports', color: '#e74c3c' },
  { icon: Palette, label: 'Art', color: '#9b59b6' },
  { icon: Music, label: 'Music', color: '#e67e22' },
  { icon: Utensils, label: 'Food', color: '#2ecc71' },
  { icon: BookOpen, label: 'Education', color: '#3498db' },
  { icon: Users, label: 'Meetups', color: '#1abc9c' },
  { icon: Camera, label: 'Photography', color: '#f39c12' },
  { icon: Globe, label: 'Travel', color: '#e91e63' },
]

function Home() {
  const navigate = useNavigate()
  const { selectedCity } = useAppContext()
  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchActivities = async () => {
      setLoading(true)
      try {
        const { data } = await api.get('/activities')
        setActivities(data)
      } catch (err) {
        console.error('Failed to fetch activities:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchActivities()
  }, [])

  const filteredActivities = useMemo(() => {
    if (!selectedCity) return activities
    return activities.filter((act) => act.location.includes(selectedCity))
  }, [activities, selectedCity])

  const sports = filteredActivities.filter((a) => a.category === 'Sports')
  const art = filteredActivities.filter((a) => a.category === 'Art')
  const music = filteredActivities.filter((a) => a.category === 'Music')
  const travel = filteredActivities.filter((a) => a.category === 'Travel')

  const handleCardClick = (activity) => navigate(`/activity/${activity._id}`)

  const renderSection = (title, category, data, bgWhite = false) => {
    if (data.length === 0 && !loading) return null
    return (
      <section className={`hm-section${bgWhite ? ' hm-section-white' : ''}`}>
        <div className="hm-container">
          <div className="hm-section-header">
            <div>
              <h2 className="hm-section-title">{title}</h2>
              <p className="hm-section-sub">{selectedCity ? `Popular in ${selectedCity}` : 'Trending near you'}</p>
            </div>
            <button className="hm-see-all" type="button" onClick={() => navigate(`/activities?category=${category}`)}>
              See All <ChevronRight size={16} />
            </button>
          </div>
          <div className="hm-scroll-row">
            {loading
              ? Array.from({ length: 5 }).map((_, i) => <div key={i} className="hm-skeleton" />)
              : data.map((a) => <ActivityCard key={a._id} activity={a} onClick={handleCardClick} />)}
          </div>
        </div>
      </section>
    )
  }

  return (
    <>
      <main className="hm-page">
        <Navbar />
        <HeroCarousel />

        {/* Category Icons Strip */}
        <section className="hm-cats">
          <div className="hm-container">
            <div className="hm-cats-row">
              {categories.map((cat) => {
                const Icon = cat.icon
                return (
                  <button key={cat.label} className="hm-cat" type="button" onClick={() => navigate(`/activities?category=${cat.label}`)}>
                    <div className="hm-cat-icon" style={{ background: `${cat.color}15`, color: cat.color }}>
                      <Icon size={22} />
                    </div>
                    <span className="hm-cat-label">{cat.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        <div className="hm-main">
          {renderSection('Sports Activities', 'Sports', sports)}
          {renderSection('Art Activities', 'Art', art, true)}

          {/* Promotional Banner */}
          <section className="hm-promo">
            <div className="hm-container">
              <div className="hm-promo-card">
                <div className="hm-promo-text">
                  <h3>Host Your Own Activity</h3>
                  <p>Create and share your passion with the community. It takes less than 2 minutes.</p>
                  <button className="hm-promo-btn" onClick={() => navigate('/create-activity')}>Create Activity</button>
                </div>
                <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&q=80" alt="Create activity" className="hm-promo-img" />
              </div>
            </div>
          </section>

          {renderSection('Music Activities', 'Music', music)}
          {renderSection('Travel & Adventure', 'Travel', travel, true)}
        </div>

        <Footer />
      </main>

      <style>{`
        .hm-page { width: 100vw; min-height: 100vh; margin: 0; padding: 0; background: var(--bg-page); overflow-x: hidden; display: flex; flex-direction: column; }
        .hm-main { flex: 1; padding-bottom: 0; }
        .hm-container { width: min(100%, 1240px); margin: 0 auto; padding: 0 24px; box-sizing: border-box; }

        /* Category Strip */
        .hm-cats { background: var(--bg-card); padding: 28px 0; border-bottom: 1px solid var(--border-light); }
        .hm-cats-row { display: flex; justify-content: space-between; gap: 12px; overflow-x: auto; -ms-overflow-style: none; scrollbar-width: none; }
        .hm-cats-row::-webkit-scrollbar { display: none; }
        .hm-cat { border: none; background: transparent; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 4px; min-width: 80px; transition: transform .2s; }
        .hm-cat:hover { transform: translateY(-3px); }
        .hm-cat-icon { width: 52px; height: 52px; border-radius: 50%; display: flex; align-items: center; justify-content: center; transition: transform .2s; }
        .hm-cat:hover .hm-cat-icon { transform: scale(1.1); }
        .hm-cat-label { font-size: 0.78rem; font-weight: 600; color: var(--text-secondary); }

        /* Sections */
        .hm-section { padding: 40px 0 20px; }
        .hm-section-white { background: var(--bg-card); }
        .hm-section-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 24px; }
        .hm-section-title { margin: 0; font-size: 1.5rem; font-weight: 800; color: var(--text-primary); }
        .hm-section-sub { margin: 4px 0 0; font-size: 0.82rem; color: var(--text-muted); }
        .hm-see-all { border: none; background: transparent; color: #7cb518; font-size: 0.88rem; font-weight: 600; display: flex; align-items: center; gap: 2px; cursor: pointer; padding: 4px 0; transition: gap .2s; }
        .hm-see-all:hover { gap: 6px; }

        .hm-scroll-row { display: flex; gap: 20px; overflow-x: auto; padding-bottom: 16px; -ms-overflow-style: none; scrollbar-width: none; }
        .hm-scroll-row::-webkit-scrollbar { display: none; }

        .hm-skeleton { width: 228px; min-width: 228px; height: 340px; border-radius: 10px; background: linear-gradient(110deg, #e8e8e8 30%, #f5f5f5 50%, #e8e8e8 70%); background-size: 200% 100%; animation: shimmer 1.4s ease infinite; }
        @keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }

        /* Promo Banner */
        .hm-promo { padding: 20px 0 40px; }
        .hm-promo-card { background: linear-gradient(135deg, #2c2c3a 0%, #1e1e2d 100%); border-radius: 16px; display: flex; align-items: center; overflow: hidden; }
        .hm-promo-text { flex: 1; padding: 40px 48px; }
        .hm-promo-text h3 { margin: 0 0 12px; font-size: 1.6rem; font-weight: 800; color: #fff; }
        .hm-promo-text p { margin: 0 0 24px; font-size: 0.9rem; color: rgba(255,255,255,0.6); line-height: 1.5; }
        .hm-promo-btn { border: none; background: linear-gradient(135deg, #7cb518, #5a9a0a); color: #fff; padding: 12px 28px; border-radius: 8px; font-size: 0.9rem; font-weight: 600; cursor: pointer; transition: transform .2s, box-shadow .2s; }
        .hm-promo-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(124,181,24,0.4); }
        .hm-promo-img { width: 320px; height: 200px; object-fit: cover; flex-shrink: 0; }

        @media (max-width: 768px) {
          .hm-section { padding: 28px 0 12px; }
          .hm-section-title { font-size: 1.2rem; }
          .hm-scroll-row { gap: 14px; }
          .hm-promo-card { flex-direction: column; }
          .hm-promo-text { padding: 28px; }
          .hm-promo-img { width: 100%; height: 160px; }
        }
      `}</style>
    </>
  )
}

export default Home
