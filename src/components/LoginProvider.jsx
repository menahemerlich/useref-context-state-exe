import React, { createContext, useState } from 'react'

const LoginContext = createContext()

function LoginProvider({ children }) {
  const [operator, setOperator] = useState()
  const [token, setToken] = useState('')
  const [theme, setTheme] = useState(true)
  return (
    <LoginContext value={{ operator, token, theme, setOperator, setToken, setTheme }}>
      {children}
    </LoginContext>
  )
}

export { LoginContext, LoginProvider }
