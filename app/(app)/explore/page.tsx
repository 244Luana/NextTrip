"use client"

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { useFavorites, FavoriteItem } from '@/contexts/favorites-context'
import { destinations, activities, restaurants, hotels } from '@/lib/data'
import { cn } from '@/lib/utils'
import { 
  Search, 
  MapPin, 
  Star, 
  Heart,
  SlidersHorizontal,
  Grid3X3,
  List,
  Clock
} from 'lucide-react'

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const { toggleFavorite, isFavorite } = useFavorites()

  const handleToggleFavorite = (item: FavoriteItem) => {
    toggleFavorite(item)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="px-4 py-4">
          <h1 className="text-xl font-bold text-foreground mb-4">Explorar</h1>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar destinos, atividades..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-11 rounded-xl"
              />
            </div>
            <Button variant="outline" size="icon" className="h-11 w-11 rounded-xl">
              <SlidersHorizontal className="h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className="h-11 w-11 rounded-xl"
              onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
            >
              {viewMode === 'grid' ? <List className="h-4 w-4" /> : <Grid3X3 className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </header>

      <main className="px-4 py-4">
        <Tabs defaultValue="destinations" className="w-full">
          <TabsList className="w-full grid grid-cols-4 mb-4">
            <TabsTrigger value="destinations">Destinos</TabsTrigger>
            <TabsTrigger value="activities">Passeios</TabsTrigger>
            <TabsTrigger value="restaurants">Restaurantes</TabsTrigger>
            <TabsTrigger value="hotels">Hotéis</TabsTrigger>
          </TabsList>

          {/* Destinations Tab */}
          <TabsContent value="destinations" className="mt-0">
            <div className={cn(
              "gap-4",
              viewMode === 'grid' ? "grid grid-cols-2" : "flex flex-col"
            )}>
              {destinations.map((dest) => (
                <Link key={dest.id} href={`/destination/${dest.id}`}>
                  <Card className="overflow-hidden border-0 shadow-md hover:shadow-lg transition-shadow">
                    <div className={cn(
                      "relative",
                      viewMode === 'grid' ? "h-36" : "h-48"
                    )}>
                      <Image
                        src={dest.image}
                        alt={dest.name}
                        fill
                        className="object-cover"
                      />
                      <button
                        onClick={(e) => {
                          e.preventDefault()
                          handleToggleFavorite({
                            id: dest.id,
                            type: 'destination',
                            name: dest.name,
                            image: dest.image,
                            location: dest.location,
                            rating: dest.rating,
                            price: dest.price
                          })
                        }}
                        className="absolute top-2 right-2 p-2 rounded-full bg-white/80 backdrop-blur hover:bg-white"
                      >
                        <Heart 
                          className={cn(
                            "h-4 w-4 transition-colors",
                            isFavorite(dest.id) 
                              ? "fill-primary text-primary" 
                              : "text-foreground"
                          )} 
                        />
                      </button>
                      <div className="absolute bottom-2 left-2 flex gap-1">
                        {dest.category.slice(0, 2).map((cat) => (
                          <Badge key={cat} variant="secondary" className="text-xs capitalize bg-white/90">
                            {cat}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <CardContent className="p-3">
                      <h3 className="font-semibold text-foreground">{dest.name}</h3>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span>{dest.location}</span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          <span className="text-sm font-medium">{dest.rating}</span>
                          <span className="text-xs text-muted-foreground">({dest.reviews})</span>
                        </div>
                        <span className="text-sm text-primary font-semibold">{dest.price}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>

          {/* Activities Tab */}
          <TabsContent value="activities" className="mt-0">
            <div className="space-y-3">
              {activities.map((activity) => (
                <Link key={activity.id} href={`/activity/${activity.id}`}>
                  <Card className="overflow-hidden border shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="p-0">
                      <div className="flex gap-3">
                        <div className="relative w-28 h-28 flex-shrink-0">
                          <Image
                            src={activity.image}
                            alt={activity.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 py-3 pr-3">
                          <Badge variant="secondary" className="text-xs capitalize mb-1">
                            {activity.category}
                          </Badge>
                          <h3 className="font-semibold text-foreground text-sm line-clamp-1">
                            {activity.name}
                          </h3>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                            <MapPin className="h-3 w-3" />
                            <span>{activity.location}</span>
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-2">
                              <div className="flex items-center gap-1">
                                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                <span className="text-xs font-medium">{activity.rating}</span>
                              </div>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                <span>{activity.duration}</span>
                              </div>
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
          </TabsContent>

          {/* Restaurants Tab */}
          <TabsContent value="restaurants" className="mt-0">
            <div className="space-y-3">
              {restaurants.map((restaurant) => (
                <Link key={restaurant.id} href={`/restaurant/${restaurant.id}`}>
                  <Card className="overflow-hidden border shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="p-0">
                      <div className="flex gap-3">
                        <div className="relative w-28 h-28 flex-shrink-0">
                          <Image
                            src={restaurant.image}
                            alt={restaurant.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 py-3 pr-3">
                          <Badge variant="secondary" className="text-xs mb-1">
                            {restaurant.cuisine}
                          </Badge>
                          <h3 className="font-semibold text-foreground text-sm line-clamp-1">
                            {restaurant.name}
                          </h3>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                            <MapPin className="h-3 w-3" />
                            <span>{restaurant.location}</span>
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                              <span className="text-xs font-medium">{restaurant.rating}</span>
                            </div>
                            <span className="text-sm text-muted-foreground font-medium">{restaurant.priceRange}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>

          {/* Hotels Tab */}
          <TabsContent value="hotels" className="mt-0">
            <div className={cn(
              "gap-4",
              viewMode === 'grid' ? "grid grid-cols-2" : "flex flex-col"
            )}>
              {hotels.map((hotel) => (
                <Link key={hotel.id} href={`/hotel/${hotel.id}`}>
                  <Card className="overflow-hidden border-0 shadow-md hover:shadow-lg transition-shadow">
                    <div className={cn(
                      "relative",
                      viewMode === 'grid' ? "h-36" : "h-48"
                    )}>
                      <Image
                        src={hotel.image}
                        alt={hotel.name}
                        fill
                        className="object-cover"
                      />
                      <button
                        onClick={(e) => {
                          e.preventDefault()
                          handleToggleFavorite({
                            id: hotel.id,
                            type: 'hotel',
                            name: hotel.name,
                            image: hotel.image,
                            location: hotel.location,
                            rating: hotel.rating,
                            price: hotel.pricePerNight
                          })
                        }}
                        className="absolute top-2 right-2 p-2 rounded-full bg-white/80 backdrop-blur hover:bg-white"
                      >
                        <Heart 
                          className={cn(
                            "h-4 w-4 transition-colors",
                            isFavorite(hotel.id) 
                              ? "fill-primary text-primary" 
                              : "text-foreground"
                          )} 
                        />
                      </button>
                    </div>
                    <CardContent className="p-3">
                      <h3 className="font-semibold text-foreground text-sm line-clamp-1">{hotel.name}</h3>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span>{hotel.location}</span>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {hotel.amenities.slice(0, 2).map((amenity) => (
                          <Badge key={amenity} variant="outline" className="text-xs">
                            {amenity}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          <span className="text-xs font-medium">{hotel.rating}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-sm text-primary font-semibold">{hotel.pricePerNight}</span>
                          <span className="text-xs text-muted-foreground">/noite</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
