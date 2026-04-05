import { ChevronDown, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext.jsx'

function Navbar() {
  const navigate = useNavigate()
  const { isLoggedIn, currentUser, selectedCity } = useAppContext()
  const displayName = currentUser?.name || 'Guest'
  const avatarLetter = displayName.charAt(0).toUpperCase() || 'G'

  return (
    <header className="hm-navbar">
      <div className="hm-navbar-inner">
        <div className="hm-brand">HobbyMatch</div>

        <div className="hm-search-desktop">
          <Search size={16} color="#9a9a9a" className="hm-search-icon" />
          <input className="hm-search-input" placeholder="Search for Activities" />
        </div>

        <button className="hm-mobile-search" type="button" aria-label="Search activities">
          <Search size={18} color="#1a1a1a" />
        </button>

        <div className="hm-right">
          <button className="hm-city" type="button" onClick={() => navigate('/location-picker')}>
            <span>{selectedCity}</span>
            <ChevronDown size={14} color="#1a1a1a" />
          </button>

          <span className="hm-divider" aria-hidden="true" />

          {!isLoggedIn ? (
            <button className="hm-signin" type="button" onClick={() => navigate('/login')}>
              Sign In
            </button>
          ) : (
            <div className="hm-auth-row">
              <button className="hm-create" type="button" onClick={() => navigate('/create-activity')}>
                <span className="hm-create-plus">+</span>
                <span className="hm-create-label">Create Activity</span>
              </button>

              <button className="hm-avatar" type="button" onClick={() => navigate('/profile')}>
                {avatarLetter}
              </button>

              <button className="hm-name" type="button" onClick={() => navigate('/profile')}>
                {displayName}
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .hm-navbar {
          background: #ffffff;
          border-bottom: 1px solid #f0f0f0;
          padding: 12px 24px;
        }

        .hm-navbar-inner {
          width: min(100%, 1100px);
          margin: 0 auto;
          display: grid;
          grid-template-columns: auto auto 1fr;
          align-items: center;
          gap: 12px;
        }

        .hm-brand {
          font-size: 1.1rem;
          font-weight: 700;
          color: #1a1a1a;
          white-space: nowrap;
        }

        .hm-search-desktop {
          width: 240px;
          position: relative;
        }

        .hm-search-icon {
          position: absolute;
          top: 50%;
          left: 10px;
          transform: translateY(-50%);
          pointer-events: none;
        }

        .hm-search-input {
          width: 100%;
          border: 1.5px solid #d0d0d0;
          border-radius: 20px;
          padding: 8px 12px 8px 32px;
          font-size: 0.85rem;
          color: #1a1a1a;
          box-sizing: border-box;
        }

        .hm-search-input:focus {
          outline: none;
          border-color: #7cb518;
        }

        .hm-mobile-search {
          display: none;
          border: 1.5px solid #d0d0d0;
          background: #ffffff;
          border-radius: 20px;
          width: 34px;
          height: 34px;
          align-items: center;
          justify-content: center;
          padding: 0;
          cursor: pointer;
        }

        .hm-right {
          justify-self: end;
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
        }

        .hm-city {
          border: none;
          background: transparent;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 0.85rem;
          color: #1a1a1a;
          cursor: pointer;
          padding: 0;
          white-space: nowrap;
        }

        .hm-divider {
          width: 1px;
          height: 20px;
          background: #d0d0d0;
        }

        .hm-signin {
          border: 1.5px solid #7cb518;
          color: #7cb518;
          border-radius: 20px;
          padding: 6px 16px;
          font-size: 0.85rem;
          background: #ffffff;
          cursor: pointer;
          white-space: nowrap;
        }

        .hm-auth-row {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }

        .hm-create {
          border: none;
          background: #7cb518;
          color: #ffffff;
          border-radius: 20px;
          padding: 6px 14px;
          font-size: 0.8rem;
          font-weight: 500;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          white-space: nowrap;
        }

        .hm-create-plus {
          font-size: 1rem;
          line-height: 1;
        }

        .hm-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: none;
          background: #7cb518;
          color: #ffffff;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          flex-shrink: 0;
        }

        .hm-name {
          border: none;
          background: transparent;
          padding: 0;
          font-size: 0.85rem;
          color: #1a1a1a;
          cursor: pointer;
          white-space: nowrap;
          max-width: 110px;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        @media (max-width: 1024px) and (min-width: 640px) {
          .hm-search-desktop {
            width: 160px;
          }

          .hm-create-label {
            display: none;
          }

          .hm-create {
            padding-inline: 9px;
          }
        }

        @media (max-width: 639px) {
          .hm-navbar {
            grid-template-columns: auto auto 1fr;
            padding: 10px 12px;
            gap: 8px;
          }

          .hm-search-desktop {
            display: none;
          }

          .hm-mobile-search {
            display: inline-flex;
          }

          .hm-divider {
            display: none;
          }

          .hm-auth-row {
            gap: 8px;
          }

          .hm-create-label {
            display: none;
          }

          .hm-create {
            padding: 6px 9px;
          }

          .hm-name {
            display: none;
          }
        }
      `}</style>
    </header>
  )
}

export default Navbar
