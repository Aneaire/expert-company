"use client"

import { useRouter, useParams } from "next/navigation"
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
import { ArrowLeft, User as UserIcon, Send, Trash2 } from "lucide-react"
import { useMutation, useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import { Id } from "@/convex/_generated/dataModel"
import { toast } from "sonner"
import { useState, useEffect, useRef } from "react"

export default function ConversationDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [adminReply, setAdminReply] = useState("")
  const [isSending, setIsSending] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)

  const conversation = useQuery(api.messages.getConversationById, {
    conversationId: params.conversationId as Id<"conversations">
  })
  const addMessage = useMutation(api.messages.addMessage)
  const deleteConversation = useMutation(api.messages.deleteConversation)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [conversation, conversation?.messages?.length])

  const handleSendReply = async () => {
    if (!adminReply.trim() || !conversation) return

    setIsSending(true)
    
    try {
      await addMessage({
        sessionId: conversation.sessionId,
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
    } catch {
      toast.error("Failed to send reply")
      setIsSending(false)
    }
  }

  const handleDeleteConversation = async () => {
    try {
      await deleteConversation({ conversationId: params.conversationId as Id<"conversations"> })
      toast.success("Conversation deleted")
      router.push("/admin/chat")
    } catch {
      toast.error("Failed to delete conversation")
    } finally {
      setDeleteDialogOpen(false)
    }
  }

  if (!conversation) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-950/20 to-slate-900 flex items-center justify-center">
        <div className="text-center text-gray-400">Loading...</div>
      </div>
    )
  }

  return (
    <div className="h-screen overflow-hidden bg-gradient-to-b from-slate-900 via-purple-950/20 to-slate-900 flex flex-col">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex-shrink-0">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/admin/chat")}
                className="text-gray-400 hover:text-white"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="flex items-center gap-2">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-2 shadow-lg shadow-purple-500/20">
                  <UserIcon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-white">Conversation</h1>
                  <p className="text-xs text-gray-400 font-mono">{conversation.sessionId}</p>
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setDeleteDialogOpen(true)}
              className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
            >
              <Trash2 className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-4 flex-1 overflow-hidden">
        <div className="max-w-3xl mx-auto h-full">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-3xl border border-white/10 shadow-lg overflow-hidden flex flex-col h-full">
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-slate-900/30 to-slate-900/50 scrollbar-thin scrollbar-thumb-slate-700/50 scrollbar-track-transparent">
            {conversation.messages.map((msg, index: number) => (
              <div
                key={`${msg.id}-${index}`}
                className={`flex ${msg.type === 'user' ? 'justify-start' : 'justify-end'}`}
              >
                <div className="max-w-[85%]">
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
                    <span className="hidden sm:inline">Sending...</span>
                  </div>
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </Button>
            </div>
          </div>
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
