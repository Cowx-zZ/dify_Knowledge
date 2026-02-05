'use client'

import * as React from 'react'
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { cn } from '@/utils/classnames'

const DropdownMenuRoot = ({ children }: { children: React.ReactNode }) => {
  return <Menu as="div" className="relative inline-block">{children}</Menu>
}

const DropdownMenuTrigger = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return (
    <MenuButton as="div" className={cn('cursor-pointer', className)}>
      {children}
    </MenuButton>
  )
}

const DropdownMenuContent = React.forwardRef<
  React.ElementRef<typeof MenuItems>,
  React.ComponentPropsWithoutRef<typeof MenuItems> & { align?: 'start' | 'center' | 'end' }
>(({ className, align = 'center', children, ...props }, ref) => (
  <MenuItems
    ref={ref}
    className={cn(
      'absolute z-50 min-w-[8rem] overflow-hidden rounded-lg border border-divider bg-components-panel-bg p-1 shadow-lg',
      align === 'start' && 'left-0 origin-top-left',
      align === 'center' && 'left-1/2 -translate-x-1/2 origin-top',
      align === 'end' && 'right-0 origin-top-right',
      className,
    )}
    {...props}
  >
    {children}
  </MenuItems>
))
DropdownMenuContent.displayName = MenuItems.displayName

const DropdownMenuItem = React.forwardRef<
  React.ElementRef<typeof MenuItem>,
  React.ComponentPropsWithoutRef<typeof MenuItem> & { inset?: boolean }
>(({ className, inset, children, ...props }, ref) => (
  <MenuItem
    ref={ref}
    className={cn(
      'relative flex cursor-pointer select-none items-center rounded-md px-3 py-2 text-sm outline-none transition-colors',
      'text-text-secondary hover:bg-components-option-card-hover-bg hover:text-text-primary',
      'focus:bg-components-option-card-hover-bg focus:text-text-primary',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      inset && 'pl-8',
      className,
    )}
    {...props}
  >
    {children}
  </MenuItem>
))
DropdownMenuItem.displayName = MenuItem.displayName

export {
  DropdownMenuRoot as DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
}
