import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Users, Clock, ArrowLeft } from "lucide-react"
import Link from "next/link"

const healthActions = [
  {
    id: 1,
    title: "Campanha de Vacinação contra Gripe",
    description: "Vacinação gratuita contra influenza para toda a população",
    date: "15 de Março, 2025",
    time: "08:00 - 17:00",
    location: "UBS Centro",
    participants: 245,
    maxParticipants: 500,
    status: "Ativa",
    category: "Vacinação",
  },
  {
    id: 2,
    title: "Mutirão de Exames Preventivos",
    description: "Exames de mamografia, papanicolau e outros exames preventivos",
    date: "22 de Março, 2025",
    time: "07:00 - 16:00",
    location: "Centro de Saúde Municipal",
    participants: 89,
    maxParticipants: 200,
    status: "Inscrições Abertas",
    category: "Prevenção",
  },
  {
    id: 3,
    title: "Dia D - Combate ao Aedes Aegypti",
    description: "Ação educativa e eliminação de focos do mosquito da dengue",
    date: "28 de Março, 2025",
    time: "09:00 - 15:00",
    location: "Bairro Vila Nova",
    participants: 156,
    maxParticipants: 300,
    status: "Ativa",
    category: "Prevenção",
  },
  {
    id: 4,
    title: "Campanha de Doação de Sangue",
    description: "Doação voluntária de sangue para o Hemocentro Regional",
    date: "05 de Abril, 2025",
    time: "08:00 - 17:00",
    location: "Hospital Municipal",
    participants: 67,
    maxParticipants: 150,
    status: "Inscrições Abertas",
    category: "Doação",
  },
]

export default function AcoesPage() {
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
          <h1 className="text-3xl font-bold text-primary font-serif mb-2">Ações de Saúde</h1>
          <p className="text-muted-foreground">Campanhas de vacinação e ações de saúde na sua região</p>
        </div>

        <div className="grid gap-6">
          {healthActions.map((action) => (
            <Card key={action.id} className="border-border bg-card">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-xl font-serif">{action.title}</CardTitle>
                      <Badge
                        variant={action.status === "Ativa" ? "default" : "secondary"}
                        className={
                          action.status === "Ativa"
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-secondary-foreground"
                        }
                      >
                        {action.status}
                      </Badge>
                    </div>
                    <Badge variant="outline" className="w-fit">
                      {action.category}
                    </Badge>
                  </div>
                </div>
                <CardDescription className="text-base leading-relaxed">{action.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span>{action.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>{action.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>{action.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-primary" />
                    <span>
                      {action.participants}/{action.maxParticipants} participantes
                    </span>
                  </div>
                </div>

                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(action.participants / action.maxParticipants) * 100}%` }}
                  />
                </div>

                <div className="flex gap-2">
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Participar da Ação</Button>
                  <Button variant="outline">Mais Informações</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-8 bg-muted/50 border-border">
          <CardHeader>
            <CardTitle className="font-serif text-primary">Não encontrou o que procura?</CardTitle>
            <CardDescription>
              Entre em contato conosco para sugerir novas ações de saúde ou obter mais informações.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Button variant="outline">Sugerir Ação</Button>
              <Button variant="outline">Falar Conosco</Button>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  )
}
