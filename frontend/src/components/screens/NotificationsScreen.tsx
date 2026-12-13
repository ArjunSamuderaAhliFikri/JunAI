import React, { useState, useEffect, useCallback, useMemo } from 'react'
import {
  Radio,
  FileCheck,
  Clock,
  ArrowRight,
  Bell,
  Plus,
  Search,
} from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import { Input, Textarea } from '@/components/ui/input'
import type { NotificationItem, NotificationType } from '@/types'
import { notificationsApi, usersApi, type NotificationDto, type UserDto } from '@/services/api'

interface NotificationsScreenProps {
  onViewDoc?: (docId: string) => void
  userId: string | null
  incomingNotifications: NotificationDto[]
  onUnreadCountChange: React.Dispatch<React.SetStateAction<number>>
  canCreateNotification: boolean
  searchQuery: string
  onSearchQueryChange: (query: string) => void
}

const ALL_USERS_OPTION = '__ALL_ACTIVE_USERS__'

const notificationTypeLabels: Record<NotificationDto['type'], NotificationType> = {
  MEETING_REMINDER: 'Meeting Reminder',
  MEETING_STARTED: 'Meeting Started',
  MEETING_ENDED: 'Meeting Ended',
}

const mapBackendNotifToFrontend = (dto: NotificationDto): NotificationItem => ({
  id: String(dto.id),
  title: dto.title,
  message: dto.message,
  type: notificationTypeLabels[dto.type],
  timestamp: dto.created_at
    ? new Date(dto.created_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    : 'Baru saja',
  read: dto.is_read,
})

export const NotificationsScreen: React.FC<NotificationsScreenProps> = ({
  onViewDoc,
  userId,
  incomingNotifications,
  onUnreadCountChange,
  canCreateNotification,
  searchQuery,
  onSearchQueryChange,
}) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([])
  const [selectedNotif, setSelectedNotif] = useState<NotificationItem | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [recipients, setRecipients] = useState<UserDto[]>([])
  const [allRecipients, setAllRecipients] = useState<UserDto[]>([])
  const [isRecipientsLoading, setIsRecipientsLoading] = useState(true)
  const [recipientError, setRecipientError] = useState<string | null>(null)
  const [selectedRecipientId, setSelectedRecipientId] = useState('')
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')
  const [type, setType] = useState<NotificationDto['type']>('MEETING_REMINDER')
  const [sendDiscord, setSendDiscord] = useState(false)
  const [isCreating, setIsCreating] = useState(false)
  const [createError, setCreateError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)

  const getNotifications = useCallback(
    () => userId
      ? notificationsApi.getNotifications({ page: 1, limit: 30, userId })
      : Promise.resolve(null),
    [userId],
  )

  useEffect(() => {
    let active = true
    getNotifications()
      .then((response) => {
        if (!active || !response) return
        setNotifications(response.data.map(mapBackendNotifToFrontend))
        setLoadError(null)
      })
      .catch((err) => {
        if (!active) return
        console.error('Failed to load notifications:', err)
        setLoadError('Notifikasi gagal dimuat. Silakan coba lagi.')
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })

    return () => {
      active = false
    }
  }, [getNotifications])

  const retryNotifications = () => {
    setIsLoading(true)
    getNotifications()
      .then((response) => {
        if (!response) return
        setNotifications(response.data.map(mapBackendNotifToFrontend))
        setLoadError(null)
      })
      .catch((err) => {
        console.error('Failed to load notifications:', err)
        setLoadError('Notifikasi gagal dimuat. Silakan coba lagi.')
      })
      .finally(() => setIsLoading(false))
  }

  const visibleNotifications = useMemo(() => {
    const storedIds = new Set(notifications.map((notification) => notification.id))
    const incoming = incomingNotifications
      .filter((notification) => notification.user_id === userId)
      .map(mapBackendNotifToFrontend)
      .filter((notification) => !storedIds.has(notification.id))
    return [...incoming, ...notifications]
  }, [incomingNotifications, notifications, userId])
  const filteredNotifications = visibleNotifications.filter((notification) =>
    [notification.title, notification.message, notification.type]
      .some((value) => value.toLowerCase().includes(searchQuery.trim().toLowerCase())),
  )

  useEffect(() => {
    let active = true
    usersApi.getUsers({ page: 1, limit: 100 })
      .then(async (response) => {
        if (!active) return
        const remainingPages = Array.from(
          { length: Math.max(0, response.meta.totalPages - 1) },
          (_, index) => index + 2,
        )
        const additionalResponses = await Promise.all(
          remainingPages.map((page) =>
            usersApi.getUsers({ page, limit: 100 }),
          ),
        )
        if (!active) return
        const availableRecipients = [
          ...response.data,
          ...additionalResponses.flatMap((pageResponse) => pageResponse.data),
        ].filter(
          (user) => String(user.status).toUpperCase() === 'ACTIVE',
        )
        setAllRecipients(availableRecipients)
        const individualRecipients = availableRecipients.filter(
          (user) => user.id !== userId,
        )
        setRecipients(individualRecipients)
        setSelectedRecipientId(
          individualRecipients[0]?.id ?? ALL_USERS_OPTION,
        )
        setIsRecipientsLoading(false)
      })
      .catch((err) => {
        console.error('Failed to load notification recipients:', err)
        setRecipientError('Daftar penerima gagal dimuat.')
        setIsRecipientsLoading(false)
      })

    return () => {
      active = false
    }
  }, [userId])

  const createNotification = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setCreateError(null)
    setSuccessMessage(null)
    if (!canCreateNotification) {
      setCreateError('Role Anda tidak diizinkan membuat notifikasi.')
      return
    }

    const isAllActiveUsers = selectedRecipientId === ALL_USERS_OPTION
    const recipient = recipients.find((user) => user.id === selectedRecipientId)
    if (
      !title.trim() ||
      !message.trim() ||
      (!isAllActiveUsers && !recipient) ||
      (isAllActiveUsers && allRecipients.length === 0)
    ) {
      setCreateError('Judul, pesan, dan penerima wajib diisi.')
      return
    }

    setIsCreating(true)
    try {
      const payload = {
        title: title.trim(),
        message: message.trim(),
        type,
        sendDiscord,
      }

      if (isAllActiveUsers) {
        const response = await notificationsApi.createNotificationForAllActiveUsers(payload)
        if (!response.success) throw new Error(response.message)
        if (response.data.count === 0) {
          setCreateError('Tidak ada pengguna aktif untuk menerima notifikasi.')
          return
        }
        setSuccessMessage(
          `Notifikasi terkirim ke ${response.data.count} pengguna aktif.`,
        )
      } else if (recipient) {
        const response = await notificationsApi.createNotification({
          ...payload,
          user_id: recipient.id,
        })
        if (!response.success) throw new Error(response.message)
        setSuccessMessage(`Notifikasi terkirim ke ${recipient.username}.`)
      } else {
        throw new Error('Pilih penerima notifikasi.')
      }

      setTitle('')
      setMessage('')
      setSendDiscord(false)
      setIsCreateDialogOpen(false)
    } catch (err) {
      console.error('Failed to create notification:', err)
      setCreateError(
        err instanceof Error
          ? err.message
          : 'Notifikasi gagal dikirim. Silakan periksa koneksi dan coba lagi.',
      )
    } finally {
      setIsCreating(false)
    }
  }

  const markAllAsRead = async () => {
    if (!userId) return
    try {
      await notificationsApi.markAllAsRead(userId)
    } catch (err) {
      console.error('Failed to mark all notifications as read:', err)
      return
    }
    setNotifications(visibleNotifications.map((notification) => ({ ...notification, read: true })))
    onUnreadCountChange(0)
  }

  const markAsRead = async (id: string) => {
    const notification = visibleNotifications.find((item) => item.id === id)
    if (id && userId) {
      try {
        await notificationsApi.markAsRead(id)
      } catch (err) {
        console.error('Failed to mark notification as read:', err)
        return
      }
    }
    setNotifications(
      visibleNotifications.map((item) =>
        item.id === id ? { ...item, read: true } : item,
      ),
    )
    if (notification && !notification.read) {
      onUnreadCountChange((count) => Math.max(0, count - 1))
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-5 pb-20">
      {/* S-08: NOTIFIKASI */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>S-08: Notifikasi &amp; Peringatan</CardTitle>
              <CardDescription>
                Pemberitahuan meeting reminder, meeting started, dan meeting ended.
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              {canCreateNotification && (
                <Button
                  onClick={() => {
                    setCreateError(null)
                    setIsCreateDialogOpen(true)
                  }}
                  size="sm"
                  className="text-xs"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Tambah Notifikasi
                </Button>
              )}
              <Button
                onClick={markAllAsRead}
                variant="outline"
                size="sm"
                className="text-xs"
              >
                Tandai Semua Dibaca
              </Button>
            </div>
          </div>
          <div className="pt-3">
            <Input
              icon={<Search className="h-3.5 w-3.5" />}
              value={searchQuery}
              onChange={(event) => onSearchQueryChange(event.target.value)}
              placeholder="Cari notifikasi berdasarkan judul, pesan, atau tipe..."
              aria-label="Cari notifikasi"
            />
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          {successMessage && (
            <p role="status" className="rounded-md border border-emerald-900 bg-emerald-950/40 px-3 py-2 text-xs text-emerald-300">
              {successMessage}
            </p>
          )}
          {createError && !isCreateDialogOpen && (
            <p role="alert" className="rounded-md border border-red-900 bg-red-950/30 px-3 py-2 text-xs text-red-300">
              {createError}
            </p>
          )}
          {loadError && (
            <div className="flex items-center justify-between rounded-md border border-red-900 bg-red-950/30 px-3 py-2 text-xs text-red-300">
              <span>{loadError}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={retryNotifications}
              >
                Coba lagi
              </Button>
            </div>
          )}
          {isLoading && <p className="py-6 text-center text-xs text-zinc-500">Memuat notifikasi...</p>}
          {!isLoading && !loadError && filteredNotifications.length === 0 && (
            <div className="py-10 text-center">
              <Bell className="mx-auto mb-2 h-5 w-5 text-zinc-600" />
              <p className="text-xs text-zinc-500">
                {searchQuery ? 'Tidak ada notifikasi yang cocok.' : 'Belum ada notifikasi.'}
              </p>
            </div>
          )}
          {filteredNotifications.map((n) => (
            <div
              key={n.id}
              onClick={() => {
                markAsRead(n.id)
                setSelectedNotif(n)
              }}
              className={`p-3.5 rounded-lg border transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                n.read
                  ? 'bg-zinc-950/60 border-zinc-850'
                  : 'bg-zinc-900 border-zinc-700 shadow-2xs'
              }`}
            >
              <div className="flex items-start gap-2.5">
                <div className="mt-0.5 p-1.5 rounded-md bg-zinc-800 text-zinc-300">
                  {n.type === 'Meeting Started' && <Radio className="h-3.5 w-3.5 text-red-400" />}
                  {n.type === 'Meeting Ended' && <FileCheck className="h-3.5 w-3.5 text-emerald-400" />}
                  {n.type === 'Meeting Reminder' && <Clock className="h-3.5 w-3.5 text-zinc-300" />}
                </div>

                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-medium text-zinc-200">{n.title}</h4>
                    {!n.read && (
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-100" />
                    )}
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-relaxed max-w-lg">
                    {n.message}
                  </p>
                  <span className="text-[10px] text-zinc-500 font-mono">
                    {n.timestamp}
                  </span>
                </div>
              </div>

              <Badge variant="outline" className="text-[10px] shrink-0 font-mono border-zinc-800">
                {n.type}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      <Dialog
        open={canCreateNotification && isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
      >
        <DialogContent onClose={() => setIsCreateDialogOpen(false)}>
          <form onSubmit={createNotification}>
            <DialogHeader>
              <DialogTitle>Tambah Notifikasi</DialogTitle>
              <DialogDescription>
                Kirim ke satu pengguna atau semua pengguna aktif. Notifikasi muncul secara real-time bagi penerima yang sedang online.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-zinc-300">Penerima</span>
                <select
                  value={selectedRecipientId}
                  onChange={(event) => setSelectedRecipientId(event.target.value)}
                  disabled={isRecipientsLoading || allRecipients.length === 0}
                  className="h-9 w-full rounded-md border border-zinc-800 bg-zinc-900 px-3 text-xs text-zinc-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400 disabled:opacity-50"
                  required
                >
                  {allRecipients.length === 0 && (
                    <option value="">
                      {isRecipientsLoading ? 'Memuat pengguna...' : 'Tidak ada pengguna lain'}
                    </option>
                  )}
                  {allRecipients.length > 0 && (
                    <option value={ALL_USERS_OPTION}>
                      Semua pengguna aktif ({allRecipients.length})
                    </option>
                  )}
                  {recipients.map((recipient) => (
                    <option key={recipient.id} value={recipient.id}>
                      {recipient.username} ({recipient.email})
                    </option>
                  ))}
                </select>
                {recipientError && <span role="alert" className="block text-xs text-red-400">{recipientError}</span>}
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-zinc-300">Tipe Notifikasi</span>
                <select
                  value={type}
                  onChange={(event) => setType(event.target.value as NotificationDto['type'])}
                  className="h-9 w-full rounded-md border border-zinc-800 bg-zinc-900 px-3 text-xs text-zinc-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400"
                >
                  <option value="MEETING_REMINDER">Meeting Reminder</option>
                  <option value="MEETING_STARTED">Meeting Started</option>
                  <option value="MEETING_ENDED">Meeting Ended</option>
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-zinc-300">Judul</span>
                <Input value={title} onChange={(event) => setTitle(event.target.value)} maxLength={255} required />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-zinc-300">Pesan</span>
                <Textarea value={message} onChange={(event) => setMessage(event.target.value)} maxLength={255} required />
              </label>

              <label className="flex items-center gap-2 text-xs text-zinc-400">
                <input
                  type="checkbox"
                  checked={sendDiscord}
                  onChange={(event) => setSendDiscord(event.target.checked)}
                  className="accent-zinc-100"
                />
                Kirim juga ke Discord
              </label>

              {createError && <p role="alert" className="text-xs text-red-400">{createError}</p>}
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                Batal
              </Button>
              <Button type="submit" disabled={isCreating || isRecipientsLoading || allRecipients.length === 0}>
                {isCreating ? 'Mengirim...' : 'Kirim Notifikasi'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* S-46: DETAIL NOTIFIKASI MODAL */}
      <Dialog open={!!selectedNotif} onOpenChange={(open) => !open && setSelectedNotif(null)}>
        <DialogContent onClose={() => setSelectedNotif(null)}>
          {selectedNotif && (
            <>
              <DialogHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="font-mono text-[10px]">{selectedNotif.type}</Badge>
                  <span className="text-xs text-zinc-500 font-mono">{selectedNotif.timestamp}</span>
                </div>
                <DialogTitle className="text-sm mt-2">{selectedNotif.title}</DialogTitle>
                <DialogDescription>Informasi notifikasi sistem</DialogDescription>
              </DialogHeader>

              <div className="my-2 p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 leading-relaxed">
                {selectedNotif.message}
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setSelectedNotif(null)}>
                  Tutup
                </Button>
                {selectedNotif.meetingId && (
                  <Button
                    onClick={() => {
                      setSelectedNotif(null)
                      onViewDoc?.('doc-01')
                    }}
                    className="bg-zinc-50 hover:bg-zinc-200 text-zinc-950 font-medium text-xs gap-1.5"
                  >
                    Buka Dokumen Rapat <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                )}
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
