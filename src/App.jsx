import { Routes, Route } from 'react-router-dom'
import Splash from './pages/Splash.jsx'
import Login from './pages/Login.jsx'
import ProfileSetup from './pages/ProfileSetup.jsx'
import LocationPicker from './pages/LocationPicker.jsx'
import Home from './pages/Home.jsx'
import ActivitiesList from './pages/ActivitiesList.jsx'
import ActivityDetail from './pages/ActivityDetail.jsx'
import CreateActivity from './pages/CreateActivity.jsx'
import Summary from './pages/Summary.jsx'
import Profile from './pages/Profile.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Splash />} />
      <Route path="/login" element={<Login />} />
      <Route path="/profile-setup" element={<ProfileSetup />} />
      <Route path="/location-picker" element={<LocationPicker />} />
      <Route path="/home" element={<Home />} />
      <Route path="/activities" element={<ActivitiesList />} />
      <Route path="/activity/:id" element={<ActivityDetail />} />
      <Route path="/create-activity" element={<CreateActivity />} />
      <Route path="/summary" element={<Summary />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="*" element={<Home />} />
    </Routes>
  )
}

export default App
