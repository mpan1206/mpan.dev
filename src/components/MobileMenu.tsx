import React, { useState } from 'react'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import type { MobileMenuProps } from '@/types'

export const MobileMenu: React.FC<MobileMenuProps> = ({ navLinks, children }) => {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label="打开菜单"
            className="hover:bg-transparent focus-visible:ring-3 focus-visible:ring-ring/50 md:hidden"
          />
        }
      >
        <Menu className="size-6" />
      </SheetTrigger>
      <SheetContent side="top" className="px-4 py-8">
        <SheetHeader className="sr-only">
          <SheetTitle>导航菜单</SheetTitle>
        </SheetHeader>
        <nav aria-label="移动端导航" className="flex flex-col items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-sm px-2 py-1 text-lg font-medium tracking-wide text-foreground transition-colors outline-none hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {link.label}
            </a>
          ))}
        </nav>
        {children && <div className="mt-8 flex justify-center">{children}</div>}
      </SheetContent>
    </Sheet>
  )
}

export default MobileMenu
