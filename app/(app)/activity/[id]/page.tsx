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
import { activities } from '@/lib/data'
import { cn } from '@/lib/utils'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { toast } from 'sonner'
import { 
  ArrowLeft,
  Heart,
  MapPin,
  Star,
  Share2,
  Clock,
  Users,
  CalendarIcon,
  Check,
  ExternalLink
} from 'lucide-react'

export default function ActivityPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [date, setDate] = useState<Date>()
  const [guests, setGuests] = useState('2')
  const [isBooking, setIsBooking] = useState(false)
  
  const activity = activities.find(a => a.id === id)

  if (!activity) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Atividade não encontrada</p>
      </div>
    )
  }

  const handleBook = async () => {
    if (!date) {
      toast.error('Selecione uma data para a reserva')
      return
    }

    setIsBooking(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    toast.success('Reserva solicitada com sucesso! Você receberá a confirmação por email.')
    setIsBooking(false)
  }

  const whatsIncluded = [
    'Guia especializado',
    'Transporte incluso',
    'Seguro viagem',
    'Água e snacks',
  ]

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Hero Image */}
      <div className="relative h-64">
        <Image
          src={activity.image}
          alt={activity.name}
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
            <Button size="icon" variant="secondary" className="rounded-full bg-white/90 backdrop-blur">
              <Heart className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Badge */}
        <div className="absolute bottom-4 left-4">
          <Badge className="bg-primary capitalize">{activity.category}</Badge>
        </div>
      </div>

      <main className="px-4 py-6 space-y-6">
        {/* Title */}
        <div>
          <h1 className="text-xl font-bold text-foreground">{activity.name}</h1>
          <div className="flex items-center gap-2 text-muted-foreground mt-1">
            <MapPin className="h-4 w-4" />
            <span>{activity.location}</span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
            <span className="font-semibold">{activity.rating}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{activity.duration}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>Grupos pequenos</span>
          </div>
        </div>

        {/* Description */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Sobre a experiência</h2>
          <p className="text-muted-foreground">{activity.description}</p>
        </div>

        {/* What&apos;s Included */}
        <div>
          <h2 className="text-lg font-semibold mb-3">{"O que está incluso"}</h2>
          <div className="space-y-2">
            {whatsIncluded.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                  <Check className="h-3 w-3 text-primary" />
                </div>
                <span className="text-sm text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Booking Form */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Faça sua reserva</h2>
          
          <div className="space-y-4">
            {/* Date Picker */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Data</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP", { locale: ptBR }) : "Selecione a data"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={(date) => date < new Date()}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Guests */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Participantes</label>
              <Select value={guests} onValueChange={setGuests}>
                <SelectTrigger>
                  <SelectValue placeholder="Número de participantes" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 pessoa</SelectItem>
                  <SelectItem value="2">2 pessoas</SelectItem>
                  <SelectItem value="3">3 pessoas</SelectItem>
                  <SelectItem value="4">4 pessoas</SelectItem>
                  <SelectItem value="5">5+ pessoas</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <Separator />

        {/* External Options */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Compare preços</h2>
          <div className="space-y-3">
            <Card className="border hover:border-primary transition-colors cursor-pointer">
              <CardContent className="p-4">
                <a 
                  href={`https://www.getyourguide.com/s/?q=${encodeURIComponent(activity.name + ' ' + activity.location)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-xs">GYG</span>
                    </div>
                    <div>
                      <h3 className="font-medium">GetYourGuide</h3>
                      <p className="text-xs text-muted-foreground">Tours e atividades</p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                </a>
              </CardContent>
            </Card>

            <Card className="border hover:border-primary transition-colors cursor-pointer">
              <CardContent className="p-4">
                <a 
                  href={`https://www.viator.com/searchResults/all?text=${encodeURIComponent(activity.name + ' ' + activity.location)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-xs">V</span>
                    </div>
                    <div>
                      <h3 className="font-medium">Viator</h3>
                      <p className="text-xs text-muted-foreground">Experiências e passeios</p>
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
            <p className="text-xs text-muted-foreground">Total ({guests} {parseInt(guests) === 1 ? 'pessoa' : 'pessoas'})</p>
            <p className="text-xl font-bold text-primary">
              R$ {(parseFloat(activity.price.replace('R$ ', '').replace('.', '').replace(',', '.')) * parseInt(guests)).toLocaleString('pt-BR', { minimumFractionDigits: 0 })}
            </p>
          </div>
          <Button 
            size="lg" 
            className="px-8"
            onClick={handleBook}
            disabled={isBooking}
          >
            {isBooking ? 'Reservando...' : 'Reservar agora'}
          </Button>
        </div>
      </div>
    </div>
  )
}
