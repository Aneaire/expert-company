"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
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
import {
  Mail,
  User,
  MessageSquare,
  Filter,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  ArrowLeft,
  Search,
  Clock,
  Send,
  Inbox
} from "lucide-react"
import Link from "next/link"
import { useQuery, useMutation } from "convex/react"
import { api } from "../../../../convex/_generated/api"
import { Id } from "../../../../convex/_generated/dataModel"

type EmailStatus = "sent" | "partial" | "failed" | "pending"

type StatusConfigItem = {
  label: string
  color: string
  icon: typeof CheckCircle | typeof XCircle | typeof AlertCircle | typeof Clock
  bgColor: string
}

const statusConfig: Record<EmailStatus, StatusConfigItem> = {
  sent: {
    label: "Sent",
    color: "text-green-400",
    icon: CheckCircle,
    bgColor: "bg-green-400/10 border-green-400/20"
  },
  partial: {
    label: "Partial",
    color: "text-yellow-400",
    icon: AlertCircle,
    bgColor: "bg-yellow-400/10 border-yellow-400/20"
  },
  failed: {
    label: "Failed",
    color: "text-red-400",
    icon: XCircle,
    bgColor: "bg-red-400/10 border-red-400/20"
  },
  pending: {
    label: "Pending",
    color: "text-blue-400",
    icon: Clock,
    bgColor: "bg-blue-400/10 border-blue-400/20"
  }
}

export default function AdminEmailsPage() {
  const [statusFilter, setStatusFilter] = useState<EmailStatus | "all">("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [submissionToDelete, setSubmissionToDelete] = useState<Id<"emailSubmissions"> | null>(null)

  const submissions = useQuery(api.emailSubmissions.getAllSubmissions)
  const deleteSubmission = useMutation(api.emailSubmissions.deleteSubmission)

  // Filter submissions
  const filteredSubmissions = submissions?.filter(s => {
    const matchesStatus = statusFilter === "all" || s.status === statusFilter
    const matchesSearch = searchQuery === "" ||
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.consultationType?.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesStatus && matchesSearch
  }) || []

  // Calculate stats
  const stats = {
    total: submissions?.length || 0,
    sent: submissions?.filter(s => s.status === "sent").length || 0,
    partial: submissions?.filter(s => s.status === "partial").length || 0,
    failed: submissions?.filter(s => s.status === "failed").length || 0,
    pending: submissions?.filter(s => s.status === "pending").length || 0,
  }

  const openDeleteDialog = (id: Id<"emailSubmissions">) => {
    setSubmissionToDelete(id)
    setDeleteDialogOpen(true)
  }

  const handleDelete = async () => {
    if (!submissionToDelete) return
    try {
      await deleteSubmission({ id: submissionToDelete })
    } catch (error) {
      console.error("Failed to delete submission:", error)
    } finally {
      setDeleteDialogOpen(false)
      setSubmissionToDelete(null)
    }
  }

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    })
  }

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
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-950/20 to-slate-900">
      {/* Header */}
      <div className="border-b border-white/10 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/admin">
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl p-2 shadow-lg shadow-indigo-500/20">
                  <Inbox className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">Email Submissions</h1>
                  <p className="text-xs text-gray-400">Contact form submissions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-8">
          <div className="bg-slate-800/50 border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Mail className="w-4 h-4 text-indigo-400" />
              <span className="text-sm text-gray-400">Total</span>
            </div>
            <p className="text-2xl font-bold text-white">{stats.total}</p>
          </div>
          <div className="bg-slate-800/50 border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span className="text-sm text-gray-400">Sent</span>
            </div>
            <p className="text-2xl font-bold text-green-400">{stats.sent}</p>
          </div>
          <div className="bg-slate-800/50 border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-4 h-4 text-yellow-400" />
              <span className="text-sm text-gray-400">Partial</span>
            </div>
            <p className="text-2xl font-bold text-yellow-400">{stats.partial}</p>
          </div>
          <div className="bg-slate-800/50 border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <XCircle className="w-4 h-4 text-red-400" />
              <span className="text-sm text-gray-400">Failed</span>
            </div>
            <p className="text-2xl font-bold text-red-400">{stats.failed}</p>
          </div>
          <div className="bg-slate-800/50 border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-gray-400">Pending</span>
            </div>
            <p className="text-2xl font-bold text-blue-400">{stats.pending}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search by name, email, or message..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-slate-800/50 border-white/10 text-white placeholder-gray-500"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={statusFilter === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setStatusFilter("all")}
              className={statusFilter === "all"
                ? "bg-indigo-600 hover:bg-indigo-700"
                : "border-white/10 text-gray-300 hover:bg-white/10"}
            >
              <Filter className="w-4 h-4 mr-1" />
              All
            </Button>
            {(Object.keys(statusConfig) as EmailStatus[]).map((status) => {
              const config = statusConfig[status]
              const Icon = config.icon
              return (
                <Button
                  key={status}
                  variant={statusFilter === status ? "default" : "outline"}
                  size="sm"
                  onClick={() => setStatusFilter(status)}
                  className={statusFilter === status
                    ? "bg-indigo-600 hover:bg-indigo-700"
                    : "border-white/10 text-gray-300 hover:bg-white/10"}
                >
                  <Icon className={`w-4 h-4 mr-1 ${config.color}`} />
                  {config.label}
                </Button>
              )
            })}
          </div>
        </div>

        {/* Submissions List */}
        <div className="space-y-4">
          {filteredSubmissions.length === 0 ? (
            <div className="text-center py-16 bg-slate-800/30 rounded-2xl border border-white/5">
              <Mail className="w-12 h-12 mx-auto mb-4 text-gray-600" />
              <h3 className="text-lg font-semibold text-white mb-2">No submissions found</h3>
              <p className="text-gray-400 text-sm">
                {searchQuery || statusFilter !== "all"
                  ? "Try adjusting your filters"
                  : "Email submissions will appear here"}
              </p>
            </div>
          ) : (
            <AnimatePresence>
              {filteredSubmissions.map((submission) => {
                const status = submission.status as EmailStatus
                const config = statusConfig[status] || statusConfig.pending
                const StatusIcon = config.icon
                const isExpanded = expandedId === submission._id

                return (
                  <motion.div
                    key={submission._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-slate-800/50 border border-white/10 rounded-xl overflow-hidden"
                  >
                    {/* Header Row */}
                    <div
                      className="p-4 cursor-pointer hover:bg-white/5 transition-colors"
                      onClick={() => setExpandedId(isExpanded ? null : submission._id)}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="flex items-center gap-2">
                              <User className="w-4 h-4 text-gray-400" />
                              <span className="font-medium text-white">{submission.name}</span>
                            </div>
                            <Badge className={`${config.bgColor} ${config.color} border`}>
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {config.label}
                            </Badge>
                            <span className="text-xs text-gray-500">
                              {formatRelativeTime(submission.createdAt)}
                            </span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-400">
                            <span className="flex items-center gap-1">
                              <Mail className="w-3.5 h-3.5" />
                              {submission.email}
                            </span>
                            {submission.consultationType && (
                              <span className="flex items-center gap-1">
                                <MessageSquare className="w-3.5 h-3.5" />
                                {submission.consultationType}
                              </span>
                            )}
                          </div>
                          <p className="mt-2 text-sm text-gray-300 line-clamp-2">
                            {submission.message}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              openDeleteDialog(submission._id)
                            }}
                            className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                          {isExpanded ? (
                            <ChevronUp className="w-5 h-5 text-gray-400" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-400" />
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Expanded Content */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="border-t border-white/10"
                        >
                          <div className="p-4 bg-slate-900/50">
                            <div className="grid gap-4 sm:grid-cols-2">
                              {/* Details */}
                              <div className="space-y-3">
                                <h4 className="font-semibold text-white text-sm">Details</h4>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-gray-400">Submitted:</span>
                                    <span className="text-white">{formatDate(submission.createdAt)}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-400">Subject:</span>
                                    <span className="text-white">{submission.subject || "N/A"}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-400">Email to Support:</span>
                                    <span className={submission.emailSentToSupport ? "text-green-400" : "text-red-400"}>
                                      {submission.emailSentToSupport ? "Sent" : "Failed"}
                                    </span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-400">Email to User:</span>
                                    <span className={submission.emailSentToUser ? "text-green-400" : "text-red-400"}>
                                      {submission.emailSentToUser ? "Sent" : "Failed"}
                                    </span>
                                  </div>
                                  {submission.errorMessage && (
                                    <div className="mt-2 p-2 bg-red-500/10 border border-red-500/20 rounded-lg">
                                      <span className="text-red-400 text-xs">{submission.errorMessage}</span>
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Full Message */}
                              <div className="space-y-3">
                                <h4 className="font-semibold text-white text-sm">Full Message</h4>
                                <div className="p-3 bg-slate-800/50 rounded-lg border border-white/5">
                                  <p className="text-sm text-gray-300 whitespace-pre-wrap">
                                    {submission.message}
                                  </p>
                                </div>
                              </div>
                            </div>

                            {/* Actions */}
                            <div className="mt-4 flex gap-2">
                              <a href={`mailto:${submission.email}`}>
                                <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                                  <Send className="w-4 h-4 mr-2" />
                                  Reply via Email
                                </Button>
                              </a>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* Delete Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="bg-slate-900 border-white/10">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">Delete Submission</AlertDialogTitle>
            <AlertDialogDescription className="text-gray-400">
              Are you sure you want to delete this email submission? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-slate-800 border-white/10 text-gray-300 hover:bg-slate-700 hover:text-white">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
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
