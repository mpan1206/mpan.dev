import { useState, useMemo } from 'react'
import type { ProjectCardProps, ProjectCategoryKey } from '@/types'
import { CATEGORY_LABELS } from '@/types'
import ProjectCard from './ProjectCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { FolderGit2 } from 'lucide-react'

export type FilterCategoryKey = 'all' | ProjectCategoryKey

interface CategoryTab {
  key: FilterCategoryKey
  label: string
  count: number
}

interface ProjectListProps {
  projects: ProjectCardProps[]
}

export default function ProjectList({ projects }: ProjectListProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategoryKey>('all')

  // Extract unique categories and their counts in a typed manner
  const categories = useMemo<CategoryTab[]>(() => {
    const categoryCounts: Partial<Record<ProjectCategoryKey, number>> = {}

    projects.forEach((project) => {
      const cat = project.category || 'other'
      categoryCounts[cat] = (categoryCounts[cat] || 0) + 1
    })

    const tabs: CategoryTab[] = [
      {
        key: 'all',
        label: '全部',
        count: projects.length,
      },
    ]

    Object.entries(categoryCounts).forEach(([catKey, count]) => {
      const key = catKey as ProjectCategoryKey
      tabs.push({
        key,
        label: CATEGORY_LABELS[key] || key,
        count: count || 0,
      })
    })

    return tabs
  }, [projects])

  // Filter projects by typed category key
  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'all') {
      return projects
    }
    return projects.filter((project) => (project.category || 'other') === selectedCategory)
  }, [projects, selectedCategory])

  return (
    <div className="flex grow flex-col">
      {/* Category Filter Toolbar */}
      <div className="flex flex-col justify-between gap-4 border-b border-border px-5 py-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs font-medium tracking-wide text-muted-foreground uppercase">
            // Categories
          </span>
          {categories.length > 1 && (
            <ToggleGroup
              value={[selectedCategory]}
              onValueChange={(values) => {
                if (values.length > 0) {
                  setSelectedCategory(values[0] as FilterCategoryKey)
                }
              }}
              variant="outline"
              size="sm"
              className="flex-wrap"
              aria-label="项目分类筛选"
            >
              {categories.map(({ key, label, count }) => (
                <ToggleGroupItem
                  key={key}
                  value={key}
                  className="gap-1.5 rounded-none font-mono text-xs focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span>{label}</span>
                  <Badge
                    variant="secondary"
                    className="h-4 min-w-4 rounded-none px-1 font-mono text-xs tabular-nums"
                  >
                    {count}
                  </Badge>
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          )}
        </div>
      </div>

      {/* Projects Wireframe Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-px border-b border-border bg-border lg:grid-cols-2">
          {filteredProjects.map((project) => (
            <div key={project.title} className="h-full w-full bg-background">
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      ) : (
        <div className="p-5 sm:p-8 lg:p-10">
          <Empty className="rounded-none border border-dashed border-border py-16">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <FolderGit2 />
              </EmptyMedia>
              <EmptyTitle>当前分类下暂无匹配开源项目</EmptyTitle>
              <EmptyDescription className="text-xs">
                你可以切换回「全部」分类，或前往 GitHub 查看归档仓库。
              </EmptyDescription>
            </EmptyHeader>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setSelectedCategory('all')}
              className="mt-4 rounded-none font-mono text-xs"
            >
              重置分类筛选
            </Button>
          </Empty>
        </div>
      )}
    </div>
  )
}
