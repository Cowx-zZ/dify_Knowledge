'use client'

import type { ElementType, ReactNode } from 'react'
import * as React from 'react'
import { Dialog as HeadlessDialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { useCallback } from 'react'
import { cn } from '@/utils/classnames'

type DialogProps = {
  className?: string
  titleClassName?: string
  bodyClassName?: string
  footerClassName?: string
  titleAs?: ElementType
  title?: ReactNode
  children: ReactNode
  footer?: ReactNode
  show: boolean
  onClose?: () => void
}

const CustomDialog = ({
  className,
  titleClassName,
  bodyClassName,
  footerClassName,
  titleAs,
  title,
  children,
  footer,
  show,
  onClose,
}: DialogProps) => {
  const close = useCallback(() => onClose?.(), [onClose])

  if (!show) return null

  return (
    <HeadlessDialog as="div" className="relative z-40" onClose={close}>
      {/* Backdrop */}
      <div className={cn('fixed inset-0 bg-background-overlay-backdrop backdrop-blur-[6px]', 'transition-opacity duration-300', show ? 'opacity-100' : 'opacity-0')} />

      <div className="fixed inset-0 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center">
          {/* Dialog Panel */}
          <DialogPanel className={cn('w-full max-w-[800px] overflow-hidden rounded-2xl border-[0.5px] border-components-panel-border bg-components-panel-bg p-6 shadow-xl transition-all', 'duration-100', show ? 'scale-100 opacity-100' : 'scale-95 opacity-0', className)}>
            {Boolean(title) && (
              <DialogTitle
                as={titleAs || 'h3'}
                className={cn('title-2xl-semi-bold pb-3 pr-8 text-text-primary', titleClassName)}
              >
                {title}
              </DialogTitle>
            )}
            <div className={cn(bodyClassName)}>
              {children}
            </div>
            {Boolean(footer) && (
              <div className={cn('flex items-center justify-end gap-2 px-6 pb-6 pt-3', footerClassName)}>
                {footer}
              </div>
            )}
          </DialogPanel>
        </div>
      </div>
    </HeadlessDialog>
  )
}

export default CustomDialog
