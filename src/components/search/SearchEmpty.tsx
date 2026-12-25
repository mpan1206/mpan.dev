import { InboxIcon, AlertCircleIcon } from 'lucide-react'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'

interface SearchEmptyProps {
  query: string
  error?: Error | null
}

export function SearchEmpty({ query, error }: SearchEmptyProps) {
  if (error) {
    return (
      <Empty className="animate-in px-6 py-12 fade-in-0">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <AlertCircleIcon className="text-destructive" />
          </EmptyMedia>
          <EmptyTitle>搜索不可用</EmptyTitle>
          <EmptyDescription className="text-xs">{error.message}</EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  }

  return (
    <Empty className="animate-in px-6 py-12 fade-in-0">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <InboxIcon />
        </EmptyMedia>
        <EmptyTitle>{query ? `没有找到关于 “${query}” 的相关结果` : '搜索文章'}</EmptyTitle>
        <EmptyDescription className="text-xs">
          尝试搜索文章标题、技术栈或设计规范等关键字。
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  )
}
export default SearchEmpty
