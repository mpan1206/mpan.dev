import React from 'react'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'

interface SearchDialogProps {
  isOpen: boolean
  onClose: () => void
  onKeyDown: (e: React.KeyboardEvent) => void
  children: React.ReactNode
}

export function SearchDialog({ isOpen, onClose, onKeyDown, children }: SearchDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton={false}
        onKeyDown={onKeyDown}
        aria-describedby={undefined}
        className="top-32 max-w-[560px] translate-y-0 gap-0 overflow-hidden p-0 shadow-xl max-sm:inset-0 max-sm:top-0 max-sm:left-0 max-sm:flex max-sm:h-full max-sm:w-full max-sm:max-w-full max-sm:translate-x-0 max-sm:translate-y-0 max-sm:flex-col max-sm:rounded-none max-sm:border-none sm:max-w-[560px]"
      >
        <DialogTitle className="sr-only">搜索网站文章</DialogTitle>
        {children}
      </DialogContent>
    </Dialog>
  )
}
export default SearchDialog
