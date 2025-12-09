import React, { useState, useRef, useEffect } from 'react'
import { FaPlus, FaTimes } from 'react-icons/fa'
import './Chatbot.css'

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm Jeff's AI assistant. Ask me anything about Jeff's background, education, skills, or projects!",
      sender: 'bot',
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const API_KEY = 'AIzaSyAvCc4xsBYNVm3oxvyc1FWdXcKHr7XqpTc'
  const MODEL = 'gemini-2.5-flash'

  const jeffContext = `You are Jeff L Ginolos, a BSIT (Bachelor of Science in Information Technology) student at Mabolo Sonod College. 
  
Here's information about Jeff:
- Name: Jeff L Ginolos
- Education: BSIT student at Mabolo Sonod College
- Current Status: BSIT Student & Aspiring Developer
- Interests: Full-stack development, web applications, building solutions
- Technologies: React, TypeScript, Node.js, .NET/C#, Python Flask
- Passion: Building web applications, learning new technologies, continuous learning
- Skills: Software development, web technologies, problem-solving, debugging
- Experience: Building web applications using various modern technologies
- Location: Related to Mabolo (Cebu area)
- Goal: Build a career in software development creating innovative solutions

When someone asks you a question, respond as Jeff would, incorporating relevant information from the background above. Be friendly, professional, and helpful. If someone asks about something not in your background, politely redirect to what you know about.`

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: `${jeffContext}\n\nUser question: ${inputValue}` },
              ],
            },
          ],
        }),
      })

      const text = await res.text()
      let data
      try {
        data = text ? JSON.parse(text) : {}
      } catch (e) {
        throw new Error(`HTTP ${res.status}: ${text || res.statusText}`)
      }

      if (!res.ok) {
        const message = data?.error?.message || JSON.stringify(data) || res.statusText
        throw new Error(`HTTP ${res.status}: ${message}`)
      }

      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || data?.output?.[0]?.content?.text

      if (reply) {
        const botMessage = {
          id: messages.length + 2,
          text: reply,
          sender: 'bot',
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, botMessage])
      } else {
        const errorMessage = {
          id: messages.length + 2,
          text: "Sorry, I couldn't process that. Please try again.",
          sender: 'bot',
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, errorMessage])
      }
    } catch (error) {
      console.error('Error:', error)
      const errorMessage = {
        id: messages.length + 2,
        text: 'Sorry, there was an error. Please try again later.',
        sender: 'bot',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    }

    setIsLoading(false)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <>
      <button
        className="chatbot-button"
        onClick={() => setIsOpen(!isOpen)}
        title="Chat with Jeff's AI Assistant"
      >
        {isOpen ? <FaTimes /> : <FaPlus />}
      </button>

      {isOpen && (
        <div className="chatbot-container">
          <div className="chatbot-header">
            <h3>Jeff's AI Assistant</h3>
            <button
              className="close-button"
              onClick={() => setIsOpen(false)}
              title="Close chat"
            >
              <FaTimes />
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`message ${message.sender === 'user' ? 'user-message' : 'bot-message'}`}
              >
                <p>{message.text}</p>
              </div>
            ))}
            {isLoading && (
              <div className="message bot-message">
                <p className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </p>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-input-area">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me about Jeff..."
              disabled={isLoading}
              rows="3"
            />
            <button
              onClick={sendMessage}
              disabled={isLoading || !inputValue.trim()}
              className="send-button"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default Chatbot
