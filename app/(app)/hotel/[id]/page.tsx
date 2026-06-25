"use client"

import { use, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useFavorites, FavoriteItem } from '@/contexts/favorites-context'
import { hotels } from '@/lib/data'
import { cn } from '@/lib/utils'
import { format, differenceInDays } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { toast } from 'sonner'
import { 
  ArrowLeft,
  Heart,
  MapPin,
  Star,
  Share2,
  CalendarIcon,
  Check,
  ExternalLink,
  Wifi,
  Car,
  Dumbbell,
  Waves,
  Utensils,
  Sparkles
} from 'lucide-react'
import { DateRange } from 'react-day-picker'

const amenityIcons: Record<string, React.ReactNode> = {
  'Wi-Fi': <Wifi className="h-4 w-4" />,
  'Estacionamento': <Car className="h-4 w-4" />,
  'Academia': <Dumbbell className="h-4 w-4" />,
  'Piscina': <Waves className="h-4 w-4" />,
  'Restaurante': <Utensils className="h-4 w-4" />,
  'Spa': <Sparkles className="h-4 w-4" />,
}

export default function HotelPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [dateRange, setDateRange] = useState<DateRange | undefined>()
  const [guests, setGuests] = useState('2')
  const [isBooking, setIsBooking] = useState(false)
  const { toggleFavorite, isFavorite } = useFavorites()
  
  const hotel = hotels.find(h => h.id === id)

  if (!hotel) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Hotel não encontrado</p>
      </div>
    )
  }

  const handleToggleFavorite = () => {
    const item: FavoriteItem = {
      id: hotel.id,
      type: 'hotel',
      name: hotel.name,
      image: hotel.image,
      location: hotel.location,
      rating: hotel.rating,
      price: hotel.pricePerNight
    }
    toggleFavorite(item)
  }

  const nights = dateRange?.from && dateRange?.to 
    ? differenceInDays(dateRange.to, dateRange.from) 
    : 1

  const totalPrice = parseFloat(hotel.pricePerNight.replace('R$ ', '').replace('.', '').replace(',', '.')) * nights

  const handleBook = async () => {
    if (!dateRange?.from || !dateRange?.to) {
      toast.error('Selecione as datas de check-in e check-out')
      return
    }

    setIsBooking(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    toast.success('Reserva solicitada! Verifique seu email para confirmação.')
    setIsBooking(false)
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Hero Image */}
      <div className="relative h-64">
        <Image
          src={hotel.image}
          alt={hotel.name}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Navigation */}
        <div className="absolute top-4 left-4 right-4 flex justify-between">
          <Link href="/explore?tab=hotels">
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
                isFavorite(hotel.id) && "fill-primary text-primary"
              )} />
            </Button>
          </div>
        </div>
      </div>

      <main className="px-4 py-6 space-y-6">
        {/* Title */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="font-semibold">{hotel.rating}</span>
            </div>
            <Badge variant="secondary">Verificado</Badge>
          </div>
          <h1 className="text-xl font-bold text-foreground">{hotel.name}</h1>
          <div className="flex items-center gap-2 text-muted-foreground mt-1">
            <MapPin className="h-4 w-4" />
            <span>{hotel.location}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-muted-foreground">{hotel.description}</p>

        {/* Amenities */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Comodidades</h2>
          <div className="grid grid-cols-2 gap-3">
            {hotel.amenities.map((amenity) => (
              <div key={amenity} className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  {amenityIcons[amenity] || <Check className="h-4 w-4" />}
                </div>
                <span className="text-sm text-foreground">{amenity}</span>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Booking Form */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Selecione as datas</h2>
          
          <div className="space-y-4">
            {/* Date Range Picker */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Check-in / Check-out</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !dateRange && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateRange?.from ? (
                      dateRange.to ? (
                        <>
                          {format(dateRange.from, "dd/MM", { locale: ptBR })} -{" "}
                          {format(dateRange.to, "dd/MM/yyyy", { locale: ptBR })}
                        </>
                      ) : (
                        format(dateRange.from, "dd/MM/yyyy", { locale: ptBR })
                      )
                    ) : (
                      "Selecione as datas"
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="range"
                    selected={dateRange}
                    onSelect={setDateRange}
                    disabled={(date) => date < new Date()}
                    numberOfMonths={1}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Guests */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Hóspedes</label>
              <Select value={guests} onValueChange={setGuests}>
                <SelectTrigger>
                  <SelectValue placeholder="Número de hóspedes" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 hóspede</SelectItem>
                  <SelectItem value="2">2 hóspedes</SelectItem>
                  <SelectItem value="3">3 hóspedes</SelectItem>
                  <SelectItem value="4">4 hóspedes</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <Separator />

        {/* External Booking */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Reserve em outras plataformas</h2>
          <div className="space-y-3">
            <Card className="border hover:border-primary transition-colors cursor-pointer">
              <CardContent className="p-4">
                <a 
                  href={`https://www.booking.com/searchresults.html?ss=${encodeURIComponent(hotel.name + ' ' + hotel.location)}`}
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
                      <p className="text-xs text-muted-foreground">Melhores preços garantidos</p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                </a>
              </CardContent>
            </Card>

            <Card className="border hover:border-primary transition-colors cursor-pointer">
              <CardContent className="p-4">
                <a 
                  href={`https://www.trivago.com.br/?search=${encodeURIComponent(hotel.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-xs">T</span>
                    </div>
                    <div>
                      <h3 className="font-medium">Trivago</h3>
                      <p className="text-xs text-muted-foreground">Compare preços</p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                </a>
              </CardContent>
            </Card>

            <Card className="border hover:border-primary transition-colors cursor-pointer">
              <CardContent className="p-4">
                <a 
                  href={`https://www.airbnb.com/s/${encodeURIComponent(hotel.location)}/homes`}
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
                      <p className="text-xs text-muted-foreground">Acomodações alternativas</p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t">
        <div className="flex gap-3 items-center">
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">
              {nights} {nights === 1 ? 'noite' : 'noites'}
            </p>
            <p className="text-xl font-bold text-primary">
              R$ {totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 0 })}
            </p>
          </div>
          <Button 
            size="lg" 
            className="px-8"
            onClick={handleBook}
            disabled={isBooking}
          >
            {isBooking ? 'Reservando...' : 'Reservar'}
          </Button>
        </div>
      </div>
    </div>
  )
}
