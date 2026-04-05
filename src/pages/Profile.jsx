import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  Bell,
  Bookmark,
  Camera,
  ChevronRight,
  Clock,
  LogOut,
  MapPin,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import { useAppContext } from '../context/AppContext.jsx'

const demoJoinedActivities = [
  {
    id: 'demo-bike',
    title: 'Bike Ride',
    location: 'Chinchwad, Pune',
    date: 'Mar 22, 2026',
    time: '6:00 AM',
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=100',
  },
  {
    id: 'demo-trek',
    title: 'Trek',
    location: 'Sinhagad Fort',
    date: 'Mar 30, 2026',
    time: '6:00 AM',
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=100',
  },
]

const demoHostedActivities = [
  {
    id: 'demo-hosted-cycling',
    title: 'Cycling',
    location: 'Chinchwad',
    date: 'Mar 30, 2026',
    time: '8:00 AM',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100',
  },
]

function Profile() {
  const navigate = useNavigate()
  const {
    joinedActivities,
    hostedActivities,
    currentUser,
    setCurrentUser,
    setIsLoggedIn,
  } = useAppContext()

  const [identity, setIdentity] = useState('Men')
  const [married, setMarried] = useState('')

  const firstName = currentUser?.name?.split(' ')?.[0] || 'ABC'
  const lastName = currentUser?.name?.split(' ')?.[1] || 'XYZ'

  const joinedList = joinedActivities.length > 0 ? joinedActivities : demoJoinedActivities
  const hostedList = hostedActivities.length > 0 ? hostedActivities : demoHostedActivities

  const locationText = useMemo(() => {
    if (currentUser?.city) {
      return currentUser.city
    }

    return 'Chinchwad, Pune'
  }, [currentUser])

  const logout = () => {
    setIsLoggedIn(false)
    setCurrentUser(null)
    navigate('/login')
  }

  const renderActivityItem = (activity, borderClass) => (
    <button
      key={activity.id}
      className={`activity-mini-card ${borderClass}`}
      type="button"
      onClick={() => {
        if (typeof activity.id === 'number') {
          navigate(`/activity/${activity.id}`)
        }
      }}
    >
      <img src={activity.image} alt={activity.title} className="activity-mini-image" />

      <span className="activity-mini-meta">
        <span className="activity-mini-title">{activity.title}</span>
        <span className="activity-mini-row">
          <MapPin size={10} color="#7CB518" />
          <span>{activity.location}</span>
        </span>
        <span className="activity-mini-row">
          <Clock size={10} color="#6b6b6b" />
          <span>{activity.time}</span>
        </span>
      </span>
    </button>
  )

  const renderToggle = (options, active, onSelect) => (
    <div className="toggle-row">
      {options.map((option) => {
        const isActive = active === option

        return (
          <button
            key={option}
            type="button"
            className={`toggle-btn${isActive ? ' toggle-btn-active' : ''}`}
            onClick={() => onSelect(option)}
          >
            {option}
          </button>
        )
      })}
    </div>
  )

  return (
    <>
      <main className="profile-shell">
        <section className="profile-card" aria-label="Profile page card">
          <header className="profile-topbar">
            <button
              className="profile-back"
              type="button"
              aria-label="Go to home"
              onClick={() => navigate('/home')}
            >
              <ArrowLeft size={20} color="#1a1a1a" />
            </button>
            <h1 className="profile-top-title">Profile</h1>
          </header>

          <div className="profile-scroll-content">
            <div className="profile-content-inner">
              <section className="profile-layout">
                <aside className="account-sidebar">
                  <h2 className="sidebar-title">My Account</h2>

                  <div>
                    <p className="sidebar-label">Joined Activities</p>
                    {joinedActivities.length === 0 && (
                      <p className="empty-note">No joined activities yet</p>
                    )}
                    {joinedList.map((activity) => renderActivityItem(activity, 'activity-mini-card-joined'))}
                  </div>

                  <div className="hosted-group">
                    <p className="sidebar-label">Hosted Activities</p>
                    {hostedList.map((activity) => renderActivityItem(activity, 'activity-mini-card-hosted'))}
                  </div>

                  <div className="menu-group">
                    <button className="menu-item" type="button">
                      <span className="menu-left">
                        <Bell size={15} color="#555" />
                        <span>Notifications</span>
                      </span>
                      <ChevronRight size={15} color="#aaa" />
                    </button>

                    <button className="menu-item" type="button">
                      <span className="menu-left">
                        <Bookmark size={15} color="#555" />
                        <span>Saved Activities</span>
                      </span>
                      <ChevronRight size={15} color="#aaa" />
                    </button>

                    <button className="menu-item menu-item-logout" type="button" onClick={logout}>
                      <span className="menu-left">
                        <LogOut size={15} color="#e74c3c" />
                        <span>Log Out</span>
                      </span>
                    </button>
                  </div>
                </aside>

                <section className="details-panel">
                  <div className="profile-header">
                    <div className="avatar-wrap">
                      <img
                        src="https://i.pravatar.cc/72?u=rajsharma"
                        alt="Profile"
                        className="profile-avatar"
                      />
                      <button className="avatar-camera" type="button" aria-label="Update profile photo">
                        <Camera size={12} color="#555" />
                      </button>
                    </div>

                    <div className="profile-meta">
                      <p className="profile-name">{currentUser?.name || 'Raj Sharma'}</p>
                      <p className="profile-location">
                        <MapPin size={13} color="#7CB518" />
                        <span>{locationText}</span>
                      </p>
                    </div>
                  </div>

                  <section>
                    <h3 className="section-heading">Account Details</h3>

                    <div className="account-grid">
                      <div>
                        <div className="label-row">
                          <label className="field-label">Mobile Number</label>
                          <button className="edit-link" type="button">
                            Edit Number
                          </button>
                        </div>
                        <input className="field-input readonly-input" value="+91 - 1234567890" readOnly />
                      </div>

                      <div>
                        <div className="label-row">
                          <label className="field-label">Email Address</label>
                          <button className="edit-link" type="button">
                            Edit Email
                          </button>
                        </div>
                        <input className="field-input readonly-input" value="example@gmail.com" readOnly />
                      </div>
                    </div>
                  </section>

                  <section className="section-gap">
                    <h3 className="section-heading">Personal Details</h3>

                    <div className="personal-grid-two">
                      <div>
                        <label className="field-label">First Name *</label>
                        <input className="field-input" value={firstName} readOnly />
                      </div>

                      <div>
                        <label className="field-label">Last Name *</label>
                        <input className="field-input" value={lastName} readOnly />
                      </div>
                    </div>

                    <div className="single-field-gap">
                      <label className="field-label">Birthday *</label>
                      <input className="field-input" type="date" placeholder="DD/MM/YYYY" />
                    </div>

                    <div className="single-field-gap">
                      <label className="field-label">Identity (Optional)</label>
                      {renderToggle(['Men', 'Women'], identity, setIdentity)}
                    </div>

                    <div className="single-field-gap">
                      <label className="field-label">Married? (Optional)</label>
                      {renderToggle(['Yes', 'No'], married, setMarried)}
                    </div>
                  </section>

                  <section className="section-gap">
                    <div className="address-head">
                      <h3 className="section-heading section-heading-no-margin">Saved Address</h3>
                      <button className="new-address-btn" type="button">
                        + New Address
                      </button>
                    </div>
                    
                    <div className="address-box">
                      <div className="address-actions">
                        <button className="address-link" type="button">
                          Edit
                        </button>
                        <button className="address-link address-link-danger" type="button">
                          Remove
                        </button>
                      </div>
                    </div>
                  </section>
                </section>
              </section>
            </div>
          </div>

          <Footer />
        </section>
      </main>

      <style>{`
        .profile-shell {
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

        .profile-card {
          width: 100vw;
          max-width: none;
          height: 100vh;
          border-radius: 0;
          background: #ffffff;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .profile-topbar {
          flex-shrink: 0;
          background: #ffffff;
          border-bottom: 1px solid #f0f0f0;
          padding: 14px 24px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .profile-back {
          border: none;
          background: transparent;
          padding: 0;
          margin: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .profile-top-title {
          margin: 0;
          font-size: 1.1rem;
          font-weight: 600;
          color: #1a1a1a;
        }

        .profile-scroll-content {
          flex: 1;
          overflow-y: auto;
          padding: 20px 24px;
        }

        .profile-content-inner {
          width: min(100%, 1100px);
          margin: 0 auto;
        }

        .profile-layout {
          display: flex;
          gap: 16px;
          align-items: flex-start;
        }

        .account-sidebar {
          width: 30%;
          flex: 0 0 30%;
          border: 1.5px solid #e8e8e8;
          border-radius: 12px;
          padding: 16px;
          background: #ffffff;
          box-sizing: border-box;
        }

        .sidebar-title {
          margin: 0 0 14px;
          font-size: 0.95rem;
          font-weight: 600;
          color: #1a1a1a;
        }

        .sidebar-label {
          margin: 0 0 8px;
          font-size: 0.75rem;
          font-weight: 600;
          color: #9a9a9a;
          letter-spacing: 0.05em;
        }

        .empty-note {
          margin: 0 0 8px;
          font-size: 0.78rem;
          color: #aaa;
        }

        .activity-mini-card {
          width: 100%;
          border-radius: 8px;
          padding: 8px;
          display: flex;
          gap: 8px;
          align-items: center;
          margin-bottom: 6px;
          background: #ffffff;
          cursor: pointer;
          text-align: left;
          box-sizing: border-box;
        }

        .activity-mini-card-joined {
          border: 1.5px solid #e0f0c0;
        }

        .activity-mini-card-hosted {
          border: 1.5px solid #e8e8e8;
        }

        .activity-mini-image {
          width: 36px;
          height: 36px;
          border-radius: 6px;
          object-fit: cover;
          flex-shrink: 0;
        }

        .activity-mini-meta {
          display: flex;
          flex-direction: column;
          gap: 4px;
          min-width: 0;
        }

        .activity-mini-title {
          font-size: 0.78rem;
          font-weight: 600;
          color: #1a1a1a;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .activity-mini-row {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.7rem;
          color: #6b6b6b;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .hosted-group {
          margin-top: 14px;
        }

        .menu-group {
          margin-top: 16px;
        }

        .menu-item {
          width: 100%;
          border: none;
          border-bottom: 1px solid #f5f5f5;
          background: transparent;
          padding: 10px 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          text-align: left;
          color: #1a1a1a;
          font-size: 0.85rem;
        }

        .menu-left {
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .menu-item-logout {
          color: #e74c3c;
          border-bottom: none;
        }

        .details-panel {
          width: 70%;
          flex: 0 0 70%;
          border: 1.5px solid #e8e8e8;
          border-radius: 12px;
          padding: 20px;
          background: #ffffff;
          overflow-y: auto;
          box-sizing: border-box;
        }

        .profile-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 20px;
        }

        .avatar-wrap {
          position: relative;
          width: fit-content;
        }

        .profile-avatar {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid #e8e8e8;
          display: block;
        }

        .avatar-camera {
          position: absolute;
          right: 0;
          bottom: 0;
          width: 24px;
          height: 24px;
          border: 1.5px solid #e8e8e8;
          border-radius: 50%;
          background: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          cursor: pointer;
        }

        .profile-meta {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .profile-name {
          margin: 0;
          font-size: 1.2rem;
          font-weight: 700;
          color: #1a1a1a;
        }

        .profile-location {
          margin: 0;
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.82rem;
          color: #7cb518;
        }

        .section-heading {
          margin: 0 0 12px;
          font-size: 0.95rem;
          font-weight: 600;
          color: #1a1a1a;
        }

        .section-heading-no-margin {
          margin: 0;
        }

        .account-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .label-row {
          margin-bottom: 6px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
        }

        .field-label {
          font-size: 0.78rem;
          color: #555;
          font-weight: 500;
        }

        .edit-link {
          border: none;
          background: transparent;
          padding: 0;
          font-size: 0.78rem;
          color: #7cb518;
          cursor: pointer;
        }

        .field-input {
          width: 100%;
          border: 1.5px solid #d0d0d0;
          border-radius: 8px;
          padding: 9px 12px;
          font-size: 0.85rem;
          color: #1a1a1a;
          box-sizing: border-box;
        }

        .readonly-input {
          background: #fafafa;
        }

        .section-gap {
          margin-top: 18px;
        }

        .personal-grid-two {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .single-field-gap {
          margin-top: 12px;
        }

        .toggle-row {
          display: flex;
          gap: 8px;
        }

        .toggle-btn {
          border: 1.5px solid #d0d0d0;
          border-radius: 6px;
          padding: 7px 20px;
          font-size: 0.85rem;
          color: #1a1a1a;
          background: #ffffff;
          cursor: pointer;
        }

        .toggle-btn-active {
          background: #7cb518;
          color: #ffffff;
          border-color: #7cb518;
        }

        .address-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
        }

        .new-address-btn {
          border: none;
          border-radius: 6px;
          padding: 5px 12px;
          font-size: 0.78rem;
          font-weight: 500;
          color: #ffffff;
          background: #7cb518;
          cursor: pointer;
          white-space: nowrap;
        }

        .address-box {
          margin-top: 10px;
          border: 1.5px solid #d0d0d0;
          border-radius: 8px;
          padding: 12px;
          min-height: 60px;
          position: relative;
          background: #ffffff;
          box-sizing: border-box;
        }

        .address-actions {
          position: absolute;
          right: 10px;
          bottom: 8px;
          display: flex;
          gap: 10px;
        }

        .address-link {
          border: none;
          background: transparent;
          padding: 0;
          font-size: 0.78rem;
          color: #7cb518;
          cursor: pointer;
        }

        .address-link-danger {
          color: #e74c3c;
        }

        @media (max-width: 1024px) and (min-width: 640px) {
          .account-sidebar {
            width: 30%;
            flex: 0 0 30%;
          }

          .details-panel {
            width: 70%;
            flex: 0 0 70%;
          }
        }

        @media (max-width: 639px) {
          .profile-scroll-content {
            padding: 12px;
          }

          .profile-layout {
            flex-direction: column;
          }

          .account-sidebar,
          .details-panel {
            width: 100%;
          }

          .account-grid,
          .personal-grid-two {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  )
}

export default Profile
