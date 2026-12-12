const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()

app.use(cors())
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({
    status: 'success',
    message: 'DevAssist backend is running!'
  })
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

app.post('/api/chat', (req, res) => {
  try {
    const { message } = req.body

    // Validate incoming message
    if (!message || !message.trim()) {
      return res.status(400).json({
        status: 'error',
        message: 'Message cannot be empty'
      })
    }

    // Temporary mock response
    const aiResponse = `You asked: ${message}. This is a mock response from DevAssist AI.`

    return res.status(200).json({
      status: 'success',
      data: {
        role: 'assistant',
        content: aiResponse
      }
    })

  } catch (error) {
    console.error('Chat API error:', error)

    return res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    })
  }
})