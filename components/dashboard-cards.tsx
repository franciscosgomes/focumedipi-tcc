import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Shield, FileText, Pill, Stethoscope, Users } from "lucide-react"

const cardsData = [
  {
    title: "Ações de Saúde",
    description: "Campanhas de vacinação e ações de saúde na sua região.",
    href: "/acoes",
    icon: Heart,
    color: "text-primary",
  },
  {
    title: "Carteira de Vacinação",
    description: "Acesse seu histórico de vacinas de forma fácil e segura.",
    href: "/carteira",
    icon: Shield,
    color: "text-secondary",
  },
  {
    title: "Histórico Médico",
    description: "Acompanhe registros de consultas, exames e saúde.",
    href: "/historico",
    icon: FileText,
    color: "text-primary",
  },
  {
    title: "Meus Medicamentos",
    description: "Acompanhe seus medicamentos contínuos e lembretes de doses.",
    href: "/medicamentos",
    icon: Pill,
    color: "text-secondary",
  },
  {
    title: "Médicos de Plantão",
    description: "Veja médicos disponíveis para atendimento imediato.",
    href: "/plantao",
    icon: Stethoscope,
    color: "text-primary",
  },
  {
    title: "Visitas ACS",
    description: "Visitas de Agentes de Saúde para apoio comunitário.",
    href: "/visitas",
    icon: Users,
    color: "text-secondary",
  },
]

export function DashboardCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cardsData.map((card) => {
        const IconComponent = card.icon
        return (
          <Link key={card.href} href={card.href}>
            <Card className="h-full transition-all duration-200 hover:shadow-lg hover:scale-105 cursor-pointer border-border bg-card">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg bg-muted ${card.color}`}>
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg">{card.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">{card.description}</CardDescription>
              </CardContent>
            </Card>
          </Link>
        )
      })}
    </div>
  )
}
