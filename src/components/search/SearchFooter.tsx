import { Kbd, KbdGroup } from '@/components/ui/kbd'

interface SearchFooterProps {
  isMobile?: boolean
}

export function SearchFooter({ isMobile }: SearchFooterProps) {
  return (
    <footer className="flex items-center justify-between border-t border-border bg-popover px-4 py-3 max-sm:pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))]">
      <div className="flex w-full items-center justify-between">
        {!isMobile && (
          <div className="flex gap-4 max-sm:hidden">
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <KbdGroup>
                <Kbd>↑</Kbd>
                <Kbd>↓</Kbd>
              </KbdGroup>
              <span className="text-[10px]">导航</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <Kbd>↵</Kbd>
              <span className="text-[10px]">选择</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <Kbd>esc</Kbd>
              <span className="text-[10px]">关闭</span>
            </div>
          </div>
        )}
        <div className="ml-auto flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground no-underline max-sm:mx-auto">
          <span className="text-[10px] font-normal text-muted-foreground">
            搜索由 Pagefind 提供支持
          </span>
        </div>
      </div>
    </footer>
  )
}
export default SearchFooter
