import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Calendar, ArrowLeft, Clock, CheckCircle, Star, Phone, Plus } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const upcomingVisits = [
  {
    id: 1,
    agent: "Maria dos Santos",
    date: "25/02/2025",
    time: "14:00",
    purpose: "Acompanhamento de Hipertensão",
    type: "Visita de Rotina",
    status: "Agendada",
    phone: "(86) 99876-5432",
    photo: "/female-health-agent.png",
  },
  {
    id: 2,
    agent: "João Silva",
    date: "05/03/2025",
    time: "09:00",
    purpose: "Orientação sobre Diabetes",
    type: "Visita Educativa",
    status: "Agendada",
    phone: "(86) 99654-3210",
    photo: "/male-health-agent.png",
  },
]

const visitHistory = [
  {
    id: 1,
    agent: "Maria dos Santos",
    date: "15/02/2025",
    time: "14:30",
    purpose: "Verificação de Pressão Arterial",
    type: "Visita de Rotina",
    status: "Concluída",
    notes: "Pressão controlada. Orientações sobre medicação seguidas corretamente.",
    rating: 5,
    duration: "45 min",
  },
  {
    id: 2,
    agent: "Ana Costa",
    date: "28/01/2025",
    time: "10:00",
    purpose: "Campanha de Vacinação",
    type: "Visita Educativa",
    status: "Concluída",
    notes: "Informações sobre vacina da gripe. Agendamento realizado.",
    rating: 5,
    duration: "30 min",
  },
  {
    id: 3,
    agent: "João Silva",
    date: "10/01/2025",
    time: "15:00",
    purpose: "Orientação Nutricional",
    type: "Visita Educativa",
    status: "Concluída",
    notes: "Plano alimentar para controle do diabetes. Material educativo entregue.",
    rating: 4,
    duration: "60 min",
  },
]

const availableServices = [
  {
    id: 1,
    service: "Verificação de Sinais Vitais",
    description: "Medição de pressão arterial, temperatura e frequência cardíaca",
    duration: "20-30 min",
    frequency: "Mensal",
  },
  {
    id: 2,
    service: "Orientação sobre Medicamentos",
    description: "Esclarecimentos sobre uso correto de medicações",
    duration: "30-45 min",
    frequency: "Conforme necessário",
  },
  {
    id: 3,
    service: "Educação em Saúde",
    description: "Orientações sobre prevenção e cuidados com a saúde",
    duration: "45-60 min",
    frequency: "Trimestral",
  },
  {
    id: 4,
    service: "Acompanhamento de Condições Crônicas",
    description: "Monitoramento de diabetes, hipertensão e outras condições",
    duration: "45-60 min",
    frequency: "Mensal",
  },
]

export default function VisitasPage() {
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
          <h1 className="text-3xl font-bold text-primary font-serif mb-2">Visitas ACS</h1>
          <p className="text-muted-foreground">Visitas de Agentes de Saúde para apoio comunitário</p>
        </div>

        <Tabs defaultValue="proximas" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="proximas">Próximas Visitas</TabsTrigger>
            <TabsTrigger value="historico">Histórico</TabsTrigger>
            <TabsTrigger value="servicos">Serviços</TabsTrigger>
          </TabsList>

          <TabsContent value="proximas" className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-serif text-primary">Visitas Agendadas</h2>
                <p className="text-sm text-muted-foreground">Suas próximas visitas dos Agentes Comunitários de Saúde</p>
              </div>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Plus className="h-4 w-4 mr-2" />
                Solicitar Visita
              </Button>
            </div>

            <div className="space-y-4">
              {upcomingVisits.map((visit) => (
                <Card key={visit.id} className="border-border bg-card">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                        <Image
                          src={visit.photo || "/placeholder.svg"}
                          alt={visit.agent}
                          width={64}
                          height={64}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg font-serif">{visit.agent}</CardTitle>
                            <p className="text-muted-foreground">Agente Comunitário de Saúde</p>
                          </div>
                          <Badge className="bg-primary/10 text-primary border-primary/20">{visit.status}</Badge>
                        </div>
                        <Badge variant="outline" className="w-fit mt-2">
                          {visit.type}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="font-medium mb-2">Propósito da Visita</h3>
                      <p className="text-sm text-muted-foreground">{visit.purpose}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span>{visit.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-primary" />
                        <span>{visit.time}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                        Confirmar Visita
                      </Button>
                      <Button variant="outline">
                        <Phone className="h-4 w-4 mr-2" />
                        {visit.phone}
                      </Button>
                      <Button variant="outline">Reagendar</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {upcomingVisits.length === 0 && (
              <Card className="bg-muted/50 border-border">
                <CardHeader>
                  <CardTitle className="font-serif text-primary">Nenhuma visita agendada</CardTitle>
                  <CardDescription>
                    Você não possui visitas agendadas no momento. Solicite uma visita se precisar de acompanhamento.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Plus className="h-4 w-4 mr-2" />
                    Solicitar Visita
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="historico" className="space-y-4">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="font-serif text-primary flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  Histórico de Visitas
                </CardTitle>
                <CardDescription>Suas visitas anteriores dos Agentes Comunitários de Saúde</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {visitHistory.map((visit) => (
                  <div key={visit.id} className="p-4 border border-border rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-medium">{visit.agent}</h3>
                        <p className="text-sm text-muted-foreground">{visit.type}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                          <span>{visit.date}</span>
                          <span>•</span>
                          <span>{visit.time}</span>
                          <span>•</span>
                          <span>{visit.duration}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-primary/10 text-primary border-primary/20">{visit.status}</Badge>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-secondary text-secondary" />
                          <span className="text-sm font-medium">{visit.rating}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <h4 className="text-sm font-medium mb-1">Propósito</h4>
                      <p className="text-sm text-muted-foreground">{visit.purpose}</p>
                    </div>

                    <div className="mb-3">
                      <h4 className="text-sm font-medium mb-1">Observações</h4>
                      <p className="text-sm text-muted-foreground">{visit.notes}</p>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        Ver Detalhes
                      </Button>
                      <Button size="sm" variant="outline">
                        Avaliar Visita
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="servicos" className="space-y-4">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="font-serif text-primary flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Serviços Disponíveis
                </CardTitle>
                <CardDescription>Conheça os serviços oferecidos pelos Agentes Comunitários de Saúde</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {availableServices.map((service) => (
                  <div key={service.id} className="p-4 border border-border rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-medium mb-2">{service.service}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{service.description}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>Duração: {service.duration}</span>
                          <span>•</span>
                          <span>Frequência: {service.frequency}</span>
                        </div>
                      </div>
                      <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground ml-4">
                        Solicitar
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-muted/50 border-border">
              <CardHeader>
                <CardTitle className="font-serif text-primary">Como Funciona?</CardTitle>
                <CardDescription>
                  Entenda como são realizadas as visitas dos Agentes Comunitários de Saúde
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                      1
                    </div>
                    <div>
                      <p className="font-medium">Agendamento</p>
                      <p className="text-muted-foreground">Solicite uma visita através do sistema ou por telefone</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                      2
                    </div>
                    <div>
                      <p className="font-medium">Confirmação</p>
                      <p className="text-muted-foreground">O agente entrará em contato para confirmar data e horário</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                      3
                    </div>
                    <div>
                      <p className="font-medium">Visita Domiciliar</p>
                      <p className="text-muted-foreground">O agente realizará a visita em sua residência</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                      4
                    </div>
                    <div>
                      <p className="font-medium">Acompanhamento</p>
                      <p className="text-muted-foreground">
                        Registro da visita e agendamento de retornos se necessário
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Card className="mt-8 bg-muted/50 border-border">
          <CardHeader>
            <CardTitle className="font-serif text-primary">Precisa de Ajuda?</CardTitle>
            <CardDescription>
              Entre em contato com a coordenação dos Agentes Comunitários de Saúde para mais informações.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Button variant="outline">
                <Phone className="h-4 w-4 mr-2" />
                (86) 3215-8888
              </Button>
              <Button variant="outline">Falar com Coordenação</Button>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Solicitar Visita Urgente
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  )
}
