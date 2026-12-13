import React from 'react'
import {
  Search,
  Bell,
  Radio,
  Shield,
  Menu,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { UserRole } from '@/types'

interface TopbarProps {
  title: string
  breadcrumb: string
  currentRole: UserRole
  onOpenSearch: () => void
  onOpenNotifications: () => void
  onStartRecorder: () => void
  unreadCount: number
  showSearch: boolean
  onToggleMenu: () => void
}

export const Topbar: React.FC<TopbarProps> = ({
  title,
  breadcrumb,
  currentRole,
  onOpenSearch,
  onOpenNotifications,
  onStartRecorder,
  unreadCount,
  showSearch,
  onToggleMenu,
}) => {
  return (
    <header className="sticky top-0 z-30 flex h-20 min-h-20 shrink-0 items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-950/90 px-3 backdrop-blur-md sm:gap-3 sm:px-5 lg:px-8">
      {/* Title & Breadcrumbs with vertical room */}
      <button
        type="button"
        onClick={onToggleMenu}
        aria-label="Buka menu navigasi"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:bg-zinc-900 lg:hidden"
      >
        <Menu className="h-4 w-4" />
      </button>
      <div className="min-w-0 flex-1 space-y-1">
        <h2 className="truncate text-sm font-semibold leading-none tracking-tight text-zinc-100 sm:text-base">
          {title}
        </h2>
        <p className="max-w-[38vw] truncate font-mono text-[10px] text-zinc-400 sm:max-w-none sm:text-xs">
          {breadcrumb}
        </p>
      </div>

      {/* Global Actions */}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5 lg:gap-3">
        {/* Quick Search trigger */}
        {showSearch && (
          <button
            onClick={onOpenSearch}
            aria-label="Cari pada halaman ini"
            className="flex h-9 w-9 min-w-0 cursor-pointer items-center justify-center gap-2.5 rounded-lg border border-zinc-800 bg-zinc-900/60 px-0 text-xs text-zinc-400 transition-colors hover:border-zinc-700 hover:bg-zinc-900 sm:w-auto sm:min-w-[180px] sm:justify-start sm:px-3.5 lg:min-w-[220px]"
          >
            <Search className="h-4 w-4 text-zinc-500" />
            <span className="hidden flex-1 text-left text-zinc-400 sm:inline">Cari pada halaman ini...</span>
            <kbd className="hidden rounded border border-zinc-750 bg-zinc-850 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 lg:inline">
              ⌘K
            </kbd>
          </button>
        )}

        {/* Start Recorder CTA (Shadcn Primary) */}
        <Button
          onClick={onStartRecorder}
          size="default"
          aria-label="Mulai Recorder"
          className="h-9 shrink-0 gap-0 bg-zinc-50 px-2.5 text-zinc-950 shadow-xs hover:bg-zinc-200 sm:gap-2 sm:px-3.5"
        >
          <Radio className="h-3.5 w-3.5 text-red-600 animate-pulse" />
          <span className="hidden text-xs font-semibold sm:inline">Mulai Recorder</span>
        </Button>

        {/* Notification Bell */}
        <button
          onClick={onOpenNotifications}
          aria-label={`Notifikasi, ${unreadCount} belum dibaca`}
          className="relative flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/60 text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-zinc-200"
          title="Notifikasi"
        >
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 min-w-4 px-1 items-center justify-center rounded-full bg-red-600 text-[9px] font-bold text-white shadow-xs">
              {unreadCount}
            </span>
          )}
        </button>

        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 text-xs font-medium text-zinc-200 sm:w-auto sm:px-3"
          aria-label={`Role pengguna: ${currentRole}`}
        >
            <Shield className="h-3.5 w-3.5 text-zinc-400" />
            <span className="hidden max-w-[140px] truncate sm:inline">{currentRole}</span>
        </div>
      </div>
    </header>
  )
}
