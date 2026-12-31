import React, { useState, useEffect } from 'react'
import { usePagefind } from './hooks/usePagefind'
import { useKeyboard } from './hooks/useKeyboard'
import { useMobile } from './hooks/useMobile'
import { SearchTrigger } from './SearchTrigger'
import { SearchDialog } from './SearchDialog'
import { SearchInput } from './SearchInput'
import { SearchResults } from './SearchResults'
import { SearchLoading } from './SearchLoading'
import { SearchEmpty } from './SearchEmpty'
import { SearchFooter } from './SearchFooter'

interface SearchProps {
  hideTrigger?: boolean
}

export function Search({ hideTrigger = false }: SearchProps) {
  const [isOpen, setIsOpen] = useState(false)
  const isMobile = useMobile()

  const { query, setQuery, results, loading, error, activeIndex, setActiveIndex, clear } =
    usePagefind(isOpen)

  const onOpen = () => setIsOpen(true)
  const onClose = () => setIsOpen(false)

  // Bind Cmd+K / Ctrl+K / Slash key down events
  useKeyboard({ onOpen, onClose, isOpen })

  // Allow page-level search triggers (e.g. Posts archive toolbar) to open the dialog
  useEffect(() => {
    const handleOpenEvent = () => setIsOpen(true)
    window.addEventListener('mpan:open-search', handleOpenEvent)
    return () => window.removeEventListener('mpan:open-search', handleOpenEvent)
  }, [])

  // Reset search state on modal close
  useEffect(() => {
    if (!isOpen) {
      clear()
    }
  }, [isOpen, clear])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (results.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((prev) => (prev + 1) % results.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const activeHit = results[activeIndex]
      if (activeHit) {
        // Trigger click on corresponding link element to support client-side routing
        const activeLink = document.querySelector<HTMLAnchorElement>(
          `.search-results-container .search-hit[aria-selected="true"] a`
        )
        if (activeLink) {
          activeLink.click()
        } else {
          // Fallback
          window.location.href = activeHit.document.url
        }
        onClose()
      }
    }
  }

  const placeholder = '搜索文章...'

  return (
    <>
      {!hideTrigger && <SearchTrigger onClick={onOpen} />}
      <SearchDialog isOpen={isOpen} onClose={onClose} onKeyDown={handleKeyDown}>
        <SearchInput
          value={query}
          onChange={setQuery}
          onClear={clear}
          onClose={onClose}
          loading={loading}
          placeholder={placeholder}
          isMobile={isMobile}
        />
        {results.length > 0 ? (
          <SearchResults
            results={results}
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
            onClickHit={onClose}
          />
        ) : loading ? (
          <SearchLoading />
        ) : (
          <SearchEmpty query={query} error={error} />
        )}
        <SearchFooter isMobile={isMobile} />
      </SearchDialog>
    </>
  )
}

export default Search
