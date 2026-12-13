import React, { useEffect } from 'react'
import {
  AlertOctagon,
  Inbox,
  RotateCcw,
} from 'lucide-react'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { wireframeScreensList } from '@/data/mockData'

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  enabled: boolean
  pageTitle: string
  query: string
  onQueryChange: (query: string) => void
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onOpenChange,
  enabled,
  pageTitle,
  query,
  onQueryChange,
}) => {
  useEffect(() => {
    if (!enabled) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [enabled, open, onOpenChange])

  if (!open || !enabled) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl overflow-hidden rounded-xl border-zinc-800 bg-zinc-950">
        <form
          onSubmit={(event) => {
            event.preventDefault()
            onOpenChange(false)
          }}
        >
          <DialogHeader>
            <DialogTitle>Pencarian Halaman</DialogTitle>
            <DialogDescription>
              Hasil pencarian akan difilter pada halaman {pageTitle}.
            </DialogDescription>
          </DialogHeader>
          <Input
            autoFocus
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder={`Cari data pada ${pageTitle.toLowerCase()}...`}
            aria-label={`Cari pada halaman ${pageTitle}`}
          />
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onQueryChange('')}
            >
              Bersihkan
            </Button>
            <Button type="submit">Terapkan</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

// S-47: Empty State View
export const EmptyStateCard: React.FC<{
  title?: string
  description?: string
  actionText?: string
  onAction?: () => void
}> = ({
  title = 'Belum Ada Data Meeting atau Dokumen',
  description = 'Mulai sesi rekaman pertama Anda untuk menghasilkan transkripsi dan rangkuman cerdas otomatis.',
  actionText = 'Mulai Recorder',
  onAction,
}) => {
  return (
    <div className="p-10 text-center rounded-lg border border-dashed border-zinc-800 bg-zinc-950/60 space-y-3.5 max-w-md mx-auto my-8">
      <div className="h-10 w-10 rounded-lg bg-zinc-900 text-zinc-400 border border-zinc-800 flex items-center justify-center mx-auto">
        <Inbox className="h-5 w-5" />
      </div>
      <div className="space-y-1">
        <h4 className="text-xs font-semibold text-zinc-200">{title}</h4>
        <p className="text-xs text-zinc-500 leading-relaxed max-w-xs mx-auto">
          {description}
        </p>
      </div>
      {onAction && (
        <Button
          onClick={onAction}
          className="bg-zinc-50 hover:bg-zinc-200 text-zinc-950 text-xs font-medium px-4"
        >
          {actionText}
        </Button>
      )}
    </div>
  )
}

// S-49: Error Pemrosesan Modal
export const ErrorProcessingDialog: React.FC<{
  open: boolean
  onOpenChange: (open: boolean) => void
  onRetry: () => void
  errorMessage?: string
}> = ({ open, onOpenChange, onRetry, errorMessage }) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onClose={() => onOpenChange(false)}>
        <div className="p-2 text-center space-y-3">
          <div className="w-10 h-10 rounded-full bg-red-950/60 text-red-400 border border-red-800/60 flex items-center justify-center mx-auto">
            <AlertOctagon className="h-5 w-5" />
          </div>
          <h3 className="text-sm font-semibold text-zinc-100">
            S-49: Gagal Memproses Audio Rekaman
          </h3>
          <p className="text-xs text-zinc-400 leading-relaxed max-w-sm mx-auto">
            {errorMessage ||
              'Terjadi kendala saat menyinkronkan stream PCM atau menghubungi API Gemini. File audio mentah tersimpan aman di buffer.'}
          </p>
          <div className="pt-2 flex items-center justify-center gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Batal
            </Button>
            <Button
              onClick={onRetry}
              className="bg-zinc-50 hover:bg-zinc-200 text-zinc-950 font-medium text-xs gap-1.5"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Coba Lagi
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

// SVG Wireframe Modal Viewer
export const SvgWireframeModal: React.FC<{
  screenId: string | null
  onClose: () => void
}> = ({ screenId, onClose }) => {
  if (!screenId) return null

  const screenObj = wireframeScreensList.find((s) => s.id === screenId)
  if (!screenObj) return null

  const filename = `${screenObj.id}_${screenObj.name.replace(/\s+/g, '_').replace(/\//g, '_')}.svg`
  const svgUrl = `/JunAI_Figma_Wireframes/${filename}`

  return (
    <Dialog open={!!screenId} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        onClose={onClose}
        className="max-w-5xl w-full p-4 max-h-[92vh] flex flex-col border-zinc-800 bg-zinc-950"
      >
        <div className="flex items-center justify-between pb-3 border-b border-zinc-850">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-zinc-200">
              {screenObj.id}
            </span>
            <h3 className="text-xs font-semibold text-zinc-100">{screenObj.name}</h3>
            <Badge variant="outline" className="text-[10px] font-mono border-zinc-800">{screenObj.group}</Badge>
          </div>
          <span className="text-[10px] text-zinc-500 font-mono">1440 × 900 px</span>
        </div>

        <div className="flex-1 overflow-auto bg-zinc-900/60 border border-zinc-850 rounded-lg p-2 my-2 flex items-center justify-center min-h-[380px]">
          <img
            src={svgUrl}
            alt={screenObj.name}
            className="w-full h-auto rounded shadow-sm border border-zinc-800"
          />
        </div>

        <div className="text-xs text-zinc-400 flex justify-between items-center pt-2 border-t border-zinc-850">
          <span className="text-[11px] text-zinc-400">{screenObj.desc}</span>
          <Button variant="outline" size="sm" onClick={onClose} className="text-xs h-7">
            Tutup
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
