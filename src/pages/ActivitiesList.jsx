import { ArrowLeft } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAppContext } from '../context/AppContext.jsx'
import ActivityCard from '../components/ActivityCard.jsx'
import Footer from '../components/Footer.jsx'
import Navbar from '../components/Navbar.jsx'
import api from '../utils/api.js'

function ActivitiesList() {
  const navigate = useNavigate()
  const { selectedCity } = useAppContext()
  const [searchParams] = useSearchParams()
  const categoryParam = searchParams.get('category') || ''

  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        let url = `/activities?city=${selectedCity}`
        if (categoryParam) {
          url += `&category=${categoryParam}`
        }
        const { data } = await api.get(url)
        setActivities(data)
      } catch (error) {
        console.error('Failed to fetch activities:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchActivities()
  }, [selectedCity, categoryParam])

  const title = categoryParam 
    ? `${categoryParam} Activities in ${selectedCity}`
    : `Activities in ${selectedCity}`

  return (
    <>
      <main className="bms-list-page">
        <Navbar />

        <div className="bms-list-content">
          <div className="bms-container">
            <div className="bms-list-header">
              <button
                className="bms-back-button"
                type="button"
                aria-label="Go back"
                onClick={() => navigate(-1)}
              >
                <ArrowLeft size={24} color="var(--text-primary)" />
              </button>
              <h1 className="bms-list-title">{title}</h1>
            </div>

            {loading ? (
              <div className="bms-loading">Loading...</div>
            ) : (
              <div className="bms-grid">
                {activities.map((activity) => (
                  <ActivityCard
                    key={activity._id}
                    activity={activity}
                    onClick={() => navigate(`/activity/${activity._id}`)}
                  />
                ))}
                {activities.length === 0 && (
                  <div className="bms-empty">No activities found in this category.</div>
                )}
              </div>
            )}
          </div>
        </div>

        <Footer />
      </main>

      <style>{`
        .bms-list-page {
          width: 100vw;
          min-height: 100vh;
          margin: 0;
          padding: 0;
          background: var(--bg-page);
          display: flex;
          flex-direction: column;
        }

        .bms-list-content {
          flex: 1;
          padding: 30px 0 60px;
        }

        .bms-container {
          width: min(100%, 1240px);
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        .bms-list-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 24px;
        }

        .bms-back-button {
          border: none;
          background: transparent;
          padding: 0;
          cursor: pointer;
          display: flex;
          align-items: center;
        }

        .bms-list-title {
          margin: 0;
          font-size: 1.6rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .bms-loading, .bms-empty {
          text-align: center;
          padding: 40px 0;
          color: var(--text-muted);
          font-size: 1rem;
        }

        .bms-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 24px;
        }

        @media (max-width: 1200px) {
          .bms-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        @media (max-width: 900px) {
          .bms-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 600px) {
          .bms-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
          }
          
          .bms-list-title {
            font-size: 1.2rem;
          }
        }
      `}</style>
    </>
  )
}

export default ActivitiesList
