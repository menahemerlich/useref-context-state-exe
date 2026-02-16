import Login from './Login'
import { LoginContext } from './LoginProvider.jsx'
import StatusCard from './StatusCard.jsx'
import TopBar from './TopBar.jsx'
import { useContext } from 'react'

function AppContent() {
  const { theme } = useContext(LoginContext)

  return (
    <div className={` ${theme ? "light" : "dark"}`}>
      <Login />
      <TopBar />
      <StatusCard/>
    </div>
  )
}

export default AppContent