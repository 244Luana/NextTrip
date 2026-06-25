"use client"

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Logo } from '@/components/logo'
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react'
import { toast } from 'sonner'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSent, setIsSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simula envio de email
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSent(true)
    toast.success('Email enviado com sucesso!')
    setIsLoading(false)
  }

  if (isSent) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
          <div className="w-full max-w-sm space-y-8 text-center">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <CheckCircle className="h-8 w-8 text-primary" />
            </div>
            
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-foreground">Email enviado!</h1>
              <p className="text-muted-foreground">
                Enviamos as instruções de recuperação para <strong>{email}</strong>
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Não recebeu o email? Verifique sua pasta de spam ou
              </p>
              <Button 
                variant="outline" 
                onClick={() => setIsSent(false)}
                className="w-full"
              >
                Tentar outro email
              </Button>
            </div>

            <Link href="/login">
              <Button variant="ghost" className="w-full">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Voltar para login
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <div className="p-6">
        <Link href="/login">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm space-y-8">
          <div className="text-center space-y-2">
            <Logo className="justify-center mb-6" />
            <h1 className="text-2xl font-bold text-foreground">Esqueceu a senha?</h1>
            <p className="text-muted-foreground">
              Sem problemas! Digite seu email e enviaremos as instruções para redefinir sua senha.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email cadastrado</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full" 
              size="lg"
              disabled={isLoading}
            >
              {isLoading ? 'Enviando...' : 'Enviar instruções'}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            Lembrou da senha?{' '}
            <Link href="/login" className="text-primary font-medium hover:underline">
              Voltar para login
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
