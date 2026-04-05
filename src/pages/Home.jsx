import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import ActivityCard from '../components/ActivityCard.jsx'
import Footer from '../components/Footer.jsx'
import Navbar from '../components/Navbar.jsx'
import activities from '../data/mockData.js'

function Home() {
  const navigate = useNavigate()

  const recommended = activities.filter((activity) => activity.category === 'Recommended')
  const sports = activities.filter((activity) => activity.category === 'Sports')
  const other = activities.filter((activity) => activity.category === 'Other')

  const renderSection = (title, items) => (
    <section className="home-section" key={title}>
      <div className="home-section-head">
        <h2 className="home-section-title">{title}</h2>
        <button className="home-view-all" type="button" onClick={() => navigate('/activities')}>
          <span>View All</span>
          <ArrowRight size={14} color="#7CB518" />
        </button>
      </div>

      <div className="home-grid">
        {items.map((activity) => (
          <ActivityCard
            key={activity.id}
            activity={activity}
            onClick={() => navigate(`/activity/${activity.id}`)}
          />
        ))}
      </div>
    </section>
  )

  return (
    <>
      <main className="home-shell">
        <section className="home-card" aria-label="HobbyMatch home card">
          <Navbar />

          <div className="home-scroll-content">
            <div className="home-content-inner">
              {renderSection('Recommended Activities', recommended)}
              {renderSection('Sports Activities', sports)}
              {renderSection('Other Activities', other)}
            </div>
          </div>

          <Footer />
        </section>
      </main>

      <style>{`
        .home-shell {
          width: 100vw;
          height: 100vh;
          margin: 0;
          padding: 0;
          overflow: hidden;
          background: #2b2b2b;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .home-card {
          width: 100vw;
          max-width: none;
          height: 100vh;
          border-radius: 0;
          background: #ffffff;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .home-scroll-content {
          flex: 1;
          overflow-y: auto;
          padding: 20px 24px;
        }

        .home-content-inner {
          width: min(100%, 1100px);
          margin: 0 auto;
        }

        .home-section {
          margin-bottom: 28px;
        }

        .home-section:last-child {
          margin-bottom: 0;
        }

        .home-section-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .home-section-title {
          margin: 0;
          font-size: 1rem;
          font-weight: 600;
          color: #1a1a1a;
        }

        .home-view-all {
          border: none;
          background: transparent;
          color: #7cb518;
          font-size: 0.85rem;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 0;
          white-space: nowrap;
        }

        .home-grid {
          margin-top: 12px;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }

        @media (max-width: 1024px) and (min-width: 640px) {
          .home-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 639px) {
          .home-scroll-content {
            padding: 12px;
          }

          .home-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </>
  )
}

export default Home
