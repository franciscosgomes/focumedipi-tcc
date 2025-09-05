import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Pill, Clock, Bell, ArrowLeft, Plus, AlertCircle, CheckCircle } from "lucide-react"
import Link from "next/link"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const currentMedications = [
  {
    id: 1,
    name: "Losartana 50mg",
    type: "Anti-hipertensivo",
    dosage: "1 comprimido",
    frequency: "1x ao dia",
    time: "08:00",
    prescribedBy: "Dr. Maria Silva",
    startDate: "15/02/2025",
    endDate: "Uso contínuo",
    status: "Ativo",
    nextDose: "Hoje às 08:00",
    stock: 28,
  },
  {
    id: 2,
    name: "Metformina 850mg",
    type: "Antidiabético",
    dosage: "1 comprimido",
    frequency: "2x ao dia",
    time: "08:00 e 20:00",
    prescribedBy: "Dra. Ana Costa",
    startDate: "20/12/2024",
    endDate: "Uso contínuo",
    status: "Ativo",
    nextDose: "Hoje às 20:00",
    stock: 15,
  },
  {
    id: 3,
    name: "Sinvastatina 20mg",
    type: "Hipolipemiante",
    dosage: "1 comprimido",
    frequency: "1x ao dia",
    time: "22:00",
    prescribedBy: "Dr. João Santos",
    startDate: "10/11/2024",
    endDate: "Uso contínuo",
    status: "Ativo",
    nextDose: "Hoje às 22:00",
    stock: 5,
  },
]

const todaySchedule = [
  {
    id: 1,
    medication: "Losartana 50mg",
    time: "08:00",
    dosage: "1 comprimido",
    status: "Tomado",
    takenAt: "08:15",
  },
  {
    id: 2,
    medication: "Metformina 850mg",
    time: "08:00",
    dosage: "1 comprimido",
    status: "Tomado",
    takenAt: "08:15",
  },
  {
    id: 3,
    medication: "Metformina 850mg",
    time: "20:00",
    dosage: "1 comprimido",
    status: "Pendente",
    takenAt: null,
  },
  {
    id: 4,
    medication: "Sinvastatina 20mg",
    time: "22:00",
    dosage: "1 comprimido",
    status: "Pendente",
    takenAt: null,
  },
]

const medicationHistory = [
  {
    id: 1,
    name: "Amoxicilina 500mg",
    type: "Antibiótico",
    prescribedBy: "Dr. Maria Silva",
    startDate: "01/02/2025",
    endDate: "08/02/2025",
    status: "Concluído",
    reason: "Infecção respiratória",
  },
  {
    id: 2,
    name: "Ibuprofeno 600mg",
    type: "Anti-inflamatório",
    prescribedBy: "Dr. Carlos Lima",
    startDate: "15/01/2025",
    endDate: "22/01/2025",
    status: "Concluído",
    reason: "Dor muscular",
  },
  {
    id: 3,
    name: "Omeprazol 20mg",
    type: "Protetor gástrico",
    prescribedBy: "Dra. Ana Costa",
    startDate: "10/12/2024",
    endDate: "10/01/2025",
    status: "Interrompido",
    reason: "Gastrite",
  },
]

export default function MedicamentosPage() {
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
          <h1 className="text-3xl font-bold text-primary font-serif mb-2">Meus Medicamentos</h1>
          <p className="text-muted-foreground">Acompanhe seus medicamentos contínuos e lembretes de doses</p>
        </div>

        <Tabs defaultValue="atuais" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="atuais">Medicamentos Atuais</TabsTrigger>
            <TabsTrigger value="horarios">Horários de Hoje</TabsTrigger>
            <TabsTrigger value="historico">Histórico</TabsTrigger>
          </TabsList>

          <TabsContent value="atuais" className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-serif text-primary">Medicamentos em Uso</h2>
                <p className="text-sm text-muted-foreground">Seus medicamentos prescritos atualmente</p>
              </div>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Plus className="h-4 w-4 mr-2" />
                Adicionar Medicamento
              </Button>
            </div>

            <div className="space-y-4">
              {currentMedications.map((medication) => (
                <Card key={medication.id} className="border-border bg-card">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <CardTitle className="text-lg font-serif">{medication.name}</CardTitle>
                          <Badge className="bg-primary/10 text-primary border-primary/20">{medication.status}</Badge>
                        </div>
                        <Badge variant="outline" className="w-fit">
                          {medication.type}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Estoque</p>
                        <p className={`font-medium ${medication.stock <= 10 ? "text-destructive" : "text-foreground"}`}>
                          {medication.stock} comprimidos
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Dosagem</p>
                        <p className="font-medium">
                          {medication.dosage} - {medication.frequency}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Horário</p>
                        <p className="font-medium">{medication.time}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Prescrito por</p>
                        <p className="font-medium">{medication.prescribedBy}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Próxima dose</p>
                        <p className="font-medium">{medication.nextDose}</p>
                      </div>
                    </div>

                    {medication.stock <= 10 && (
                      <div className="flex items-center gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                        <AlertCircle className="h-4 w-4 text-destructive" />
                        <p className="text-sm text-destructive">Estoque baixo! Renove sua receita em breve.</p>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        Editar
                      </Button>
                      <Button size="sm" variant="outline">
                        Histórico de Doses
                      </Button>
                      {medication.stock <= 10 && (
                        <Button size="sm" className="bg-primary hover:bg-primary/90">
                          Renovar Receita
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="horarios" className="space-y-4">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="font-serif text-primary flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Horários de Hoje
                </CardTitle>
                <CardDescription>Seus medicamentos programados para hoje</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {todaySchedule.map((schedule) => (
                  <div
                    key={schedule.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-primary/10 rounded-full">
                        {schedule.status === "Tomado" ? (
                          <CheckCircle className="h-5 w-5 text-primary" />
                        ) : (
                          <Clock className="h-5 w-5 text-secondary" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium">{schedule.medication}</h3>
                        <p className="text-sm text-muted-foreground">{schedule.dosage}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                          <span>Horário: {schedule.time}</span>
                          {schedule.takenAt && (
                            <>
                              <span>•</span>
                              <span>Tomado às {schedule.takenAt}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={schedule.status === "Tomado" ? "default" : "secondary"}
                        className={
                          schedule.status === "Tomado"
                            ? "bg-primary/10 text-primary border-primary/20"
                            : "bg-secondary/10 text-secondary border-secondary/20"
                        }
                      >
                        {schedule.status}
                      </Badge>
                      {schedule.status === "Pendente" && (
                        <Button size="sm" className="bg-primary hover:bg-primary/90">
                          Marcar como Tomado
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-muted/50 border-border">
              <CardHeader>
                <CardTitle className="font-serif text-primary flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Lembretes de Medicação
                </CardTitle>
                <CardDescription>Configure lembretes para não esquecer suas medicações</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Lembrete antes da dose</Label>
                    <Select defaultValue="15">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5">5 minutos antes</SelectItem>
                        <SelectItem value="15">15 minutos antes</SelectItem>
                        <SelectItem value="30">30 minutos antes</SelectItem>
                        <SelectItem value="60">1 hora antes</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Repetir lembrete</Label>
                    <Select defaultValue="5">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">Não repetir</SelectItem>
                        <SelectItem value="5">A cada 5 minutos</SelectItem>
                        <SelectItem value="10">A cada 10 minutos</SelectItem>
                        <SelectItem value="15">A cada 15 minutos</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="sound-alert">Som de alerta</Label>
                      <p className="text-sm text-muted-foreground">Reproduzir som quando chegar a hora</p>
                    </div>
                    <Switch id="sound-alert" defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="push-notifications">Notificações push</Label>
                      <p className="text-sm text-muted-foreground">Receber notificações no dispositivo</p>
                    </div>
                    <Switch id="push-notifications" defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="stock-alerts">Alertas de estoque baixo</Label>
                      <p className="text-sm text-muted-foreground">Avisar quando restarem poucos comprimidos</p>
                    </div>
                    <Switch id="stock-alerts" defaultChecked />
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

          <TabsContent value="historico" className="space-y-4">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="font-serif text-primary flex items-center gap-2">
                  <Pill className="h-5 w-5" />
                  Histórico de Medicamentos
                </CardTitle>
                <CardDescription>Medicamentos utilizados anteriormente</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {medicationHistory.map((medication) => (
                  <div
                    key={medication.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-muted rounded-full">
                        <Pill className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <h3 className="font-medium">{medication.name}</h3>
                        <p className="text-sm text-muted-foreground">{medication.type}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                          <span>
                            {medication.startDate} - {medication.endDate}
                          </span>
                          <span>•</span>
                          <span>{medication.prescribedBy}</span>
                        </div>
                        <p className="text-sm mt-1">
                          <strong>Motivo:</strong> {medication.reason}
                        </p>
                      </div>
                    </div>
                    <Badge
                      variant={medication.status === "Concluído" ? "default" : "destructive"}
                      className={
                        medication.status === "Concluído"
                          ? "bg-primary/10 text-primary border-primary/20"
                          : "bg-destructive/10 text-destructive border-destructive/20"
                      }
                    >
                      {medication.status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Card className="mt-8 bg-muted/50 border-border">
          <CardHeader>
            <CardTitle className="font-serif text-primary">Precisa de Ajuda?</CardTitle>
            <CardDescription>
              Entre em contato com seu médico ou farmacêutico para esclarecimentos sobre seus medicamentos.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Button variant="outline">Falar com Médico</Button>
              <Button variant="outline">Consultar Farmacêutico</Button>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Emergência Médica</Button>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  )
}
