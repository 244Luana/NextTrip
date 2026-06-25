"use client"

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useAuth } from '@/contexts/auth-context'
import { useFavorites } from '@/contexts/favorites-context'
import { toast } from 'sonner'
import { 
  User,
  Settings,
  Heart,
  MapPin,
  CreditCard,
  Bell,
  HelpCircle,
  LogOut,
  ChevronRight,
  Shield,
  Star,
  Bookmark,
  History
} from 'lucide-react'

const menuItems = [
  {
    title: 'Conta',
    items: [
      { icon: User, label: 'Editar perfil', href: '/profile/edit' },
      { icon: Settings, label: 'Configurações', href: '/profile/settings' },
      { icon: Shield, label: 'Privacidade e segurança', href: '/profile/privacy' },
    ]
  },
  {
    title: 'Viagens',
    items: [
      { icon: Bookmark, label: 'Minhas reservas', href: '/profile/bookings' },
      { icon: History, label: 'Histórico de viagens', href: '/profile/history' },
      { icon: Heart, label: 'Favoritos', href: '/favorites' },
    ]
  },
  {
    title: 'Preferências',
    items: [
      { icon: Star, label: 'Minhas preferências', href: '/profile/preferences' },
      { icon: Bell, label: 'Notificações', href: '/profile/notifications' },
      { icon: CreditCard, label: 'Métodos de pagamento', href: '/profile/payments' },
    ]
  },
  {
    title: 'Suporte',
    items: [
      { icon: HelpCircle, label: 'Central de ajuda', href: '/profile/help' },
    ]
  }
]

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const { favorites } = useFavorites()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    toast.success('Você saiu da sua conta')
    router.push('/login')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary/5 pt-8 pb-6">
        <div className="px-4 flex flex-col items-center text-center">
          <Avatar className="h-24 w-24 border-4 border-background shadow-lg">
            <AvatarImage src={user?.avatar} />
            <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
              {user?.name?.charAt(0) || 'U'}
            </AvatarFallback>
          </Avatar>
          <h1 className="mt-4 text-xl font-bold text-foreground">
            {user?.name || 'Visitante'}
          </h1>
          <p className="text-sm text-muted-foreground">{user?.email}</p>
          
          <div className="flex items-center gap-6 mt-4">
            <div className="text-center">
              <p className="text-lg font-bold text-foreground">{favorites.length}</p>
              <p className="text-xs text-muted-foreground">Favoritos</p>
            </div>
            <Separator orientation="vertical" className="h-8" />
            <div className="text-center">
              <p className="text-lg font-bold text-foreground">0</p>
              <p className="text-xs text-muted-foreground">Viagens</p>
            </div>
            <Separator orientation="vertical" className="h-8" />
            <div className="text-center">
              <p className="text-lg font-bold text-foreground">0</p>
              <p className="text-xs text-muted-foreground">Avaliações</p>
            </div>
          </div>
        </div>
      </header>

      <main className="px-4 py-6 space-y-6">
        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3">
          <Link href="/profile/bookings">
            <Card className="border hover:border-primary transition-colors">
              <CardContent className="p-4 flex flex-col items-center gap-2">
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <span className="text-xs font-medium text-foreground text-center">Minhas Reservas</span>
              </CardContent>
            </Card>
          </Link>
          <Link href="/favorites">
            <Card className="border hover:border-primary transition-colors">
              <CardContent className="p-4 flex flex-col items-center gap-2">
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <Heart className="h-5 w-5" />
                </div>
                <span className="text-xs font-medium text-foreground text-center">Favoritos</span>
              </CardContent>
            </Card>
          </Link>
          <Link href="/profile/preferences">
            <Card className="border hover:border-primary transition-colors">
              <CardContent className="p-4 flex flex-col items-center gap-2">
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <Star className="h-5 w-5" />
                </div>
                <span className="text-xs font-medium text-foreground text-center">Preferências</span>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Menu Sections */}
        {menuItems.map((section) => (
          <div key={section.title}>
            <h2 className="text-sm font-semibold text-muted-foreground mb-2 px-1">
              {section.title}
            </h2>
            <Card>
              <CardContent className="p-0 divide-y">
                {section.items.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-full bg-muted">
                        <item.icon className="h-4 w-4 text-foreground" />
                      </div>
                      <span className="text-sm font-medium text-foreground">{item.label}</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </Link>
                ))}
              </CardContent>
            </Card>
          </div>
        ))}

        {/* Logout Button */}
        <Button 
          variant="outline" 
          className="w-full text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4 mr-2" />
          Sair da conta
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          Next Trip v1.0.0
        </p>
      </main>
    </div>
  )
}
