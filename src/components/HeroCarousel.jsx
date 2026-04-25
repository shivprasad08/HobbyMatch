import { useState, useEffect, useCallback } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const banners = [
  { img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1200&q=80', title: 'Find Your Fitness Tribe', sub: 'Join group workouts, yoga & more' },
  { img: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200&q=80', title: 'Weekend Events Await', sub: 'Discover concerts, meetups & workshops' },
  { img: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=1200&q=80', title: 'Adventure Calls', sub: 'Treks, trails & outdoor experiences' },
]

function HeroCarousel() {
  const [idx, setIdx] = useState(0)
  const [paused, setPaused] = useState(false)

  const next = useCallback(() => setIdx((i) => (i + 1) % banners.length), [])
  const prev = useCallback(() => setIdx((i) => (i - 1 + banners.length) % banners.length), [])

  useEffect(() => {
    if (paused) return
    const t = setInterval(next, 5000)
    return () => clearInterval(t)
  }, [paused, next])

  return (
    <>
      <div className="hero-wrap" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="hero-track">
          {banners.map((b, i) => (
            <div key={i} className={`hero-slide${i === idx ? ' active' : ''}`} style={{ transform: `translateX(${100 * (i - idx)}%)` }}>
              <img src={b.img} alt={b.title} className="hero-img" />
              <div className="hero-overlay">
                <div className="hero-text">
                  <h2 className="hero-title">{b.title}</h2>
                  <p className="hero-sub">{b.sub}</p>
                  <button className="hero-cta" type="button">Explore Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="hero-arrow hero-prev" onClick={prev} aria-label="Previous">
          <ChevronLeft size={28} />
        </button>
        <button className="hero-arrow hero-next" onClick={next} aria-label="Next">
          <ChevronRight size={28} />
        </button>

        <div className="hero-dots">
          {banners.map((_, i) => (
            <button key={i} className={`hero-dot${i === idx ? ' active' : ''}`} onClick={() => setIdx(i)} aria-label={`Slide ${i + 1}`} />
          ))}
        </div>
      </div>

      <style>{`
        .hero-wrap { position: relative; width: 100%; overflow: hidden; background: #1a1a2e; }
        .hero-track { position: relative; width: 100%; max-width: 1240px; margin: 0 auto; height: 380px; }

        .hero-slide { position: absolute; inset: 0; transition: transform .6s cubic-bezier(.4,0,.2,1), opacity .6s; opacity: 0.3; }
        .hero-slide.active { opacity: 1; }

        .hero-img { width: 100%; height: 100%; object-fit: cover; }

        .hero-overlay { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 60%, transparent 100%); display: flex; align-items: flex-end; padding: 48px; }

        .hero-text { max-width: 480px; }
        .hero-title { margin: 0 0 8px; font-size: 2rem; font-weight: 800; color: #fff; line-height: 1.2; text-shadow: 0 2px 8px rgba(0,0,0,0.3); }
        .hero-sub { margin: 0 0 20px; font-size: 1rem; color: rgba(255,255,255,0.85); }
        .hero-cta { border: none; background: linear-gradient(135deg, #7cb518, #5a9a0a); color: #fff; padding: 10px 28px; border-radius: 6px; font-size: 0.9rem; font-weight: 600; cursor: pointer; transition: transform .2s, box-shadow .2s; }
        .hero-cta:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(124,181,24,0.4); }

        .hero-arrow { position: absolute; top: 50%; transform: translateY(-50%); width: 44px; height: 44px; border-radius: 50%; border: none; background: rgba(255,255,255,0.15); backdrop-filter: blur(4px); color: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: background .2s; z-index: 5; }
        .hero-arrow:hover { background: rgba(255,255,255,0.3); }
        .hero-prev { left: 20px; }
        .hero-next { right: 20px; }

        .hero-dots { position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%); display: flex; gap: 8px; z-index: 5; }
        .hero-dot { width: 10px; height: 10px; border-radius: 10px; border: none; background: rgba(255,255,255,0.4); cursor: pointer; transition: all .3s; padding: 0; }
        .hero-dot.active { background: #7cb518; width: 28px; }

        @media (max-width: 768px) {
          .hero-track { height: 240px; }
          .hero-overlay { padding: 24px; }
          .hero-title { font-size: 1.4rem; }
          .hero-arrow { display: none; }
        }
      `}</style>
    </>
  )
}

export default HeroCarousel
