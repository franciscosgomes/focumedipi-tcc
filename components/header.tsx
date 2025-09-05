"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Settings, LogOut, UserCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { NotificationSystem } from "@/components/notification-system"

export function Header() {
  const router = useRouter()
  const [profileImage, setProfileImage] = useState<string | null>(null)

  const user = {
    name: "Francisco Gomes",
    email: "francisco.gomes@email.com",
  }

  useEffect(() => {
    const savedImage = localStorage.getItem("focumedipi_profile_image")
    if (savedImage) {
      setProfileImage(savedImage)
    }

    // Listen for storage changes to update profile image in real-time
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "focumedipi_profile_image") {
        setProfileImage(e.newValue)
      }
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  const handleLogout = () => {
    // Clear any stored user data/tokens
    localStorage.removeItem("userToken")
    localStorage.removeItem("userData")
    localStorage.removeItem("focumedipi_profile_image")

    console.log("[v0] User logged out")
    router.push("/login")
  }

  return (
    <header className="bg-card border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center p-1">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Apresenta%C3%A7%C3%A3o%20Relat%C3%B3rio%20de%20Resultados%20Empresa%20Moderno%20Azul%20e%20Verde-evsNvlDPJDI11xodrBHTpoyVzCNwIt.png"
                alt="FocuMediPI Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                Olá, <strong className="text-foreground">{user.name}</strong>
              </p>
              <h1 className="text-xl font-bold text-primary font-serif">FocuMediPI</h1>
            </div>
          </div>

          <nav className="flex items-center gap-2">
            <NotificationSystem />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={profileImage || "/placeholder.svg?height=40&width=40"} alt="Foto do perfil" />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      <UserCircle className="h-6 w-6" />
                    </AvatarFallback>
                  </Avatar>
                  <span className="sr-only">Menu do usuário</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/perfil" className="flex items-center">
                    <UserCircle className="mr-2 h-4 w-4" />
                    <span>Meu Perfil</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/configuracoes" className="flex items-center">
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Configurações</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-600" onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sair</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
        </div>
      </div>
    </header>
  )
}
