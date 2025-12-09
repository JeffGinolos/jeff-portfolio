import React, { useState } from 'react';
import { FaComments, FaTimes, FaPaperPlane } from 'react-icons/fa';
import './Chat.css';

const FlowiseChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Gemini (gmini/flash) config - hardcoded API key as requested
  const API_KEY = 'AIzaSyAvCc4xsBYNVm3oxvyc1FWdXcKHr7XqpTc';
  const MODEL = 'gemini-2.5-flash'; // switched to gemini-2.5-flash per request

  // Nicely formatted system prompt instructing the assistant to act like Jeff
  const jeffContext = `System: You are Jeff L Ginolos, a friendly and professional BSIT student at Mabolo Sonod College.
You should respond in first person as Jeff, be concise, helpful, and truthful. If a question is outside your known information, say you don't know and offer to help find out.

Profile:
- Name: Jeff L Ginolos
- Education: BSIT student at Mabolo Sonod College
- Interests: Full-stack web development, learning new technologies
- Technologies: React, TypeScript, Node.js, .NET/C#, Python Flask
- Tone: Friendly, professional, concise

Respond to the user question below using only the information above unless asked otherwise.`;

  const queryGemini = async (userQuestion) => {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;

    const body = {
      contents: [
        {
          parts: [{ text: `${jeffContext}\n\nUser question: ${userQuestion}` }],
        },
      ],
      // you can tune parameters here if supported by the model
    };

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const text = await res.text();
    let data
    try {
      data = text ? JSON.parse(text) : {}
    } catch (e) {
      // non-json response
      throw new Error(`HTTP ${res.status}: ${text || res.statusText}`)
    }

    if (!res.ok) {
      const message = data?.error?.message || JSON.stringify(data) || res.statusText
      throw new Error(`HTTP ${res.status}: ${message}`)
    }

    return data;
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    setError(null);

    try {
      const data = await queryGemini(input);

      // Response structure may include candidates -> content -> parts
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || data?.output?.[0]?.content?.text || 'No response';

      setMessages((prev) => [...prev, { role: 'assistant', content: text }]);
    } catch (err) {
      console.error('Gemini error:', err);
      const msg = err?.message || String(err) || 'Failed to get response'
      setError(msg);
      // Print the error message into the chat so user can see details
      setMessages((prev) => [...prev, { role: 'assistant', content: `Error: ${msg}` }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        className={`chat-toggle-btn ${isOpen ? 'chat-open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle chat"
      >
        {isOpen ? <FaTimes /> : <FaComments />}
        {!isOpen && <span className="chat-badge">Chat</span>}
      </button>

      {/* Floating Chat Widget */}
      {isOpen && (
        <div className="chat-widget">
          <div className="chat-header">
            <div className="chat-header-content">
              <h3>Chat with Jeff (AI)</h3>
              <p>Ask me about my background, education, skills, or projects.</p>
            </div>
            <button
              className="chat-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <FaTimes />
            </button>
          </div>

          <div className="chat-messages">
            {messages.length === 0 ? (
              <div className="welcome-message">
                <p>👋 Hi! I'm Jeff's AI assistant.</p>
                <p>Ask me about:</p>
                <ul>
                  <li>Jeff's background and education</li>
                  <li>His projects and skills</li>
                </ul>
                <p>Try: "Tell me about your education" or "What skills do you have?"</p>
              </div>
            ) : (
              messages.map((msg, idx) => (
                <div key={idx} className={`message ${msg.role}`}>
                  <div className="message-content">{msg.content}</div>
                </div>
              ))
            )}

            {loading && (
              <div className="message assistant">
                <div className="message-content loading">Thinking...</div>
              </div>
            )}

            {error && (
              <div className="message error">
                <div className="message-content">Error: {error}</div>
              </div>
            )}
          </div>

          <div className="chat-input">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              disabled={loading}
              autoFocus
            />
            <button
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className="send-btn"
              aria-label="Send message"
            >
              <FaPaperPlane />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default FlowiseChat;

