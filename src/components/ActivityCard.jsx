import { Calendar, MapPin } from 'lucide-react'

function ActivityCard({ activity, onClick }) {
  const handleOpen = () => {
    onClick(activity)
  }

  return (
    <article className="activity-card" onClick={handleOpen}>
      <img src={activity.image} alt={activity.title} className="activity-image" />

      <div className="activity-content">
        <h3 className="activity-title">{activity.title}</h3>

        <p className="activity-row">
          <MapPin size={12} color="#7CB518" />
          <span>{activity.location}</span>
        </p>

        <p className="activity-row activity-time-row">
          <Calendar size={12} color="#6b6b6b" />
          <span>{`${activity.date}, ${activity.time}`}</span>
        </p>

        <button
          type="button"
          className="join-button"
          onClick={(event) => {
            event.stopPropagation()
            handleOpen()
          }}
        >
          Join Activity
        </button>
      </div>

      <style>{`
        .activity-card {
          background: #ffffff;
          border: 1px solid #e8e8e8;
          border-radius: 12px;
          overflow: hidden;
          cursor: pointer;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
        }

        .activity-image {
          width: 100%;
          height: 130px;
          object-fit: cover;
          display: block;
        }

        .activity-content {
          padding: 10px;
        }

        .activity-title {
          margin: 0 0 6px;
          font-size: 0.88rem;
          font-weight: 600;
          color: #1a1a1a;
        }

        .activity-row {
          margin: 0;
          font-size: 0.75rem;
          color: #6b6b6b;
          display: flex;
          align-items: center;
          gap: 4px;
          line-height: 1.35;
        }

        .activity-time-row {
          margin-bottom: 8px;
        }

        .join-button {
          width: 100%;
          border: none;
          border-radius: 20px;
          padding: 7px;
          font-size: 0.8rem;
          font-weight: 500;
          color: #ffffff;
          background: #7cb518;
          cursor: pointer;
        }
      `}</style>
    </article>
  )
}

export default ActivityCard
