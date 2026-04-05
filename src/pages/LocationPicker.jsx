import { useState } from 'react'
import { ArrowLeft, MapPin, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext.jsx'

const popularCities = [
  { name: 'Mumbai', file: 'mumbai' },
  { name: 'Delhi NCR', file: 'delhi-ncr' },
  { name: 'Bengaluru', file: 'bengaluru' },
  { name: 'Hyderabad', file: 'hyderabad' },
  { name: 'Chandigarh', file: 'chandigarh' },
  { name: 'Ahmedabad', file: 'ahmedabad' },
  { name: 'Pune', file: 'pune' },
  { name: 'Chennai', file: 'chennai' },
  { name: 'Kolkata', file: 'kolkata' },
  { name: 'Kochi', file: 'kochi' },
]

const otherCities = [
  'Aalo', 'Abohar', 'Abu Road', 'Abu Road', 'Abu Road',
  'Achalpur', 'Adilabad', 'Adoni', 'Agartala',
  'Agra', 'Ahmedabad', 'Ahmednagar', 'Aizawl', 'Ajmer',
  'Akola', 'Alappuzha', 'Aligarh', 'Allahabad',
  'Alwar', 'Ambala', 'Amravati', 'Amritsar', 'Anand',
  'Anantapur', 'Aurangabad', 'Bangalore', 'Bareilly',
  'Belgaum', 'Bhavnagar', 'Bhilai', 'Bhopal',
  'Bhubaneswar', 'Bikaner', 'Bilaspur', 'Chandigarh',
  'Chennai', 'Coimbatore', 'Cuttack', 'Davangere',
  'Dehradun', 'Delhi', 'Dhanbad', 'Durg', 'Erode',
  'Faridabad', 'Gandhinagar', 'Ghaziabad', 'Gorakhpur',
  'Gulbarga', 'Guntur', 'Gurgaon', 'Guwahati',
  'Gwalior', 'Hubli', 'Hyderabad', 'Indore',
  'Jabalpur', 'Jaipur', 'Jalandhar', 'Jammu',
  'Jamnagar', 'Jamshedpur', 'Jodhpur', 'Kakinada',
  'Kanpur', 'Kochi', 'Kolhapur', 'Kolkata',
  'Kota', 'Kozhikode', 'Ludhiana', 'Madurai',
  'Mangalore', 'Meerut', 'Mumbai', 'Mysore',
  'Nagpur', 'Nashik', 'Navi Mumbai', 'Noida',
  'Patna', 'Pune', 'Raipur', 'Rajkot',
  'Ranchi', 'Salem', 'Siliguri', 'Solapur',
  'Srinagar', 'Surat', 'Thane', 'Tiruchirappalli',
  'Tiruppur', 'Udaipur', 'Vadodara', 'Varanasi',
  'Vijayawada', 'Visakhapatnam', 'Warangal',
]

function LocationPicker() {
  const navigate = useNavigate()
  const { selectedCity, setSelectedCity } = useAppContext()

  const [searchTerm, setSearchTerm] = useState('')
  const [failedImages, setFailedImages] = useState({})

  const normalizedQuery = searchTerm.trim().toLowerCase()

  const filteredPopular = normalizedQuery
    ? popularCities.filter((city) => city.name.toLowerCase().includes(normalizedQuery))
    : popularCities

  const filteredOther = normalizedQuery
    ? otherCities.filter((cityName) => cityName.toLowerCase().includes(normalizedQuery))
    : otherCities

  const handleCityPick = (cityName) => {
    setSelectedCity(cityName)
    navigate('/home')
  }

  const handleImageError = (file) => {
    setFailedImages((prev) => ({ ...prev, [file]: true }))
  }

  return (
    <>
      <main className="location-shell">
        <section className="location-card" aria-label="Pick your region card">
          <div className="location-content-inner">
            <section className="search-section">
              <div className="top-row">
                <button className="icon-button" type="button" onClick={() => navigate('/home')}>
                  <ArrowLeft size={20} color="#1a1a1a" />
                </button>
                <h1 className="title">Pick Your Region</h1>
              </div>

              <div className="search-wrap">
                <Search size={16} color="#9a9a9a" className="search-icon" />
                <input
                  className="search-input"
                  type="text"
                  placeholder="Search for your city"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
              </div>

              <button
                className="auto-detect"
                type="button"
                onClick={() => {
                  setSelectedCity('Current Location')
                  navigate('/home')
                }}
              >
                <MapPin size={16} color="#7CB518" />
                <span>Auto Detect My Location</span>
              </button>
            </section>

            <section className="cities-section">
              {filteredPopular.length > 0 && (
                <>
                  <h2 className="section-label">POPULAR CITIES</h2>

                  <div className="popular-grid">
                    {filteredPopular.map((city) => {
                      const isSelected = selectedCity === city.name
                      const hasImageFailed = Boolean(failedImages[city.file])

                      return (
                        <button
                          key={city.name}
                          type="button"
                          className="popular-item"
                          onClick={() => handleCityPick(city.name)}
                        >
                          {hasImageFailed ? (
                            <div className="fallback-image" aria-hidden="true" />
                          ) : (
                            <img
                              src={`/cities/${city.file}.png`}
                              alt={city.name}
                              className="city-image"
                              onError={() => handleImageError(city.file)}
                            />
                          )}
                          <span className={`city-name${isSelected ? ' city-name-selected' : ''}`}>
                            {city.name}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </>
              )}

              {filteredOther.length > 0 && (
                <>
                  <h2 className="section-label other-label">OTHER CITIES</h2>

                  <div className="other-grid">
                    {filteredOther.map((cityName, index) => (
                      <button
                        key={`${cityName}-${index}`}
                        type="button"
                        className="other-city-item"
                        onClick={() => handleCityPick(cityName)}
                      >
                        {cityName}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </section>
          </div>
        </section>
      </main>

      <style>{`
        .location-shell {
          width: 100vw;
          height: 100vh;
          margin: 0;
          padding: 0;
          overflow: hidden;
          background: #2b2b2b;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .location-card {
          width: 100vw;
          max-width: none;
          height: 100vh;
          border-radius: 0;
          background: #ffffff;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .location-content-inner {
          width: min(100%, 1100px);
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .search-section {
          margin: 16px 0;
          border: 2px solid #4a90d9;
          border-radius: 12px;
          padding: 16px 24px;
          flex-shrink: 0;
        }

        .top-row {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 16px;
        }

        .icon-button {
          border: none;
          background: transparent;
          padding: 0;
          margin: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .title {
          margin: 0;
          font-size: 1.2rem;
          font-weight: 600;
          color: #1a1a1a;
        }

        .search-wrap {
          position: relative;
          margin-bottom: 12px;
        }

        .search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
        }

        .search-input {
          width: 100%;
          border: 1.5px solid #d0d0d0;
          border-radius: 8px;
          padding: 10px 12px 10px 36px;
          font-size: 0.9rem;
          color: #1a1a1a;
          box-sizing: border-box;
        }

        .search-input:focus {
          outline: none;
          border-color: #7cb518;
        }

        .auto-detect {
          border: none;
          background: transparent;
          color: #7cb518;
          font-size: 0.9rem;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 0;
          cursor: pointer;
        }

        .cities-section {
          flex: 1;
          overflow-y: auto;
          padding: 16px 0;
        }

        .section-label {
          margin: 0 0 16px;
          text-align: center;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          color: #9a9a9a;
        }

        .other-label {
          margin-top: 24px;
        }

        .popular-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 16px 10px;
        }

        .popular-item {
          border: none;
          background: transparent;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          min-width: 64px;
          padding: 0;
        }

        .city-image,
        .fallback-image {
          width: 60px;
          height: 60px;
          border-radius: 8px;
          object-fit: contain;
          display: block;
        }

        .fallback-image {
          background: #f0f0f0;
        }

        .city-name {
          margin-top: 6px;
          font-size: 0.78rem;
          color: #1a1a1a;
          text-align: center;
          line-height: 1.25;
        }

        .city-name-selected {
          color: #7cb518;
          font-weight: 600;
        }

        .other-grid {
          display: grid;
          grid-template-columns: repeat(9, 1fr);
          gap: 6px 0;
        }

        .other-city-item {
          border: none;
          background: transparent;
          text-align: left;
          font-size: 0.78rem;
          color: #1a1a1a;
          cursor: pointer;
          padding: 2px 4px;
          line-height: 1.3;
          transition: color 0.2s ease;
        }

        .other-city-item:hover {
          color: #7cb518;
        }

        @media (max-width: 1024px) and (min-width: 640px) {
          .other-grid {
            grid-template-columns: repeat(5, 1fr);
          }
        }

        @media (max-width: 639px) {
          .location-content-inner {
            width: 100%;
          }

          .search-section {
            margin: 12px;
            padding: 14px 14px;
          }

          .cities-section {
            padding: 12px 16px 16px;
          }

          .popular-grid {
            display: flex;
            overflow-x: auto;
            gap: 16px;
            padding-bottom: 4px;
          }

          .other-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </>
  )
}

export default LocationPicker
