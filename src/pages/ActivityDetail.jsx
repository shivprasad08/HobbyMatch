import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, BadgeCheck, Calendar, MapPin, Users } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import ActivityCard from '../components/ActivityCard.jsx'
import Footer from '../components/Footer.jsx'
import Navbar from '../components/Navbar.jsx'
import { useAppContext } from '../context/AppContext.jsx'
import api from '../utils/api.js'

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
      <span key={`highlight-${index}`} className="bms-about-highlight">
        {part}
      </span>
    )
  })
}

function ActivityDetail() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { setJoinedActivities, setCurrentActivity } = useAppContext()
  const [activity, setActivity] = useState(null)
  const [suggestedActivities, setSuggestedActivities] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchActivity = async () => {
      try {
        const { data } = await api.get(`/activities/${id}`)
        setActivity(data)

        const { data: allData } = await api.get(`/activities?city=${data.location.split(',')[0]}`)
        setSuggestedActivities(allData.filter(item => item._id !== id).slice(0, 5)) // Updated to 5 for new grid
      } catch (error) {
        console.error('Failed to fetch activity:', error)
        navigate('/home')
      } finally {
        setLoading(false)
      }
    }
    fetchActivity()
  }, [id, navigate])

  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '40px', color: '#6b6b6b' }}>Loading...</div>
  }

  if (!activity) {
    return null
  }

  const locationTag = activity.location.split(',')[0]
  const activityDescription = activity.description.includes('15km')
    ? activity.description
    : `${activity.description} Route touches ${locationTag} and spans about 15km.`

  const joinActivity = async () => {
    try {
      await api.put(`/activities/${id}/join`)
      setCurrentActivity(activity)
      setJoinedActivities((prev) => [...prev, activity])
      navigate('/summary')
    } catch (error) {
      console.error('Failed to join activity:', error)
      alert(error.response?.data?.message || 'Failed to join activity')
    }
  }

  const hostName = activity.host?.name || 'Unknown Host'
  const hostPhoto = activity.host?.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(hostName)}`
  const displayDate = activity.date.split(',')[0]

  return (
    <>
      <main className="bms-detail-page">
        <Navbar />

        <div className="bms-detail-content">
          
          {/* Hero Banner Area */}
          <div className="bms-hero-banner" style={{ backgroundImage: `url(${activity.image || 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1200&q=80'})` }}>
            <div className="bms-hero-overlay">
              <div className="bms-container bms-hero-inner">
                <button
                  className="bms-detail-back"
                  type="button"
                  aria-label="Go back"
                  onClick={() => navigate('/home')}
                >
                  <ArrowLeft size={24} color="#ffffff" />
                </button>
                
                <div className="bms-hero-main">
                  <img src={activity.image || 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=400&q=80'} alt={activity.title} className="bms-hero-thumb" />

                  <div className="bms-hero-text">
                    <h1 className="bms-hero-title">{activity.title}</h1>
                    
                    <div className="bms-hero-meta">
                      <p className="bms-hero-row">
                        <MapPin size={16} color="#ffffff" />
                        <span>{activity.location}</span>
                      </p>
                      <p className="bms-hero-row">
                        <Calendar size={16} color="#ffffff" />
                        <span>{`${displayDate} at ${activity.time}`}</span>
                      </p>
                      <p className="bms-hero-row">
                        <Users size={16} color="#ffffff" />
                        <span>{`${activity.peopleJoined?.length || 0} people joined`}</span>
                      </p>
                    </div>

                    <button className="bms-hero-join" type="button" onClick={joinActivity}>
                      Book / Join
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bms-container bms-page-body">
            <div className="bms-main-column">
              <section className="bms-info-section">
                <h3 className="bms-section-heading">About the Activity</h3>
                <p className="bms-about-text">{highlightDescription(activityDescription, locationTag)}</p>
              </section>

              <section className="bms-info-section">
                <h3 className="bms-section-heading">Hosted By</h3>
                <div className="bms-host-card">
                  <img src={hostPhoto} alt={hostName} className="bms-host-avatar" />
                  <div>
                    <p className="bms-host-name">{hostName}</p>
                    <p className="bms-verified">
                      <BadgeCheck size={14} color="#7CB518" />
                      <span>Verified Host</span>
                    </p>
                  </div>
                </div>
              </section>
            </div>
            
            <div className="bms-side-column">
              {/* Optional side content could go here to match BMS layout */}
              <div className="bms-booking-card">
                <h3>{activity.title}</h3>
                <p>{displayDate} | {activity.time}</p>
                <p>{activity.location}</p>
                <button className="bms-side-join" onClick={joinActivity}>Book Now</button>
              </div>
            </div>
          </div>

          {suggestedActivities.length > 0 && (
            <div className="bms-container bms-related-section">
              <div className="bms-related-header">
                <h3 className="bms-section-heading">You Might Also Like</h3>
                <button className="bms-see-all-text" type="button" onClick={() => navigate(`/activities?category=${activity.category}`)}>
                  See All <ArrowRight size={14} color="#7CB518" />
                </button>
              </div>

              <div className="bms-related-scroll">
                {suggestedActivities.map((item) => (
                  <ActivityCard
                    key={item._id}
                    activity={item}
                    onClick={() => navigate(`/activity/${item._id}`)}
                  />
                ))}
              </div>
            </div>
          )}

        </div>

        <Footer />
      </main>

      <style>{`
        .bms-detail-page {
          width: 100vw;
          min-height: 100vh;
          margin: 0;
          padding: 0;
          background: #f5f5f5;
          display: flex;
          flex-direction: column;
        }

        .bms-detail-content {
          flex: 1;
        }

        .bms-container {
          width: min(100%, 1240px);
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        /* Hero Area */
        .bms-hero-banner {
          position: relative;
          height: 380px;
          background-size: cover;
          background-position: center;
        }

        .bms-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, #1a1a1a 0%, rgba(26,26,26,0.85) 50%, rgba(26,26,26,0.4) 100%);
          display: flex;
          align-items: center;
        }

        .bms-hero-inner {
          position: relative;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .bms-detail-back {
          position: absolute;
          top: 24px;
          left: 24px;
          border: none;
          background: rgba(0,0,0,0.3);
          border-radius: 50%;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 2;
        }

        .bms-hero-main {
          display: flex;
          align-items: flex-end;
          gap: 32px;
          margin-top: 40px;
        }

        .bms-hero-thumb {
          width: 220px;
          height: 320px;
          border-radius: 12px;
          object-fit: cover;
          box-shadow: 0 8px 24px rgba(0,0,0,0.4);
          border: 2px solid #333;
        }

        .bms-hero-text {
          color: #ffffff;
          padding-bottom: 20px;
        }

        .bms-hero-title {
          margin: 0 0 16px;
          font-size: 2.2rem;
          font-weight: 700;
          line-height: 1.2;
        }

        .bms-hero-meta {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 24px;
        }

        .bms-hero-row {
          margin: 0;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 1rem;
          color: #e0e0e0;
        }

        .bms-hero-join {
          border: none;
          background: #7cb518;
          color: #ffffff;
          border-radius: 6px;
          padding: 12px 32px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }
        
        .bms-hero-join:hover {
          background: #6ba014;
        }

        /* Body Content */
        .bms-page-body {
          display: flex;
          gap: 40px;
          padding-top: 40px;
          padding-bottom: 40px;
        }

        .bms-main-column {
          flex: 1;
        }

        .bms-side-column {
          width: 300px;
          flex-shrink: 0;
        }

        .bms-info-section {
          background: #ffffff;
          border-radius: 8px;
          padding: 24px;
          margin-bottom: 20px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.04);
        }

        .bms-section-heading {
          margin: 0 0 16px;
          font-size: 1.2rem;
          font-weight: 700;
          color: #1a1a1a;
        }

        .bms-about-text {
          margin: 0;
          font-size: 0.95rem;
          color: #444;
          line-height: 1.6;
        }

        .bms-about-highlight {
          color: #7cb518;
          font-weight: 600;
        }

        .bms-host-card {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .bms-host-avatar {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          object-fit: cover;
        }

        .bms-host-name {
          margin: 0 0 4px;
          font-size: 1.05rem;
          font-weight: 600;
          color: #1a1a1a;
        }

        .bms-verified {
          margin: 0;
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.85rem;
          color: #7cb518;
          font-weight: 500;
        }

        /* Booking Card (Side) */
        .bms-booking-card {
          background: #ffffff;
          border-radius: 8px;
          padding: 24px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
          position: sticky;
          top: 20px;
        }
        
        .bms-booking-card h3 {
          margin: 0 0 12px;
          font-size: 1.1rem;
        }
        
        .bms-booking-card p {
          margin: 0 0 8px;
          color: #555;
          font-size: 0.9rem;
        }

        .bms-side-join {
          width: 100%;
          border: none;
          background: #7cb518;
          color: #ffffff;
          border-radius: 6px;
          padding: 12px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          margin-top: 16px;
        }

        /* Related Section */
        .bms-related-section {
          padding-bottom: 60px;
        }

        .bms-related-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .bms-see-all-text {
          border: none;
          background: transparent;
          color: #7cb518;
          font-size: 0.95rem;
          font-weight: 500;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          cursor: pointer;
        }

        .bms-related-scroll {
          display: flex;
          gap: 24px;
          overflow-x: auto;
          padding-bottom: 16px;
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        .bms-related-scroll::-webkit-scrollbar {
          display: none;
        }

        @media (max-width: 900px) {
          .bms-page-body {
            flex-direction: column;
          }
          
          .bms-side-column {
            width: 100%;
          }
          
          .bms-booking-card {
            position: static;
          }
        }

        @media (max-width: 600px) {
          .bms-hero-banner {
            height: auto;
            padding: 60px 0 20px;
          }
          
          .bms-hero-main {
            flex-direction: column;
            align-items: flex-start;
          }
          
          .bms-hero-thumb {
            width: 140px;
            height: 200px;
          }
          
          .bms-hero-title {
            font-size: 1.6rem;
          }
        }
      `}</style>
    </>
  )
}

export default ActivityDetail
