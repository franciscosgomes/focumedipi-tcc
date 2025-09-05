import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Shield, Download, ArrowLeft, CheckCircle, Clock, AlertTriangle, Bell } from "lucide-react"
import Link from "next/link"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const vaccinationHistory = [
  {
    id: 1,
    vaccine: "COVID-19 (Pfizer)",
    dose: "1ª Dose",
    date: "15/01/2024",
    location: "UBS Centro",
    batch: "ABC123",
    status: "Completa",
  },
  {
    id: 2,
    vaccine: "COVID-19 (Pfizer)",
    dose: "2ª Dose",
    date: "12/02/2024",
    location: "UBS Centro",
    batch: "ABC124",
    status: "Completa",
  },
  {
    id: 3,
    vaccine: "Influenza",
    dose: "Dose Anual",
    date: "20/03/2024",
    location: "UBS Vila Nova",
    batch: "FLU456",
    status: "Completa",
  },
  {
    id: 4,
    vaccine: "Hepatite B",
    dose: "3ª Dose",
    date: "10/05/2024",
    location: "Centro de Saúde",
    batch: "HEP789",
    status: "Completa",
  },
]

const upcomingVaccinations = [
  {
    id: 1,
    vaccine: "Influenza",
    dose: "Dose Anual 2025",
    scheduledDate: "15/03/2025",
    location: "UBS Centro",
    status: "Agendada",
    daysUntil: 23,
  },
  {
    id: 2,
    vaccine: "COVID-19 (Reforço)",
    dose: "Dose de Reforço",
    scheduledDate: "22/04/2025",
    location: "UBS Vila Nova",
    status: "Recomendada",
    daysUntil: 61,
  },
]

const certificates = [
  {
    id: 1,
    title: "Certificado COVID-19",
    description: "Comprovante de vacinação completa contra COVID-19",
    issueDate: "12/02/2024",
    validUntil: "12/02/2025",
  },
  {
    id: 2,
    title: "Certificado Internacional",
    description: "Certificado internacional de vacinação e profilaxia",
    issueDate: "20/03/2024",
    validUntil: "20/03/2034",
  },
]

export default function CarteiraPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost" className="mb-4 hover:bg-blue-600 hover:text-white">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Página Inicial
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-primary font-serif mb-2">Carteira de Vacinação</h1>
          <p className="text-muted-foreground">Acesse seu histórico de vacinas de forma fácil e segura</p>
        </div>

        <Tabs defaultValue="historico" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="historico">Histórico</TabsTrigger>
            <TabsTrigger value="proximas">Próximas</TabsTrigger>
            <TabsTrigger value="certificados">Certificados</TabsTrigger>
          </TabsList>

          <TabsContent value="historico" className="space-y-4">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="font-serif text-primary flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Histórico de Vacinação
                </CardTitle>
                <CardDescription>Suas vacinas aplicadas e registradas no sistema</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {vaccinationHistory.map((vaccination) => (
                  <div
                    key={vaccination.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-primary/10 rounded-full">
                        <CheckCircle className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium">{vaccination.vaccine}</h3>
                        <p className="text-sm text-muted-foreground">{vaccination.dose}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                          <span>{vaccination.date}</span>
                          <span>•</span>
                          <span>{vaccination.location}</span>
                          <span>•</span>
                          <span>Lote: {vaccination.batch}</span>
                        </div>
                      </div>
                    </div>
                    <Badge className="bg-primary/10 text-primary border-primary/20">{vaccination.status}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="proximas" className="space-y-4">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="font-serif text-primary flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Próximas Vacinações
                </CardTitle>
                <CardDescription>Vacinas agendadas e recomendadas para você</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingVaccinations.map((vaccination) => (
                  <div
                    key={vaccination.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-secondary/10 rounded-full">
                        {vaccination.status === "Agendada" ? (
                          <Clock className="h-5 w-5 text-secondary" />
                        ) : (
                          <AlertTriangle className="h-5 w-5 text-secondary" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium">{vaccination.vaccine}</h3>
                        <p className="text-sm text-muted-foreground">{vaccination.dose}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                          <span>{vaccination.scheduledDate}</span>
                          <span>•</span>
                          <span>{vaccination.location}</span>
                          <span>•</span>
                          <span>Em {vaccination.daysUntil} dias</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={vaccination.status === "Agendada" ? "default" : "secondary"}
                        className={
                          vaccination.status === "Agendada"
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-secondary-foreground"
                        }
                      >
                        {vaccination.status}
                      </Badge>
                      {vaccination.status === "Agendada" && (
                        <Button size="sm" variant="outline">
                          Reagendar
                        </Button>
                      )}
                      {vaccination.status === "Recomendada" && (
                        <Button size="sm" className="bg-primary hover:bg-primary/90">
                          Agendar
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-muted/50 border-border">
              <CardHeader>
                <CardTitle className="font-serif text-primary">Lembrete Importante</CardTitle>
                <CardDescription>
                  Mantenha suas vacinas em dia para garantir sua proteção e da comunidade.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Verificar Calendário Vacinal
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-muted/50 border-border">
              <CardHeader>
                <CardTitle className="font-serif text-primary flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Lembretes de Vacinação
                </CardTitle>
                <CardDescription>Configure lembretes para não perder suas vacinas agendadas na UBS</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Lembrar com antecedência</Label>
                    <Select defaultValue="7">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 dia antes</SelectItem>
                        <SelectItem value="3">3 dias antes</SelectItem>
                        <SelectItem value="7">7 dias antes</SelectItem>
                        <SelectItem value="14">14 dias antes</SelectItem>
                        <SelectItem value="30">30 dias antes</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Horário do lembrete</Label>
                    <Select defaultValue="09:00">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="08:00">08:00</SelectItem>
                        <SelectItem value="09:00">09:00</SelectItem>
                        <SelectItem value="10:00">10:00</SelectItem>
                        <SelectItem value="14:00">14:00</SelectItem>
                        <SelectItem value="18:00">18:00</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="vac-push-notifications">Notificações push</Label>
                      <p className="text-sm text-muted-foreground">Receber lembretes no dispositivo</p>
                    </div>
                    <Switch id="vac-push-notifications" defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="calendar-reminder">Adicionar ao calendário</Label>
                      <p className="text-sm text-muted-foreground">Criar evento no calendário do dispositivo</p>
                    </div>
                    <Switch id="calendar-reminder" defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="location-reminder">Lembrar localização da UBS</Label>
                      <p className="text-sm text-muted-foreground">Incluir endereço e direções nos lembretes</p>
                    </div>
                    <Switch id="location-reminder" defaultChecked />
                  </div>
                </div>

                <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <h4 className="font-medium text-primary">Próximo Lembrete</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        Influenza - Dose Anual 2025
                        <br />
                        <strong>Data:</strong> 15/03/2025 às 08:00
                        <br />
                        <strong>Local:</strong> UBS Centro
                        <br />
                        <strong>Lembrete:</strong> 08/03/2025 às 09:00
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    Salvar Configurações
                  </Button>
                  <Button variant="outline">Testar Lembrete</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="certificados" className="space-y-4">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="font-serif text-primary flex items-center gap-2">
                  <Download className="h-5 w-5" />
                  Certificados de Vacinação
                </CardTitle>
                <CardDescription>Baixe seus comprovantes de vacinação</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {certificates.map((certificate) => (
                  <div
                    key={certificate.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg"
                  >
                    <div>
                      <h3 className="font-medium">{certificate.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{certificate.description}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>Emitido em: {certificate.issueDate}</span>
                        <span>•</span>
                        <span>Válido até: {certificate.validUntil}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        Visualizar
                      </Button>
                      <Button size="sm" className="bg-primary hover:bg-primary/90">
                        <Download className="h-4 w-4 mr-2" />
                        Baixar
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-muted/50 border-border">
              <CardHeader>
                <CardTitle className="font-serif text-primary">Precisa de um certificado específico?</CardTitle>
                <CardDescription>
                  Solicite certificados personalizados ou comprovantes para viagens internacionais.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline">Solicitar Certificado</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  )
}
