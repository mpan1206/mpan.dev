import { useRef, useEffect } from 'react'
import { SearchIcon, XIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group'
import { Spinner } from '@/components/ui/spinner'

interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  onClear: () => void
  onClose: () => void
  loading: boolean
  placeholder: string
  isMobile?: boolean
}

export function SearchInput({
  value,
  onChange,
  onClear,
  onClose,
  loading,
  placeholder,
  isMobile,
}: SearchInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    // Focus the input automatically on open
    const timer = setTimeout(() => {
      inputRef.current?.focus()
    }, 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="flex items-center gap-2 border-b border-border px-4 py-3 max-sm:pt-[calc(0.75rem+env(safe-area-inset-top,0px))]">
      <InputGroup className="h-10 flex-1 bg-muted focus-within:bg-background max-sm:h-11">
        <InputGroupAddon>{loading ? <Spinner /> : <SearchIcon />}</InputGroupAddon>
        <InputGroupInput
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="text-base sm:text-sm"
          aria-label="搜索"
        />
        {value && (
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs" onClick={onClear} aria-label="清除查询">
              <XIcon />
            </InputGroupButton>
          </InputGroupAddon>
        )}
      </InputGroup>
      {isMobile ? (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="shrink-0 font-normal text-muted-foreground hover:text-foreground"
        >
          取消
        </Button>
      ) : (
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onClose}
          className="shrink-0 text-muted-foreground hover:text-foreground"
          aria-label="关闭对话框"
        >
          <XIcon />
        </Button>
      )}
    </div>
  )
}
export default SearchInput
