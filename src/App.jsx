import { useContext } from 'react'
import './App.css'
import Login from './components/Login'
import { LoginContext, LoginProvider } from './components/LoginProvider.jsx'
import TopBar from './components/TopBar.jsx'

function App() {
  return (
    <LoginProvider>
        <Login />
        <TopBar />

    </LoginProvider>
  )
}

export default App
