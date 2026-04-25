import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Search, Menu, Home, X, User, PlusCircle, MapPin, LogOut, Sun, Moon } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAppContext } from '../context/AppContext.jsx'

function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const { isLoggedIn, currentUser, selectedCity, setIsLoggedIn, setCurrentUser, darkMode, toggleDarkMode } = useAppContext()
  const displayName = currentUser?.name || 'Guest'
  const avatarLetter = displayName.charAt(0).toUpperCase() || 'G'
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  // Close menu on outside click
  useEffect(() => {
    const handler = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Close menu on navigation
  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  const subLinks = [
    { label: 'Home', path: '/home', icon: true },
    { label: 'Recommended', path: '/activities?category=Recommended' },
    { label: 'Sports', path: '/activities?category=Sports' },
    { label: 'Other Activities', path: '/activities?category=Other' },
    { label: 'Workshops', path: '/activities?category=Other' },
    { label: 'Meetups', path: '/activities?category=Other' },
  ]

  const rightLinks = [
    { label: 'List Your Activity', path: '/create-activity' },
    { label: 'Offers', path: '/activities' },
    { label: 'Gift Cards', path: '/activities' },
  ]

  const menuItems = [
    { label: 'Home', icon: Home, path: '/home' },
    { label: 'My Profile', icon: User, path: '/profile' },
    { label: 'Create Activity', icon: PlusCircle, path: '/create-activity' },
    { label: 'Change City', icon: MapPin, path: '/location-picker' },
  ]

  const logout = () => { setIsLoggedIn(false); setCurrentUser(null); setMenuOpen(false); navigate('/login') }

  return (
    <>
      <header className="nav-header">
        <div className="nav-top">
          <div className="nav-container nav-top-inner">
            <div className="nav-left">
              <div className="nav-brand" onClick={() => navigate('/home')}>
                <span className="nav-brand-icon">H</span>
                <span>HobbyMatch</span>
              </div>
              <div className="nav-search">
                <Search size={16} color="#999" className="nav-search-icon" />
                <input className="nav-search-input" placeholder="Search for Activities, Events, Sports" />
              </div>
            </div>

            <div className="nav-right">
              <button className="nav-city" type="button" onClick={() => navigate('/location-picker')}>
                {selectedCity}
                <ChevronDown size={14} />
              </button>

              {!isLoggedIn ? (
                <button className="nav-signin" type="button" onClick={() => navigate('/login')}>Sign In</button>
              ) : (
                <div className="nav-auth">
                  <button className="nav-create" type="button" onClick={() => navigate('/create-activity')}>+ Create</button>
                  <button className="nav-avatar" type="button" onClick={() => navigate('/profile')} title={displayName}>{avatarLetter}</button>
                </div>
              )}

              <button className="nav-theme-toggle" type="button" onClick={toggleDarkMode} aria-label="Toggle dark mode" title={darkMode ? 'Light mode' : 'Dark mode'}>
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              <div className="nav-menu-wrap" ref={menuRef}>
                <button className="nav-hamburger" type="button" aria-label="Menu" onClick={() => setMenuOpen(!menuOpen)}>
                  {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>

                {menuOpen && (
                  <div className="nav-dropdown">
                    <div className="nav-dd-user">
                      <div className="nav-dd-avatar">{avatarLetter}</div>
                      <div>
                        <p className="nav-dd-name">{displayName}</p>
                        <p className="nav-dd-email">{currentUser?.email || 'guest@hobbymatch.in'}</p>
                      </div>
                    </div>
                    <div className="nav-dd-divider" />
                    {menuItems.map((item) => {
                      const Icon = item.icon
                      return (
                        <button key={item.label} className="nav-dd-item" type="button" onClick={() => navigate(item.path)}>
                          <Icon size={16} />
                          <span>{item.label}</span>
                        </button>
                      )
                    })}
                    <div className="nav-dd-divider" />
                    {isLoggedIn ? (
                      <button className="nav-dd-item nav-dd-logout" type="button" onClick={logout}>
                        <LogOut size={16} />
                        <span>Log Out</span>
                      </button>
                    ) : (
                      <button className="nav-dd-item" type="button" onClick={() => navigate('/login')}>
                        <User size={16} />
                        <span>Sign In</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="nav-sub">
          <div className="nav-container nav-sub-inner">
            <div className="nav-sub-left">
              {subLinks.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  className={`nav-sub-link${link.icon ? ' nav-sub-home' : ''}${location.pathname === '/home' && link.label === 'Home' ? ' nav-sub-active' : ''}`}
                  onClick={() => navigate(link.path)}
                >
                  {link.icon && <Home size={14} />}
                  {link.label}
                </button>
              ))}
            </div>
            <div className="nav-sub-right">
              {rightLinks.map((link) => (
                <button key={link.label} type="button" className="nav-sub-link" onClick={() => navigate(link.path)}>
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <style>{`
        .nav-header { width: 100%; position: sticky; top: 0; z-index: 100; }
        .nav-container { width: min(100%, 1240px); margin: 0 auto; padding: 0 24px; box-sizing: border-box; }

        .nav-top { background: var(--bg-nav); border-bottom: 1px solid var(--border-light); padding: 14px 0; }
        .nav-top-inner { display: flex; justify-content: space-between; align-items: center; }
        .nav-left { display: flex; align-items: center; gap: 28px; flex: 1; }

        .nav-brand { display: flex; align-items: center; gap: 8px; font-size: 1.3rem; font-weight: 800; color: var(--text-primary); cursor: pointer; letter-spacing: -0.5px; }
        .nav-brand-icon { width: 32px; height: 32px; background: linear-gradient(135deg, #7cb518, #5a9a0a); color: #fff; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 1rem; font-weight: 800; }

        .nav-search { position: relative; flex: 1; max-width: 560px; }
        .nav-search-icon { position: absolute; top: 50%; left: 14px; transform: translateY(-50%); pointer-events: none; }
        .nav-search-input { width: 100%; border: none; background: var(--bg-input); border-radius: 8px; padding: 11px 14px 11px 40px; font-size: 0.88rem; color: var(--text-primary); transition: background .2s, box-shadow .2s; }
        .nav-search-input::placeholder { color: var(--text-muted); }
        .nav-search-input:focus { outline: none; background: var(--bg-card); box-shadow: 0 0 0 2px rgba(124,181,24,0.3); }

        .nav-right { display: flex; align-items: center; gap: 14px; }
        .nav-city { border: none; background: transparent; display: flex; align-items: center; gap: 4px; font-size: 0.88rem; font-weight: 500; color: var(--text-primary); cursor: pointer; padding: 6px 0; }

        .nav-signin { border: none; background: linear-gradient(135deg, #7cb518, #5a9a0a); color: #fff; border-radius: 6px; padding: 8px 20px; font-size: 0.85rem; font-weight: 600; cursor: pointer; transition: opacity .2s; }
        .nav-signin:hover { opacity: 0.9; }

        .nav-auth { display: flex; align-items: center; gap: 12px; }
        .nav-create { border: 1.5px solid #7cb518; background: transparent; color: #7cb518; border-radius: 6px; padding: 7px 14px; font-size: 0.85rem; font-weight: 600; cursor: pointer; transition: all .2s; }
        .nav-create:hover { background: #7cb518; color: #fff; }
        .nav-avatar { width: 36px; height: 36px; border-radius: 50%; border: none; background: linear-gradient(135deg, #7cb518, #5a9a0a); color: #fff; font-size: 0.9rem; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: transform .2s; }
        .nav-avatar:hover { transform: scale(1.1); }

        /* Theme Toggle */
        .nav-theme-toggle { width: 36px; height: 36px; border-radius: 50%; border: 1px solid var(--border); background: var(--bg-input); color: var(--text-secondary); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all .3s; padding: 0; }
        .nav-theme-toggle:hover { background: #7cb518; color: #fff; border-color: #7cb518; }

        /* Hamburger + Dropdown */
        .nav-menu-wrap { position: relative; }
        .nav-hamburger { border: none; background: transparent; padding: 4px; cursor: pointer; display: flex; color: var(--text-primary); transition: color .2s; }
        .nav-hamburger:hover { color: #7cb518; }

        .nav-dropdown { position: absolute; top: calc(100% + 12px); right: 0; width: 280px; background: var(--bg-card); border-radius: 12px; box-shadow: var(--shadow-hover); padding: 8px 0; animation: dropIn .2s ease; z-index: 200; border: 1px solid var(--border); }
        @keyframes dropIn { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }

        .nav-dd-user { display: flex; align-items: center; gap: 12px; padding: 16px 20px; }
        .nav-dd-avatar { width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #7cb518, #5a9a0a); color: #fff; font-weight: 700; font-size: 1rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .nav-dd-name { margin: 0; font-size: 0.95rem; font-weight: 600; color: var(--text-primary); }
        .nav-dd-email { margin: 2px 0 0; font-size: 0.78rem; color: var(--text-muted); }

        .nav-dd-divider { height: 1px; background: var(--border-light); margin: 4px 0; }

        .nav-dd-item { width: 100%; border: none; background: transparent; display: flex; align-items: center; gap: 12px; padding: 12px 20px; font-size: 0.9rem; color: var(--text-secondary); cursor: pointer; transition: background .15s, color .15s; text-align: left; }
        .nav-dd-item:hover { background: var(--bg-input); color: #7cb518; }
        .nav-dd-logout { color: #e74c3c; }
        .nav-dd-logout:hover { background: #fef2f2; color: #c0392b; }

        /* Sub Bar */
        .nav-sub { background: var(--bg-subnav); padding: 0; }
        .nav-sub-inner { display: flex; justify-content: space-between; align-items: center; }
        .nav-sub-left, .nav-sub-right { display: flex; align-items: center; gap: 0; }

        .nav-sub-link { border: none; background: transparent; color: rgba(255,255,255,0.7); padding: 12px 16px; font-size: 0.84rem; font-weight: 500; cursor: pointer; transition: color .2s, background .2s; white-space: nowrap; display: flex; align-items: center; gap: 6px; }
        .nav-sub-link:hover { color: #fff; background: rgba(255,255,255,0.06); }
        .nav-sub-home { font-weight: 700; }
        .nav-sub-active { color: #fff; border-bottom: 2px solid #7cb518; }

        @media (max-width: 768px) {
          .nav-search { display: none; }
          .nav-sub-right { display: none; }
          .nav-sub-inner { overflow-x: auto; -webkit-overflow-scrolling: touch; }
          .nav-sub-left { padding-right: 24px; }
        }
      `}</style>
    </>
  )
}

export default Navbar
