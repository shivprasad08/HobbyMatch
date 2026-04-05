import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, BadgeCheck, Calendar, MapPin, Users } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import ActivityCard from '../components/ActivityCard.jsx'
import Footer from '../components/Footer.jsx'
import { useAppContext } from '../context/AppContext.jsx'
import activities from '../data/mockData.js'

function escapeRegExp(input) {
  return input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function highlightDescription(text, place, showDistance = true) {
  const queryParts = [escapeRegExp(place)]

  if (showDistance) {
    queryParts.push('15km')
  }

  const pattern = new RegExp(`(${queryParts.join('|')})`, 'gi')
  const parts = text.split(pattern)

  return parts.map((part, index) => {
    const isLocation = part.toLowerCase() === place.toLowerCase()
    const isDistance = part.toLowerCase() === '15km'

    if (!isLocation && !isDistance) {
      return <span key={`plain-${index}`}>{part}</span>
    }

    return (
      <span key={`highlight-${index}`} className="about-highlight">
        {part}
      </span>
    )
  })
}

function ActivityDetail() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { setJoinedActivities, setCurrentActivity } = useAppContext()

  const parsedId = Number.parseInt(id || '', 10)
  const activity = activities.find((item) => item.id === parsedId)

  useEffect(() => {
    if (!activity) {
      navigate('/home')
    }
  }, [activity, navigate])

  if (!activity) {
    return null
  }

  const locationTag = activity.location.split(',')[0]
  const activityDescription = activity.description.includes('15km')
    ? activity.description
    : `${activity.description} Route touches ${locationTag} and spans about 15km.`

  const suggestedActivities = activities.filter((item) => item.id !== activity.id).slice(0, 4)

  const joinActivity = () => {
    setCurrentActivity(activity)
    setJoinedActivities((prev) => [...prev, activity])
    navigate('/summary')
  }

  return (
    <>
      <main className="detail-shell">
        <section className="detail-card" aria-label="Activity details card">
          <header className="detail-topbar">
            <button
              className="detail-back"
              type="button"
              aria-label="Go back to home"
              onClick={() => navigate('/home')}
            >
              <ArrowLeft size={20} color="#1a1a1a" />
            </button>
            <h1 className="detail-top-title">Activity Details</h1>
          </header>

          <div className="detail-scroll-area">
            <div className="detail-content-inner">
              <section className="hero-section" style={{ backgroundImage: `url(${activity.image})` }}>
                <div className="hero-overlay" aria-hidden="true" />

                <div className="hero-content">
                  <img src={activity.image} alt={activity.title} className="hero-thumb" />

                  <div className="hero-right">
                    <h2 className="hero-title">{activity.title}</h2>

                    <p className="hero-row">
                      <MapPin size={14} color="#ffffff" />
                      <span>{activity.location}</span>
                    </p>

                    <p className="hero-row">
                      <Calendar size={14} color="#ffffff" />
                      <span>{`${activity.date} ${activity.time}`}</span>
                    </p>

                    <p className="hero-row">
                      <Users size={14} color="#ffffff" />
                      <span>{`${activity.peopleJoined} people joined`}</span>
                    </p>

                    <button className="hero-join" type="button" onClick={joinActivity}>
                      Join Activity
                    </button>
                  </div>
                </div>
              </section>

              <div className="detail-content">
                <section className="detail-section">
                  <h3 className="section-title">About the Activity</h3>
                  <p className="about-text">{highlightDescription(activityDescription, locationTag)}</p>
                </section>

                <section className="detail-section hosted-section">
                  <h3 className="section-title">Hosted By</h3>
                  <div className="host-row">
                    <img src="https://i.pravatar.cc/44?u=rajsharma" alt={activity.host} className="host-avatar" />

                    <div className="host-meta">
                      <p className="host-name">{activity.host}</p>
                      <p className="verified-row">
                        <BadgeCheck size={14} color="#7CB518" />
                        <span>Verified Host</span>
                      </p>
                    </div>
                  </div>
                </section>

                <section className="detail-section">
                  <div className="related-head">
                    <h3 className="section-title section-title-tight">You Might Also Like</h3>
                    <button className="related-view-all" type="button" onClick={() => navigate('/activities')}>
                      <span>View All</span>
                      <ArrowRight size={14} color="#7CB518" />
                    </button>
                  </div>

                  <div className="related-grid">
                    {suggestedActivities.map((item) => (
                      <ActivityCard
                        key={item.id}
                        activity={item}
                        onClick={() => navigate(`/activity/${item.id}`)}
                      />
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </div>

          <Footer />
        </section>
      </main>

      <style>{`
        .detail-shell {
          width: 100vw;
          height: 100vh;
          margin: 0;
          padding: 0;
          background: #2b2b2b;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .detail-card {
          width: 100vw;
          max-width: none;
          height: 100vh;
          border-radius: 0;
          background: #fff;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .detail-topbar {
          flex-shrink: 0;
          background: #fff;
          border-bottom: 1px solid #f0f0f0;
          padding: 14px 24px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .detail-back {
          border: none;
          background: transparent;
          padding: 0;
          margin: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .detail-top-title {
          margin: 0;
          font-size: 1.1rem;
          font-weight: 600;
          color: #1a1a1a;
        }

        .detail-scroll-area {
          flex: 1;
          overflow-y: auto;
          padding: 0 24px 24px;
        }

        .detail-content-inner {
          width: min(100%, 1100px);
          margin: 0 auto;
        }

        .hero-section {
          position: relative;
          height: 220px;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.45);
        }

        .hero-content {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 20px;
          height: 100%;
          padding: 20px 24px;
          box-sizing: border-box;
        }

        .hero-thumb {
          width: 140px;
          height: 140px;
          border-radius: 12px;
          object-fit: cover;
          border: 2px solid #ffffff;
          flex-shrink: 0;
        }

        .hero-right {
          display: flex;
          flex-direction: column;
          gap: 8px;
          min-width: 0;
        }

        .hero-title {
          margin: 0;
          font-size: 1.5rem;
          font-weight: 700;
          color: #ffffff;
          line-height: 1.2;
        }

        .hero-row {
          margin: 0;
          display: flex;
          align-items: center;
          gap: 6px;
          color: #ffffff;
          font-size: 0.85rem;
        }

        .hero-join {
          margin-top: 4px;
          width: fit-content;
          border: none;
          border-radius: 20px;
          padding: 8px 20px;
          font-size: 0.88rem;
          font-weight: 500;
          color: #ffffff;
          background: #7cb518;
          cursor: pointer;
        }

        .detail-content {
          padding: 24px 0 0;
        }

        .detail-section {
          margin-bottom: 24px;
        }

        .hosted-section {
          margin-bottom: 28px;
        }

        .section-title {
          margin: 0 0 10px;
          font-size: 1rem;
          font-weight: 600;
          color: #1a1a1a;
        }

        .section-title-tight {
          margin-bottom: 0;
        }

        .about-text {
          margin: 0;
          font-size: 0.88rem;
          color: #444;
          line-height: 1.6;
        }

        .about-highlight {
          color: #7cb518;
          font-weight: 600;
        }

        .host-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .host-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          object-fit: cover;
        }

        .host-meta {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .host-name {
          margin: 0;
          font-size: 0.92rem;
          font-weight: 600;
          color: #1a1a1a;
        }

        .verified-row {
          margin: 0;
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.78rem;
          color: #7cb518;
        }

        .related-head {
          margin-bottom: 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .related-view-all {
          border: none;
          background: transparent;
          padding: 0;
          margin: 0;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 0.85rem;
          color: #7cb518;
          cursor: pointer;
        }

        .related-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }

        @media (max-width: 1024px) and (min-width: 640px) {
          .hero-section {
            height: 200px;
          }

          .related-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 639px) {
          .detail-scroll-area {
            padding: 0 12px 12px;
          }

          .hero-section {
            height: 180px;
          }

          .hero-content {
            padding: 16px;
            gap: 12px;
          }

          .hero-thumb {
            width: 90px;
            height: 90px;
          }

          .hero-title {
            font-size: 1.1rem;
          }

          .detail-content {
            padding: 16px 0 0;
          }

          .related-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </>
  )
}

export default ActivityDetail
