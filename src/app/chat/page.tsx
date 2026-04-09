"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { MessageSquare, Send, User, Clock, ArrowLeft, Mail, X } from "lucide-react"
import { useMutation, useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"

interface Message {
  id: string
  type: 'user' | 'admin'
  content: string
  timestamp: number
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isSending, setIsSending] = useState(false)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [showEmailPrompt, setShowEmailPrompt] = useState(false)
  const [emailInput, setEmailInput] = useState("")
  const [emailError, setEmailError] = useState("")
  const [hasShownPrompt, setHasShownPrompt] = useState(false)
  const [isExistingConversation, setIsExistingConversation] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const conversation = useQuery(api.messages.getConversation, sessionId ? { sessionId } : "skip")
  const createConversation = useMutation(api.messages.createConversation)
  const addMessage = useMutation(api.messages.addMessage)
  const updateUserEmail = useMutation(api.messages.updateUserEmail)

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
    const promptShown = localStorage.getItem('chat_email_prompt_shown')
    const savedEmail = localStorage.getItem('chat_user_email')
    if (promptShown || savedEmail) setHasShownPrompt(true)
  }, [getOrCreateSessionId])

  useEffect(() => {
    if (conversation && conversation.messages) {
      const loadedMessages: Message[] = conversation.messages.map(
        (msg: { id: string; type: string; content: string; timestamp: number }) => ({
          id: msg.id,
          type: msg.type as 'user' | 'admin',
          content: msg.content,
          timestamp: msg.timestamp
        })
      )
      setMessages(loadedMessages)
    }
  }, [conversation])

  useEffect(() => {
    if (sessionId && conversation && !conversation.userEmail && !hasShownPrompt) {
      setIsExistingConversation(true)
      setShowEmailPrompt(true)
    } else if (sessionId && !conversation && !hasShownPrompt) {
      setIsExistingConversation(false)
      setShowEmailPrompt(true)
    } else if (sessionId && !conversation && hasShownPrompt) {
      initializeConversation()
    } else {
      setShowEmailPrompt(false)
    }
  }, [sessionId, conversation, hasShownPrompt])

  const initializeConversation = async (email?: string) => {
    if (!sessionId) return
    const now = Date.now()
    const welcomeMessage: Message = {
      id: '1',
      type: 'admin',
      content: "Welcome to Expert Solution Outsourcing! Our support team is ready to assist you. Send us a message and we'll get back to you within 24 hours.",
      timestamp: now
    }
    setMessages([welcomeMessage])
    try {
      await createConversation({
        sessionId,
        userEmail: email || undefined,
        initialMessage: { id: '1', type: 'admin', content: welcomeMessage.content, timestamp: now },
        isBusinessHours: true
      })
    } catch (error) {
      console.error("Failed to create conversation:", error)
    }
  }

  const handleEmailSubmit = async () => {
    if (emailInput.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(emailInput)) {
        setEmailError("Please enter a valid email address")
        return
      }
      localStorage.setItem('chat_user_email', emailInput)
      localStorage.setItem('chat_email_prompt_shown', 'true')
      setShowEmailPrompt(false)
      setHasShownPrompt(true)
      if (isExistingConversation && sessionId) {
        try {
          await updateUserEmail({ sessionId, userEmail: emailInput })
        } catch (error) {
          console.error("Failed to update email:", error)
          setEmailError("Failed to add email. Please try again.")
          return
        }
      } else {
        await initializeConversation(emailInput)
      }
    }
  }

  const handleSkipEmail = async () => {
    localStorage.setItem('chat_email_prompt_shown', 'true')
    setShowEmailPrompt(false)
    setHasShownPrompt(true)
    await initializeConversation()
  }

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [])

  useEffect(() => { scrollToBottom() }, [messages, scrollToBottom])

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !sessionId) return
    setIsSending(true)
    const now = Date.now()
    const userMessage: Message = { id: now.toString(), type: 'user', content: inputValue, timestamp: now }
    setMessages(prev => [...prev, userMessage])
    setInputValue("")
    try {
      await addMessage({ sessionId, message: { id: now.toString(), type: 'user', content: inputValue, timestamp: now } })
      setIsSending(false)
    } catch {
      setIsSending(false)
      setMessages(prev => prev.slice(0, -1))
      setInputValue(userMessage.content)
    }
  }

  const formatTime = (timestamp: number) =>
    new Date(timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })

  return (
    <div className="min-h-screen bg-background">
      {/* Email Prompt Dialog */}
      <AnimatePresence>
        {showEmailPrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-background border border-border p-8 max-w-md w-full"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-10 h-10 bg-brand flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary-foreground" />
                </div>
                <button
                  onClick={handleSkipEmail}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                {isExistingConversation ? "Add Your Email" : "Stay Notified"}
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {isExistingConversation
                  ? "Add your email so you'll receive notifications when our support team responds."
                  : "Enter your email to receive notifications when our support team responds. This is optional."
                }
              </p>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="email" className="text-foreground text-sm font-medium mb-2 block">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={emailInput}
                    onChange={(e) => { setEmailInput(e.target.value); setEmailError("") }}
                    placeholder="your@email.com"
                    className={`bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-brand focus:ring-brand ${emailError ? 'border-brand' : ''}`}
                    onKeyPress={(e) => e.key === 'Enter' && handleEmailSubmit()}
                  />
                  {emailError && <p className="text-brand text-xs mt-1">{emailError}</p>}
                </div>

                <button
                  onClick={handleEmailSubmit}
                  className="w-full bg-brand hover:bg-brand-hover text-primary-foreground py-3 font-semibold transition-colors duration-[var(--duration-fast)]"
                >
                  {isExistingConversation ? "Add Email to Chat" : "Continue with Email"}
                </button>
                <button
                  onClick={handleSkipEmail}
                  className="w-full text-muted-foreground hover:text-foreground py-2 text-sm transition-colors duration-[var(--duration-fast)]"
                >
                  {isExistingConversation ? "Continue Without Email" : "Skip for now"}
                </button>

                <p className="text-center text-xs text-muted-foreground">
                  We&apos;ll only use your email to notify you about replies to your messages.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header bar */}
      <header className="bg-background border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-[var(--duration-fast)] group">
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back to Home</span>
            </Link>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-brand rounded-full"></span>
              <span className="text-sm font-medium text-muted-foreground">Support Team Available</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-10">
          <div className="w-12 h-12 bg-brand flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2">Support Chat</h1>
          <p className="text-muted-foreground">Send us a message and our support team will respond within 24 hours.</p>
        </div>

        <div className="border border-border overflow-hidden">
          {/* Messages area */}
          <div className="h-[60vh] overflow-y-auto p-6 space-y-4 bg-background">
            {messages.length === 0 ? (
              <div className="text-center py-16">
                <MessageSquare className="w-10 h-10 mx-auto mb-4 text-muted-foreground/30" />
                <p className="text-muted-foreground text-sm">No messages yet. Start a conversation!</p>
              </div>
            ) : (
              messages.map((message) => (
                <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className="max-w-[85%]">
                    <div className="flex items-center gap-2 mb-1.5">
                      {message.type === 'admin' ? (
                        <>
                          <div className="w-7 h-7 bg-brand flex items-center justify-center flex-shrink-0">
                            <MessageSquare className="w-3.5 h-3.5 text-primary-foreground" />
                          </div>
                          <span className="text-xs font-semibold text-brand">Support Team</span>
                        </>
                      ) : (
                        <>
                          <span className="text-xs font-semibold text-muted-foreground">You</span>
                          <div className="w-7 h-7 bg-surface border border-border flex items-center justify-center flex-shrink-0">
                            <User className="w-3.5 h-3.5 text-muted-foreground" />
                          </div>
                        </>
                      )}
                      <span className="text-xs text-muted-foreground">{formatTime(message.timestamp)}</span>
                    </div>
                    <div
                      className={`p-4 text-sm leading-relaxed ${
                        message.type === 'user'
                          ? 'bg-brand text-primary-foreground'
                          : 'bg-surface border border-border text-foreground'
                      }`}
                    >
                      {message.content}
                    </div>
                  </div>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input area */}
          <div className="p-4 bg-surface border-t border-border">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message..."
                onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                disabled={isSending || showEmailPrompt}
                className="flex-1 bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-brand focus:ring-brand"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isSending || !sessionId || showEmailPrompt}
                className="px-5 bg-brand hover:bg-brand-hover disabled:opacity-50 text-primary-foreground font-semibold transition-colors duration-[var(--duration-fast)] flex items-center gap-2"
              >
                {isSending ? (
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>
            </div>
            <div className="flex items-center gap-1.5 mt-3 text-xs text-muted-foreground px-1">
              <Clock className="w-3 h-3" />
              <span>Support team responds within 24 hours</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
