import { useRef, useEffect } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { SearchGroup } from './SearchGroup'
import { SearchHit } from './SearchHit'
import type { ResolvedPagefindHit } from '@/types'

interface SearchResultsProps {
  results: ResolvedPagefindHit[]
  activeIndex: number
  setActiveIndex: (index: number) => void
  onClickHit: () => void
}

export function SearchResults({
  results,
  activeIndex,
  setActiveIndex,
  onClickHit,
}: SearchResultsProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  // Auto-scroll the active item into view within the scroll container
  useEffect(() => {
    if (containerRef.current) {
      const activeEl = containerRef.current.querySelector<HTMLElement>('[aria-selected="true"]')
      if (activeEl) {
        // scrollIntoView with block: 'nearest' ensures smooth focus tracking
        activeEl.scrollIntoView({ block: 'nearest' })
      }
    }
  }, [activeIndex])

  // Group results by url path while preserving each hit's unique global index
  const grouped: Record<string, { hit: ResolvedPagefindHit; globalIndex: number }[]> = {}

  results.forEach((hit, globalIndex) => {
    const url = hit.url
    const groupName = url.startsWith('/posts')
      ? '文章'
      : url.startsWith('/projects')
        ? '项目'
        : '其他'

    if (!grouped[groupName]) {
      grouped[groupName] = []
    }
    grouped[groupName].push({ hit, globalIndex })
  })

  return (
    <ScrollArea className="max-h-[400px] max-sm:max-h-none max-sm:min-h-0 max-sm:flex-1">
      <div ref={containerRef} className="search-results-container px-4 py-2">
        {Object.entries(grouped).map(([groupName, groupItems]) => (
          <SearchGroup key={groupName} title={groupName}>
            {groupItems.map(({ hit, globalIndex }) => (
              <SearchHit
                key={hit.id}
                hit={hit}
                isSelected={globalIndex === activeIndex}
                onClick={onClickHit}
                onMouseEnter={() => setActiveIndex(globalIndex)}
              />
            ))}
          </SearchGroup>
        ))}
      </div>
    </ScrollArea>
  )
}
export default SearchResults
