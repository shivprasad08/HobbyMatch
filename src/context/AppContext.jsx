import { createContext, useContext, useMemo, useState } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentUser, setCurrentUser] = useState({
    name: '',
    photo: '',
    city: '',
  })
  const [joinedActivities, setJoinedActivities] = useState([])
  const [currentActivity, setCurrentActivity] = useState(null)
  const [hostedActivities, setHostedActivities] = useState([])
  const [selectedCity, setSelectedCity] = useState('Pune')

  const value = useMemo(
    () => ({
      isLoggedIn,
      setIsLoggedIn,
      currentUser,
      setCurrentUser,
      joinedActivities,
      setJoinedActivities,
      currentActivity,
      setCurrentActivity,
      hostedActivities,
      setHostedActivities,
      selectedCity,
      setSelectedCity,
    }),
    [
      isLoggedIn,
      currentUser,
      joinedActivities,
      currentActivity,
      hostedActivities,
      selectedCity,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppContext() {
  const context = useContext(AppContext)

  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider')
  }

  return context
}
