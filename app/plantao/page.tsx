import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Stethoscope, Clock, Phone, MapPin, ArrowLeft, Calendar, AlertCircle, Star } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const doctorsOnDuty = [
  {
    id: 1,
    name: "Dr. Carlos Mendes",
    specialty: "Clínica Geral",
    crm: "CRM-PI 1234",
    location: "UBS Centro",
    address: "Rua Principal, 123 - Centro",
    phone: "(86) 3215-4567",
    availability: "24h",
    status: "Disponível",
    rating: 4.8,
    experience: "15 anos",
    photo: "/male-doctor-professional.png",
  },
  {
    id: 2,
    name: "Dra. Ana Beatriz",
    specialty: "Pediatria",
    crm: "CRM-PI 5678",
    location: "Hospital Municipal",
    address: "Av. Saúde, 456 - Bairro Novo",
    phone: "(86) 3298-7654",
    availability: "06:00 - 18:00",
    status: "Disponível",
    rating: 4.9,
    experience: "12 anos",
    photo: "/female-doctor-professional.png",
  },
  {
    id: 3,
    name: "Dr. Roberto Silva",
    specialty: "Cardiologia",
    crm: "CRM-PI 9012",
    location: "Centro de Especialidades",
    address: "Rua Coração, 789 - Vila Saúde",
    phone: "(86) 3276-5432",
    availability: "08:00 - 17:00",
    status: "Ocupado",
    rating: 4.7,
    experience: "20 anos",
    photo: "/placeholder-8rkbm.png",
  },
  {
    id: 4,
    name: "Dra. Mariana Costa",
    specialty: "Ginecologia",
    crm: "CRM-PI 3456",
    location: "UBS Vila Nova",
    address: "Rua das Flores, 321 - Vila Nova",
    phone: "(86) 3254-8765",
    availability: "07:00 - 16:00",
    status: "Disponível",
    rating: 4.6,
    experience: "10 anos",
    photo: "/female-gynecologist.png",
  },
]

const emergencyContacts = [
  {
    id: 1,
    service: "SAMU",
    phone: "192",
    description: "Serviço de Atendimento Móvel de Urgência",
    type: "Emergência",
  },
  {
    id: 2,
    service: "Bombeiros",
    phone: "193",
    description: "Corpo de Bombeiros - Emergências",
    type: "Emergência",
  },
  {
    id: 3,
    service: "Plantão Médico",
    phone: "(86) 3215-0000",
    description: "Central de Plantão 24h",
    type: "Plantão",
  },
  {
    id: 4,
    service: "Farmácia de Plantão",
    phone: "(86) 3298-1111",
    description: "Farmácia 24h - Medicamentos de urgência",
    type: "Farmácia",
  },
]

const upcomingShifts = [
  {
    id: 1,
    doctor: "Dr. José Santos",
    specialty: "Ortopedia",
    location: "Hospital Municipal",
    startTime: "18:00",
    endTime: "06:00",
    date: "Hoje",
  },
  {
    id: 2,
    doctor: "Dra. Lucia Ferreira",
    specialty: "Neurologia",
    location: "Centro de Especialidades",
    startTime: "08:00",
    endTime: "17:00",
    date: "Amanhã",
  },
  {
    id: 3,
    doctor: "Dr. Paulo Oliveira",
    specialty: "Psiquiatria",
    location: "UBS Centro",
    startTime: "14:00",
    endTime: "22:00",
    date: "Amanhã",
  },
]

export default function PlantaoPage() {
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
          <h1 className="text-3xl font-bold text-primary font-serif mb-2">Médicos de Plantão</h1>
          <p className="text-muted-foreground">Veja médicos disponíveis para atendimento imediato</p>
        </div>

        <Tabs defaultValue="disponiveis" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="disponiveis">Disponíveis Agora</TabsTrigger>
            <TabsTrigger value="proximos">Próximos Plantões</TabsTrigger>
            <TabsTrigger value="emergencia">Emergência</TabsTrigger>
          </TabsList>

          <TabsContent value="disponiveis" className="space-y-4">
            <div className="grid gap-4">
              {doctorsOnDuty.map((doctor) => (
                <Card key={doctor.id} className="border-border bg-card">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0">
                        <Image
                          src={doctor.photo || "/placeholder.svg"}
                          alt={doctor.name}
                          width={80}
                          height={80}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-xl font-serif">{doctor.name}</CardTitle>
                            <p className="text-muted-foreground">{doctor.specialty}</p>
                            <p className="text-sm text-muted-foreground">{doctor.crm}</p>
                          </div>
                          <Badge
                            variant={doctor.status === "Disponível" ? "default" : "secondary"}
                            className={
                              doctor.status === "Disponível"
                                ? "bg-primary/10 text-primary border-primary/20"
                                : "bg-destructive/10 text-destructive border-destructive/20"
                            }
                          >
                            {doctor.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-secondary text-secondary" />
                            <span className="text-sm font-medium">{doctor.rating}</span>
                          </div>
                          <span className="text-sm text-muted-foreground">•</span>
                          <span className="text-sm text-muted-foreground">{doctor.experience} de experiência</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-primary" />
                        <div>
                          <p className="font-medium">{doctor.location}</p>
                          <p className="text-muted-foreground">{doctor.address}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-primary" />
                        <div>
                          <p className="font-medium">Disponibilidade</p>
                          <p className="text-muted-foreground">{doctor.availability}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      {doctor.status === "Disponível" ? (
                        <>
                          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                            <Calendar className="h-4 w-4 mr-2" />
                            Agendar Consulta
                          </Button>
                          <Button variant="outline">
                            <Phone className="h-4 w-4 mr-2" />
                            {doctor.phone}
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button variant="outline" disabled>
                            Médico Ocupado
                          </Button>
                          <Button variant="outline">Ver Horários</Button>
                        </>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="proximos" className="space-y-4">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="font-serif text-primary flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Próximos Plantões
                </CardTitle>
                <CardDescription>Médicos que estarão de plantão em breve</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingShifts.map((shift) => (
                  <div key={shift.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-secondary/10 rounded-full">
                        <Stethoscope className="h-5 w-5 text-secondary" />
                      </div>
                      <div>
                        <h3 className="font-medium">{shift.doctor}</h3>
                        <p className="text-sm text-muted-foreground">{shift.specialty}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                          <span>{shift.location}</span>
                          <span>•</span>
                          <span>
                            {shift.startTime} - {shift.endTime}
                          </span>
                          <span>•</span>
                          <span>{shift.date}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        Agendar para Amanhã
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-muted/50 border-border">
              <CardHeader>
                <CardTitle className="font-serif text-primary">Quer ser notificado?</CardTitle>
                <CardDescription>
                  Receba notificações quando médicos da sua especialidade entrarem de plantão.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Configurar Notificações
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="emergencia" className="space-y-4">
            <Card className="border-destructive/20 bg-destructive/5">
              <CardHeader>
                <CardTitle className="font-serif text-destructive flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  Contatos de Emergência
                </CardTitle>
                <CardDescription>Em caso de emergência médica, ligue imediatamente</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {emergencyContacts.map((contact) => (
                  <div
                    key={contact.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-destructive/10 rounded-full">
                        <Phone className="h-5 w-5 text-destructive" />
                      </div>
                      <div>
                        <h3 className="font-medium">{contact.service}</h3>
                        <p className="text-sm text-muted-foreground">{contact.description}</p>
                        <Badge
                          variant="outline"
                          className={
                            contact.type === "Emergência"
                              ? "border-destructive/20 text-destructive"
                              : "border-primary/20 text-primary"
                          }
                        >
                          {contact.type}
                        </Badge>
                      </div>
                    </div>
                    <Button
                      size="lg"
                      className={
                        contact.type === "Emergência"
                          ? "bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                          : "bg-primary hover:bg-primary/90 text-primary-foreground"
                      }
                    >
                      <Phone className="h-4 w-4 mr-2" />
                      {contact.phone}
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-muted/50 border-border">
              <CardHeader>
                <CardTitle className="font-serif text-primary">Quando Procurar Emergência?</CardTitle>
                <CardDescription>Sinais que indicam necessidade de atendimento imediato</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-destructive" />
                    Dor no peito intensa ou dificuldade para respirar
                  </li>
                  <li className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-destructive" />
                    Perda de consciência ou confusão mental
                  </li>
                  <li className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-destructive" />
                    Sangramento intenso que não para
                  </li>
                  <li className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-destructive" />
                    Febre alta persistente (acima de 39°C)
                  </li>
                  <li className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-destructive" />
                    Sintomas de AVC (fraqueza, fala alterada)
                  </li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  )
}
