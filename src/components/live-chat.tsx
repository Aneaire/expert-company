"use client"

import { useState, useEffect, useRef, useCallback, ReactNode } from "react"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { MessageSquare, X, Send, User, Sparkles } from "lucide-react"

// Helper function to process bold, italic, and code within text segments
function processInlineStyles(text: string, keyPrefix: string): ReactNode[] {
  const elements: ReactNode[] = []
  const regex = /(\*\*[\s\S]*?\*\*|\*[\s\S]*?\*|`[\s\S]*?`)/g
  const parts = text.split(regex)

  parts.forEach((part, index) => {
    if (!part) return
    const key = `${keyPrefix}-${index}`

    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      const innerContent = part.slice(2, -2)
      if (innerContent.includes('[') && innerContent.includes('](')) {
        elements.push(<strong key={key}>{parseInlineMarkdown(innerContent, `${key}-inner`)}</strong>)
      } else {
        elements.push(<strong key={key}>{innerContent}</strong>)
      }
    } else if (part.startsWith('*') && part.endsWith('*') && !part.startsWith('**') && part.length > 2) {
      const innerContent = part.slice(1, -1)
      if (innerContent.includes('[') && innerContent.includes('](')) {
        elements.push(<em key={key}>{parseInlineMarkdown(innerContent, `${key}-inner`)}</em>)
      } else {
        elements.push(<em key={key}>{innerContent}</em>)
      }
    } else if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      elements.push(<code key={key} className="bg-brand/10 text-brand px-1">{part.slice(1, -1)}</code>)
    } else if (part.includes('[') && part.includes('](')) {
      elements.push(...parseInlineMarkdown(part, key))
    } else {
      elements.push(<span key={key}>{part}</span>)
    }
  })

  return elements
}

function parseInlineMarkdown(text: string, keyPrefix: string = ''): ReactNode[] {
  const elements: ReactNode[] = []
  let remainingText = text
  let keyIndex = 0
  const linkRegex = /\[([^\]]+)\]\(([^\s\)]+)\)/g

  while (remainingText.length > 0) {
    const key = `${keyPrefix}-${keyIndex++}`
    linkRegex.lastIndex = 0
    const match = linkRegex.exec(remainingText)

    if (match && match.index === 0) {
      const [, linkText, url] = match
      const isInternal = url.startsWith('/')
      if (isInternal) {
        elements.push(
          <Link key={key} href={url} className="text-brand hover:text-brand-hover underline font-medium">
            {linkText}
          </Link>
        )
      } else {
        elements.push(
          <a key={key} href={url} target="_blank" rel="noopener noreferrer" className="text-brand hover:text-brand-hover underline font-medium">
            {linkText}
          </a>
        )
      }
      remainingText = remainingText.slice(match[0].length)
    } else if (match) {
      const textBefore = remainingText.slice(0, match.index)
      elements.push(...processInlineStyles(textBefore, `${key}-pre`))
      const [, linkText, url] = match
      const isInternal = url.startsWith('/')
      if (isInternal) {
        elements.push(
          <Link key={`${key}-link`} href={url} className="text-brand hover:text-brand-hover underline font-medium">
            {linkText}
          </Link>
        )
      } else {
        elements.push(
          <a key={`${key}-link`} href={url} target="_blank" rel="noopener noreferrer" className="text-brand hover:text-brand-hover underline font-medium">
            {linkText}
          </a>
        )
      }
      remainingText = remainingText.slice(match.index + match[0].length)
    } else {
      elements.push(...processInlineStyles(remainingText, key))
      break
    }
  }

  return elements
}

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
    if (trimmed.startsWith('* ')) {
      if (listType !== 'ul') { flushList(); listType = 'ul' }
      listItems.push(<li key={`li-${lineIndex}`} className="mb-1">{parseInlineMarkdown(trimmed.substring(2), `li-${lineIndex}`)}</li>)
    } else if (trimmed.match(/^\d+\. /)) {
      if (listType !== 'ol') { flushList(); listType = 'ol' }
      listItems.push(<li key={`li-${lineIndex}`} className="mb-1">{parseInlineMarkdown(trimmed.replace(/^\d+\. /, ''), `li-${lineIndex}`)}</li>)
    } else {
      flushList()
      if (trimmed) elements.push(<p key={`p-${lineIndex}`} className="mb-1">{parseInlineMarkdown(trimmed, `p-${lineIndex}`)}</p>)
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

  const suggestedQuestions = [
    "What services do you offer?",
    "How much can I save with your staffing services?",
    "Tell me about your digital marketing results",
    "How can AI automation help my business?"
  ]

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const now = Date.now()
      setMessages([{
        id: '1',
        type: 'ai',
        content: "Hello! I'm your AI assistant for Expert Solution Outsourcing. I can help you navigate our services, find information, and connect with the right team. How can I assist you today?",
        timestamp: now
      }])
    }
  }, [isOpen, messages.length])

  const handleSuggestedQuestion = (question: string) => {
    setInputValue(question)
    handleSendMessage()
  }

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [])

  useEffect(() => { scrollToBottom() }, [messages, scrollToBottom, isOpen])

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return
    setIsSending(true)
    const now = Date.now()
    const userMessage: Message = { id: now.toString(), type: 'user', content: inputValue, timestamp: now }
    setMessages(prev => [...prev, userMessage])
    const messageToSend = inputValue
    setInputValue("")

    try {
      const response = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: messageToSend, chatHistory: messages.slice(-10) }),
      })
      const data = await response.json()
      setMessages(prev => [...prev, {
        id: (now + 1).toString(),
        type: 'ai',
        content: data.response || data.fallbackMessage || "I apologize, but I couldn't generate a response. Please try again.",
        timestamp: Date.now()
      }])
    } catch (error) {
      console.error('AI chat error:', error)
      setMessages(prev => [...prev, {
        id: (now + 1).toString(),
        type: 'ai',
        content: "I apologize, but I'm having trouble connecting right now. Please try again or contact our team directly at support@expertsolutionoutsourcingbpo.com",
        timestamp: Date.now()
      }])
    } finally {
      setIsSending(false)
    }
  }

  const formatTime = (timestamp: number) =>
    new Date(timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })

  if (!isOpen) {
    return (
      <div className="fixed bottom-8 right-8 z-50 group">
        <button
          onClick={() => setIsOpen(true)}
          className="relative w-14 h-14 bg-brand hover:bg-brand-hover text-primary-foreground flex items-center justify-center transition-colors duration-[var(--duration-fast)] rounded-[3px]"
          aria-label="Open AI chat"
        >
          <Sparkles className="w-6 h-6" />
        </button>

        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-3 bg-background border border-border p-4 w-64 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-brand flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <div>
              <span className="font-semibold text-foreground text-sm">AI Assistant</span>
              <p className="text-xs text-muted-foreground">Instant answers</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Get help with services, pricing, or connect with our team.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed bottom-8 right-8 z-50 w-[400px] max-w-[calc(100vw-4rem)]">
      <div className="bg-background border border-border overflow-hidden flex flex-col" style={{ maxHeight: 'calc(100vh - 6rem)' }}>
        {/* Header */}
        <div className="bg-brand text-primary-foreground p-4 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary-foreground/15 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-sm">AI Assistant</h3>
              <p className="text-xs text-primary-foreground/70 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-primary-foreground rounded-full inline-block"></span>
                Online
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-primary-foreground/70 hover:text-primary-foreground transition-colors p-1"
            aria-label="Close chat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="h-[28rem] overflow-y-auto p-4 space-y-4 bg-background flex-1">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className="max-w-[85%]">
                <div className="flex items-center gap-2 mb-1">
                  {message.type === 'ai' ? (
                    <>
                      <div className="w-6 h-6 bg-brand flex items-center justify-center flex-shrink-0">
                        <Sparkles className="w-3 h-3 text-primary-foreground" />
                      </div>
                      <span className="text-xs font-medium text-brand">AI Assistant</span>
                    </>
                  ) : (
                    <>
                      <span className="text-xs font-medium text-muted-foreground">You</span>
                      <div className="w-6 h-6 bg-surface border border-border flex items-center justify-center flex-shrink-0">
                        <User className="w-3 h-3 text-muted-foreground" />
                      </div>
                    </>
                  )}
                  <span className="text-xs text-muted-foreground">{formatTime(message.timestamp)}</span>
                </div>
                <div
                  className={`px-4 py-3 text-sm leading-relaxed ${
                    message.type === 'user'
                      ? 'bg-brand text-primary-foreground'
                      : 'bg-surface border border-border text-foreground'
                  }`}
                >
                  <MarkdownContent text={message.content} />
                </div>
              </div>
            </div>
          ))}

          {/* Suggested questions */}
          {messages.length === 1 && messages[0].type === 'ai' && !isSending && (
            <div className="flex flex-col gap-2 mt-4">
              <p className="text-xs text-muted-foreground font-medium">Quick questions:</p>
              {suggestedQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestedQuestion(question)}
                  className="text-left text-sm bg-surface border border-border text-foreground px-4 py-2.5 hover:bg-secondary transition-colors duration-[var(--duration-fast)]"
                >
                  {question}
                </button>
              ))}
            </div>
          )}

          {/* Typing indicator */}
          {isSending && (
            <div className="flex justify-start">
              <div className="max-w-[85%]">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-6 h-6 bg-brand flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-3 h-3 text-primary-foreground" />
                  </div>
                  <span className="text-xs font-medium text-brand">AI Assistant</span>
                </div>
                <div className="bg-surface border border-border px-4 py-3">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-3 border-t border-border bg-surface flex-shrink-0">
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about our services..."
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              disabled={isSending}
              className="flex-1 bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-brand focus:ring-brand"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isSending}
              className="w-10 h-10 bg-brand hover:bg-brand-hover disabled:opacity-50 text-primary-foreground flex items-center justify-center transition-colors duration-[var(--duration-fast)] flex-shrink-0"
            >
              {isSending ? (
                <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </button>
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs text-muted-foreground px-1">
            <Sparkles className="w-3 h-3" />
            <span>Powered by AI</span>
          </div>
        </div>
      </div>
    </div>
  )
}
