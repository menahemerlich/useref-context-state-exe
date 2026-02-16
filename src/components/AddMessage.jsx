import React, { useState } from 'react'

function AddMessage({ messages, setMessages }) {
    const [newMessage, setNewMessage] = useState("")
    console.log(newMessage);
    console.log(messages);


    return (
        <div>
            <input type="text" placeholder='New Message' value={newMessage} onChange={(e) => setNewMessage(e.target.value)} />
            <button onClick={() => {
                console.log(messages);

                setMessages(prev => [newMessage, ...prev])
                setNewMessage("")
            }

            }>Add Message</button>
        </div>
    )
}

export default AddMessage
