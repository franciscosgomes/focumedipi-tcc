"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Bell, Shield, Palette, Globe, Smartphone, HelpCircle, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"

export default function ConfiguracoesPage() {
  const [settings, setSettings] = useState({
    // Notificações
    notificacoesMedicamentos: true,
    notificacoesVacinacao: true,
    notificacoesConsultas: true,
    notificacoesSistema: false,

    // Privacidade
    compartilharDados: false,
    historicoVisivel: true,

    // Aparência
    tema: "sistema",
    tamanhoFonte: "medio",

    // Sistema
    idioma: "pt-BR",
    backup: true,
  })

  const handleSettingChange = (key: string, value: boolean | string) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }))
    console.log("[v0] Configuração alterada:", key, value)
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-primary hover:bg-blue-600 hover:text-white">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Página Inicial
                </Button>
              </Link>
              <h1 className="text-xl font-semibold text-foreground">Configurações</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Notificações */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="h-5 w-5 text-primary" />
                <span>Notificações</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="notif-medicamentos">Lembretes de Medicamentos</Label>
                  <p className="text-sm text-muted-foreground">Receber alertas para tomar medicamentos no horário</p>
                </div>
                <Switch
                  id="notif-medicamentos"
                  checked={settings.notificacoesMedicamentos}
                  onCheckedChange={(checked) => handleSettingChange("notificacoesMedicamentos", checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="notif-vacinacao">Lembretes de Vacinação</Label>
                  <p className="text-sm text-muted-foreground">Alertas para próximas doses de vacinas</p>
                </div>
                <Switch
                  id="notif-vacinacao"
                  checked={settings.notificacoesVacinacao}
                  onCheckedChange={(checked) => handleSettingChange("notificacoesVacinacao", checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="notif-consultas">Lembretes de Consultas</Label>
                  <p className="text-sm text-muted-foreground">Notificações sobre consultas agendadas</p>
                </div>
                <Switch
                  id="notif-consultas"
                  checked={settings.notificacoesConsultas}
                  onCheckedChange={(checked) => handleSettingChange("notificacoesConsultas", checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="notif-sistema">Notificações do Sistema</Label>
                  <p className="text-sm text-muted-foreground">Atualizações e informações gerais do app</p>
                </div>
                <Switch
                  id="notif-sistema"
                  checked={settings.notificacoesSistema}
                  onCheckedChange={(checked) => handleSettingChange("notificacoesSistema", checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Privacidade e Segurança */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-primary" />
                <span>Privacidade e Segurança</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="compartilhar-dados">Compartilhar Dados Anônimos</Label>
                  <p className="text-sm text-muted-foreground">
                    Ajudar a melhorar o sistema compartilhando dados anônimos
                  </p>
                </div>
                <Switch
                  id="compartilhar-dados"
                  checked={settings.compartilharDados}
                  onCheckedChange={(checked) => handleSettingChange("compartilharDados", checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="historico-visivel">Histórico Visível para Médicos</Label>
                  <p className="text-sm text-muted-foreground">
                    Permitir que profissionais de saúde vejam seu histórico
                  </p>
                </div>
                <Switch
                  id="historico-visivel"
                  checked={settings.historicoVisivel}
                  onCheckedChange={(checked) => handleSettingChange("historicoVisivel", checked)}
                />
              </div>

              <Separator />

              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Alterar Senha
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Configurar Autenticação em Duas Etapas
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Aparência */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Palette className="h-5 w-5 text-primary" />
                <span>Aparência</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="tema">Tema</Label>
                <Select value={settings.tema} onValueChange={(value) => handleSettingChange("tema", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o tema" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="claro">Claro</SelectItem>
                    <SelectItem value="escuro">Escuro</SelectItem>
                    <SelectItem value="sistema">Seguir sistema</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tamanho-fonte">Tamanho da Fonte</Label>
                <Select
                  value={settings.tamanhoFonte}
                  onValueChange={(value) => handleSettingChange("tamanhoFonte", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o tamanho" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pequeno">Pequeno</SelectItem>
                    <SelectItem value="medio">Médio</SelectItem>
                    <SelectItem value="grande">Grande</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Sistema */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Smartphone className="h-5 w-5 text-primary" />
                <span>Sistema</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="idioma">Idioma</Label>
                <Select value={settings.idioma} onValueChange={(value) => handleSettingChange("idioma", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o idioma" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pt-BR">Português (Brasil)</SelectItem>
                    <SelectItem value="en-US">English (US)</SelectItem>
                    <SelectItem value="es-ES">Español</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="backup">Backup Automático</Label>
                  <p className="text-sm text-muted-foreground">Fazer backup dos seus dados automaticamente</p>
                </div>
                <Switch
                  id="backup"
                  checked={settings.backup}
                  onCheckedChange={(checked) => handleSettingChange("backup", checked)}
                />
              </div>

              <Separator />

              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Globe className="h-4 w-4 mr-2" />
                  Sincronizar Dados
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start text-destructive hover:text-destructive bg-transparent"
                >
                  Limpar Cache do App
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Ajuda e Suporte */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <HelpCircle className="h-5 w-5 text-primary" />
                <span>Ajuda e Suporte</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start bg-transparent">
                Central de Ajuda
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent">
                Reportar Problema
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent">
                Fale Conosco
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent">
                <Info className="h-4 w-4 mr-2" />
                Sobre o FocuMediPI
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
