
import { useState } from 'react'
import './App.css'

function App() {
  // Conversation states
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Send message to backend
  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: input.trim()
    }

    // Display user message immediately
    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: userMessage.content
        })
      })

      if (!response.ok) {
        throw new Error(`API failed with status: ${response.status}`)
      }

      const result = await response.json()

      const assistantMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: result.data.content
      }

      // Display assistant response
      setMessages((prev) => [...prev, assistantMessage])

    } catch (error) {
      console.error('Chat API Error:', error)

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: 'Something went wrong. Please try again.'
        }
      ])

    } finally {
      setIsLoading(false)
    }
  }

  // Handle Enter and Shift + Enter
  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      handleSendMessage()
    }
  }

  // Start a new conversation
  const handleNewChat = () => {
    if (isLoading) return
    setMessages([])
    setInput('')
  }

  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>DevAssist AI</h2>

        <button
          type="button"
          onClick={handleNewChat}
          disabled={isLoading}
        >
          + New Chat
        </button>

        <nav>
          <p>Workspace</p>
          <a href="#">Conversations</a>
          <a href="#">Documents</a>
          <a href="#">Settings</a>
        </nav>
      </aside>

      {/* Main chat area */}
      <main className="chat-container">

        <header className="chat-header">
          <h3>New Conversation</h3>
        </header>

        <section className="chat-content">

          {messages.length === 0 ? (
            <div className="welcome-message">
              <h1>How can I help you today?</h1>
              <p>
                Ask anything about your engineering projects.
              </p>
            </div>
          ) : (
            <div className="message-list">

              {/* Render conversation messages */}
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`message ${message.role}`}
                >
                  {message.content}
                </div>
              ))}

              {/* Loading indicator */}
              {isLoading && (
                <div className="message assistant">
                  DevAssist is thinking...
                </div>
              )}

            </div>
          )}

        </section>

        {/* Message input */}
        <footer className="chat-input-container">
          <textarea
            placeholder="Ask DevAssist anything..."
            rows="1"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
          />

          <button
            type="button"
            onClick={handleSendMessage}
            disabled={isLoading || !input.trim()}
          >
            {isLoading ? '...' : '↑'}
          </button>
        </footer>

      </main>

    </div>
  )
}

export default App
