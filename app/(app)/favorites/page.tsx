"use client"

import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useFavorites } from '@/contexts/favorites-context'
import { 
  Heart,
  MapPin,
  Star,
  Trash2
} from 'lucide-react'

export default function FavoritesPage() {
  const { favorites, removeFavorite } = useFavorites()

  const getItemLink = (type: string, id: string) => {
    switch (type) {
      case 'destination': return `/destination/${id}`
      case 'activity': return `/activity/${id}`
      case 'restaurant': return `/restaurant/${id}`
      case 'hotel': return `/hotel/${id}`
      default: return '#'
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'destination': return 'Destino'
      case 'activity': return 'Passeio'
      case 'restaurant': return 'Restaurante'
      case 'hotel': return 'Hotel'
      default: return ''
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="px-4 py-4">
          <h1 className="text-xl font-bold text-foreground">Favoritos</h1>
          <p className="text-sm text-muted-foreground">
            {favorites.length} {favorites.length === 1 ? 'item salvo' : 'itens salvos'}
          </p>
        </div>
      </header>

      <main className="px-4 py-4">
        {favorites.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Heart className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-lg font-semibold text-foreground mb-2">
              Nenhum favorito ainda
            </h2>
            <p className="text-muted-foreground text-sm max-w-xs mb-6">
              Explore destinos, passeios e hotéis e salve seus favoritos para acessar depois.
            </p>
            <Link href="/explore">
              <Button>Explorar agora</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {favorites.map((item) => (
              <Card key={item.id} className="overflow-hidden border shadow-sm">
                <CardContent className="p-0">
                  <div className="flex gap-3">
                    <Link 
                      href={getItemLink(item.type, item.id)} 
                      className="relative w-28 h-28 flex-shrink-0"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                      <span className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full">
                        {getTypeLabel(item.type)}
                      </span>
                    </Link>
                    <div className="flex-1 py-3 pr-3">
                      <Link href={getItemLink(item.type, item.id)}>
                        <h3 className="font-semibold text-foreground text-sm line-clamp-1 hover:text-primary transition-colors">
                          {item.name}
                        </h3>
                      </Link>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                        <MapPin className="h-3 w-3" />
                        <span>{item.location}</span>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-2">
                          {item.rating && (
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                              <span className="text-xs font-medium">{item.rating}</span>
                            </div>
                          )}
                          {item.price && (
                            <span className="text-sm text-primary font-semibold">{item.price}</span>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          onClick={() => removeFavorite(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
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
