"use client"

import { use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useFavorites, FavoriteItem } from '@/contexts/favorites-context'
import { destinations, activities } from '@/lib/data'
import { cn } from '@/lib/utils'
import { 
  ArrowLeft,
  Heart,
  MapPin,
  Star,
  Share2,
  Clock,
  Users,
  Calendar,
  ExternalLink
} from 'lucide-react'

export default function DestinationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { toggleFavorite, isFavorite } = useFavorites()
  
  const destination = destinations.find(d => d.id === id)
  const relatedActivities = activities.filter(a => a.location === destination?.name).slice(0, 3)

  if (!destination) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Destino não encontrado</p>
      </div>
    )
  }

  const handleToggleFavorite = () => {
    const item: FavoriteItem = {
      id: destination.id,
      type: 'destination',
      name: destination.name,
      image: destination.image,
      location: destination.location,
      rating: destination.rating,
      price: destination.price
    }
    toggleFavorite(item)
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Hero Image */}
      <div className="relative h-72">
        <Image
          src={destination.image}
          alt={destination.name}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Navigation */}
        <div className="absolute top-4 left-4 right-4 flex justify-between">
          <Link href="/explore">
            <Button size="icon" variant="secondary" className="rounded-full bg-white/90 backdrop-blur">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex gap-2">
            <Button size="icon" variant="secondary" className="rounded-full bg-white/90 backdrop-blur">
              <Share2 className="h-5 w-5" />
            </Button>
            <Button 
              size="icon" 
              variant="secondary" 
              className="rounded-full bg-white/90 backdrop-blur"
              onClick={handleToggleFavorite}
            >
              <Heart className={cn(
                "h-5 w-5",
                isFavorite(destination.id) && "fill-primary text-primary"
              )} />
            </Button>
          </div>
        </div>

        {/* Title */}
        <div className="absolute bottom-4 left-4 right-4">
          <h1 className="text-2xl font-bold text-white">{destination.name}</h1>
          <div className="flex items-center gap-2 text-white/90">
            <MapPin className="h-4 w-4" />
            <span>{destination.location}</span>
          </div>
        </div>
      </div>

      <main className="px-4 py-6 space-y-6">
        {/* Stats */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
              <span className="font-semibold">{destination.rating}</span>
              <span className="text-sm text-muted-foreground">({destination.reviews} avaliações)</span>
            </div>
          </div>
          <span className="text-lg font-bold text-primary">{destination.price}</span>
        </div>

        {/* Categories */}
        <div className="flex gap-2 flex-wrap">
          {destination.category.map((cat) => (
            <Badge key={cat} variant="secondary" className="capitalize">
              {cat}
            </Badge>
          ))}
        </div>

        {/* Description */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Sobre</h2>
          <p className="text-muted-foreground">{destination.description}</p>
        </div>

        {/* Highlights */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Destaques</h2>
          <div className="flex gap-2 flex-wrap">
            {destination.highlights.map((highlight) => (
              <Badge key={highlight} variant="outline">
                {highlight}
              </Badge>
            ))}
          </div>
        </div>

        <Separator />

        {/* External Booking Options */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Reserve sua estadia</h2>
          <div className="space-y-3">
            <Card className="border hover:border-primary transition-colors cursor-pointer">
              <CardContent className="p-4">
                <a 
                  href={`https://www.booking.com/searchresults.html?ss=${encodeURIComponent(destination.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-xs">B.</span>
                    </div>
                    <div>
                      <h3 className="font-medium">Booking.com</h3>
                      <p className="text-xs text-muted-foreground">Hotéis e acomodações</p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                </a>
              </CardContent>
            </Card>

            <Card className="border hover:border-primary transition-colors cursor-pointer">
              <CardContent className="p-4">
                <a 
                  href={`https://www.airbnb.com/s/${encodeURIComponent(destination.name)}/homes`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-rose-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-lg">A</span>
                    </div>
                    <div>
                      <h3 className="font-medium">Airbnb</h3>
                      <p className="text-xs text-muted-foreground">Casas e experiências</p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                </a>
              </CardContent>
            </Card>

            <Card className="border hover:border-primary transition-colors cursor-pointer">
              <CardContent className="p-4">
                <a 
                  href={`https://www.instagram.com/explore/tags/${encodeURIComponent(destination.name.toLowerCase().replace(' ', ''))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-lg">I</span>
                    </div>
                    <div>
                      <h3 className="font-medium">Instagram</h3>
                      <p className="text-xs text-muted-foreground">Inspiração e fotos</p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                </a>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Related Activities */}
        {relatedActivities.length > 0 && (
          <>
            <Separator />
            <div>
              <h2 className="text-lg font-semibold mb-3">Experiências em {destination.name}</h2>
              <div className="space-y-3">
                {relatedActivities.map((activity) => (
                  <Link key={activity.id} href={`/activity/${activity.id}`}>
                    <Card className="overflow-hidden border shadow-sm hover:shadow-md transition-shadow">
                      <CardContent className="p-0">
                        <div className="flex gap-3">
                          <div className="relative w-24 h-24 flex-shrink-0">
                            <Image
                              src={activity.image}
                              alt={activity.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 py-3 pr-3">
                            <h3 className="font-semibold text-foreground text-sm line-clamp-1">
                              {activity.name}
                            </h3>
                            <div className="flex items-center gap-2 mt-1">
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                <span>{activity.duration}</span>
                              </div>
                            </div>
                            <div className="flex items-center justify-between mt-2">
                              <div className="flex items-center gap-1">
                                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                <span className="text-xs font-medium">{activity.rating}</span>
                              </div>
                              <span className="text-sm text-primary font-semibold">{activity.price}</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </>
        )}
      </main>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t">
        <div className="flex gap-3">
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">A partir de</p>
            <p className="text-lg font-bold text-primary">{destination.price}</p>
          </div>
          <Button size="lg" className="px-8">
            Planejar viagem
          </Button>
        </div>
      </div>
    </div>
  )
}
