import { useState, useEffect, useRef } from 'react';
import Header from '../components/layouts/Header';

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const chatMessagesRef = useRef(null);

  useEffect(() => {
    // Check for pending question from home page
    const pendingQuestion = sessionStorage.getItem('pendingQuestion');
    if (pendingQuestion) {
      setUserInput(pendingQuestion);
      sessionStorage.removeItem('pendingQuestion');
      // Automatically send the message
      setTimeout(() => {
        handleSendMessage(null, pendingQuestion);
      }, 100);
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    if (chatMessagesRef.current) {
      chatMessagesRef.current.scrollTop = chatMessagesRef.current.scrollHeight;
    }
  };

  const generateBotResponse = (question) => {
    const lowerQuestion = question.toLowerCase();
    const responses = {
      'hello': 'Hello! How can I help you with NASA Biology research today?',
      'hi': 'Hi there! What would you like to know about space biology?',
      'microgravity': 'In microgravity, astronauts can lose 1-2% of their bone mass per month, particularly in weight-bearing bones like the hips and spine. NASA studies this to develop countermeasures like specialized exercise and nutrition programs.',
      'plant': 'NASA has successfully grown various plants in space including lettuce, zinnias, and wheat. The Advanced Plant Habitat on the ISS helps scientists study plant growth in microgravity.',
      'radiation': 'Space radiation can cause DNA damage, increasing cancer risk. NASA studies these effects to develop better shielding and protective measures for astronauts on long-duration missions.',
      'space biology': 'Space Biology is the study of how living organisms respond to the space environment, including microgravity and space radiation. This research helps us understand fundamental biological processes and supports human space exploration.',
      'exercise': 'Astronauts exercise about 2.5 hours daily using specialized equipment like the Advanced Resistive Exercise Device (ARED) and treadmill with harnesses to prevent muscle and bone loss in microgravity.',
      'twins study': "NASA's Twins Study compared astronaut Scott Kelly, who spent a year in space, with his identical twin Mark on Earth. It provided insights into how long-duration spaceflight affects the human body at the molecular level."
    };

    for (const [key, value] of Object.entries(responses)) {
      if (lowerQuestion.includes(key)) {
        return value;
      }
    }

    return `I'm not sure about "${question}" specifically. NASA's Space Biology program studies how spaceflight affects living systems. Would you like me to look up more information about this topic?`;
  };

  const handleSendMessage = (e, questionText = null) => {
    if (e) e.preventDefault();
    
    const message = questionText || userInput.trim();
    if (!message) return;

    // Add user message
    setMessages(prev => [...prev, { text: message, sender: 'user' }]);
    setUserInput('');
    setIsLoading(true);

    // Simulate bot response with delay
    setTimeout(() => {
      const response = generateBotResponse(message);
      setMessages(prev => [...prev, { text: response, sender: 'bot' }]);
      setIsLoading(false);
    }, 1000);
  };

  const handleSuggestionClick = (suggestion) => {
    setUserInput(suggestion);
    handleSendMessage(null, suggestion);
  };

  return (
    <div className="chat-page min-h-screen bg-dark text-light" dir="ltr">
      <Header />

      <div className="chat-container pt-24 pb-8 px-4 max-w-5xl mx-auto">
        <main className="chat-main">
          <div
            ref={chatMessagesRef}
            className="chat-messages h-[calc(100vh-280px)] overflow-y-auto p-6 bg-dark/60 rounded-t-xl backdrop-blur-sm custom-scrollbar"
          >
            {/* Welcome Message */}
            {messages.length === 0 && (
              <div className="message bot welcome-message">
                <div className="message-avatar">
                  <i className="fas fa-robot"></i>
                </div>
                <div className="message-content">
                  <h3 className="text-2xl text-white mb-4">Welcome to NASA Biology Assistant!</h3>
                  <p className="text-white/80 mb-6">
                    I can help answer your questions about NASA's space biology research. Here are some example questions to get you started:
                  </p>
                  <div className="suggestions flex flex-wrap gap-2 mb-6">
                    <button
                      className="suggestion-btn"
                      onClick={() => handleSuggestionClick("How does microgravity affect human bones?")}
                    >
                      How does microgravity affect human bones?
                    </button>
                    <button
                      className="suggestion-btn"
                      onClick={() => handleSuggestionClick("What plants have been grown in space?")}
                    >
                      What plants have been grown in space?
                    </button>
                    <button
                      className="suggestion-btn"
                      onClick={() => handleSuggestionClick("How does space radiation affect DNA?")}
                    >
                      How does space radiation affect DNA?
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Messages */}
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.sender}`}>
                <div className="message-avatar">
                  <i className={`fas ${msg.sender === 'user' ? 'fa-user' : 'fa-robot'}`}></i>
                </div>
                <div className="message-content">
                  <p className="m-0">{msg.text}</p>
                </div>
              </div>
            ))}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="message bot">
                <div className="message-avatar">
                  <i className="fas fa-robot"></i>
                </div>
                <div className="message-content">
                  <div className="loading-dots flex items-center gap-1 py-4 px-6 bg-primary/10 rounded-tr-3xl rounded-br-3xl rounded-bl-3xl">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div className="chat-input-container bg-dark/90 p-4 rounded-b-xl border-t border-white/10">
            <form onSubmit={handleSendMessage} className="chat-form">
              <div className="input-group flex gap-2">
                <input
                  type="text"
                  id="userInput"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  placeholder="Ask me anything about NASA Biology..."
                  autoComplete="off"
                  className="flex-1 py-3 px-6 border border-white/10 bg-white/5 rounded-full text-white text-base transition-all duration-300 focus:outline-none focus:border-primary focus:shadow-[0_0_0_2px_rgba(108,99,255,0.2)]"
                />
                <button
                  type="submit"
                  className="btn-send"
                  disabled={isLoading}
                >
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Chat;
