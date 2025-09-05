"use client"

import { useState, useEffect } from "react"
import { Bell, X, Pill, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Notification {
  id: string
  type: "medication" | "vaccination"
  title: string
  message: string
  time: string
  isRead: boolean
  priority: "high" | "medium" | "low"
  actionRequired?: boolean
}

interface ReminderSettings {
  medicationReminders: boolean
  vaccinationReminders: boolean
  advanceNotice: number // days
  reminderTimes: string[]
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "medication",
    title: "Hora do Medicamento",
    message: "Losartana 50mg - 1 comprimido às 08:00",
    time: "08:00",
    isRead: false,
    priority: "high",
    actionRequired: true,
  },
  {
    id: "2",
    type: "vaccination",
    title: "Lembrete de Vacinação",
    message: "Influenza - Agendada para 15/03/2025 na UBS Centro",
    time: "09:00",
    isRead: false,
    priority: "medium",
  },
  {
    id: "3",
    type: "medication",
    title: "Estoque Baixo",
    message: "Sinvastatina 20mg - Apenas 5 comprimidos restantes",
    time: "10:30",
    isRead: true,
    priority: "medium",
  },
]

export function NotificationSystem() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [settings, setSettings] = useState<ReminderSettings>({
    medicationReminders: true,
    vaccinationReminders: true,
    advanceNotice: 7,
    reminderTimes: ["08:00", "12:00", "18:00"],
  })
  const [showNotifications, setShowNotifications] = useState(false)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 60000) // Update every minute

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    // Request notification permission
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission()
    }
  }, [])

  const sendBrowserNotification = (notification: Notification) => {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification(notification.title, {
        body: notification.message,
        icon: "/favicon.ico",
        badge: "/favicon.ico",
      })
    }
  }

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, isRead: true } : notif)))
  }

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id))
  }

  const unreadCount = notifications.filter((n) => !n.isRead).length

  const testNotification = () => {
    const testNotif: Notification = {
      id: Date.now().toString(),
      type: "medication",
      title: "Teste de Notificação",
      message: "Esta é uma notificação de teste do sistema FocuMediPI",
      time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      isRead: false,
      priority: "medium",
    }

    setNotifications((prev) => [testNotif, ...prev])
    sendBrowserNotification(testNotif)
  }

  return (
    <>
      {/* Notification Bell */}
      <div className="relative">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setShowNotifications(!showNotifications)}
          className="relative"
        >
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-destructive text-destructive-foreground">
              {unreadCount}
            </Badge>
          )}
        </Button>

        {/* Notification Dropdown */}
        {showNotifications && (
          <div className="absolute right-0 top-12 w-80 bg-card border border-border rounded-lg shadow-lg z-50">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Notificações</h3>
                <Button variant="ghost" size="icon" onClick={() => setShowNotifications(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="max-h-96 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-4 text-center text-muted-foreground">Nenhuma notificação</div>
              ) : (
                notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 border-b border-border last:border-b-0 ${
                      !notification.isRead ? "bg-muted/50" : ""
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-1 rounded-full bg-primary/10">
                        {notification.type === "medication" ? (
                          <Pill className="h-4 w-4 text-primary" />
                        ) : (
                          <Shield className="h-4 w-4 text-primary" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-medium truncate">{notification.title}</h4>
                          <span className="text-xs text-muted-foreground">{notification.time}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                        <div className="flex items-center gap-2 mt-2">
                          {!notification.isRead && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => markAsRead(notification.id)}
                              className="h-6 px-2 text-xs"
                            >
                              Marcar como lida
                            </Button>
                          )}
                          {notification.actionRequired && (
                            <Button size="sm" className="h-6 px-2 text-xs bg-primary hover:bg-primary/90">
                              Marcar como tomado
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => dismissNotification(notification.id)}
                            className="h-6 px-2 text-xs text-destructive hover:text-destructive"
                          >
                            Dispensar
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-4 border-t border-border">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="w-full bg-transparent">
                    Configurar Lembretes
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Configurações de Lembretes</DialogTitle>
                    <DialogDescription>
                      Configure como e quando receber lembretes de medicamentos e vacinações
                    </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="med-reminders">Lembretes de Medicamentos</Label>
                          <p className="text-sm text-muted-foreground">Receber notificações para tomar medicamentos</p>
                        </div>
                        <Switch
                          id="med-reminders"
                          checked={settings.medicationReminders}
                          onCheckedChange={(checked) =>
                            setSettings((prev) => ({ ...prev, medicationReminders: checked }))
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="vac-reminders">Lembretes de Vacinação</Label>
                          <p className="text-sm text-muted-foreground">Receber notificações sobre vacinas agendadas</p>
                        </div>
                        <Switch
                          id="vac-reminders"
                          checked={settings.vaccinationReminders}
                          onCheckedChange={(checked) =>
                            setSettings((prev) => ({ ...prev, vaccinationReminders: checked }))
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="advance-notice">Antecedência para Vacinação</Label>
                      <Select
                        value={settings.advanceNotice.toString()}
                        onValueChange={(value) =>
                          setSettings((prev) => ({ ...prev, advanceNotice: Number.parseInt(value) }))
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 dia antes</SelectItem>
                          <SelectItem value="3">3 dias antes</SelectItem>
                          <SelectItem value="7">7 dias antes</SelectItem>
                          <SelectItem value="14">14 dias antes</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex gap-2">
                      <Button onClick={testNotification} variant="outline" className="flex-1 bg-transparent">
                        Testar Notificação
                      </Button>
                      <Button className="flex-1 bg-primary hover:bg-primary/90">Salvar Configurações</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
