"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Logo } from '@/components/logo'
import { cn } from '@/lib/utils'
import { 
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
  Landmark,
  Camera,
  Music,
  ShoppingBag,
  Plane,
  Car,
  Train,
  Bus,
  ArrowRight,
  ArrowLeft,
  Check
} from 'lucide-react'
import { toast } from 'sonner'

interface Option {
  id: string
  label: string
  icon: React.ReactNode
}

const travelTypeOptions: Option[] = [
  { id: 'aventura', label: 'Aventura', icon: <Mountain className="h-6 w-6" /> },
  { id: 'relaxamento', label: 'Relaxamento', icon: <Palmtree className="h-6 w-6" /> },
  { id: 'cultural', label: 'Cultural', icon: <Building2 className="h-6 w-6" /> },
  { id: 'gastronomico', label: 'Gastronômico', icon: <Utensils className="h-6 w-6" /> },
  { id: 'negocios', label: 'Negócios', icon: <Briefcase className="h-6 w-6" /> },
  { id: 'outro', label: 'Outro', icon: <Sparkles className="h-6 w-6" /> },
]

const companionOptions: Option[] = [
  { id: 'sozinho', label: 'Sozinho(a)', icon: <User className="h-6 w-6" /> },
  { id: 'parceiro', label: 'Com parceiro(a)', icon: <Heart className="h-6 w-6" /> },
  { id: 'familia', label: 'Com família', icon: <Baby className="h-6 w-6" /> },
  { id: 'amigos', label: 'Com amigos', icon: <Users className="h-6 w-6" /> },
]

const budgetOptions: Option[] = [
  { id: 'ate_1000', label: 'Até R$ 1.000', icon: <Wallet className="h-6 w-6" /> },
  { id: '1000_3000', label: 'R$ 1.001 - R$ 3.000', icon: <DollarSign className="h-6 w-6" /> },
  { id: '3000_7000', label: 'R$ 3.001 - R$ 7.000', icon: <Gem className="h-6 w-6" /> },
  { id: 'acima_7000', label: 'Acima de R$ 7.000', icon: <Crown className="h-6 w-6" /> },
]

const interestOptions: Option[] = [
  { id: 'museus', label: 'Museus e Arte', icon: <Landmark className="h-6 w-6" /> },
  { id: 'fotos', label: 'Fotografia', icon: <Camera className="h-6 w-6" /> },
  { id: 'shows', label: 'Shows e Festivais', icon: <Music className="h-6 w-6" /> },
  { id: 'compras', label: 'Compras', icon: <ShoppingBag className="h-6 w-6" /> },
  { id: 'natureza', label: 'Natureza', icon: <Mountain className="h-6 w-6" /> },
  { id: 'gastronomia', label: 'Gastronomia', icon: <Utensils className="h-6 w-6" /> },
]

const transportOptions: Option[] = [
  { id: 'aviao', label: 'Avião', icon: <Plane className="h-6 w-6" /> },
  { id: 'carro', label: 'Carro', icon: <Car className="h-6 w-6" /> },
  { id: 'trem', label: 'Trem', icon: <Train className="h-6 w-6" /> },
  { id: 'onibus', label: 'Ônibus', icon: <Bus className="h-6 w-6" /> },
]

const steps = [
  { 
    id: 1, 
    title: 'Tipo de viagem', 
    subtitle: 'Qual tipo de viagem você mais gosta?',
    options: travelTypeOptions,
    multiple: true 
  },
  { 
    id: 2, 
    title: 'Companhia', 
    subtitle: 'Com quem você costuma viajar?',
    options: companionOptions,
    multiple: true 
  },
  { 
    id: 3, 
    title: 'Orçamento', 
    subtitle: 'Qual seu orçamento médio por viagem?',
    options: budgetOptions,
    multiple: false 
  },
  { 
    id: 4, 
    title: 'Interesses', 
    subtitle: 'O que você mais gosta de fazer?',
    options: interestOptions,
    multiple: true 
  },
  { 
    id: 5, 
    title: 'Transporte', 
    subtitle: 'Como você prefere se locomover?',
    options: transportOptions,
    multiple: true 
  },
]

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [selections, setSelections] = useState<Record<number, string[]>>({
    0: [],
    1: [],
    2: [],
    3: [],
    4: [],
  })
  const { completeOnboarding, user } = useAuth()
  const router = useRouter()

  const step = steps[currentStep]
  const progress = ((currentStep + 1) / steps.length) * 100

  const handleSelect = (optionId: string) => {
    setSelections(prev => {
      const current = prev[currentStep] || []
      
      if (step.multiple) {
        if (current.includes(optionId)) {
          return { ...prev, [currentStep]: current.filter(id => id !== optionId) }
        } else {
          return { ...prev, [currentStep]: [...current, optionId] }
        }
      } else {
        return { ...prev, [currentStep]: [optionId] }
      }
    })
  }

  const canProceed = selections[currentStep]?.length > 0

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1)
    } else {
      // Finalizar onboarding
      completeOnboarding({
        travelTypes: selections[0],
        travelCompanions: selections[1],
        budgetRange: selections[2][0],
        mainInterests: selections[3],
        transportPreferences: selections[4],
      })
      toast.success('Preferências salvas com sucesso!')
      router.push('/home')
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const handleSkip = () => {
    router.push('/home')
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="p-6 flex items-center justify-between">
        <Logo />
        <Button variant="ghost" size="sm" onClick={handleSkip}>
          Pular
        </Button>
      </header>

      <div className="px-6">
        <Progress value={progress} className="h-1" />
        <p className="text-xs text-muted-foreground mt-2">
          Etapa {currentStep + 1} de {steps.length}
        </p>
      </div>

      <div className="flex-1 flex flex-col px-6 py-8">
        <div className="space-y-2 mb-8">
          <h1 className="text-2xl font-bold text-foreground">{step.title}</h1>
          <p className="text-muted-foreground">{step.subtitle}</p>
          {step.multiple && (
            <p className="text-sm text-primary">Selecione uma ou mais opções</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 flex-1">
          {step.options.map((option) => {
            const isSelected = selections[currentStep]?.includes(option.id)
            return (
              <button
                key={option.id}
                onClick={() => handleSelect(option.id)}
                className={cn(
                  "flex flex-col items-center justify-center gap-3 p-4 rounded-2xl border-2 transition-all",
                  isSelected 
                    ? "border-primary bg-primary/10 text-primary" 
                    : "border-border bg-card text-foreground hover:border-primary/50"
                )}
              >
                <div className={cn(
                  "p-3 rounded-full",
                  isSelected ? "bg-primary/20" : "bg-muted"
                )}>
                  {option.icon}
                </div>
                <span className="text-sm font-medium text-center">{option.label}</span>
                {isSelected && (
                  <div className="absolute top-2 right-2">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </div>

      <div className="p-6 flex gap-3">
        {currentStep > 0 && (
          <Button variant="outline" size="lg" onClick={handleBack} className="flex-1">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar
          </Button>
        )}
        <Button 
          size="lg" 
          onClick={handleNext} 
          disabled={!canProceed}
          className="flex-1"
        >
          {currentStep === steps.length - 1 ? (
            <>
              Finalizar
              <Check className="h-4 w-4 ml-2" />
            </>
          ) : (
            <>
              Próximo
              <ArrowRight className="h-4 w-4 ml-2" />
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
