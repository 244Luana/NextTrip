"use client"

import { AuthProvider } from '@/contexts/auth-context'
import { FavoritesProvider } from '@/contexts/favorites-context'
import { BottomNav } from '@/components/bottom-nav'

export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthProvider>
      <FavoritesProvider>
        <div className="min-h-screen bg-background pb-20">
          {children}
          <BottomNav />
        </div>
      </FavoritesProvider>
    </AuthProvider>
  )
}
