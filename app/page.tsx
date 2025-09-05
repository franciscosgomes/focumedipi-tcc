import { Header } from "@/components/header"
import { DashboardCards } from "@/components/dashboard-cards"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <DashboardCards />
      </main>
      <Footer />
    </div>
  )
}
