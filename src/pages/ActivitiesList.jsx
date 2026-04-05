import { ArrowLeft, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext.jsx'
import ActivityCard from '../components/ActivityCard.jsx'
import Footer from '../components/Footer.jsx'
import Navbar from '../components/Navbar.jsx'
import activities from '../data/mockData.js'

function ActivitiesList() {
  const navigate = useNavigate()
  const { selectedCity } = useAppContext()

  return (
    <>
      <main className="activities-shell">
        <section className="activities-card" aria-label="HobbyMatch activities card">
          <Navbar />

          <div className="activities-scroll-content">
            <div className="activities-content-inner">
              <div className="activities-topbar">
                <button
                  className="activities-back-button"
                  type="button"
                  aria-label="Go to home"
                  onClick={() => navigate('/home')}
                >
                  <ArrowLeft size={20} color="#1a1a1a" />
                </button>
                <h2 className="activities-title">Activities In {selectedCity}</h2>
              </div>

              <section className="coming-soon-banner" aria-label="Coming soon banner">
                <div className="coming-soon-left">
                  <p className="coming-soon-title">Coming Soon</p>
                  <p className="coming-soon-subtitle">Explore Upcoming Activities</p>
                </div>

                <button className="coming-soon-action" type="button" aria-label="Upcoming activities">
                  <ChevronRight size={18} color="#7CB518" />
                </button>
              </section>

              <div className="activities-grid-wrap">
                <div className="activities-grid">
                  {activities.map((activity) => (
                    <ActivityCard
                      key={activity.id}
                      activity={activity}
                      onClick={() => navigate(`/activity/${activity.id}`)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Footer />
        </section>
      </main>

      <style>{`
        .activities-shell {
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

        .activities-card {
          width: 100vw;
          max-width: none;
          height: 100vh;
          border-radius: 0;
          background: #ffffff;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .activities-scroll-content {
          flex: 1;
          overflow-y: auto;
          padding: 0 24px 20px;
        }

        .activities-content-inner {
          width: min(100%, 1100px);
          margin: 0 auto;
        }

        .activities-topbar {
          padding: 16px 0 8px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .activities-back-button {
          border: none;
          background: transparent;
          padding: 0;
          margin: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .activities-title {
          margin: 0;
          font-size: 1.1rem;
          font-weight: 600;
          color: #1a1a1a;
        }

        .coming-soon-banner {
          margin: 8px 0 16px;
          width: 100%;
          background: #7cb518;
          border-radius: 10px;
          padding: 14px 18px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-sizing: border-box;
        }

        .coming-soon-left {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .coming-soon-title {
          margin: 0;
          font-size: 0.95rem;
          font-weight: 700;
          color: #ffffff;
        }

        .coming-soon-subtitle {
          margin: 0;
          font-size: 0.78rem;
          color: rgba(255, 255, 255, 0.85);
        }

        .coming-soon-action {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: none;
          background: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          cursor: pointer;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .activities-grid-wrap {
          padding: 0;
        }

        .activities-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
        }

        @media (max-width: 1024px) and (min-width: 640px) {
          .activities-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 639px) {
          .activities-scroll-content {
            padding: 0 12px 12px;
          }

          .activities-topbar {
            padding: 12px 0 8px;
          }

          .coming-soon-banner {
            margin: 8px 0 12px;
            width: 100%;
          }

          .activities-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </>
  )
}

export default ActivitiesList
