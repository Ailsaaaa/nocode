
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send } from 'lucide-react';
import React, { useRef, useEffect, useState } from 'react';
const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: '你好！我是Ailsa，FinTech AI产品经理。有什么我可以帮你的吗？', sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // 添加全局事件监听器
  useEffect(() => {
    const handleOpenChat = () => {
      setIsOpen(true);
    };

    window.addEventListener('openChat', handleOpenChat);
    return () => {
      window.removeEventListener('openChat', handleOpenChat);
    };
  }, []);

  const handleSend = () => {
    if (inputValue.trim() === '') return;

    // 添加用户消息
    const newUserMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user'
    };
    
    setMessages(prev => [...prev, newUserMessage]);
    setInputValue('');

    // 模拟机器人回复
    setTimeout(() => {
      const botResponses = [
        '这是一个很好的问题！让我想想如何更好地回答你。',
        '感谢你的提问。在金融科技领域，我们总是追求创新和效率的平衡。',
        '作为敏捷教练，我认为划格子和话事人是解决问题的关键方法。',
        '我们的FinTech解决方案可以帮助企业提升效率并降低成本。',
        '很高兴与你交流！还有其他我可以帮助你的吗？',
        '在极夜矩阵里撕开混沌，把每一格金融科技难题变成可交付的未来。',
        '我们的支付路由优化项目已经帮助客户提升了15%的交易成功率。',
        '风控AI系统重构是我们最近的成功案例，欺诈识别准确率提高了30%。',
        '我们使用最新的AI技术来解决复杂的金融问题，确保系统的安全性和可靠性。',
        '敏捷开发方法论帮助我们快速响应市场变化，持续交付高质量的产品。'
      ];
      
      const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
      
      const newBotMessage = {
        id: messages.length + 2,
        text: randomResponse,
        sender: 'bot'
      };
      
      setMessages(prev => [...prev, newBotMessage]);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-24 right-6 w-80 h-96 bg-gray-900 border border-[#00FFC8] rounded-lg shadow-lg z-50 flex flex-col"
          >
            <div className="bg-gray-800 px-4 py-3 rounded-t-lg border-b border-[#00FFC8] flex justify-between items-center">
              <h3 className="text-[#00FFC8] font-semibold flex items-center">
                <MessageCircle className="mr-2" size={18} />
                与Ailsa对话
              </h3>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-[#00FFC8] hover:text-white"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                      message.sender === 'user'
                        ? 'bg-[#00FFC8] text-gray-900'
                        : 'bg-gray-800 text-[#00FFC8] border border-[#00FFC8]'
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
            
            <div className="p-3 border-t border-gray-700">
              <div className="flex">
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="输入消息..."
                  className="flex-1 bg-gray-800 text-[#00FFC8] border border-gray-700 rounded-l-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[#00FFC8]"
                  rows="2"
                />
                <button
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  className="bg-[#00FFC8] text-gray-900 px-4 py-2 rounded-r-lg hover:bg-[#00cc9e] disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isOpen && (
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-[#00FFC8] text-gray-900 p-3 rounded-full shadow-lg hover:bg-[#00cc9e] z-50"
        >
          <MessageCircle size={24} />
        </motion.button>
      )}
    </>
  );
};

export default ChatWidget;
