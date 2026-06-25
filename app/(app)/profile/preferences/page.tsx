"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { useAuth } from '@/contexts/auth-context'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'
import { 
  ArrowLeft,
  Mountain, 
  Palmtree, 
  Building2, 
  Utensils, 
  Briefcase, 
  Sparkles,
  User,
  Users,
  Heart,
  Baby,
  Wallet,
  DollarSign,
  Gem,
  Crown,
  Check
} from 'lucide-react'

interface Option {
  id: string
  label: string
  icon: React.ReactNode
}

const travelTypeOptions: Option[] = [
  { id: 'aventura', label: 'Aventura', icon: <Mountain className="h-5 w-5" /> },
  { id: 'relaxamento', label: 'Relaxamento', icon: <Palmtree className="h-5 w-5" /> },
  { id: 'cultural', label: 'Cultural', icon: <Building2 className="h-5 w-5" /> },
  { id: 'gastronomico', label: 'Gastronômico', icon: <Utensils className="h-5 w-5" /> },
  { id: 'negocios', label: 'Negócios', icon: <Briefcase className="h-5 w-5" /> },
  { id: 'outro', label: 'Outro', icon: <Sparkles className="h-5 w-5" /> },
]

const companionOptions: Option[] = [
  { id: 'sozinho', label: 'Sozinho(a)', icon: <User className="h-5 w-5" /> },
  { id: 'parceiro', label: 'Com parceiro(a)', icon: <Heart className="h-5 w-5" /> },
  { id: 'familia', label: 'Com família', icon: <Baby className="h-5 w-5" /> },
  { id: 'amigos', label: 'Com amigos', icon: <Users className="h-5 w-5" /> },
]

const budgetOptions: Option[] = [
  { id: 'ate_1000', label: 'Até R$ 1.000', icon: <Wallet className="h-5 w-5" /> },
  { id: '1000_3000', label: 'R$ 1.001 - R$ 3.000', icon: <DollarSign className="h-5 w-5" /> },
  { id: '3000_7000', label: 'R$ 3.001 - R$ 7.000', icon: <Gem className="h-5 w-5" /> },
  { id: 'acima_7000', label: 'Acima de R$ 7.000', icon: <Crown className="h-5 w-5" /> },
]

export default function PreferencesPage() {
  const { user, completeOnboarding } = useAuth()
  const router = useRouter()
  
  const [travelTypes, setTravelTypes] = useState<string[]>(user?.preferences?.travelTypes || [])
  const [companions, setCompanions] = useState<string[]>(user?.preferences?.travelCompanions || [])
  const [budget, setBudget] = useState<string>(user?.preferences?.budgetRange || '')
  const [isLoading, setIsLoading] = useState(false)

  const toggleSelection = (id: string, current: string[], setter: (val: string[]) => void) => {
    if (current.includes(id)) {
      setter(current.filter(item => item !== id))
    } else {
      setter([...current, id])
    }
  }

  const handleSave = async () => {
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1000))

    completeOnboarding({
      travelTypes,
      travelCompanions: companions,
      budgetRange: budget,
      mainInterests: user?.preferences?.mainInterests || [],
      transportPreferences: user?.preferences?.transportPreferences || [],
    })

    toast.success('Preferências atualizadas!')
    setIsLoading(false)
    router.push('/profile')
  }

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
          <h1 className="text-lg font-bold text-foreground">Minhas Preferências</h1>
        </div>
      </header>

      <main className="px-4 py-6 space-y-6">
        {/* Travel Types */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Tipo de viagem</CardTitle>
            <CardDescription>Quais tipos de viagem você prefere?</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-2">
              {travelTypeOptions.map((option) => {
                const isSelected = travelTypes.includes(option.id)
                return (
                  <button
                    key={option.id}
                    onClick={() => toggleSelection(option.id, travelTypes, setTravelTypes)}
                    className={cn(
                      "flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all",
                      isSelected 
                        ? "border-primary bg-primary/10" 
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <div className={cn(
                      "text-foreground",
                      isSelected && "text-primary"
                    )}>
                      {option.icon}
                    </div>
                    <span className="text-xs font-medium text-center">{option.label}</span>
                    {isSelected && (
                      <Check className="h-3 w-3 text-primary" />
                    )}
                  </button>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Travel Companions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Companhia de viagem</CardTitle>
            <CardDescription>Com quem você costuma viajar?</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2">
              {companionOptions.map((option) => {
                const isSelected = companions.includes(option.id)
                return (
                  <button
                    key={option.id}
                    onClick={() => toggleSelection(option.id, companions, setCompanions)}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-xl border-2 transition-all",
                      isSelected 
                        ? "border-primary bg-primary/10" 
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <div className={cn(
                      "text-foreground",
                      isSelected && "text-primary"
                    )}>
                      {option.icon}
                    </div>
                    <span className="text-sm font-medium">{option.label}</span>
                    {isSelected && (
                      <Check className="h-4 w-4 text-primary ml-auto" />
                    )}
                  </button>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Budget */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Orçamento</CardTitle>
            <CardDescription>Qual seu orçamento médio por viagem?</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {budgetOptions.map((option) => {
                const isSelected = budget === option.id
                return (
                  <button
                    key={option.id}
                    onClick={() => setBudget(option.id)}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-xl border-2 transition-all w-full",
                      isSelected 
                        ? "border-primary bg-primary/10" 
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <div className={cn(
                      "text-foreground",
                      isSelected && "text-primary"
                    )}>
                      {option.icon}
                    </div>
                    <span className="text-sm font-medium">{option.label}</span>
                    {isSelected && (
                      <Check className="h-4 w-4 text-primary ml-auto" />
                    )}
                  </button>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Button 
          className="w-full" 
          size="lg" 
          onClick={handleSave}
          disabled={isLoading}
        >
          {isLoading ? 'Salvando...' : 'Salvar preferências'}
        </Button>
      </main>
    </div>
  )
}
