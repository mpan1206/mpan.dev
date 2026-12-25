import {
  Info,
  AlertTriangle,
  AlertOctagon,
  Lightbulb,
  CheckCircle2,
  type LucideIcon,
} from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { cn } from '@/lib/utils'
import type { CalloutType, CalloutProps } from '@/types'

const iconMap: Record<CalloutType, LucideIcon> = {
  info: Info,
  warning: AlertTriangle,
  danger: AlertOctagon,
  tip: Lightbulb,
  success: CheckCircle2,
}

const styles: Record<CalloutType, string> = {
  info: 'border-l-callout-info bg-callout-info/10 *:[svg]:text-callout-info',
  warning: 'border-l-callout-warning bg-callout-warning/10 *:[svg]:text-callout-warning',
  danger: 'border-l-callout-danger bg-callout-danger/10 *:[svg]:text-callout-danger',
  tip: 'border-l-callout-tip bg-callout-tip/10 *:[svg]:text-callout-tip',
  success: 'border-l-callout-success bg-callout-success/10 *:[svg]:text-callout-success',
}

/**
 * Callout/admonition box for MDX content.
 * Usage in MDX:
 *   <Callout type="warning" title="注意">
 *     这是一条重要提示。
 *   </Callout>
 */
export const Callout: React.FC<CalloutProps> = ({ type = 'info', title, children, className }) => {
  const Icon = iconMap[type]

  return (
    <Alert
      className={cn(
        'not-prose my-6 gap-x-3 rounded-none rounded-r-lg border-0 border-l-4 p-4 *:[svg]:size-5',
        styles[type],
        className
      )}
    >
      <Icon />
      {title && <AlertTitle className="mb-1 font-semibold text-foreground">{title}</AlertTitle>}
      <AlertDescription className="text-foreground [&>p]:my-1 [&>p:first-child]:mt-0 [&>p:last-child]:mb-0">
        {children}
      </AlertDescription>
    </Alert>
  )
}

export default Callout
