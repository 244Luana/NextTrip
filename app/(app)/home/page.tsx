"use client"

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Logo } from '@/components/logo'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useAuth } from '@/contexts/auth-context'
import { useFavorites, FavoriteItem } from '@/contexts/favorites-context'
import { destinations, activities, filterCategories } from '@/lib/data'
import { cn } from '@/lib/utils'
import { 
  Search, 
  MapPin, 
  Star, 
  Heart,
  Building2,
  Mountain,
  Palmtree,
  Utensils,
  UtensilsCrossed,
  Bed,
  Sparkles,
  Bell,
  ChevronRight
} from 'lucide-react'

const iconMap: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="h-4 w-4" />,
  Building2: <Building2 className="h-4 w-4" />,
  Mountain: <Mountain className="h-4 w-4" />,
  Palmtree: <Palmtree className="h-4 w-4" />,
  Utensils: <Utensils className="h-4 w-4" />,
  UtensilsCrossed: <UtensilsCrossed className="h-4 w-4" />,
  Bed: <Bed className="h-4 w-4" />,
}

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState('todos')
  const [searchQuery, setSearchQuery] = useState('')
  const { user } = useAuth()
  const { toggleFavorite, isFavorite } = useFavorites()

  const filteredDestinations = destinations.filter(dest => {
    if (activeFilter === 'todos') return true
    return dest.category.includes(activeFilter)
  })

  const filteredActivities = activities.filter(act => {
    if (activeFilter === 'todos') return true
    if (activeFilter === 'restaurantes' || activeFilter === 'hoteis') return false
    return act.category === activeFilter
  })

  const handleToggleFavorite = (dest: typeof destinations[0]) => {
    const item: FavoriteItem = {
      id: dest.id,
      type: 'destination',
      name: dest.name,
      image: dest.image,
      location: dest.location,
      rating: dest.rating,
      price: dest.price
    }
    toggleFavorite(item)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="px-4 py-4 flex items-center justify-between">
          <Logo />
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                3
              </span>
            </Button>
            <Avatar className="h-9 w-9 border-2 border-primary">
              <AvatarImage src={user?.avatar} />
              <AvatarFallback className="bg-primary/10 text-primary">
                {user?.name?.charAt(0) || 'U'}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <main className="px-4 py-6 space-y-6">
        {/* Hero Card */}
        <Card className="overflow-hidden border-0 shadow-lg">
          <div className="relative h-48">
            <Image
              src="https://images.unsplash.com/photo-1543059080-f9b1272213d5?w=800&q=80"
              alt="Descubra São Paulo"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <Badge className="bg-primary mb-2">Em destaque</Badge>
              <h2 className="text-xl font-bold text-white">Descubra o Aesthetic de São Paulo</h2>
              <p className="text-white/80 text-sm">Arte, design e gastronomia</p>
            </div>
          </div>
        </Card>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Para onde vamos explorar hoje?"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-10 h-12 rounded-full bg-card border-border"
          />
          <Button 
            size="icon" 
            className="absolute right-1 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full"
          >
            <Search className="h-4 w-4" />
          </Button>
        </div>

        {/* Filter Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {filterCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all",
                activeFilter === cat.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-foreground hover:border-primary"
              )}
            >
              {iconMap[cat.icon]}
              <span className="text-sm font-medium">{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Welcome Card */}
        <Card className="bg-secondary/50 border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12 border-2 border-primary">
                <AvatarImage src={user?.avatar} />
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {user?.name?.charAt(0) || 'S'}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">
                  {user?.name || 'Sofia'}
                </h3>
                <p className="text-sm text-muted-foreground">Seu Próximo Passo</p>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Clique aqui para ver recomendações baseadas no seu perfil de viagens.
            </p>
          </CardContent>
        </Card>

        {/* Destinations Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Destinos Populares</h2>
            <Link href="/explore" className="text-sm text-primary font-medium">
              Ver todos
            </Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {filteredDestinations.slice(0, 4).map((dest) => (
              <Link 
                key={dest.id} 
                href={`/destination/${dest.id}`}
                className="min-w-[200px] group"
              >
                <Card className="overflow-hidden border-0 shadow-md">
                  <div className="relative h-32">
                    <Image
                      src={dest.image}
                      alt={dest.name}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                    />
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        handleToggleFavorite(dest)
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
                      </div>
                      <span className="text-sm text-primary font-medium">{dest.price}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Activities Section */}
        {filteredActivities.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-foreground">Experiências Recomendadas</h2>
              <Link href="/explore?tab=activities" className="text-sm text-primary font-medium">
                Ver todos
              </Link>
            </div>
            <div className="space-y-3">
              {filteredActivities.slice(0, 3).map((activity) => (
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
                              <Badge variant="secondary" className="text-xs">
                                {activity.duration}
                              </Badge>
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
          </section>
        )}

        {/* Quick Actions */}
        <section>
          <h2 className="text-lg font-bold text-foreground mb-4">Acesso Rápido</h2>
          <div className="grid grid-cols-4 gap-3">
            {[
              { icon: <Bed className="h-6 w-6" />, label: 'Hotéis', href: '/explore?tab=hotels' },
              { icon: <UtensilsCrossed className="h-6 w-6" />, label: 'Restaurantes', href: '/explore?tab=restaurants' },
              { icon: <Mountain className="h-6 w-6" />, label: 'Passeios', href: '/explore?tab=activities' },
              { icon: <MapPin className="h-6 w-6" />, label: 'Mapa', href: '/explore?view=map' },
            ].map((item, i) => (
              <Link key={i} href={item.href}>
                <Card className="border hover:border-primary transition-colors">
                  <CardContent className="p-4 flex flex-col items-center gap-2">
                    <div className="text-primary">{item.icon}</div>
                    <span className="text-xs font-medium text-foreground">{item.label}</span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
