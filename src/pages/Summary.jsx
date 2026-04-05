import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, Calendar, Check, Clock, MapPin, Users } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import ActivityCard from '../components/ActivityCard.jsx'
import Footer from '../components/Footer.jsx'
import { useAppContext } from '../context/AppContext.jsx'
import activities from '../data/mockData.js'

function Summary() {
  const navigate = useNavigate()
  const { currentActivity } = useAppContext()

  useEffect(() => {
    if (!currentActivity) {
      navigate('/home')
    }
  }, [currentActivity, navigate])

  if (!currentActivity) {
    return null
  }

  const recommendedActivities = activities
    .filter((activity) => activity.id !== currentActivity.id)
    .slice(0, 4)

  const openGoogleCalendar = () => {
    const startDate = String(currentActivity.date).replace(/-/g, '')
    window.open(
      `https://calendar.google.com/calendar/r/eventedit?text=${encodeURIComponent(
        currentActivity.title,
      )}&location=${encodeURIComponent(currentActivity.location)}&dates=${startDate}/${startDate}`,
      '_blank',
    )
  }

  return (
    <>
      <main className="summary-shell">
        <section className="summary-card" aria-label="Summary card">
          <header className="summary-topbar">
            <button
              className="summary-back"
              type="button"
              aria-label="Go back to home"
              onClick={() => navigate('/home')}
            >
              <ArrowLeft size={20} color="#1a1a1a" />
            </button>
            <h1 className="summary-title">Summary</h1>
          </header>

          <div className="summary-scroll-content">
            <div className="summary-content-inner">
              <section className="success-section">
                <div className="success-icon-wrap">
                  <Check size={28} color="#ffffff" strokeWidth={3} />
                </div>
                <p className="success-text">You've successfully joined this activity!</p>
              </section>

              <section className="activity-summary-row">
                <article className="activity-info-card">
                  <img
                    src={currentActivity.image}
                    alt={currentActivity.title}
                    className="activity-thumb"
                  />

                  <div className="activity-info-meta">
                    <h2 className="activity-info-title">{currentActivity.title}</h2>

                    <p className="info-row">
                      <MapPin size={13} color="#7CB518" />
                      <span>{currentActivity.location}</span>
                    </p>

                    <p className="info-row">
                      <Clock size={13} color="#6b6b6b" />
                      <span>{currentActivity.time}</span>
                    </p>

                    <p className="info-row">
                      <Calendar size={13} color="#6b6b6b" />
                      <span>{currentActivity.date}</span>
                    </p>

                    <p className="info-row">
                      <Users size={13} color="#6b6b6b" />
                      <span>{`${currentActivity.peopleJoined} people joined`}</span>
                    </p>
                  </div>
                </article>

                <div className="summary-actions">
                  <button className="primary-action" type="button">
                    View Chat
                  </button>

                  <button className="secondary-action" type="button">
                    Post Experience
                  </button>

                  <button className="calendar-link" type="button" onClick={openGoogleCalendar}>
                    <Calendar size={14} color="#7CB518" />
                    <span>Add To Google Calender</span>
                  </button>
                </div>
              </section>

              <section>
                <div className="might-like-head">
                  <h3 className="might-like-title">You Might Also Like</h3>
                  <button className="view-all-btn" type="button" onClick={() => navigate('/activities')}>
                    <span>View All</span>
                    <ArrowRight size={14} color="#7CB518" />
                  </button>
                </div>

                <div className="might-like-grid">
                  {recommendedActivities.map((activity) => (
                    <ActivityCard
                      key={activity.id}
                      activity={activity}
                      onClick={() => navigate(`/activity/${activity.id}`)}
                    />
                  ))}
                </div>
              </section>
            </div>
          </div>

          <Footer />
        </section>
      </main>

      <style>{`
        .summary-shell {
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

        .summary-card {
          width: 100vw;
          max-width: none;
          height: 100vh;
          border-radius: 0;
          background: #ffffff;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .summary-topbar {
          flex-shrink: 0;
          background: #ffffff;
          border-bottom: 1px solid #f0f0f0;
          padding: 14px 24px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .summary-back {
          border: none;
          background: transparent;
          padding: 0;
          margin: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .summary-title {
          margin: 0;
          font-size: 1.1rem;
          font-weight: 600;
          color: #1a1a1a;
        }

        .summary-scroll-content {
          flex: 1;
          overflow-y: auto;
          padding: 24px;
        }

        .summary-content-inner {
          width: min(100%, 1100px);
          margin: 0 auto;
        }

        .success-section {
          margin-bottom: 28px;
          text-align: center;
        }

        .success-icon-wrap {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: #7cb518;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 12px;
        }

        .success-text {
          margin: 0;
          font-size: 0.9rem;
          font-weight: 500;
          color: #7cb518;
          text-align: center;
        }

        .activity-summary-row {
          display: grid;
          grid-template-columns: minmax(320px, 1fr) 220px;
          align-items: flex-start;
          gap: 20px;
          margin-bottom: 28px;
        }

        .activity-info-card {
          border: 1.5px solid #e8e8e8;
          border-radius: 12px;
          padding: 12px;
          display: flex;
          gap: 12px;
          align-items: flex-start;
          width: fit-content;
          min-width: 240px;
          box-sizing: border-box;
        }

        .activity-thumb {
          width: 80px;
          height: 80px;
          border-radius: 8px;
          object-fit: cover;
          display: block;
          flex-shrink: 0;
        }

        .activity-info-meta {
          display: flex;
          flex-direction: column;
          gap: 6px;
          min-width: 0;
        }

        .activity-info-title {
          margin: 0;
          font-size: 0.95rem;
          font-weight: 600;
          color: #1a1a1a;
          line-height: 1.25;
        }

        .info-row {
          margin: 0;
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.78rem;
          color: #6b6b6b;
          line-height: 1.3;
        }

        .summary-actions {
          display: flex;
          flex-direction: column;
          gap: 10px;
          min-width: 0;
        }

        .primary-action,
        .secondary-action {
          width: 100%;
          border-radius: 8px;
          padding: 11px 20px;
          font-size: 0.88rem;
          font-weight: 500;
          cursor: pointer;
        }

        .primary-action {
          border: none;
          background: #7cb518;
          color: #ffffff;
        }

        .secondary-action {
          border: 1.5px solid #d0d0d0;
          background: #ffffff;
          color: #1a1a1a;
        }

        .calendar-link {
          border: none;
          background: transparent;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          color: #7cb518;
          text-decoration: underline;
          font-size: 0.82rem;
          cursor: pointer;
          padding: 0;
        }

        .might-like-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
          gap: 12px;
        }

        .might-like-title {
          margin: 0;
          font-size: 1rem;
          font-weight: 600;
          color: #1a1a1a;
        }

        .view-all-btn {
          border: none;
          background: transparent;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 0.85rem;
          color: #7cb518;
          cursor: pointer;
          padding: 0;
        }

        .might-like-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }

        @media (max-width: 1024px) and (min-width: 640px) {
          .might-like-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 639px) {
          .summary-scroll-content {
            padding: 16px;
          }

          .success-icon-wrap {
            width: 48px;
            height: 48px;
          }

          .success-icon-wrap svg {
            width: 24px;
            height: 24px;
          }

          .activity-summary-row {
            grid-template-columns: 1fr;
          }

          .activity-info-card,
          .summary-actions {
            width: 100%;
            min-width: 0;
          }

          .might-like-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </>
  )
}

export default Summary
