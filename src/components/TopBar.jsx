import React, { useContext, useState } from 'react'
import { LoginContext } from './LoginProvider'

function TopBar() {
    const { operator, theme, setTheme } = useContext(LoginContext)
    function toggleTheme(theme) {
        if (theme) {
            return false
        }
        return true
    }
    function themes(theme) {
        if (!theme) {
            return "light"
        }
        return "dark"
    }
    return (
        <div>
            <h2>{operator ? operator.name : ""}</h2>
            <button onClick={() => setTheme(toggleTheme(theme))}>{themes(theme)}</button>
        </div>
    )
}

export default TopBar
