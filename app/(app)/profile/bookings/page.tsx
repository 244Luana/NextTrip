"use client"

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowLeft, Bookmark, Calendar, MapPin } from 'lucide-react'

export default function BookingsPage() {
  const bookings: {
    id: string
    name: string
    type: string
    date: string
    location: string
    status: 'confirmed' | 'pending' | 'completed'
  }[] = []

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="px-4 py-4 flex items-center gap-4">
          <Link href="/profile">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-lg font-bold text-foreground">Minhas Reservas</h1>
        </div>
      </header>

      <main className="px-4 py-6">
        {bookings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Bookmark className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-lg font-semibold text-foreground mb-2">
              Nenhuma reserva ainda
            </h2>
            <p className="text-muted-foreground text-sm max-w-xs mb-6">
              Explore destinos incríveis e faça sua primeira reserva para começar sua próxima aventura.
            </p>
            <Link href="/explore">
              <Button>Explorar destinos</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {bookings.map((booking) => (
              <Card key={booking.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-primary uppercase">
                      {booking.type}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      booking.status === 'confirmed' 
                        ? 'bg-green-100 text-green-700' 
                        : booking.status === 'pending' 
                          ? 'bg-amber-100 text-amber-700' 
                          : 'bg-gray-100 text-gray-700'
                    }`}>
                      {booking.status === 'confirmed' ? 'Confirmado' : 
                       booking.status === 'pending' ? 'Pendente' : 'Concluído'}
                    </span>
                  </div>
                  <h3 className="font-semibold text-foreground">{booking.name}</h3>
                  <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{booking.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>{booking.location}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
