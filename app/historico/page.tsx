import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Stethoscope, TestTube, Heart, ArrowLeft, Eye, Download, Calendar } from "lucide-react"
import Link from "next/link"

const consultations = [
  {
    id: 1,
    date: "15/02/2025",
    doctor: "Dr. Maria Silva",
    specialty: "Clínica Geral",
    location: "UBS Centro",
    diagnosis: "Hipertensão arterial leve",
    status: "Concluída",
    type: "Consulta de Rotina",
  },
  {
    id: 2,
    date: "08/01/2025",
    doctor: "Dr. João Santos",
    specialty: "Cardiologia",
    location: "Hospital Municipal",
    diagnosis: "Acompanhamento cardíaco",
    status: "Concluída",
    type: "Consulta Especializada",
  },
  {
    id: 3,
    date: "20/12/2024",
    doctor: "Dra. Ana Costa",
    specialty: "Endocrinologia",
    location: "Centro de Especialidades",
    diagnosis: "Diabetes tipo 2 controlada",
    status: "Concluída",
    type: "Consulta de Acompanhamento",
  },
]

const exams = [
  {
    id: 1,
    name: "Hemograma Completo",
    date: "10/02/2025",
    location: "Laboratório Central",
    status: "Resultado Disponível",
    type: "Exame de Sangue",
    result: "Normal",
  },
  {
    id: 2,
    name: "Eletrocardiograma",
    date: "05/01/2025",
    location: "Hospital Municipal",
    status: "Resultado Disponível",
    type: "Exame Cardíaco",
    result: "Alteração Leve",
  },
  {
    id: 3,
    name: "Raio-X de Tórax",
    date: "18/12/2024",
    location: "Centro de Imagem",
    status: "Resultado Disponível",
    type: "Exame de Imagem",
    result: "Normal",
  },
  {
    id: 4,
    name: "Glicemia de Jejum",
    date: "15/12/2024",
    location: "UBS Centro",
    status: "Resultado Disponível",
    type: "Exame de Sangue",
    result: "Alterado",
  },
]

const conditions = [
  {
    id: 1,
    condition: "Hipertensão Arterial",
    diagnosisDate: "15/02/2025",
    status: "Ativo",
    severity: "Leve",
    doctor: "Dr. Maria Silva",
  },
  {
    id: 2,
    condition: "Diabetes Tipo 2",
    diagnosisDate: "20/12/2024",
    status: "Controlado",
    severity: "Moderado",
    doctor: "Dra. Ana Costa",
  },
  {
    id: 3,
    condition: "Dislipidemia",
    diagnosisDate: "10/11/2024",
    status: "Em Tratamento",
    severity: "Leve",
    doctor: "Dr. João Santos",
  },
]

export default function HistoricoPage() {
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
          <h1 className="text-3xl font-bold text-primary font-serif mb-2">Histórico Médico</h1>
          <p className="text-muted-foreground">Acompanhe registros de consultas, exames e saúde</p>
        </div>

        <Tabs defaultValue="consultas" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="consultas">Consultas</TabsTrigger>
            <TabsTrigger value="exames">Exames</TabsTrigger>
            <TabsTrigger value="condicoes">Condições</TabsTrigger>
          </TabsList>

          <TabsContent value="consultas" className="space-y-4">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="font-serif text-primary flex items-center gap-2">
                  <Stethoscope className="h-5 w-5" />
                  Histórico de Consultas
                </CardTitle>
                <CardDescription>Suas consultas médicas registradas no sistema</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {consultations.map((consultation) => (
                  <div
                    key={consultation.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-primary/10 rounded-full">
                        <Calendar className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium">{consultation.type}</h3>
                        <p className="text-sm text-muted-foreground">
                          {consultation.doctor} - {consultation.specialty}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                          <span>{consultation.date}</span>
                          <span>•</span>
                          <span>{consultation.location}</span>
                        </div>
                        <p className="text-sm mt-1">
                          <strong>Diagnóstico:</strong> {consultation.diagnosis}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-primary/10 text-primary border-primary/20">{consultation.status}</Badge>
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-2" />
                        Ver Detalhes
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="exames" className="space-y-4">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="font-serif text-primary flex items-center gap-2">
                  <TestTube className="h-5 w-5" />
                  Resultados de Exames
                </CardTitle>
                <CardDescription>Seus exames realizados e resultados disponíveis</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {exams.map((exam) => (
                  <div key={exam.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-secondary/10 rounded-full">
                        <TestTube className="h-5 w-5 text-secondary" />
                      </div>
                      <div>
                        <h3 className="font-medium">{exam.name}</h3>
                        <p className="text-sm text-muted-foreground">{exam.type}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                          <span>{exam.date}</span>
                          <span>•</span>
                          <span>{exam.location}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-sm">
                            <strong>Resultado:</strong>
                          </span>
                          <Badge
                            variant={
                              exam.result === "Normal"
                                ? "default"
                                : exam.result === "Alterado"
                                  ? "destructive"
                                  : "secondary"
                            }
                            className={
                              exam.result === "Normal"
                                ? "bg-primary/10 text-primary border-primary/20"
                                : exam.result === "Alterado"
                                  ? "bg-destructive/10 text-destructive border-destructive/20"
                                  : "bg-secondary/10 text-secondary border-secondary/20"
                            }
                          >
                            {exam.result}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-2" />
                        Ver Resultado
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
          </TabsContent>

          <TabsContent value="condicoes" className="space-y-4">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="font-serif text-primary flex items-center gap-2">
                  <Heart className="h-5 w-5" />
                  Condições de Saúde
                </CardTitle>
                <CardDescription>Suas condições médicas diagnosticadas e em acompanhamento</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {conditions.map((condition) => (
                  <div
                    key={condition.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-primary/10 rounded-full">
                        <Heart className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium">{condition.condition}</h3>
                        <p className="text-sm text-muted-foreground">Diagnosticado por {condition.doctor}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                          <span>Diagnóstico: {condition.diagnosisDate}</span>
                          <span>•</span>
                          <span>Gravidade: {condition.severity}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          condition.status === "Controlado"
                            ? "default"
                            : condition.status === "Ativo"
                              ? "destructive"
                              : "secondary"
                        }
                        className={
                          condition.status === "Controlado"
                            ? "bg-primary/10 text-primary border-primary/20"
                            : condition.status === "Ativo"
                              ? "bg-destructive/10 text-destructive border-destructive/20"
                              : "bg-secondary/10 text-secondary border-secondary/20"
                        }
                      >
                        {condition.status}
                      </Badge>
                      <Button size="sm" variant="outline">
                        Ver Histórico
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-muted/50 border-border">
              <CardHeader>
                <CardTitle className="font-serif text-primary">Acompanhamento Médico</CardTitle>
                <CardDescription>
                  Mantenha suas consultas em dia para o melhor controle de suas condições de saúde.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Agendar Consulta</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Card className="mt-8 bg-muted/50 border-border">
          <CardHeader>
            <CardTitle className="font-serif text-primary">Relatório Médico Completo</CardTitle>
            <CardDescription>
              Baixe um relatório completo com todo seu histórico médico para apresentar a outros profissionais.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Download className="h-4 w-4 mr-2" />
                Gerar Relatório
              </Button>
              <Button variant="outline">Compartilhar com Médico</Button>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  )
}
