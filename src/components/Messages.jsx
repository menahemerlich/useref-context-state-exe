import React, { useContext, useState } from 'react'
import { LoginContext } from './LoginProvider'
import AddMessage from './AddMessage'

function Messages() {
    const [messages, setMessages] = useState([])
    const { token } = useContext(LoginContext)

    async function getMessages() {
        try {
            const response = await fetch(
                "http://localhost:3030/api/messages",
                {
                    method: "GET",
                    headers: {
                        token: token
                    }
                }
            )

            if (!response.ok) {
                const text = await response.text()
                setMessages(text)
                throw new Error(text)
            }
            const result = await response.json()
            if (result.messages.length > 0) {
                setMessages(result.messages)
            } else {
                setMessages(["אין משימות"])
            }
        } catch (error) {
            console.error(error.message)
        }

    }

    return (
        <div>
            <button onClick={getMessages}>Get Messages</button>
            {messages.length > 0 &&
                <div>
                    <h2>Messages</h2>
                    {messages.map((item, index) => {
                        return (
                            <div key={index}>
                                <p>{item}</p>
                            </div>
                        )
                    })}
                    <AddMessage messages={messages} setMessages={setMessages} />
                </div>
            }
        </div>
    )
}

export default Messages
