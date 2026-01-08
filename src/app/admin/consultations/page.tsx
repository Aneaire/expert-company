"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { 
  Calendar, 
  Clock, 
  Mail, 
  Phone, 
  Building2, 
  User, 
  Globe,
  MessageSquare,
  Filter,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  ArrowLeft,
  Search,
  FileText,
  Loader2
} from "lucide-react"
import Link from "next/link"
import { useQuery, useMutation } from "convex/react"
import { api } from "../../../../convex/_generated/api"
import { Id } from "../../../../convex/_generated/dataModel"

type ConsultationStatus = "pending" | "confirmed" | "completed" | "cancelled"

type StatusConfigItem = { 
  label: string
  color: string
  icon: typeof CheckCircle | typeof XCircle | typeof AlertCircle
  bgColor: string 
}

const statusConfig: Record<ConsultationStatus, StatusConfigItem> = {
  pending: { 
    label: "Pending", 
    color: "text-yellow-400", 
    icon: AlertCircle,
    bgColor: "bg-yellow-400/10 border-yellow-400/20"
  },
  confirmed: { 
    label: "Confirmed", 
    color: "text-blue-400", 
    icon: CheckCircle,
    bgColor: "bg-blue-400/10 border-blue-400/20"
  },
  completed: { 
    label: "Completed", 
    color: "text-green-400", 
    icon: CheckCircle,
    bgColor: "bg-green-400/10 border-green-400/20"
  },
  cancelled: { 
    label: "Cancelled", 
    color: "text-red-400", 
    icon: XCircle,
    bgColor: "bg-red-400/10 border-red-400/20"
  }
}

export default function AdminConsultationsPage() {
  const [statusFilter, setStatusFilter] = useState<ConsultationStatus | "all">("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null)
  const [notesValue, setNotesValue] = useState("")
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const consultations = useQuery(api.consultations.getAllConsultations)
  const stats = useQuery(api.consultations.getConsultationStats)
  const updateStatus = useMutation(api.consultations.updateConsultationStatus)
  const updateNotes = useMutation(api.consultations.updateAdminNotes)
  const deleteConsultation = useMutation(api.consultations.deleteConsultation)

  // Filter consultations
  const filteredConsultations = consultations?.filter(c => {
    const matchesStatus = statusFilter === "all" || c.status === statusFilter
    const matchesSearch = searchQuery === "" || 
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.consultationTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.company?.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesStatus && matchesSearch
  }) || []

  const handleStatusChange = async (consultationId: Id<"consultations">, newStatus: ConsultationStatus) => {
    try {
      await updateStatus({ consultationId, status: newStatus })
    } catch (error) {
      console.error("Failed to update status:", error)
    }
  }

  const handleSaveNotes = async (consultationId: Id<"consultations">) => {
    try {
      await updateNotes({ consultationId, adminNotes: notesValue })
      setEditingNotesId(null)
    } catch (error) {
      console.error("Failed to save notes:", error)
    }
  }

  const handleDelete = async (consultationId: Id<"consultations">) => {
    try {
      setDeletingId(consultationId)
      await deleteConsultation({ consultationId })
    } catch (error) {
      console.error("Failed to delete consultation:", error)
    } finally {
      setDeletingId(null)
    }
  }

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    } catch {
      return dateString
    }
  }

  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-indigo-950/40 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link 
            href="/admin"
            className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Admin
          </Link>
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                Consultation Manager
              </h1>
              <p className="text-gray-400">
                Manage consultation bookings and schedule meetings
              </p>
            </div>
            <Button
              onClick={() => window.location.reload()}
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </Button>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-8"
        >
          {[
            { label: "Total", value: stats?.total || 0, color: "from-indigo-500 to-purple-500" },
            { label: "Pending", value: stats?.pending || 0, color: "from-yellow-500 to-orange-500" },
            { label: "Confirmed", value: stats?.confirmed || 0, color: "from-blue-500 to-cyan-500" },
            { label: "Completed", value: stats?.completed || 0, color: "from-green-500 to-emerald-500" },
            { label: "Cancelled", value: stats?.cancelled || 0, color: "from-red-500 to-pink-500" },
          ].map((stat) => (
            <div 
              key={stat.label}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-white/10 p-4"
            >
              <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
              <p className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.value}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-white/10 p-4 mb-6"
        >
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by name, email, company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-slate-900/50 border-white/10 text-white placeholder-gray-400"
              />
            </div>
            
            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as ConsultationStatus | "all")}
                className="bg-slate-900/50 border border-white/10 rounded-lg px-3 py-2 text-white text-sm"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Consultations List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="space-y-4"
        >
          {!consultations ? (
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-white/10 p-12 text-center">
              <Loader2 className="w-8 h-8 text-indigo-400 animate-spin mx-auto mb-4" />
              <p className="text-gray-400">Loading consultations...</p>
            </div>
          ) : filteredConsultations.length === 0 ? (
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-white/10 p-12 text-center">
              <Calendar className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-white mb-2">No consultations found</h3>
              <p className="text-gray-400">
                {searchQuery || statusFilter !== "all" 
                  ? "Try adjusting your filters" 
                  : "Consultation bookings will appear here"}
              </p>
            </div>
          ) : (
            filteredConsultations.map((consultation) => {
              const status = statusConfig[consultation.status as ConsultationStatus]
              const isExpanded = expandedId === consultation._id
              const StatusIcon = status.icon

              return (
                <motion.div
                  key={consultation._id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-white/10 overflow-hidden"
                >
                  {/* Main Row */}
                  <div 
                    className="p-4 sm:p-6 cursor-pointer hover:bg-white/5 transition-colors"
                    onClick={() => setExpandedId(isExpanded ? null : consultation._id)}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      {/* Left: Client Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2">
                          <Badge className={`${status.bgColor} ${status.color} border`}>
                            <StatusIcon className="w-3 h-3 mr-1" />
                            {status.label}
                          </Badge>
                          <Badge className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                            {consultation.framework}
                          </Badge>
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-1 truncate">
                          {consultation.name}
                        </h3>
                        <p className="text-sm text-gray-400 truncate">
                          {consultation.consultationTitle}
                        </p>
                      </div>

                      {/* Right: Date/Time Info */}
                      <div className="flex flex-wrap items-center gap-4 text-sm">
                        <div className="flex items-center gap-2 text-gray-300">
                          <Calendar className="w-4 h-4 text-indigo-400" />
                          {formatDate(consultation.preferredDate)}
                        </div>
                        <div className="flex items-center gap-2 text-gray-300">
                          <Clock className="w-4 h-4 text-indigo-400" />
                          {consultation.preferredTime}
                        </div>
                        <div className="flex items-center gap-2 text-gray-300">
                          <Globe className="w-4 h-4 text-indigo-400" />
                          {consultation.timezone.split('/')[1]?.replace('_', ' ') || consultation.timezone}
                        </div>
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5 text-gray-400" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400" />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="border-t border-white/10"
                      >
                        <div className="p-4 sm:p-6 space-y-6">
                          {/* Contact Info Grid */}
                          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-indigo-500/20 rounded-lg flex items-center justify-center">
                                <Mail className="w-5 h-5 text-indigo-400" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs text-gray-400">Email</p>
                                <a 
                                  href={`mailto:${consultation.email}`}
                                  className="text-sm text-white hover:text-indigo-400 transition-colors truncate block"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  {consultation.email}
                                </a>
                              </div>
                            </div>
                            
                            {consultation.phone && (
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                                  <Phone className="w-5 h-5 text-purple-400" />
                                </div>
                                <div>
                                  <p className="text-xs text-gray-400">Phone</p>
                                  <a 
                                    href={`tel:${consultation.phone}`}
                                    className="text-sm text-white hover:text-purple-400 transition-colors"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    {consultation.phone}
                                  </a>
                                </div>
                              </div>
                            )}
                            
                            {consultation.company && (
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-pink-500/20 rounded-lg flex items-center justify-center">
                                  <Building2 className="w-5 h-5 text-pink-400" />
                                </div>
                                <div>
                                  <p className="text-xs text-gray-400">Company</p>
                                  <p className="text-sm text-white">{consultation.company}</p>
                                </div>
                              </div>
                            )}
                            
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                                <Clock className="w-5 h-5 text-emerald-400" />
                              </div>
                              <div>
                                <p className="text-xs text-gray-400">Duration</p>
                                <p className="text-sm text-white">{consultation.duration}</p>
                              </div>
                            </div>
                          </div>

                          {/* Message */}
                          <div className="bg-slate-900/50 rounded-xl p-4">
                            <div className="flex items-center gap-2 mb-3">
                              <MessageSquare className="w-4 h-4 text-indigo-400" />
                              <h4 className="font-medium text-white">Client Message</h4>
                            </div>
                            <p className="text-gray-300 text-sm whitespace-pre-wrap leading-relaxed">
                              {consultation.message}
                            </p>
                          </div>

                          {/* Admin Notes */}
                          <div className="bg-slate-900/50 rounded-xl p-4">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center gap-2">
                                <FileText className="w-4 h-4 text-amber-400" />
                                <h4 className="font-medium text-white">Admin Notes</h4>
                              </div>
                              {editingNotesId !== consultation._id && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    setEditingNotesId(consultation._id)
                                    setNotesValue(consultation.adminNotes || "")
                                  }}
                                  className="text-gray-400 hover:text-white"
                                >
                                  Edit
                                </Button>
                              )}
                            </div>
                            
                            {editingNotesId === consultation._id ? (
                              <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
                                <textarea
                                  value={notesValue}
                                  onChange={(e) => setNotesValue(e.target.value)}
                                  rows={3}
                                  className="w-full p-3 bg-slate-800 border border-white/10 rounded-lg text-white placeholder-gray-400 text-sm"
                                  placeholder="Add notes about this consultation..."
                                />
                                <div className="flex gap-2">
                                  <Button
                                    size="sm"
                                    onClick={() => handleSaveNotes(consultation._id)}
                                    className="bg-indigo-600 hover:bg-indigo-700"
                                  >
                                    Save Notes
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => setEditingNotesId(null)}
                                    className="text-gray-400 hover:text-white"
                                  >
                                    Cancel
                                  </Button>
                                </div>
                              </div>
                            ) : (
                              <p className="text-gray-300 text-sm">
                                {consultation.adminNotes || "No notes added yet."}
                              </p>
                            )}
                          </div>

                          {/* Actions */}
                          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                            <div className="flex flex-wrap gap-2" onClick={(e) => e.stopPropagation()}>
                              <span className="text-sm text-gray-400 mr-2">Update Status:</span>
                              {(["pending", "confirmed", "completed", "cancelled"] as ConsultationStatus[]).map((s) => (
                                <Button
                                  key={s}
                                  size="sm"
                                  variant={consultation.status === s ? "default" : "outline"}
                                  onClick={() => handleStatusChange(consultation._id, s)}
                                  className={consultation.status === s 
                                    ? "bg-indigo-600 hover:bg-indigo-700" 
                                    : "border-white/20 text-white hover:bg-white/10"
                                  }
                                >
                                  {statusConfig[s].label}
                                </Button>
                              ))}
                            </div>

                            <div className="flex items-center gap-4">
                              <p className="text-xs text-gray-500">
                                Booked: {formatTimestamp(consultation.createdAt)}
                              </p>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  if (confirm("Are you sure you want to delete this consultation?")) {
                                    handleDelete(consultation._id)
                                  }
                                }}
                                disabled={deletingId === consultation._id}
                                className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                              >
                                {deletingId === consultation._id ? (
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                  <Trash2 className="w-4 h-4" />
                                )}
                              </Button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })
          )}
        </motion.div>
      </div>
    </div>
  )
}
