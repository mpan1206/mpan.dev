import { useEffect, useState } from 'react'
import { SearchIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface SearchTriggerProps {
  onClick: () => void
}

export function SearchTrigger({ onClick }: SearchTriggerProps) {
  const [isMac, setIsMac] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userAgent = window.navigator.userAgent.toLowerCase()
      const isMacPlatform =
        userAgent.includes('mac') || userAgent.includes('iphone') || userAgent.includes('ipad')
      const timer = setTimeout(() => {
        setIsMac(isMacPlatform)
      }, 0)
      return () => clearTimeout(timer)
    }
  }, [])

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={onClick}
      aria-label="搜索"
      title={isMac ? '搜索 (⌘K)' : '搜索 (Ctrl+K)'}
    >
      <SearchIcon className="size-5" />
    </Button>
  )
}
export default SearchTrigger
