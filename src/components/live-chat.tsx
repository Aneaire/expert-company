"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, X, Send, Minimize2, Maximize2, User, Bot, Clock, CheckCircle } from "lucide-react"

interface Message {
  id: string
  type: 'user' | 'bot'
  content: string
  timestamp: Date
  options?: string[]
}

interface ServiceRoute {
  id: string
  name: string
  framework: string
  questions: string[]
  description: string
}

export function LiveChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [currentRoute, setCurrentRoute] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const serviceRoutes: ServiceRoute[] = [
    {
      id: 'transformation',
      name: 'Business Transformation',
      framework: 'OPS Architect™',
      questions: [
        'What are your current operational challenges?',
        'How many hours per week are spent on manual processes?',
        'What systems are you currently using (SAP, Oracle, etc.)?'
      ],
      description: 'Process automation and business optimization'
    },
    {
      id: 'ecommerce',
      name: 'E-commerce Solutions',
      framework: 'EcomAscend™',
      questions: [
        'What e-commerce platform are you using?',
        'What are your current monthly revenues?',
        'What are your conversion rates like?'
      ],
      description: 'Revenue growth and conversion optimization'
    },
    {
      id: 'marketing',
      name: 'Digital Marketing',
      framework: 'GrowthEngine™',
      questions: [
        'What is your current marketing budget?',
        'Which channels are you currently using?',
        'What are your customer acquisition costs?'
      ],
      description: 'Customer acquisition and growth strategies'
    },
    {
      id: 'staffing',
      name: 'Staffing Solutions',
      framework: 'TeamBolt™',
      questions: [
        'How many team members do you need?',
        'What roles are you looking to fill?',
        'What is your timeline for hiring?'
      ],
      description: 'Remote talent and team expansion'
    },
    {
      id: 'seo',
      name: 'SEO Services',
      framework: 'SEO Checkmate™',
      questions: [
        'What are your current organic traffic levels?',
        'What keywords are you targeting?',
        'Who are your main competitors?'
      ],
      description: 'Search engine optimization and rankings'
    },
    {
      id: 'web',
      name: 'Web Development',
      framework: 'LaunchPad™',
      questions: [
        'What type of web application do you need?',
        'What is your technical stack preference?',
        'What is your project timeline?'
      ],
      description: 'Custom development and platforms'
    }
  ]

  const businessHours = {
    start: 9,
    end: 18,
    timezone: 'EST'
  }

  const isBusinessHours = () => {
    const now = new Date()
    const estTime = new Date(now.toLocaleString("en-US", {timeZone: "America/New_York"}))
    const hours = estTime.getHours()
    const day = estTime.getDay()
    
    return hours >= businessHours.start && hours < businessHours.end && day >= 1 && day <= 5
  }

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage: Message = {
        id: '1',
        type: 'bot',
        content: isBusinessHours() 
          ? "👋 Hello! Welcome to Expert Solution Outsourcing. I'm here to help you find the perfect solution for your business. What can I assist you with today?"
          : "👋 Hello! Welcome to Expert Solution Outsourcing. Our office is currently closed, but I'm here to help. Leave me a message and we'll respond during business hours (9AM-6PM EST).",
        timestamp: new Date(),
        options: [
          'I want to transform my business operations',
          'I need help with e-commerce growth',
          'I want to scale my marketing',
          'I need to hire remote talent',
          'I want to improve my SEO',
          'I need custom web development',
          'Schedule a consultation'
        ]
      }
      
      setTimeout(() => {
        setMessages([welcomeMessage])
      }, 0)
    }
  }, [isOpen, messages.length, isBusinessHours])

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, scrollToBottom])

  const handleOptionClick = (option: string) => {
    const now = new Date()
    const userMessage: Message = {
      id: now.getTime().toString(),
      type: 'user',
      content: option,
      timestamp: now
    }
    setMessages(prev => [...prev, userMessage])

    // Route to appropriate service or handle general queries
    if (option.includes('transform')) {
      setCurrentRoute('transformation')
      handleServiceRoute('transformation')
    } else if (option.includes('e-commerce')) {
      setCurrentRoute('ecommerce')
      handleServiceRoute('ecommerce')
    } else if (option.includes('marketing')) {
      setCurrentRoute('marketing')
      handleServiceRoute('marketing')
    } else if (option.includes('hire') || option.includes('talent')) {
      setCurrentRoute('staffing')
      handleServiceRoute('staffing')
    } else if (option.includes('SEO')) {
      setCurrentRoute('seo')
      handleServiceRoute('seo')
    } else if (option.includes('web development')) {
      setCurrentRoute('web')
      handleServiceRoute('web')
    } else if (option.includes('consultation')) {
      handleConsultationRequest()
    }
  }

  const handleServiceRoute = (serviceId: string) => {
    setIsTyping(true)
    
    setTimeout(() => {
      const service = serviceRoutes.find(s => s.id === serviceId)
      if (service) {
        const botMessage: Message = {
          id: Date.now().toString(),
          type: 'bot',
          content: `Great choice! ${service.name} with our ${service.framework} framework can help you ${service.description.toLowerCase()}. Let me ask you a few questions to understand your needs better:`,
          timestamp: new Date(),
          options: service.questions
        }
        setMessages(prev => [...prev, botMessage])
      }
      setIsTyping(false)
    }, 1500)
  }

  const handleConsultationRequest = () => {
    setIsTyping(true)
    
    setTimeout(() => {
      const botMessage: Message = {
        id: Date.now().toString(),
        type: 'bot',
        content: "Perfect! I can help you schedule a free consultation. What type of consultation would you like to book?",
        timestamp: new Date(),
        options: serviceRoutes.map(s => `${s.name} - ${s.framework}`)
      }
      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, userMessage])
    setInputValue("")

    setIsTyping(true)
    
    setTimeout(() => {
      const botMessage: Message = {
        id: Date.now().toString(),
        type: 'bot',
        content: isBusinessHours()
          ? "Thank you for your message! Let me connect you with one of our specialists who can help you better. They'll be with you shortly."
          : "Thank you for your message! Our specialists are currently offline, but I've saved your inquiry. We'll respond within 24 hours during business hours. You can also email us at hello@expertsolutionbpo.com for immediate assistance.",
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)
    }, 2000)
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    })
  }

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 group"
        >
          <MessageSquare className="w-6 h-6 group-hover:scale-110 transition-transform" />
          {isBusinessHours() && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          )}
        </Button>
        
        {/* Chat bubble */}
        <div className="absolute bottom-20 right-0 bg-white rounded-lg shadow-xl p-4 max-w-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex items-center gap-2 mb-2">
            <Bot className="w-5 h-5 text-blue-600" />
            <span className="font-semibold text-gray-900">Need Help?</span>
          </div>
          <p className="text-sm text-gray-600">
            {isBusinessHours() 
              ? "Our specialists are online and ready to help!"
              : "Leave us a message and we'll respond ASAP!"
            }
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-96 max-w-[90vw]">
      <Card className="shadow-2xl border-0 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Bot className="w-6 h-6" />
                <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full ${
                  isBusinessHours() ? 'bg-green-400 animate-pulse' : 'bg-gray-400'
                }`}></div>
              </div>
              <div>
                <h3 className="font-semibold">Expert Assistant</h3>
                <p className="text-xs text-blue-100">
                  {isBusinessHours() ? 'Online now' : 'Offline - Leave a message'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(!isMinimized)}
                className="text-white hover:bg-white/20 p-2"
              >
                {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 p-2"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* Messages */}
            <div className="h-96 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                    <div className="flex items-center gap-2 mb-1">
                      {message.type === 'bot' ? (
                        <>
                          <Bot className="w-4 h-4 text-blue-600" />
                          <span className="text-xs text-gray-500">Expert Assistant</span>
                        </>
                      ) : (
                        <>
                          <span className="text-xs text-gray-500">You</span>
                          <User className="w-4 h-4 text-gray-600" />
                        </>
                      )}
                      <span className="text-xs text-gray-400">{formatTime(message.timestamp)}</span>
                    </div>
                    <div
                      className={`rounded-lg p-3 ${
                        message.type === 'user'
                          ? 'bg-blue-600 text-white'
                          : 'bg-white text-gray-800 border border-gray-200'
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      {message.options && (
                        <div className="mt-3 space-y-2">
                          {message.options.map((option, index) => (
                            <Button
                              key={index}
                              variant="outline"
                              size="sm"
                              onClick={() => handleOptionClick(option)}
                              className="w-full text-left justify-start h-auto p-2 text-xs whitespace-normal"
                            >
                              {option}
                            </Button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="max-w-[80%]">
                    <div className="flex items-center gap-2 mb-1">
                      <Bot className="w-4 h-4 text-blue-600" />
                      <span className="text-xs text-gray-500">Expert Assistant</span>
                    </div>
                    <div className="bg-white text-gray-800 border border-gray-200 rounded-lg p-3">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-gray-200">
              <div className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your message..."
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping}
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              
              {/* Business hours indicator */}
              <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                <Clock className="w-3 h-3" />
                <span>
                  {isBusinessHours() 
                    ? `We're online now (${businessHours.start}AM-${businessHours.end}PM ${businessHours.timezone})`
                    : `We're offline. Hours: ${businessHours.start}AM-${businessHours.end}PM ${businessHours.timezone}`
                  }
                </span>
              </div>
            </div>
          </>
        )}
      </Card>
    </div>
  )
}