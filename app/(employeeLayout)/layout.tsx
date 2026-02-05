import type { ReactNode } from 'react'
import { AppInitializer } from '@/app/components/app-initializer'
import { AppContextProvider } from '@/context/app-context'
import { EventEmitterContextProvider } from '@/context/event-emitter'
import { ModalContextProvider } from '@/context/modal-context'
import EmployeeHeader from '@/app/components/employee/header'
import { useTranslation } from 'react-i18next'

export default function EmployeeLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <AppInitializer>
      <AppContextProvider>
        <EventEmitterContextProvider>
          <ModalContextProvider>
            <div className="min-h-screen bg-background">
              <EmployeeHeader />
              <main className="pt-16">
                {children}
              </main>
            </div>
          </ModalContextProvider>
        </EventEmitterContextProvider>
      </AppContextProvider>
    </AppInitializer>
  )
}
