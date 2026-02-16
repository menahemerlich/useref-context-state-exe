import './App.css'
import AppContent from './components/AppContent.jsx'
import Login from './components/Login'
import { LoginProvider, LoginContext } from './components/LoginProvider.jsx'
import TopBar from './components/TopBar.jsx'
import { useContext } from 'react'



function App() {
  return (
    <LoginProvider>
      <AppContent />
    </LoginProvider>
  )
}

export default App
