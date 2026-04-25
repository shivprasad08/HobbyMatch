import { useRef, useState } from 'react'
import { Calendar, ChevronDown, Clock, Image as ImageIcon, MapPin } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import Navbar from '../components/Navbar.jsx'
import { useAppContext } from '../context/AppContext.jsx'
import api from '../utils/api.js'

const defaultPreview = 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400'

function CreateActivity() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  const { setHostedActivities } = useAppContext()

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
  const [loading, setLoading] = useState(false)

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

  const publishActivity = async () => {
    const required = [formData.title, formData.date, formData.time, formData.location, formData.category]
    const isValid = required.every((item) => String(item).trim().length > 0)

    if (!isValid) {
      window.alert('Please fill all required fields')
      return
    }

    try {
      setLoading(true)
      const payload = {
        title: formData.title,
        category: formData.category,
        location: formData.location,
        date: formData.date,
        time: formData.time,
        image: formData.imagePreview === defaultPreview ? '' : formData.imagePreview,
        description: formData.description,
        capacity: Number(formData.capacity) || 0,
      }

      const { data } = await api.post('/activities', payload)
      setHostedActivities((prev) => [...prev, data])
      navigate('/home')
    } catch (error) {
      console.error('Failed to publish activity:', error)
      alert(error.response?.data?.message || 'Failed to publish activity')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <main className="bms-create-page">
        <Navbar />

        <div className="bms-create-content">
          <div className="bms-container">
            <div className="bms-form-card">
              <h1 className="bms-form-title">Create an Activity</h1>

              <div className="bms-form-grid-top">
                <div
                  className="bms-upload-box"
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
                    <img src={formData.imagePreview} alt="Preview" className="bms-upload-img" />
                  ) : (
                    <div className="bms-upload-placeholder">
                      <ImageIcon size={32} color="#aaa" />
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

                <div className="bms-field-group">
                  <label className="bms-label">Description</label>
                  <textarea
                    className="bms-input bms-textarea"
                    value={formData.description}
                    onChange={(event) => updateField('description', event.target.value)}
                  />
                </div>
              </div>

              <div className="bms-form-grid-fields">
                <div className="bms-field-group">
                  <label className="bms-label">Activity Title</label>
                  <input
                    className="bms-input"
                    type="text"
                    placeholder="Enter activity title"
                    value={formData.title}
                    onChange={(event) => updateField('title', event.target.value)}
                  />
                </div>

                <div className="bms-field-group">
                  <label className="bms-label">Category</label>
                  <div className="bms-input-icon-wrap">
                    <select
                      className="bms-input bms-select"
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
                    <ChevronDown size={14} color="#777" className="bms-icon-right" />
                  </div>
                </div>

                <div className="bms-field-group">
                  <label className="bms-label">Date</label>
                  <div className="bms-input-icon-wrap">
                    <Calendar size={14} color="#7CB518" className="bms-icon-left" />
                    <input
                      className="bms-input bms-input-padded"
                      type="date"
                      value={formData.date}
                      onChange={(event) => updateField('date', event.target.value)}
                    />
                  </div>
                </div>

                <div className="bms-field-group">
                  <label className="bms-label">Location</label>
                  <div className="bms-input-icon-wrap">
                    <MapPin size={14} color="#7CB518" className="bms-icon-left" />
                    <input
                      className="bms-input bms-input-padded"
                      type="text"
                      value={formData.location}
                      onChange={(event) => updateField('location', event.target.value)}
                    />
                  </div>
                </div>

                <div className="bms-field-group">
                  <label className="bms-label">Time</label>
                  <div className="bms-input-icon-wrap">
                    <Clock size={14} color="#7CB518" className="bms-icon-left" />
                    <input
                      className="bms-input bms-input-padded"
                      type="time"
                      value={formData.time}
                      onChange={(event) => updateField('time', event.target.value)}
                    />
                  </div>
                </div>

                <div className="bms-field-group">
                  <label className="bms-label">Capacity</label>
                  <input
                    className="bms-input"
                    type="number"
                    placeholder="Max participants"
                    value={formData.capacity}
                    onChange={(event) => updateField('capacity', event.target.value)}
                  />
                </div>
              </div>

              <div className="bms-form-actions">
                <button className="bms-publish-btn" type="button" onClick={publishActivity} disabled={loading}>
                  {loading ? 'Publishing...' : 'Publish Activity'}
                </button>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </main>

      <style>{`
        .bms-create-page {
          width: 100vw;
          min-height: 100vh;
          margin: 0;
          padding: 0;
          background: #f5f5f5;
          display: flex;
          flex-direction: column;
        }

        .bms-create-content {
          flex: 1;
          padding: 40px 0;
        }

        .bms-container {
          width: min(100%, 1240px);
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        .bms-form-card {
          background: #ffffff;
          border-radius: 12px;
          padding: 32px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          max-width: 800px;
          margin: 0 auto;
        }

        .bms-form-title {
          margin: 0 0 24px;
          font-size: 1.6rem;
          font-weight: 700;
          color: #1a1a1a;
          text-align: center;
        }

        .bms-form-grid-top {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          margin-bottom: 24px;
        }

        .bms-upload-box {
          width: 100%;
          aspect-ratio: 4 / 3;
          border-radius: 8px;
          overflow: hidden;
          cursor: pointer;
          background: #fafafa;
          border: 2px dashed #d0d0d0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: border-color 0.2s;
        }

        .bms-upload-box:hover {
          border-color: #7cb518;
        }

        .bms-upload-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .bms-upload-placeholder {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          color: #888;
          font-size: 0.9rem;
        }

        .bms-field-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .bms-label {
          font-size: 0.85rem;
          font-weight: 600;
          color: #444;
        }

        .bms-input {
          width: 100%;
          border: 1px solid #d0d0d0;
          border-radius: 6px;
          padding: 10px 12px;
          font-size: 0.9rem;
          color: #1a1a1a;
          background: #ffffff;
          box-sizing: border-box;
          transition: border-color 0.2s;
        }

        .bms-input:focus {
          outline: none;
          border-color: #7cb518;
        }

        .bms-textarea {
          height: 100%;
          min-height: 120px;
          resize: vertical;
        }

        .bms-form-grid-fields {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .bms-input-icon-wrap {
          position: relative;
        }

        .bms-icon-left {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
        }

        .bms-icon-right {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
        }

        .bms-input-padded {
          padding-left: 36px;
        }

        .bms-select {
          appearance: none;
          padding-right: 36px;
        }

        .bms-form-actions {
          margin-top: 32px;
          display: flex;
          justify-content: center;
        }

        .bms-publish-btn {
          width: 100%;
          max-width: 300px;
          border: none;
          background: #7cb518;
          color: #ffffff;
          border-radius: 6px;
          padding: 14px;
          font-size: 1.05rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }

        .bms-publish-btn:disabled {
          background: #ccc;
          cursor: not-allowed;
        }

        .bms-publish-btn:hover:not(:disabled) {
          background: #6ba014;
        }

        @media (max-width: 640px) {
          .bms-form-grid-top,
          .bms-form-grid-fields {
            grid-template-columns: 1fr;
          }
          
          .bms-textarea {
            min-height: 100px;
          }
          
          .bms-form-card {
            padding: 24px 16px;
          }
        }
      `}</style>
    </>
  )
}

export default CreateActivity
