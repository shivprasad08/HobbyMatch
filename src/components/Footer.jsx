import { AtSign, Briefcase, Image } from 'lucide-react'

function Footer() {
  return (
    <footer className="hm-footer">
      <p className="hm-footer-title">HobbyMatch</p>

      <div className="hm-social-row">
        <button className="hm-social-btn" type="button" aria-label="Twitter">
          <AtSign size={16} color="#555" />
        </button>
        <button className="hm-social-btn" type="button" aria-label="Instagram">
          <Image size={16} color="#555" />
        </button>
        <button className="hm-social-btn" type="button" aria-label="LinkedIn">
          <Briefcase size={16} color="#555" />
        </button>
      </div>

      <style>{`
        .hm-footer {
          border-top: 1px solid #e8e8e8;
          padding: 16px;
          text-align: center;
          background: #ffffff;
        }

        .hm-footer-title {
          margin: 0;
          font-size: 0.9rem;
          font-weight: 600;
          color: #1a1a1a;
        }

        .hm-social-row {
          margin-top: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
        }

        .hm-social-btn {
          width: 36px;
          height: 36px;
          border: 1.5px solid #d0d0d0;
          border-radius: 50%;
          background: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          cursor: pointer;
        }
      `}</style>
    </footer>
  )
}

export default Footer
