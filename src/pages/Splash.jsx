import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import BlobDecoration from '../components/BlobDecoration.jsx'

function Splash() {
  const navigate = useNavigate()
  const shouldAutoRedirect = new URLSearchParams(window.location.search).get('redirect') === '1'

  useEffect(() => {
    if (!shouldAutoRedirect) {
      return undefined
    }

    const timeoutId = window.setTimeout(() => {
      navigate('/login')
    }, 2500)

    return () => window.clearTimeout(timeoutId)
  }, [navigate, shouldAutoRedirect])

  return (
    <>
      <main className="splash-shell">
        <section className="splash-card" aria-label="HobbyMatch splash card">
          <BlobDecoration position="top-right" color="#7CB518" />
          <BlobDecoration position="bottom-left" color="#7CB518" />

          <div className="splash-content">
            <h1 className="splash-title">HobbyMatch</h1>
            <p className="splash-subtitle">Find people who share your vibe</p>
          </div>
        </section>
      </main>

      <style>{`
        .splash-shell {
          min-height: 100vh;
          background: #2b2b2b;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
        }

        .splash-card {
          position: relative;
          overflow: hidden;
          border-radius: 0;
          background: #ffffff;
          width: 100vw;
          max-width: none;
          height: 100vh;
          padding: clamp(2rem, 5vw, 4rem);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .splash-content {
          position: relative;
          z-index: 2;
          text-align: center;
        }

        .splash-title {
          margin: 0;
          font-size: 2.5rem;
          font-weight: 600;
          color: #1a1a1a;
          letter-spacing: -0.02em;
        }

        .splash-subtitle {
          margin: 8px 0 0;
          font-size: 1rem;
          color: #6b6b6b;
        }

        @media (max-width: 639px) {
          .splash-shell {
            padding: 0;
          }

          .splash-card {
            width: 100vw;
            height: 100vh;
            padding: 1.5rem;
          }

          .splash-title {
            font-size: 2rem;
          }
        }
      `}</style>
    </>
  )
}

export default Splash
