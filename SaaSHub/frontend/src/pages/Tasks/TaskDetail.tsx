import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Calendar, MessageSquare, Activity, Send, Paperclip, MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import { useTaskStore } from '@/store/taskStore'
import { formatDate, formatRelativeTime, getInitials } from '@/lib/utils'

const statusBadge: Record<string, 'default' | 'secondary' | 'success' | 'warning' | 'purple'> = {
  backlog: 'secondary', todo: 'default', in_progress: 'warning',
  in_review: 'purple', done: 'success', cancelled: 'secondary',
}

export default function TaskDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { currentTask: task, comments, activities, isLoading, fetchTask, fetchComments, fetchActivities, addComment } = useTaskStore()
  const [comment, setComment] = useState('')
  const [sending, setSending] = useState(false)

  useEffect(() => {
    if (id) { fetchTask(Number(id)); fetchComments(Number(id)); fetchActivities(Number(id)) }
  }, [id])

  const handleComment = async () => {
    if (!comment.trim() || !id) return
    setSending(true)
    try { await addComment(Number(id), comment); setComment('') } finally { setSending(false) }
  }

  if (isLoading || !task) return (
    <div className="space-y-6 animate-pulse">
      <div className="w-24 h-4 rounded shimmer-bg" />
      <div className="flex gap-4"><div className="flex-1 h-96 rounded-3xl shimmer-bg" /><div className="w-72 h-96 rounded-3xl shimmer-bg" /></div>
    </div>
  )

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 animate-reveal-up">
      <button onClick={() => navigate('/tasks')} className="flex items-center gap-2 text-sm text-graphite-400 hover:text-white transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Tasks
      </button>

      <div className="flex gap-6 flex-col lg:flex-row">
        <div className="flex-1 space-y-6">
          <div className="rounded-3xl border border-graphite-800/50 bg-graphite-900/70 backdrop-blur-glass p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Badge variant={statusBadge[task.status] || 'secondary'}>{task.status.replace(/_/g, ' ')}</Badge>
                  <Badge variant="secondary" className="text-[10px] uppercase">{task.project_key}-{task.id}</Badge>
                </div>
                <h1 className="text-2xl font-semibold text-white">{task.title}</h1>
              </div>
              <Button variant="ghost" size="icon"><MoreHorizontal className="w-5 h-5" /></Button>
            </div>
            <Separator className="my-4" />
            <p className="text-graphite-300 leading-relaxed whitespace-pre-wrap">{task.description || 'No description provided.'}</p>
          </div>

          <div className="rounded-3xl border border-graphite-800/50 bg-graphite-900/70 backdrop-blur-glass p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><MessageSquare className="w-4 h-4" />Comments ({comments.length})</h3>
            <div className="space-y-4 mb-6">
              {comments.map((c) => (
                <div key={c.id} className="flex gap-3">
                  <Avatar className="w-8 h-8 rounded-xl"><AvatarFallback className="text-[10px]">{getInitials(c.author.display_name)}</AvatarFallback></Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1"><span className="text-sm font-medium text-white">{c.author.display_name}</span><span className="text-xs text-graphite-500">{formatRelativeTime(c.created_at)}</span></div>
                    <p className="text-sm text-graphite-300">{c.content}</p>
                  </div>
                </div>
              ))}
              {comments.length === 0 && <p className="text-sm text-graphite-500 text-center py-4">No comments yet</p>}
            </div>
            <div className="flex gap-3">
              <Avatar className="w-8 h-8 rounded-xl"><AvatarFallback className="text-[10px]">U</AvatarFallback></Avatar>
              <div className="flex-1 space-y-3">
                <Textarea placeholder="Write a comment..." value={comment} onChange={(e) => setComment(e.target.value)} className="min-h-[80px]" />
                <div className="flex justify-between items-center">
                  <Button variant="ghost" size="sm" className="gap-1.5 text-graphite-400"><Paperclip className="w-4 h-4" />Attach</Button>
                  <Button size="sm" onClick={handleComment} loading={sending} disabled={!comment.trim()} className="gap-1.5"><Send className="w-4 h-4" />Send</Button>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-graphite-800/50 bg-graphite-900/70 backdrop-blur-glass p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><Activity className="w-4 h-4" />Activity</h3>
            <div className="space-y-3">
              {activities.map((a) => (
                <div key={a.id} className="flex items-start gap-3 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-nebula-500/50 mt-2 shrink-0" />
                  <div className="flex-1">
                    <span className="text-graphite-300"><span className="font-medium text-white">{a.user.display_name}</span> {a.action.replace(/_/g, ' ')}{a.field_name && <span className="text-graphite-500"> on {a.field_name}</span>}</span>
                    <p className="text-xs text-graphite-500 mt-0.5">{formatRelativeTime(a.created_at)}</p>
                  </div>
                </div>
              ))}
              {activities.length === 0 && <p className="text-sm text-graphite-500 text-center py-4">No activity yet</p>}
            </div>
          </div>
        </div>

        <div className="w-72 space-y-4 shrink-0">
          <div className="rounded-3xl border border-graphite-800/50 bg-graphite-900/70 backdrop-blur-glass p-5 space-y-5">
            <div>
              <p className="text-xs font-medium text-graphite-500 uppercase tracking-wider mb-2">Assignee</p>
              {task.assignee ? (
                <div className="flex items-center gap-2"><Avatar className="w-7 h-7 rounded-lg"><AvatarFallback className="text-[9px]">{getInitials(task.assignee.display_name)}</AvatarFallback></Avatar><span className="text-sm text-graphite-200">{task.assignee.display_name}</span></div>
              ) : <span className="text-sm text-graphite-500">Unassigned</span>}
            </div>
            <Separator />
            <div>
              <p className="text-xs font-medium text-graphite-500 uppercase tracking-wider mb-2">Reporter</p>
              <div className="flex items-center gap-2"><Avatar className="w-7 h-7 rounded-lg"><AvatarFallback className="text-[9px]">{getInitials(task.reporter.display_name)}</AvatarFallback></Avatar><span className="text-sm text-graphite-200">{task.reporter.display_name}</span></div>
            </div>
            <Separator />
            <div><p className="text-xs font-medium text-graphite-500 uppercase tracking-wider mb-2">Type</p><Badge variant="secondary">{task.type}</Badge></div>
            {task.due_date && (<><Separator /><div><p className="text-xs font-medium text-graphite-500 uppercase tracking-wider mb-2">Due Date</p><span className="flex items-center gap-1.5 text-sm text-graphite-300"><Calendar className="w-3.5 h-3.5" />{formatDate(task.due_date)}</span></div></>)}
            {task.labels?.length ? (<><Separator /><div><p className="text-xs font-medium text-graphite-500 uppercase tracking-wider mb-2">Labels</p><div className="flex flex-wrap gap-1.5">{task.labels.map((l) => <Badge key={l} variant="secondary" className="text-[10px]">{l}</Badge>)}</div></div></>) : null}
            <Separator />
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm"><span className="text-graphite-500">Created</span><span className="text-graphite-300">{formatRelativeTime(task.created_at)}</span></div>
              <div className="flex items-center justify-between text-sm"><span className="text-graphite-500">Updated</span><span className="text-graphite-300">{formatRelativeTime(task.updated_at)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
