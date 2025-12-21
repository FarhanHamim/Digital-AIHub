'use client'

import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Bot, User, Loader } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const faqData = [
  {
    keywords: ['what', 'dia', 'digital', 'ai hub'],
    response: 'The UNDP Digital & AI Hub (DAI) is a catalytic enabler of digital innovation and responsible AI in Bangladesh. We support government and UNDP projects with technical guidance, capacity building, and digital solutions.',
  },
  {
    keywords: ['service', 'support', 'request', 'how'],
    response: 'You can request support through our guided service request form. Visit the Request Support page and follow the multi-step process: select client type, describe your needs, specify scope, and submit. You\'ll receive a reference number and our team will review your request.',
  },
  {
    keywords: ['service', 'offer', 'provide', 'do'],
    response: 'DAI offers advisory & strategy, service/system design, data governance & DPI guidance, AI pilots/PoCs, capacity development, and monitoring & assessment. We also provide reusable products like AI agents, templates, and modules. Visit the Services & Products page for details.',
  },
  {
    keywords: ['partner', 'collaborate', 'partnership'],
    response: 'We collaborate through MoUs, joint pilots, research initiatives, and capacity building programs. Visit the Partners page to see our current partners and the "How to Collaborate" page for partnership processes.',
  },
  {
    keywords: ['learning', 'course', 'training', 'capacity'],
    response: 'DAI offers courses, learning programs (bootcamps, masterclasses), and a resources library. Visit the Learning page to explore our Capacity Development as a Service (CDaaS) offerings.',
  },
  {
    keywords: ['portfolio', 'project', 'work', 'done'],
    response: 'Our portfolio includes projects with government agencies, local government institutions, and partners, plus reusable technical products. Visit the Portfolio page to explore our work.',
  },
  {
    keywords: ['contact', 'email', 'phone', 'reach'],
    response: 'You can contact DAI at info.bd@undp.org or +880 2 5566 7777. Visit the Contact page for office hours and engagement channels.',
  },
  {
    keywords: ['idea', 'innovation', 'pipeline', 'submit'],
    response: 'Submit innovation ideas through our Innovation Pipeline page. Your idea will go through review, selection, and potentially pilot phases. Visit /pipeline to submit an idea.',
  },
]

export default function AIAgent() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m the DAI Assistant. I can help you learn about DAI services, how to request support, partnerships, and more. What would you like to know?',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const findResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase()
    
    for (const faq of faqData) {
      if (faq.keywords.some(keyword => lowerQuery.includes(keyword))) {
        return faq.response
      }
    }
    
    return 'I can help you with information about DAI services, how to request support, partnerships, learning opportunities, and our portfolio. Could you rephrase your question or ask about a specific topic?'
  }

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isTyping) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate AI thinking time
    await new Promise(resolve => setTimeout(resolve, 800))

    const response = findResponse(input)
    
    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: response,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, assistantMessage])
    setIsTyping(false)
  }

  const quickQuestions = [
    'What is DAI?',
    'How do I request support?',
    'What services do you offer?',
    'How can I partner with DAI?',
  ]

  return (
    <>
      {/* Chat Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white rounded-full shadow-2xl flex items-center justify-center z-50 hover:scale-110 transition-transform touch-manipulation"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open AI Assistant"
      >
        {isOpen ? <X size={24} className="sm:w-6 sm:h-6" /> : <MessageCircle size={24} className="sm:w-6 sm:h-6" />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-20 right-2 left-2 sm:left-auto sm:right-6 sm:w-96 w-full max-w-[calc(100vw-1rem)] h-[calc(100vh-6rem)] sm:h-[600px] max-h-[600px] bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white p-4 rounded-t-2xl flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="font-semibold">DAI Assistant</h3>
                  <p className="text-xs text-white/80">Ask me anything about DAI</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-gray-200 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-start space-x-3 ${
                    message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.role === 'user'
                        ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue'
                        : 'bg-gradient-to-r from-undp-blue/20 to-undp-dark-blue/20'
                    }`}
                  >
                    {message.role === 'user' ? (
                      <User className="text-white" size={16} />
                    ) : (
                      <Bot className="text-undp-blue" size={16} />
                    )}
                  </div>
                  <div
                    className={`flex-1 rounded-lg p-3 ${
                      message.role === 'user'
                        ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white'
                        : 'bg-gray-100 text-text-dark'
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.content}</p>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-undp-blue/20 to-undp-dark-blue/20 rounded-full flex items-center justify-center">
                    <Bot className="text-undp-blue" size={16} />
                  </div>
                  <div className="bg-gray-100 rounded-lg p-3">
                    <Loader className="animate-spin text-undp-blue" size={16} />
                  </div>
                </div>
              )}

              {/* Quick Questions */}
              {messages.length === 1 && (
                <div className="space-y-2">
                  <p className="text-xs text-gray-500 font-semibold">Quick questions:</p>
                  {quickQuestions.map((question, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setInput(question)
                        inputRef.current?.focus()
                      }}
                      className="w-full text-left px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm text-text-dark transition-colors"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-3 sm:p-4 border-t border-gray-200">
              <div className="flex space-x-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a question..."
                  className="flex-1 px-3 sm:px-4 py-2.5 sm:py-2 text-base sm:text-sm border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue"
                  disabled={isTyping}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="px-4 sm:px-5 py-2.5 sm:py-2 bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation min-w-[44px]"
                  aria-label="Send message"
                >
                  <Send size={18} className="sm:w-4 sm:h-4" />
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2 px-1">
                This is a demo assistant. For sensitive inquiries, please contact us directly.
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

