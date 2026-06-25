import { Plane } from 'lucide-react'

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="text-xl font-bold text-foreground">
        Next Trip
      </span>
      <Plane className="h-5 w-5 text-primary rotate-45" />
    </div>
  )
}
