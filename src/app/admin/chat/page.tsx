"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { MessageSquare, Check, Clock, User as UserIcon, Send, Trash2, Search, Mail, X } from "lucide-react"
import { useMutation, useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import { Id } from "@/convex/_generated/dataModel"
import { toast } from "sonner"

export default function AdminChatPage() {
  const router = useRouter()
  const [isMobile, setIsMobile] = useState(false)
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)
  const [adminReply, setAdminReply] = useState("")
  const [isSending, setIsSending] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [conversationToDelete, setConversationToDelete] = useState<Id<"conversations"> | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const conversations = useQuery(api.messages.getAllConversations)
  const addMessage = useMutation(api.messages.addMessage)
  const deleteConversation = useMutation(api.messages.deleteConversation)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Filter and sort conversations
  const filteredConversations = conversations
    ?.filter((conv: { userEmail?: string; sessionId: string; messages: Array<{ content: string }> }) => {
      if (!searchQuery.trim()) return true
      const query = searchQuery.toLowerCase()
      // Search by email, sessionId, or message content
      const matchesEmail = conv.userEmail?.toLowerCase().includes(query)
      const matchesSessionId = conv.sessionId.toLowerCase().includes(query)
      const matchesContent = conv.messages.some((msg: { content: string }) => 
        msg.content.toLowerCase().includes(query)
      )
      return matchesEmail || matchesSessionId || matchesContent
    })
    ?.sort((a: { messages: Array<{ timestamp?: number }>; updatedAt: number }, b: { messages: Array<{ timestamp?: number }>; updatedAt: number }) => {
      const aLastMsg = a.messages[a.messages.length - 1]
      const bLastMsg = b.messages[b.messages.length - 1]
      const aTime = aLastMsg?.timestamp || a.updatedAt
      const bTime = bLastMsg?.timestamp || b.updatedAt
      return bTime - aTime
    })

  const selectedConv = conversations?.find((c: { _id: string }) => c._id === selectedConversation)
  const hasAdminReply = selectedConv?.messages.slice(1).some((msg: { type: string }) => msg.type === 'admin')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [selectedConv, selectedConv?.messages?.length])

  const handleSendReply = async () => {
    if (!adminReply.trim() || !selectedConversation) return

    setIsSending(true)
    
    try {
      await addMessage({
        sessionId: (selectedConv as { sessionId: string }).sessionId,
        message: {
          id: Date.now().toString(),
          type: 'admin',
          content: adminReply,
          timestamp: Date.now()
        }
      })

      toast.success("Reply sent successfully!")
      setAdminReply("")
      setIsSending(false)
    } catch (error) {
      toast.error("Failed to send reply")
      setIsSending(false)
    }
  }

  const openDeleteDialog = (conversationId: Id<"conversations">) => {
    setConversationToDelete(conversationId)
    setDeleteDialogOpen(true)
  }

  const handleDeleteConversation = async () => {
    if (!conversationToDelete) return

    try {
      await deleteConversation({ conversationId: conversationToDelete })
      toast.success("Conversation deleted")
      if (selectedConversation === conversationToDelete) {
        setSelectedConversation(null)
      }
    } catch {
      toast.error("Failed to delete conversation")
    } finally {
      setDeleteDialogOpen(false)
      setConversationToDelete(null)
    }
  }

  // Get display name for conversation (email or sessionId)
  const getConversationName = (conv: { userEmail?: string; sessionId: string }) => {
    if (conv.userEmail) {
      return conv.userEmail
    }
    return conv.sessionId
  }

  // Format timestamp to relative time
  const formatRelativeTime = (timestamp: number) => {
    const now = Date.now()
    const diff = now - timestamp
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return 'Just now'
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    if (days < 7) return `${days}d ago`

    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="h-screen overflow-hidden bg-gradient-to-b from-slate-900 via-purple-950/20 to-slate-900 flex flex-col">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-2 shadow-lg shadow-purple-500/20">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Chat Admin Dashboard</h1>
              <p className="text-xs text-gray-400">Manage and respond to user inquiries</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-slate-800/50 px-3 py-1.5 rounded-lg border border-white/10">
            <MessageSquare className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-semibold text-white">
              {conversations?.length || 0} conversations
            </span>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-4 flex-1 min-h-0">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
          <div className="lg:col-span-1 h-full min-h-0 flex flex-col">
            {/* Search Bar */}
            <div className="mb-4 flex-shrink-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search by email, session, or message..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-10 bg-slate-800/50 border-white/10 text-white placeholder-gray-500 focus:border-purple-500/50 focus:ring-purple-500/20"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              {searchQuery && (
                <p className="text-xs text-gray-500 mt-2 px-1">
                  Found {filteredConversations?.length || 0} conversation{filteredConversations?.length !== 1 ? 's' : ''}
                </p>
              )}
            </div>

            <div className="space-y-3 flex-1 overflow-y-auto pr-2 pl-1">
              {filteredConversations?.length === 0 ? (
                <div className="text-center py-8 text-gray-500 bg-slate-800/30 rounded-2xl border border-white/5">
                  <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p className="text-sm">
                    {searchQuery ? "No conversations match your search" : "No conversations found"}
                  </p>
                </div>
              ) : (
                filteredConversations?.map((conv: { _id: string; userEmail?: string; sessionId: string; messages: Array<{ type: string; content: string; timestamp?: number }>; isBusinessHours: boolean; updatedAt: number }) => {
                  const convHasAdminReply = conv.messages.slice(1).some((msg: { type: string }) => msg.type === 'admin')
                  const displayName = getConversationName(conv)
                  const hasEmail = !!conv.userEmail

                  const lastMessageTime = conv.messages[conv.messages.length - 1]?.timestamp || conv.updatedAt

                  return (
                    <div
                      key={conv._id}
                      onClick={() => isMobile ? router.push(`/admin/chat/${conv._id}`) : setSelectedConversation(conv._id)}
                      className={`bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-white/10 p-4 cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.01] ${
                        !isMobile && selectedConversation === conv._id
                          ? 'ring-2 ring-purple-500/50 border-purple-500/30 shadow-lg shadow-purple-500/10'
                          : 'hover:bg-slate-800/70 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <div className="flex items-center gap-2 min-w-0">
                              {hasEmail ? (
                                <Mail className="w-4 h-4 text-purple-400 flex-shrink-0" />
                              ) : (
                                <UserIcon className="w-4 h-4 text-gray-400 flex-shrink-0" />
                              )}
                              <span className={`text-sm font-medium truncate ${hasEmail ? 'text-purple-300' : 'text-gray-400 font-mono text-xs'}`}>
                                {displayName}
                              </span>
                            </div>
                            <span className="text-xs text-gray-500 flex-shrink-0">
                              {formatRelativeTime(lastMessageTime)}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mb-2">
                            {convHasAdminReply ? (
                              <span className="flex items-center gap-1 text-xs font-semibold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full border border-emerald-400/20">
                                <Check className="w-3 h-3" />
                                In Progress
                              </span>
                            ) : (
                              <span className="flex items-center gap-1 text-xs font-semibold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20">
                                <Clock className="w-3 h-3" />
                                Pending
                              </span>
                            )}
                            {hasEmail && (
                              <span className="text-xs text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full border border-green-400/20">
                                Has Email
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-300 line-clamp-2 leading-relaxed">
                            {conv.messages[conv.messages.length - 1]?.content || 'No messages yet'}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            openDeleteDialog(conv._id as Id<"conversations">)
                          }}
                          className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-2 h-full min-h-0">
            {selectedConv ? (
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-3xl border border-white/10 shadow-lg overflow-hidden flex flex-col w-full min-h-0">
                <div className="p-6 border-b border-white/10 bg-slate-900/30 flex-shrink-0">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-semibold text-white mb-1">
                        Conversation Details
                      </h2>
                      <div className="flex flex-col gap-2 text-sm">
                        {(selectedConv as { userEmail?: string }).userEmail ? (
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-purple-400" />
                            <span className="text-purple-300 font-medium">
                              {(selectedConv as { userEmail: string }).userEmail}
                            </span>
                          </div>
                        ) : (
                          <span className="text-gray-400">
                            No email provided
                          </span>
                        )}
                        <span className="text-gray-500 text-xs">
                          Session: <span className="font-mono text-gray-400">{(selectedConv as { sessionId: string }).sessionId}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex-1 min-h-0 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-slate-900/30 to-slate-900/50 scrollbar-thin scrollbar-thumb-slate-700/50 scrollbar-track-transparent">
                  {(selectedConv as { messages: Array<{ id: string; type: string; content: string; timestamp: number }> }).messages.map((msg: { id: string; type: string; content: string; timestamp: number }, index: number) => (
                    <div
                      key={`${msg.id}-${index}`}
                      className={`flex ${msg.type === 'user' ? 'justify-start' : 'justify-end'}`}
                    >
                      <div className="max-w-[80%]">
                        <div className={`flex items-center gap-2 mb-1 ${msg.type === 'admin' ? 'flex-row-reverse' : ''}`}>
                          <span className="text-xs text-gray-500">
                            {new Date(msg.timestamp).toLocaleTimeString('en-US', { 
                              hour: '2-digit', 
                              minute: '2-digit',
                              hour12: true 
                            })}
                          </span>
                          {msg.type === 'admin' ? (
                            <span className="text-xs font-semibold text-purple-400">Admin</span>
                          ) : (
                            <span className="text-xs font-semibold text-gray-400">User</span>
                          )}
                        </div>
                        <div
                          className={`rounded-2xl p-4 shadow-lg ${
                            msg.type === 'user'
                              ? 'bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-purple-500/25'
                              : 'bg-slate-700/50 text-gray-100 border border-white/10'
                          }`}
                        >
                          <p className="text-sm leading-relaxed">{msg.content}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                <div className="p-4 border-t border-white/10 bg-slate-900/30 flex-shrink-0">
                  <div className="flex gap-2">
                    <Input
                      value={adminReply}
                      onChange={(e) => setAdminReply(e.target.value)}
                      placeholder="Type your admin reply..."
                      onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendReply()}
                      className="flex-1 h-12 bg-slate-900/50 border-white/10 focus:border-purple-500/50 focus:ring-purple-500/20 text-gray-100 placeholder:text-gray-500"
                    />
                    <Button
                      onClick={handleSendReply}
                      disabled={!adminReply.trim() || isSending}
                      size="lg"
                      className="h-12 px-6 bg-gradient-to-br from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg shadow-purple-500/25"
                    >
                      {isSending ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          Sending...
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <Send className="w-4 h-4" />
                          Send Reply
                        </div>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-3xl border border-white/10 shadow-lg flex items-center justify-center w-full">
                <div className="text-center">
                  <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/10">
                    <MessageSquare className="w-10 h-10 text-purple-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Select a Conversation
                  </h3>
                  <p className="text-gray-400">
                    Choose a conversation from the list to view and respond to messages
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="bg-slate-900 border-white/10">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">Delete Conversation</AlertDialogTitle>
            <AlertDialogDescription className="text-gray-400">
              Are you sure you want to delete this conversation? This action cannot be undone and all messages will be permanently removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-slate-800 border-white/10 text-gray-300 hover:bg-slate-700 hover:text-white">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConversation}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
