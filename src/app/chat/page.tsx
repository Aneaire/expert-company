"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MessageSquare, Send, User, Clock, ArrowLeft, Sparkles } from "lucide-react"
import { useMutation, useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface Message {
  id: string
  type: 'user' | 'admin'
  content: string
  timestamp: number
}

export default function ChatPage() {
  const router = useRouter()
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isSending, setIsSending] = useState(false)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const conversation = useQuery(api.messages.getConversation, sessionId ? { sessionId } : "skip")
  const createConversation = useMutation(api.messages.createConversation)
  const addMessage = useMutation(api.messages.addMessage)

  const getOrCreateSessionId = useCallback(() => {
    let id = localStorage.getItem('chat_session_id')
    if (!id) {
      id = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      localStorage.setItem('chat_session_id', id)
    }
    return id
  }, [])

  useEffect(() => {
    const id = getOrCreateSessionId()
    setSessionId(id)
  }, [getOrCreateSessionId])

  useEffect(() => {
    if (conversation && conversation.messages) {
      const loadedMessages: Message[] = []
      
      conversation.messages.forEach((msg: any) => {
        loadedMessages.push({
          id: msg.id,
          type: msg.type as 'user' | 'admin',
          content: msg.content,
          timestamp: msg.timestamp
        })
      })
      
      setMessages(loadedMessages)
    }
  }, [conversation])

  useEffect(() => {
    if (sessionId && !conversation) {
      const now = Date.now()
      const welcomeMessage: Message = {
        id: '1',
        type: 'admin',
        content: "Welcome to Expert Solution Outsourcing! Our support team is ready to assist you. Send us a message and we'll get back to you within 24 hours.",
        timestamp: now
      }
      
      setMessages([welcomeMessage])
      
      if (!conversation) {
        createConversation({
          sessionId,
          initialMessage: {
            id: '1',
            type: 'admin',
            content: welcomeMessage.content,
            timestamp: now
          },
          isBusinessHours: true
        })
      }
    }
  }, [sessionId, conversation, createConversation])

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, scrollToBottom])

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !sessionId) return

    setIsSending(true)
    
    const now = Date.now()
    const userMessage: Message = {
      id: now.toString(),
      type: 'user',
      content: inputValue,
      timestamp: now
    }
    
    setMessages(prev => [...prev, userMessage])
    setInputValue("")
    
    try {
      await addMessage({
        sessionId,
        message: {
          id: now.toString(),
          type: 'user',
          content: inputValue,
          timestamp: now
        }
      })
      setIsSending(false)
    } catch (error) {
      setIsSending(false)
      setMessages(prev => prev.slice(0, -1))
      setInputValue(userMessage.content)
    }
  }

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    })
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <header className="bg-white/5 backdrop-blur-sm border-b border-white/10 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2 group">
              <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-gray-300 transition-colors" />
              <span className="text-sm font-medium text-gray-400 group-hover:text-gray-300 transition-colors">
                Back to Home
              </span>
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></div>
              <span className="text-sm font-medium text-gray-300">
                Support Team Available
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full mb-4 shadow-2xl relative">
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-full animate-pulse"></div>
              <MessageSquare className="w-10 h-10 text-white relative z-10" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2 bg-gradient-to-r from-white via-gray-200 to-gray-300 bg-clip-text text-transparent">
              Support Chat
            </h1>
            <p className="text-gray-400">
              Send us a message and our support team will respond within 24 hours
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
            <div className="h-[60vh] overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-slate-800/50 to-slate-900/50 scrollbar-thin scrollbar-thumb-slate-600/50 scrollbar-track-transparent">
              {messages.length === 0 ? (
                <div className="text-center py-12">
                  <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-600" />
                  <p className="text-gray-500">No messages yet. Start a conversation!</p>
                </div>
              ) : (
                messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[85%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                      <div className="flex items-center gap-2 mb-1.5">
                        {message.type === 'admin' ? (
                          <>
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg">
                              <Sparkles className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-xs font-semibold text-purple-300">Support Team</span>
                          </>
                        ) : (
                          <>
                            <span className="text-xs font-semibold text-gray-400">You</span>
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-500 to-gray-600 flex items-center justify-center">
                              <User className="w-4 h-4 text-white" />
                            </div>
                          </>
                        )}
                        <span className="text-xs text-gray-500">{formatTime(message.timestamp)}</span>
                      </div>
                      <div
                        className={`rounded-2xl p-4 shadow-lg ${
                          message.type === 'user'
                            ? 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-blue-500/20'
                            : 'bg-white/10 border border-white/20 text-gray-200 backdrop-blur-sm'
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{message.content}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-6 bg-gradient-to-t from-slate-800/50 to-slate-900/50 border-t border-white/10">
              <div className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your message..."
                  onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                  disabled={isSending}
                  className="flex-1 h-12 rounded-xl bg-white/10 border-white/20 hover:border-white/30 focus:border-purple-500/50 !outline-none !ring-offset-0 !ring-0 !shadow-none focus:!outline-none focus:!ring-0 focus:!ring-offset-0 focus:!shadow-none transition-all text-gray-200 placeholder:text-gray-500"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isSending || !sessionId}
                  size="lg"
                  className="h-12 px-6 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg"
                >
                  {isSending ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Sending...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Send className="w-5 h-5" />
                      Send Message
                    </div>
                  )}
                </Button>
              </div>

              <div className="flex items-center gap-2 mt-3 text-xs px-1 text-gray-500">
                <Clock className="w-3.5 h-3.5" />
                <span className="font-medium">
                  Support team responds within 24 hours
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
