import { MapPin, Calendar, Star } from 'lucide-react'

function ActivityCard({ activity, onClick }) {
  const displayDate = activity.date?.split(',')[0] || activity.date

  return (
    <>
      <article className="ac-card" onClick={() => onClick(activity)}>
        <div className="ac-img-wrap">
          <img src={activity.image} alt={activity.title} className="ac-img" loading="lazy" />
          <div className="ac-badge">
            <Star size={10} fill="#fff" color="#fff" />
            <span>4.5</span>
          </div>
          <div className="ac-category-tag">{activity.category}</div>
        </div>

        <div className="ac-body">
          <h3 className="ac-title">{activity.title}</h3>
          <p className="ac-meta"><MapPin size={12} /><span>{activity.location}</span></p>
          <p className="ac-meta ac-date"><Calendar size={12} /><span>{displayDate} | {activity.time}</span></p>
        </div>
      </article>

      <style>{`
        .ac-card { width: 228px; min-width: 228px; cursor: pointer; border-radius: 10px; background: var(--bg-card); overflow: hidden; transition: transform .25s ease, box-shadow .25s ease; box-shadow: var(--shadow-card); }
        .ac-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-hover); }

        .ac-img-wrap { position: relative; width: 100%; aspect-ratio: 3/4; overflow: hidden; background: #e8e8e8; }
        .ac-img { width: 100%; height: 100%; object-fit: cover; transition: transform .4s ease; }
        .ac-card:hover .ac-img { transform: scale(1.06); }

        .ac-badge { position: absolute; top: 10px; right: 10px; background: rgba(0,0,0,0.6); backdrop-filter: blur(4px); color: #fff; padding: 3px 8px; border-radius: 4px; font-size: 0.72rem; font-weight: 600; display: flex; align-items: center; gap: 3px; }

        .ac-category-tag { position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(transparent, rgba(0,0,0,0.6)); padding: 20px 12px 8px; font-size: 0.72rem; font-weight: 600; color: rgba(255,255,255,0.9); text-transform: uppercase; letter-spacing: .06em; }

        .ac-body { padding: 12px 12px 16px; }
        .ac-title { margin: 0 0 8px; font-size: 0.95rem; font-weight: 700; color: var(--text-primary); line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .ac-meta { margin: 0 0 4px; font-size: 0.78rem; color: var(--text-secondary); display: flex; align-items: center; gap: 5px; }
        .ac-date { color: var(--text-muted); }

        @media (max-width: 768px) {
          .ac-card { width: 170px; min-width: 170px; }
          .ac-title { font-size: 0.88rem; }
        }
      `}</style>
    </>
  )
}

export default ActivityCard
