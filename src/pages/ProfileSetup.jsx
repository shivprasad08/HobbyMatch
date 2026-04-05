import { useState } from 'react'
import { ArrowLeft, Camera } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import BlobDecoration from '../components/BlobDecoration.jsx'
import { useAppContext } from '../context/AppContext.jsx'

function ProfileSetup() {
  const navigate = useNavigate()
  const { currentUser, setCurrentUser } = useAppContext()

  const [email, setEmail] = useState('')
  const [firstName, setFirstName] = useState('ABC')
  const [lastName, setLastName] = useState('XYZ')
  const [birthday, setBirthday] = useState('')

  const handleSaveChanges = () => {
    const fullName = `${firstName} ${lastName}`.trim()

    setCurrentUser({
      ...currentUser,
      name: fullName,
      photo: currentUser.photo || 'https://i.pravatar.cc/100',
      city: currentUser.city || 'Pune',
      email,
      firstName,
      lastName,
      birthday,
    })

    navigate('/login')
  }

  return (
    <>
      <main className="profile-shell">
        <section className="profile-card" aria-label="Profile setup card">
          <BlobDecoration position="top-right" color="#7CB518" />
          <BlobDecoration position="bottom-left" color="#7CB518" />

          <div className="profile-layer">
            <header className="top-bar">
              <button
                className="back-button"
                type="button"
                aria-label="Go back"
                onClick={() => navigate('/home')}
              >
                <ArrowLeft size={20} color="#1a1a1a" />
              </button>
              <h1 className="top-title">Profile Setup</h1>
            </header>

            <div className="scroll-area">
              <div className="content-wrap">
                <section className="photo-section">
                  <div className="photo-wrap">
                    <img src="https://i.pravatar.cc/100" alt="Profile" className="profile-photo" />
                    <button className="camera-button" type="button" aria-label="Add photo">
                      <Camera size={14} color="#555" />
                    </button>
                  </div>
                  <p className="add-photo-text">Add Photo</p>
                </section>

                <section className="section-block">
                  <div className="label-row">
                    <label className="field-label">Mobile Number</label>
                    <button className="edit-link" type="button">
                      Edit Number
                    </button>
                  </div>
                  <input className="text-input readonly-input" value="+91 - 1234567890" readOnly />
                </section>

                <section className="section-block section-gap-lg">
                  <div className="label-row">
                    <label className="field-label">Email Address</label>
                    <button className="edit-link" type="button">
                      Edit Email
                    </button>
                  </div>
                  <input
                    className="text-input"
                    placeholder="example@gmail.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </section>

                <section>
                  <h2 className="section-title">Personal Details</h2>

                  <div className="field-stack">
                    <div>
                      <label className="field-label">First Name *</label>
                      <input
                        className="text-input"
                        value={firstName}
                        onChange={(event) => setFirstName(event.target.value)}
                      />
                    </div>

                    <div>
                      <label className="field-label">Last Name *</label>
                      <input
                        className="text-input"
                        value={lastName}
                        onChange={(event) => setLastName(event.target.value)}
                      />
                    </div>

                    <div>
                      <label className="field-label">Birthday *</label>
                      <input
                        className="text-input"
                        type="date"
                        placeholder="DD/MM/YYYY"
                        value={birthday}
                        onChange={(event) => setBirthday(event.target.value)}
                      />
                    </div>
                  </div>
                </section>

                <button className="save-button" type="button" onClick={handleSaveChanges}>
                  Save Changes
                </button>
              </div>
            </div>
          </div>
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
          justify-content: center;
          align-items: center;
        }

        .profile-card {
          width: 100vw;
          max-width: none;
          height: 100vh;
          border-radius: 0;
          background: #fff;
          position: relative;
          overflow: hidden;
        }

        .profile-layer {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .top-bar {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 20px 24px;
          flex-shrink: 0;
        }

        .back-button {
          border: none;
          background: transparent;
          padding: 0;
          margin: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .top-title {
          margin: 0;
          font-size: 1.2rem;
          font-weight: 600;
          color: #1a1a1a;
        }

        .scroll-area {
          overflow-y: auto;
          padding: 0 24px 24px;
          flex: 1;
        }

        .content-wrap {
          max-width: 400px;
          margin: 0 auto;
        }

        .photo-section {
          text-align: center;
          margin-bottom: 20px;
        }

        .photo-wrap {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          margin: 0 auto;
          position: relative;
        }

        .profile-photo {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          display: block;
        }

        .camera-button {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: none;
          background: #fff;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          position: absolute;
          right: 0;
          bottom: 0;
          cursor: pointer;
        }

        .add-photo-text {
          margin: 8px 0 0;
          font-size: 0.8rem;
          color: #6b6b6b;
        }

        .section-block {
          margin-bottom: 14px;
        }

        .section-gap-lg {
          margin-bottom: 20px;
        }

        .label-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .field-label {
          display: inline-block;
          font-size: 0.8rem;
          color: #555;
          font-weight: 500;
          margin-bottom: 8px;
        }

        .label-row .field-label {
          margin-bottom: 0;
        }

        .edit-link {
          border: none;
          background: transparent;
          font-size: 0.8rem;
          color: #7cb518;
          padding: 0;
          cursor: pointer;
        }

        .text-input {
          width: 100%;
          border: 1.5px solid #d0d0d0;
          border-radius: 8px;
          padding: 10px 12px;
          font-size: 0.9rem;
          color: #1a1a1a;
          background: #fff;
          box-sizing: border-box;
        }

        .readonly-input {
          background: #f7f7f7;
        }

        .text-input:focus {
          outline: none;
          border-color: #7cb518;
        }

        .section-title {
          margin: 0 0 14px;
          font-size: 1rem;
          font-weight: 600;
          color: #1a1a1a;
        }

        .field-stack {
          display: grid;
          gap: 14px;
        }

        .save-button {
          width: 100%;
          margin-top: 24px;
          border: none;
          border-radius: 25px;
          padding: 13px;
          font-size: 1rem;
          font-weight: 500;
          background: #7cb518;
          color: #fff;
          cursor: pointer;
        }

        @media (max-width: 639px) {
          .scroll-area {
            padding: 0 16px 16px;
          }

          .content-wrap {
            max-width: 100%;
          }
        }
      `}</style>
    </>
  )
}

export default ProfileSetup
