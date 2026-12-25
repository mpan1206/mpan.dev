import { useState, useMemo } from 'react'
import type { ProjectCardProps, ProjectCategoryKey } from '@/types'
import { CATEGORY_LABELS } from '@/types'
import ProjectCard from './ProjectCard'
import { Badge } from '@/components/ui/badge'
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
    <div className="flex flex-col gap-8">
      {/* Category Filter Tabs */}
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
        >
          {categories.map(({ key, label, count }) => (
            <ToggleGroupItem key={key} value={key} className="gap-1.5">
              <span>{label}</span>
              <Badge variant="secondary" className="h-4 min-w-4 px-1 text-[10px]">
                {count}
              </Badge>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      )}

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <div key={project.title} className="h-full w-full">
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      ) : (
        <Empty className="rounded-2xl border border-dashed border-border/60 py-16">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FolderGit2 />
            </EmptyMedia>
            <EmptyTitle>暂无该分类下的项目</EmptyTitle>
            <EmptyDescription className="text-xs">
              可切换到其他分类查看全部开源作品
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </div>
  )
}
