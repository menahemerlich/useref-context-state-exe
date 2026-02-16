import React, { useRef, useState } from 'react'

function AddMessage({ messages, setMessages }) {
    const newMessage = useRef()
    return (
        <div>
            <input type="text" placeholder='New Message' ref={newMessage}/>
            <button onClick={() => {
                const message = newMessage.current.value
                setMessages(prev => [message, ...prev])
                newMessage.current.value = ""
            }

            }>Add Message</button>
        </div>
    )
}

export default AddMessage
