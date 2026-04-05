import { useRef, useState } from 'react'
import { ArrowLeft, Calendar, ChevronDown, Clock, Image, MapPin } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import { useAppContext } from '../context/AppContext.jsx'

const defaultPreview = 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400'

function CreateActivity() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  const { currentUser, setHostedActivities } = useAppContext()

  const [formData, setFormData] = useState({
    image: null,
    imagePreview: defaultPreview,
    description: 'Bike Ride',
    title: 'Bike Ride',
    category: 'Riding',
    date: '2026-03-22',
    location: 'Chinchwad, Pune',
    time: '06:00',
    capacity: '15',
  })

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]

    if (!file) {
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      updateField('image', file)
      updateField('imagePreview', typeof reader.result === 'string' ? reader.result : defaultPreview)
    }
    reader.readAsDataURL(file)
  }

  const publishActivity = () => {
    const required = [formData.title, formData.date, formData.time, formData.location, formData.category]
    const isValid = required.every((item) => String(item).trim().length > 0)

    if (!isValid) {
      window.alert('Please fill all required fields')
      return
    }

    const newActivity = {
      id: Date.now(),
      title: formData.title,
      category: formData.category,
      location: formData.location,
      date: formData.date,
      time: formData.time,
      image: formData.imagePreview || defaultPreview,
      description: formData.description,
      host: currentUser?.name || 'You',
      peopleJoined: 0,
    }

    setHostedActivities((prev) => [...prev, newActivity])
    navigate('/home')
  }

  return (
    <>
      <main className="create-shell">
        <section className="create-card" aria-label="Create activity card">
          <header className="create-topbar">
            <button
              className="create-back"
              type="button"
              aria-label="Go back"
              onClick={() => navigate('/home')}
            >
              <ArrowLeft size={20} color="#1a1a1a" />
            </button>
            <h1 className="create-title">Create Activity</h1>
          </header>

          <div className="create-scroll-area">
            <div className="create-content">
              <section className="top-grid">
                <div
                  className="upload-box"
                  role="button"
                  tabIndex={0}
                  onClick={() => fileInputRef.current?.click()}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      fileInputRef.current?.click()
                    }
                  }}
                >
                  {formData.imagePreview ? (
                    <img src={formData.imagePreview} alt="Activity preview" className="upload-image" />
                  ) : (
                    <div className="upload-placeholder">
                      <Image size={32} color="#aaa" />
                      <span>Upload Image</span>
                    </div>
                  )}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handleFileChange}
                  />
                </div>

                <div>
                  <label className="field-label">Description</label>
                  <textarea
                    className="field-input description-input"
                    value={formData.description}
                    onChange={(event) => updateField('description', event.target.value)}
                  />
                </div>
              </section>

              <section className="fields-grid">
                <div>
                  <label className="field-label">Activity Title</label>
                  <input
                    className="field-input"
                    type="text"
                    placeholder="Enter activity title"
                    value={formData.title}
                    onChange={(event) => updateField('title', event.target.value)}
                  />
                </div>

                <div>
                  <label className="field-label">Category</label>
                  <div className="select-wrap">
                    <select
                      className="field-input select-input"
                      value={formData.category}
                      onChange={(event) => updateField('category', event.target.value)}
                    >
                      <option value="Riding">Riding</option>
                      <option value="Sports">Sports</option>
                      <option value="Art">Art</option>
                      <option value="Music">Music</option>
                      <option value="Food">Food</option>
                      <option value="Travel">Travel</option>
                      <option value="Technology">Technology</option>
                      <option value="Education">Education</option>
                      <option value="Other">Other</option>
                    </select>
                    <ChevronDown size={14} color="#777" className="select-icon" />
                  </div>
                </div>

                <div>
                  <label className="field-label">Date</label>
                  <div className="icon-input-wrap">
                    <Calendar size={14} color="#7CB518" className="left-icon" />
                    <input
                      className="field-input icon-padded"
                      type="date"
                      value={formData.date}
                      onChange={(event) => updateField('date', event.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="field-label">Location</label>
                  <div className="icon-input-wrap">
                    <MapPin size={14} color="#7CB518" className="left-icon" />
                    <input
                      className="field-input icon-padded"
                      type="text"
                      value={formData.location}
                      onChange={(event) => updateField('location', event.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="field-label">Time</label>
                  <div className="icon-input-wrap">
                    <Clock size={14} color="#7CB518" className="left-icon" />
                    <input
                      className="field-input icon-padded"
                      type="time"
                      value={formData.time}
                      onChange={(event) => updateField('time', event.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="field-label">Capacity</label>
                  <input
                    className="field-input"
                    type="number"
                    placeholder="Max participants"
                    value={formData.capacity}
                    onChange={(event) => updateField('capacity', event.target.value)}
                  />
                </div>
              </section>

              <button className="publish-button" type="button" onClick={publishActivity}>
                Publish Activity
              </button>
            </div>
          </div>

          <Footer />
        </section>
      </main>

      <style>{`
        .create-shell {
          width: 100vw;
          height: 100vh;
          margin: 0;
          padding: 0;
          background: #2b2b2b;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .create-card {
          width: 100vw;
          max-width: none;
          height: 100vh;
          border-radius: 0;
          background: #fff;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .create-topbar {
          flex-shrink: 0;
          background: #fff;
          border-bottom: 1px solid #f0f0f0;
          padding: 14px 24px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .create-back {
          border: none;
          background: transparent;
          padding: 0;
          margin: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .create-title {
          margin: 0;
          font-size: 1.1rem;
          font-weight: 600;
          color: #1a1a1a;
        }

        .create-scroll-area {
          flex: 1;
          overflow-y: auto;
          padding: 24px;
        }

        .create-content {
          width: min(100%, 1100px);
          margin: 0 auto;
        }

        .top-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          align-items: start;
        }

        .upload-box {
          width: 100%;
          aspect-ratio: 4 / 3;
          border-radius: 10px;
          overflow: hidden;
          cursor: pointer;
          position: relative;
          background: #f5f5f5;
          border: 2px dashed #d0d0d0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .upload-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .upload-placeholder {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          color: #aaa;
          font-size: 0.8rem;
        }

        .field-label {
          display: inline-block;
          margin-bottom: 6px;
          font-size: 0.82rem;
          font-weight: 500;
          color: #555;
        }

        .field-input {
          width: 100%;
          border: 1.5px solid #d0d0d0;
          border-radius: 8px;
          padding: 10px 12px;
          font-size: 0.88rem;
          color: #1a1a1a;
          background: #fff;
          box-sizing: border-box;
        }

        .field-input:focus {
          outline: none;
          border-color: #7cb518;
        }

        .description-input {
          height: 130px;
          resize: none;
        }

        .fields-grid {
          margin-top: 4px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .select-wrap {
          position: relative;
        }

        .select-input {
          appearance: none;
          padding-right: 36px;
        }

        .select-icon {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
        }

        .icon-input-wrap {
          position: relative;
        }

        .left-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
        }

        .icon-padded {
          padding-left: 36px;
        }

        .publish-button {
          display: block;
          margin: 24px auto 0;
          width: 280px;
          border: none;
          border-radius: 25px;
          padding: 13px;
          font-size: 1rem;
          font-weight: 500;
          color: #fff;
          background: #7cb518;
          cursor: pointer;
        }

        @media (max-width: 639px) {
          .create-scroll-area {
            padding: 16px;
          }

          .top-grid,
          .fields-grid {
            grid-template-columns: 1fr;
          }

          .publish-button {
            width: 100%;
          }
        }
      `}</style>
    </>
  )
}

export default CreateActivity
