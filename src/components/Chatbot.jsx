import React, { useState, useRef, useEffect } from 'react';
import { useExpense } from '../context/ExpenseContext';
import { MessageSquare, X, Send } from 'lucide-react';

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Xin chào! Tôi là trợ lý tài chính AI của bạn. Hãy hỏi tôi về chi tiêu của bạn!", sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const { expenses, totalBalance } = useExpense();
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const generateResponse = (query) => {
        const lowerQuery = query.toLowerCase();

        // Check for total spending
        if (lowerQuery.includes('tổng') || lowerQuery.includes('hết bao nhiêu')) {
            return `Tổng chi tiêu của bạn hiện tại là $${totalBalance.toFixed(2)}.`;
        }

        // Check for highest expense
        if (lowerQuery.includes('nhiều nhất') || lowerQuery.includes('lớn nhất') || lowerQuery.includes('cao nhất')) {
            if (expenses.length === 0) return "Bạn chưa thêm khoản chi tiêu nào.";
            const max = expenses.reduce((prev, current) => (prev.amount > current.amount) ? prev : current);
            return `Khoản chi lớn nhất là '${max.title}' với giá $${max.amount} (${max.category}).`;
        }

        // Check for advice
        if (lowerQuery.includes('khuyên') || lowerQuery.includes('tư vấn') || lowerQuery.includes('mẹo')) {
            return "Mẹo: Hãy thử quy tắc 50/30/20. 50% cho nhu cầu, 30% cho mong muốn và 20% cho tiết kiệm.";
        }

        return "Tôi có thể giúp bạn theo dõi chi tiêu. Hãy hỏi tôi: 'tổng chi tiêu bao nhiêu?', 'tiêu gì nhiều nhất?', hoặc 'cho tôi lời khuyên'.";
    };

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        setTimeout(() => {
            const responseText = generateResponse(userMsg.text);
            setMessages(prev => [...prev, { id: Date.now() + 1, text: responseText, sender: 'bot' }]);
        }, 800);
    };

    return (
        <>
            <button
                className="chatbot-toggle btn-primary"
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    position: 'fixed',
                    bottom: '2rem',
                    right: '2rem',
                    borderRadius: '50%',
                    width: '60px',
                    height: '60px',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 100
                }}
            >
                {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
            </button>

            {isOpen && (
                <div className="chatbot-window card">
                    <div className="chat-header">
                        <h4>Trợ Lý AI</h4>
                    </div>
                    <div className="chat-messages">
                        {messages.map(msg => (
                            <div key={msg.id} className={`message ${msg.sender}`}>
                                <div className="bubble">{msg.text}</div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>
                    <form className="chat-input" onSubmit={handleSend}>
                        <input
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            placeholder="Hỏi tôi điều gì đó..."
                            style={{ marginBottom: 0, borderRadius: '20px', paddingRight: '40px' }}
                        />
                        <button type="submit" className="send-btn">
                            <Send size={18} />
                        </button>
                    </form>
                </div>
            )}

            <style>{`
        .chatbot-window {
          position: fixed;
          bottom: 7rem;
          right: 2rem;
          width: 350px;
          height: 500px;
          display: flex;
          flex-direction: column;
          padding: 0;
          overflow: hidden;
          z-index: 100;
          animation: slideIn 0.3s ease-out;
        }
        @keyframes slideIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .chat-header {
          padding: 1rem;
          background: var(--bg-secondary);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .chat-header h4 { margin: 0; }
        .chat-messages {
          flex: 1;
          padding: 1rem;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .message {
          display: flex;
        }
        .message.user {
          justify-content: flex-end;
        }
        .bubble {
          max-width: 80%;
          padding: 0.75rem 1rem;
          border-radius: 12px;
          font-size: 0.9rem;
          line-height: 1.4;
        }
        .message.user .bubble {
          background: var(--accent-color);
          color: white;
          border-bottom-right-radius: 2px;
        }
        .message.bot .bubble {
          background: #334155;
          color: var(--text-primary);
          border-bottom-left-radius: 2px;
        }
        .chat-input {
          padding: 1rem;
          border-top: 1px solid rgba(255,255,255,0.05);
          position: relative;
        }
        .send-btn {
            position: absolute;
            right: 20px;
            top: 50%;
            transform: translateY(-50%);
            background: none;
            color: var(--accent-color);
            padding: 0;
            box-shadow: none;
        }
        .send-btn:hover {
            opacity: 0.8;
            transform: translateY(-50%);
        }
      `}</style>
        </>
    );
};

export default Chatbot;
