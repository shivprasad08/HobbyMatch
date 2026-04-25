import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import BlobDecoration from '../components/BlobDecoration.jsx'
import { useAppContext } from '../context/AppContext.jsx'

function Login() {
  const navigate = useNavigate()
  const { login } = useAppContext()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e?.preventDefault()
    if (!email) {
      alert('Please enter email')
      return
    }
    setLoading(true)
    const res = await login(email, password || 'default') // backend ignores password for now
    if (res.success) {
      navigate('/home')
    } else {
      alert(res.message)
    }
    setLoading(false)
  }

  const handleCreateAccount = () => {
    navigate('/profile-setup')
  }

  const handleSkip = () => {
    navigate('/location-picker')
  }

  return (
    <>
      <main className="login-shell">
        <section className="login-card" aria-label="HobbyMatch login card">
          <button className="skip-button" type="button" onClick={handleSkip}>
            SKIP
          </button>

          <BlobDecoration position="top-right" color="#7CB518" />
          <BlobDecoration position="bottom-left" color="#7CB518" />

          <div className="login-content">
            <h1 className="login-title">HobbyMatch</h1>
            <p className="login-subtitle">Discover activities and connect with</p>
            <p className="login-subtitle login-subtitle-second">people who share your hobbies.</p>

            <form onSubmit={handleLogin} style={{ width: '100%' }}>
              <div style={{ marginBottom: '12px' }}>
                <input
                  className="mobile-input-wrap"
                  style={{ width: '100%', boxSizing: 'border-box' }}
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <button className="action-button google-button" type="submit" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>

            <div className="or-divider" aria-hidden="true">
              <span className="line" />
              <span className="or-text">OR</span>
              <span className="line" />
            </div>

            <p className="create-account-row">
              <span className="muted-text">New here? </span>
              <button className="inline-link" type="button" onClick={handleCreateAccount}>
                Create Account
              </button>
            </p>

            <p className="legal-text">
              I agree to{' '}
              <button className="inline-link legal-link" type="button">
                Terms & Conditions
              </button>{' '}
              and{' '}
              <button className="inline-link legal-link" type="button">
                Privacy Policy
              </button>
            </p>
          </div>
        </section>
      </main>

      <style>{`
        .login-shell {
          width: 100vw;
          height: 100vh;
          margin: 0;
          padding: 0;
          overflow: hidden;
          background: #f5f5f5;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .login-card {
          position: relative;
          overflow: hidden;
          border-radius: 12px;
          background: #ffffff;
          width: 100%;
          max-width: 480px;
          height: auto;
          min-height: 400px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
        }

        .skip-button {
          position: absolute;
          top: 16px;
          right: 20px;
          z-index: 4;
          border: none;
          background: transparent;
          padding: 0;
          margin: 0;
          font-size: 0.85rem;
          font-weight: 500;
          color: #1a1a1a;
          cursor: pointer;
        }

        .login-content {
          position: relative;
          z-index: 3;
          width: 100%;
          max-width: 320px;
          margin: 0 auto;
          text-align: center;
        }

        .login-title {
          margin: 0 0 8px;
          font-size: 2.2rem;
          font-weight: 600;
          color: #1a1a1a;
          letter-spacing: -0.02em;
        }

        .login-subtitle {
          margin: 0;
          font-size: 0.9rem;
          color: #6b6b6b;
          line-height: 1.45;
        }

        .login-subtitle-second {
          margin-bottom: 28px;
        }

        .action-button {
          width: 100%;
          border-radius: 25px;
          padding: 12px;
          font-size: 0.95rem;
          font-weight: 500;
          cursor: pointer;
        }

        .google-button {
          border: none;
          background: #7cb518;
          color: #ffffff;
          margin-bottom: 12px;
        }

        .google-button:disabled {
          background: #ccc;
        }

        .email-button {
          border: 1.5px solid #d0d0d0;
          background: #ffffff;
          color: #1a1a1a;
        }

        .or-divider {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 16px 0;
        }

        .line {
          flex: 1;
          height: 1px;
          background: #d0d0d0;
        }

        .or-text {
          color: #9a9a9a;
          font-size: 0.8rem;
        }

        .mobile-input-wrap {
          display: flex;
          align-items: center;
          border: 1.5px solid #d0d0d0;
          border-radius: 8px;
          padding: 10px 12px;
          text-align: left;
        }

        .country-code {
          color: #8b8b8b;
          font-size: 0.92rem;
          padding-right: 12px;
          margin-right: 12px;
          border-right: 1px solid #d0d0d0;
          line-height: 1;
        }

        .mobile-input {
          flex-grow: 1;
          border: none;
          outline: none;
          background: transparent;
          color: #1a1a1a;
          font-size: 0.92rem;
          min-width: 0;
        }

        .mobile-input::placeholder {
          color: #a4a4a4;
        }

        .create-account-row {
          margin: 14px 0 0;
          font-size: 0.85rem;
          text-align: center;
        }

        .muted-text {
          color: #6b6b6b;
        }

        .inline-link {
          border: none;
          background: transparent;
          padding: 0;
          margin: 0;
          color: #7cb518;
          text-decoration: underline;
          font-size: inherit;
          cursor: pointer;
          font-weight: 500;
        }

        .legal-text {
          margin: 24px 0 0;
          color: #9a9a9a;
          font-size: 0.75rem;
          line-height: 1.4;
          text-align: center;
        }

        .legal-link {
          color: #7cb518;
          font-size: 0.75rem;
          font-weight: 400;
        }

        @media (max-width: 1024px) and (min-width: 640px) {
          .login-card {
            width: 100vw;
            height: 100vh;
          }
        }

        @media (max-width: 639px) {
          .login-card {
            width: 100vw;
            height: 100vh;
          }

          .login-content {
            max-width: 280px;
          }
        }
      `}</style>
    </>
  )
}

export default Login
