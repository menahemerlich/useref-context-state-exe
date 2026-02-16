import React, { useContext, useState } from 'react'
import { LoginContext } from './LoginProvider'

function StatusCard() {
    const { token } = useContext(LoginContext)
    const [status, setStatus] = useState(null)
    async function getStatus() {
        try {
            const response = await fetch(
                "http://localhost:3030/api/status",
                {
                    method: "GET",
                    headers: {
                        token: token
                    }
                }
            )
            if (!response.ok) {
                const text = await response.text()
                setStatus(text)
                throw new Error(text)
            }
            const result = await response.json()
            setStatus(result)
        } catch (error) {
            console.error(error.message)
        }
    }
    return (
        <div>
            <button onClick={getStatus}
            >Get Status</button>
            {status && (
                <div>
                    <h3>Status:</h3>
                    <pre>{JSON.stringify(status)}</pre>
                </div>
            )}
        </div>
    )
}

export default StatusCard
