"use client"

import { useState, useEffect, useRef, useCallback, ReactNode } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MessageSquare, X, Send, User, Sparkles } from "lucide-react"

// Helper function to process bold, italic, and code within text segments
// Handles nested content including links inside bold/italic
function processInlineStyles(text: string, keyPrefix: string): ReactNode[] {
  const elements: ReactNode[] = []
  // Regex to match: **bold**, *italic*, `code` - but be careful not to match across links
  const regex = /(\*\*[\s\S]*?\*\*|\*[\s\S]*?\*|`[\s\S]*?`)/g
  const parts = text.split(regex)
  
  parts.forEach((part, index) => {
    if (!part) return
    
    const key = `${keyPrefix}-${index}`
    
    // Bold: **text** - check if it contains a link and process recursively
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      const innerContent = part.slice(2, -2)
      // Check if inner content has a link
      if (innerContent.includes('[') && innerContent.includes('](')) {
        // Recursively parse to handle links inside bold
        elements.push(<strong key={key}>{parseInlineMarkdown(innerContent, `${key}-inner`)}</strong>)
      } else {
        elements.push(<strong key={key}>{innerContent}</strong>)
      }
    }
    // Italic: *text* - check if it contains a link and process recursively
    else if (part.startsWith('*') && part.endsWith('*') && !part.startsWith('**') && part.length > 2) {
      const innerContent = part.slice(1, -1)
      // Check if inner content has a link
      if (innerContent.includes('[') && innerContent.includes('](')) {
        // Recursively parse to handle links inside italic
        elements.push(<em key={key}>{parseInlineMarkdown(innerContent, `${key}-inner`)}</em>)
      } else {
        elements.push(<em key={key}>{innerContent}</em>)
      }
    }
    // Code: `text` - render as-is without parsing links inside
    else if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      elements.push(<code key={key} className="bg-white/10 px-1 rounded">{part.slice(1, -1)}</code>)
    }
    // Plain text that might contain links
    else if (part.includes('[') && part.includes('](')) {
      // Parse any links in plain text segments
      elements.push(...parseInlineMarkdown(part, key))
    }
    // Plain text
    else {
      elements.push(<span key={key}>{part}</span>)
    }
  })
  
  return elements
}

// Parse inline markdown (bold, italic, code, links) and return React elements
function parseInlineMarkdown(text: string, keyPrefix: string = ''): ReactNode[] {
  const elements: ReactNode[] = []
  
  // Process text with a more robust approach - use exec to find links properly
  let remainingText = text
  let keyIndex = 0
  
  // Pattern for markdown link: [text](url)
  // URL can be: /path, http://..., https://..., mailto:..., etc.
  const linkRegex = /\[([^\]]+)\]\(([^\s\)]+)\)/g
  
  while (remainingText.length > 0) {
    const key = `${keyPrefix}-${keyIndex++}`
    linkRegex.lastIndex = 0
    const match = linkRegex.exec(remainingText)
    
    if (match && match.index === 0) {
      // Found a link at the start
      const [, linkText, url] = match
      const isInternal = url.startsWith('/')
      if (isInternal) {
        elements.push(
          <Link key={key} href={url} className="text-blue-400 hover:underline font-medium">
            {linkText}
          </Link>
        )
      } else {
        elements.push(
          <a key={key} href={url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline font-medium">
            {linkText}
          </a>
        )
      }
      remainingText = remainingText.slice(match[0].length)
    } else if (match) {
      // Found a link later - process text before it
      const textBefore = remainingText.slice(0, match.index)
      elements.push(...processInlineStyles(textBefore, `${key}-pre`))
      
      // Process the link
      const [, linkText, url] = match
      const isInternal = url.startsWith('/')
      if (isInternal) {
        elements.push(
          <Link key={`${key}-link`} href={url} className="text-blue-400 hover:underline font-medium">
            {linkText}
          </Link>
        )
      } else {
        elements.push(
          <a key={`${key}-link`} href={url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline font-medium">
            {linkText}
          </a>
        )
      }
      remainingText = remainingText.slice(match.index + match[0].length)
    } else {
      // No more links - process rest with inline styles
      elements.push(...processInlineStyles(remainingText, key))
      break
    }
  }
  
  return elements
}

// Parse full markdown text and return React elements
function MarkdownContent({ text }: { text: string }) {
  const lines = text.split('\n')
  const elements: ReactNode[] = []
  let listItems: ReactNode[] = []
  let listType: 'ul' | 'ol' | null = null
  let keyCounter = 0
  
  const flushList = () => {
    if (listItems.length > 0 && listType) {
      const ListTag = listType
      elements.push(
        <ListTag key={`list-${keyCounter++}`} className={`${listType === 'ul' ? 'list-disc' : 'list-decimal'} list-inside ml-4 my-1`}>
          {listItems}
        </ListTag>
      )
      listItems = []
      listType = null
    }
  }
  
  lines.forEach((line, lineIndex) => {
    const trimmed = line.trim()
    
    // Unordered list item: * text
    if (trimmed.startsWith('* ')) {
      if (listType !== 'ul') {
        flushList()
        listType = 'ul'
      }
      const content = trimmed.substring(2)
      listItems.push(<li key={`li-${lineIndex}`} className="mb-1">{parseInlineMarkdown(content, `li-${lineIndex}`)}</li>)
    }
    // Ordered list item: 1. text
    else if (trimmed.match(/^\d+\. /)) {
      if (listType !== 'ol') {
        flushList()
        listType = 'ol'
      }
      const content = trimmed.replace(/^\d+\. /, '')
      listItems.push(<li key={`li-${lineIndex}`} className="mb-1">{parseInlineMarkdown(content, `li-${lineIndex}`)}</li>)
    }
    // Regular paragraph
    else {
      flushList()
      if (trimmed) {
        elements.push(<p key={`p-${lineIndex}`} className="mb-1">{parseInlineMarkdown(trimmed, `p-${lineIndex}`)}</p>)
      }
    }
  })
  
  flushList()
  
  return <>{elements}</>
}

interface Message {
  id: string
  type: 'user' | 'ai'
  content: string
  timestamp: number
}

export function LiveChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isSending, setIsSending] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const getOrCreateSessionId = useCallback(() => {
    let id = localStorage.getItem('ai_chat_session_id')
    if (!id) {
      id = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      localStorage.setItem('ai_chat_session_id', id)
    }
    return id
  }, [])

  const suggestedQuestions = [
    "What services do you offer?",
    "How much can I save with your staffing services?",
    "Tell me about your digital marketing results",
    "How can you help grow my e-commerce business?"
  ]

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const now = Date.now()
      const welcomeMessage: Message = {
        id: '1',
        type: 'ai',
        content: "Hello! I'm your AI assistant for Expert Solution Outsourcing. I can help you navigate our services, find information, and connect with the right team. How can I assist you today?",
        timestamp: now
      }
      setMessages([welcomeMessage])
    }
  }, [isOpen, messages.length])

  const handleSuggestedQuestion = (question: string) => {
    setInputValue(question)
    handleSendMessage()
  }

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, scrollToBottom, isOpen])

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    setIsSending(true)
    
    const now = Date.now()
    const userMessage: Message = {
      id: now.toString(),
      type: 'user',
      content: inputValue,
      timestamp: now
    }
    
    setMessages(prev => [...prev, userMessage])
    const messageToSend = inputValue
    setInputValue("")
    
    try {
      const response = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: messageToSend,
          chatHistory: messages.slice(-10)
        }),
      })

      const data = await response.json()
      
      const aiMessage: Message = {
        id: (now + 1).toString(),
        type: 'ai',
        content: data.response || data.fallbackMessage || "I apologize, but I couldn't generate a response. Please try again.",
        timestamp: Date.now()
      }
      
      setMessages(prev => [...prev, aiMessage])
      setIsSending(false)
    } catch (error) {
      console.error('AI chat error:', error)
      const errorMessage: Message = {
        id: (now + 1).toString(),
        type: 'ai',
        content: "I apologize, but I'm having trouble connecting right now. Please try again or contact our team directly at support@expertsolutionoutsourcingbpo.com",
        timestamp: Date.now()
      }
      setMessages(prev => [...prev, errorMessage])
      setIsSending(false)
    }
  }

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    })
  }

  if (!isOpen) {
    return (
      <div className="fixed bottom-8 right-8 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="relative bg-gradient-to-br from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-full p-5 shadow-2xl hover:shadow-indigo-500/30 transition-all duration-500 group scale-100 hover:scale-105"
        >
          <Sparkles className="w-7 h-7 group-hover:rotate-12 transition-transform duration-300" />
          <div className="absolute inset-0 rounded-full bg-white/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </Button>

        <div className="absolute bottom-24 right-0 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-5 max-w-sm opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 border border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white bg-green-400 animate-pulse"></div>
            </div>
            <div>
              <span className="font-bold text-gray-900 text-sm">AI Assistance</span>
              <p className="text-xs font-medium text-gray-500">Ask me anything</p>
            </div>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            Get instant help with navigation, services, or connect with our team!
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed bottom-8 right-8 z-50 w-[420px] max-w-[calc(100vw-4rem)]">
      <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white p-5 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white bg-green-400 animate-pulse"></div>
                </div>
                <div>
                  <h3 className="font-bold text-lg">AI Assistance</h3>
                  <p className="text-xs text-white/90 font-medium flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-green-400 rounded-full inline-block animate-pulse"></span>
                    Online & Ready
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 p-2 h-9 w-9 rounded-lg transition-all hover:scale-105 hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="h-[28rem] overflow-y-auto p-5 space-y-4 bg-gradient-to-b from-slate-800/50 to-slate-900/50 scrollbar-thin scrollbar-thumb-slate-600/50 scrollbar-track-transparent">
              {messages.map((message, index) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                    <div className="flex items-center gap-2 mb-1.5">
                      {message.type === 'ai' ? (
                        <>
                          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                            <Sparkles className="w-3.5 h-3.5 text-white" />
                          </div>
                          <span className="text-xs font-medium text-gray-400">AI Assistant</span>
                        </>
                      ) : (
                        <>
                          <span className="text-xs font-medium text-gray-400">You</span>
                          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-gray-500 to-gray-600 flex items-center justify-center">
                            <User className="w-3.5 h-3.5 text-white" />
                          </div>
                        </>
                      )}
                      <span className="text-xs text-gray-500">{formatTime(message.timestamp)}</span>
                    </div>
                    <div
                      className={`rounded-2xl px-4 py-2.5 shadow-sm ${
                        message.type === 'user'
                          ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-indigo-500/20'
                          : 'bg-white/10 border border-white/20 text-gray-200 backdrop-blur-sm shadow-gray-100'
                      }`}
                    >
                      <div className="text-sm leading-relaxed">
                        <MarkdownContent text={message.content} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {messages.length === 1 && messages[0].type === 'ai' && !isSending && (
                <div className="flex flex-col gap-2 mt-4">
                  <p className="text-xs text-gray-500 font-medium">Click a question to get started:</p>
                  {suggestedQuestions.map((question, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestedQuestion(question)}
                      className="text-left text-sm bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30 text-gray-200 px-4 py-3 rounded-xl transition-all duration-200 hover:scale-[1.02]"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              )}
              {isSending && (
                <div className="flex justify-start">
                  <div className="max-w-[85%]">
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                        <Sparkles className="w-3.5 h-3.5 text-white" />
                      </div>
                      <span className="text-xs font-medium text-gray-400">AI Assistant</span>
                    </div>
                    <div className="rounded-2xl p-4 bg-white/10 border border-white/20 text-gray-200 backdrop-blur-sm">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 bg-gradient-to-t from-slate-800/50 to-slate-900/50 border-t border-white/10">
              <div className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask about our services..."
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  disabled={isSending}
                  style={{ outline: 'none', outlineColor: 'transparent', boxShadow: 'none' }}
                  className="flex-1 h-11 rounded-xl bg-white/10 border-white/20 hover:border-white/30 focus:border-indigo-500/50 !outline-none !ring-offset-0 !ring-0 !shadow-none focus:!outline-none focus:!ring-0 focus:!ring-offset-0 focus:!shadow-none transition-all text-gray-200 placeholder:text-gray-500"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isSending}
                  size="sm"
                  className="h-11 w-11 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {isSending ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <Send className="w-5 h-5 text-white" />
                  )}
                </Button>
              </div>

              <div className="flex items-center gap-2 mt-3 text-xs px-1 text-gray-500">
                <Sparkles className="w-3.5 h-3.5" />
                <span className="font-medium">
                  Powered by AI • Instant responses
                </span>
              </div>
            </div>
      </div>
    </div>
  )
}
