import express from 'express'
import cors from 'cors'
import jwt from 'jsonwebtoken'
import { users } from './data.js'
import { checktoken } from './middleware.js'

const app = express()

app.use(express.json())
app.use(cors())

app.post('/api/login', (req, res) => {
    const { username, password } = req.body
    for (const user of users) {
        if (user.name === username && user.password === password) {
            const token = jwt.sign({ id: user.id, name: user.name, role: user.role }, "erlichexpressserver", { expiresIn: "1h" })
            return res.json({ token, operator: { id: user.id, name: user.name, role: user.role } })
        }
    }
    res.send("error")
})

app.get('/api/status', checktoken, (req, res) => {
    const status = {
        checkpoint: "A1",
        isOpen: true,
        trafficLevel: "Medium",
        lastUpdated: new Date().toISOString()
    }
    res.json(status)
})

app.get('/api/messages', checktoken, (req, res) => {
    for (const user of users) {
        if (user.id === req.user.id) {
            res.json({ messages: user.messages })
        }
    }
})

app.post('/api/messages', checktoken, (req, res) => {
    const { text } = req.body
    for (const user of users) {
        if (user.id === req.user.id) {
            user.messages.push(text)
            res.send("The message was added successfully.")
        }
    }
})

app.listen(3030, () => {
    console.log('server runing...');
})