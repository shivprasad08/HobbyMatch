import { AtSign, MessageCircle, Image, Play, Mail, Phone, MapPin } from 'lucide-react'

function Footer() {
  return (
    <>
      <footer className="ft">
        <div className="ft-top">
          <div className="ft-container">
            <div className="ft-grid">
              <div className="ft-col">
                <div className="ft-brand">
                  <span className="ft-brand-icon">H</span>
                  <span className="ft-brand-name">HobbyMatch</span>
                </div>
                <p className="ft-desc">Discover activities, join events, and connect with people who share your hobbies and interests.</p>
                <div className="ft-socials">
                  <a href="#" className="ft-social" aria-label="Facebook"><AtSign size={16} /></a>
                  <a href="#" className="ft-social" aria-label="Twitter"><MessageCircle size={16} /></a>
                  <a href="#" className="ft-social" aria-label="Instagram"><Image size={16} /></a>
                  <a href="#" className="ft-social" aria-label="Youtube"><Play size={16} /></a>
                </div>
              </div>

              <div className="ft-col">
                <h4 className="ft-heading">Explore</h4>
                <a href="#" className="ft-link">Sports Activities</a>
                <a href="#" className="ft-link">Workshops</a>
                <a href="#" className="ft-link">Meetups</a>
                <a href="#" className="ft-link">Outdoor Adventures</a>
                <a href="#" className="ft-link">Art & Culture</a>
              </div>

              <div className="ft-col">
                <h4 className="ft-heading">Help</h4>
                <a href="#" className="ft-link">About Us</a>
                <a href="#" className="ft-link">Contact Us</a>
                <a href="#" className="ft-link">FAQs</a>
                <a href="#" className="ft-link">Terms & Conditions</a>
                <a href="#" className="ft-link">Privacy Policy</a>
              </div>

              <div className="ft-col">
                <h4 className="ft-heading">Contact</h4>
                <p className="ft-contact"><Mail size={14} /><span>hello@hobbymatch.in</span></p>
                <p className="ft-contact"><Phone size={14} /><span>+91 98765 43210</span></p>
                <p className="ft-contact"><MapPin size={14} /><span>Pune, Maharashtra, India</span></p>
              </div>
            </div>
          </div>
        </div>

        <div className="ft-bottom">
          <div className="ft-container">
            <p className="ft-copy">&copy; 2026 HobbyMatch. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style>{`
        .ft { width: 100%; }
        .ft-container { width: min(100%, 1240px); margin: 0 auto; padding: 0 24px; box-sizing: border-box; }
        .ft-top { background: #1e1e2d; padding: 48px 0 40px; }
        .ft-grid { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr; gap: 40px; }
        .ft-col { display: flex; flex-direction: column; }
        .ft-brand { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
        .ft-brand-icon { width: 28px; height: 28px; background: linear-gradient(135deg, #7cb518, #5a9a0a); color: #fff; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 0.85rem; font-weight: 800; }
        .ft-brand-name { font-size: 1.1rem; font-weight: 700; color: #fff; }
        .ft-desc { font-size: 0.82rem; color: rgba(255,255,255,0.5); line-height: 1.6; margin-bottom: 20px; }
        .ft-socials { display: flex; gap: 10px; }
        .ft-social { width: 36px; height: 36px; border-radius: 50%; background: rgba(255,255,255,0.08); color: rgba(255,255,255,0.6); display: flex; align-items: center; justify-content: center; transition: background .2s, color .2s; }
        .ft-social:hover { background: #7cb518; color: #fff; }
        .ft-heading { margin: 0 0 16px; font-size: 0.9rem; font-weight: 700; color: #fff; text-transform: uppercase; letter-spacing: .06em; }
        .ft-link { font-size: 0.82rem; color: rgba(255,255,255,0.5); margin-bottom: 10px; transition: color .2s; display: block; }
        .ft-link:hover { color: #7cb518; }
        .ft-contact { margin: 0 0 10px; font-size: 0.82rem; color: rgba(255,255,255,0.5); display: flex; align-items: center; gap: 8px; }
        .ft-bottom { background: #16161f; padding: 16px 0; }
        .ft-copy { font-size: 0.78rem; color: rgba(255,255,255,0.35); text-align: center; margin: 0; }
        @media (max-width: 768px) {
          .ft-grid { grid-template-columns: 1fr 1fr; gap: 32px; }
        }
        @media (max-width: 480px) {
          .ft-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  )
}

export default Footer
