"use client"

import type React from "react"

import { useState, useRef } from "react"
import Link from "next/link"
import { ArrowLeft, Edit2, Save, X, User, Mail, MapPin, FileText, Camera, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"

export default function PerfilPage() {
  const [isEditing, setIsEditing] = useState(false)
  const [showSummary, setShowSummary] = useState(false)
  const [profileImage, setProfileImage] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [userData, setUserData] = useState({
    nome: "Maria Silva Santos",
    email: "maria.santos@email.com",
    telefone: "(11) 99999-9999",
    cpf: "123.456.789-00",
    dataNascimento: "1985-03-15",
    tipoSanguineo: "A+",
    endereco: "Rua das Flores, 123 - Centro",
    cidade: "São Paulo",
    cep: "01234-567",
    cartaoSus: "123 4567 8901 2345",
    observacoes: "Alérgica a penicilina. Histórico de hipertensão.",
  })

  const consultasData = [
    { mes: "Jan", consultas: 2 },
    { mes: "Fev", consultas: 1 },
    { mes: "Mar", consultas: 3 },
    { mes: "Abr", consultas: 2 },
    { mes: "Mai", consultas: 4 },
    { mes: "Jun", consultas: 1 },
  ]

  const medicacoesPorMedico = [
    { medico: "Dr. Silva", medicamentos: 3, color: "#2563eb" },
    { medico: "Dra. Santos", medicamentos: 2, color: "#16a34a" },
    { medico: "Dr. Costa", medicamentos: 1, color: "#dc2626" },
    { medico: "Dra. Lima", medicamentos: 2, color: "#ca8a04" },
  ]

  const vacinasData = [
    { vacina: "COVID-19", doses: 3 },
    { vacina: "Influenza", doses: 1 },
    { vacina: "Hepatite B", doses: 2 },
  ]

  const examesData = [
    { tipo: "Hemograma", quantidade: 2 },
    { tipo: "Glicemia", quantidade: 3 },
    { tipo: "Colesterol", quantidade: 1 },
    { tipo: "Raio-X", quantidade: 1 },
    { tipo: "Ultrassom", quantidade: 1 },
  ]

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      if (!file.type.startsWith("image/")) {
        alert("Por favor, selecione apenas arquivos de imagem.")
        return
      }

      if (file.size > 5 * 1024 * 1024) {
        alert("A imagem deve ter no máximo 5MB.")
        return
      }

      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        setProfileImage(result)
        localStorage.setItem("focumedipi_profile_image", result)
        console.log("[v0] Foto de perfil carregada e salva")
      }
      reader.readAsDataURL(file)
    }
  }

  const handleChangePhoto = () => {
    fileInputRef.current?.click()
  }

  useState(() => {
    const savedImage = localStorage.getItem("focumedipi_profile_image")
    if (savedImage) {
      setProfileImage(savedImage)
    }
  })

  const handleSave = () => {
    setIsEditing(false)
    console.log("[v0] Dados do perfil salvos:", userData)
  }

  const handleCancel = () => {
    setIsEditing(false)
  }

  const handleInputChange = (field: string, value: string) => {
    setUserData((prev) => ({
      ...prev,
      [field]: value,
    }))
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
              <h1 className="text-xl font-semibold text-foreground">Meu Perfil</h1>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                onClick={() => setShowSummary(true)}
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10"
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Resumo
              </Button>
              {!isEditing ? (
                <Button onClick={() => setIsEditing(true)} className="bg-primary hover:bg-primary/90">
                  <Edit2 className="h-4 w-4 mr-2" />
                  Editar Perfil
                </Button>
              ) : (
                <div className="flex space-x-2">
                  <Button onClick={handleSave} className="bg-primary hover:bg-primary/90">
                    <Save className="h-4 w-4 mr-2" />
                    Salvar
                  </Button>
                  <Button onClick={handleCancel} variant="outline">
                    <X className="h-4 w-4 mr-2" />
                    Cancelar
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {showSummary && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">Resumo de Saúde - Últimos 6 Meses</h2>
                <Button onClick={() => setShowSummary(false)} variant="ghost" size="sm">
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Consultas Realizadas</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ChartContainer
                      config={{
                        consultas: {
                          label: "Consultas",
                          color: "#2563eb",
                        },
                      }}
                      className="h-[200px]"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={consultasData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="mes" />
                          <YAxis />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <Bar dataKey="consultas" fill="#2563eb" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Medicações Prescritas por Médico</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ChartContainer
                      config={{
                        medicamentos: {
                          label: "Medicamentos",
                          color: "#16a34a",
                        },
                      }}
                      className="h-[200px]"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={medicacoesPorMedico}
                            cx="50%"
                            cy="50%"
                            outerRadius={80}
                            dataKey="medicamentos"
                            label={({ medico, medicamentos }) => `${medico}: ${medicamentos}`}
                          >
                            {medicacoesPorMedico.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <ChartTooltip content={<ChartTooltipContent />} />
                        </PieChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Vacinas Administradas</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ChartContainer
                      config={{
                        doses: {
                          label: "Doses",
                          color: "#dc2626",
                        },
                      }}
                      className="h-[200px]"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={vacinasData} layout="horizontal">
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis type="number" />
                          <YAxis dataKey="vacina" type="category" width={80} />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <Bar dataKey="doses" fill="#dc2626" radius={[0, 4, 4, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Exames Solicitados</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ChartContainer
                      config={{
                        quantidade: {
                          label: "Quantidade",
                          color: "#ca8a04",
                        },
                      }}
                      className="h-[200px]"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={examesData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="tipo" angle={-45} textAnchor="end" height={80} />
                          <YAxis />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <Line
                            type="monotone"
                            dataKey="quantidade"
                            stroke="#ca8a04"
                            strokeWidth={3}
                            dot={{ fill: "#ca8a04", strokeWidth: 2, r: 6 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                  </CardContent>
                </Card>
              </div>

              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-blue-600">13</div>
                  <div className="text-sm text-blue-800">Total de Consultas</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-green-600">8</div>
                  <div className="text-sm text-green-800">Medicamentos Prescritos</div>
                </div>
                <div className="bg-red-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-red-600">6</div>
                  <div className="text-sm text-red-800">Doses de Vacinas</div>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-yellow-600">8</div>
                  <div className="text-sm text-yellow-800">Exames Realizados</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5 text-primary" />
                <span>Informações Pessoais</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-start space-x-6">
                <div className="flex flex-col items-center space-y-4">
                  <div className="relative">
                    <Avatar className="h-24 w-24">
                      <AvatarImage src={profileImage || "/placeholder.svg?height=96&width=96"} alt="Foto do perfil" />
                      <AvatarFallback className="text-lg bg-primary/10 text-primary">MS</AvatarFallback>
                    </Avatar>
                    {isEditing && (
                      <Button
                        onClick={handleChangePhoto}
                        size="sm"
                        className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full p-0 bg-primary hover:bg-primary/90"
                      >
                        <Camera className="h-4 w-4" />
                      </Button>
                    )}
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />

                  {isEditing && (
                    <Button onClick={handleChangePhoto} variant="outline" size="sm">
                      <Camera className="h-4 w-4 mr-2" />
                      {profileImage ? "Alterar Foto" : "Adicionar Foto"}
                    </Button>
                  )}
                </div>

                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="nome">Nome Completo</Label>
                    {isEditing ? (
                      <Input
                        id="nome"
                        value={userData.nome}
                        onChange={(e) => handleInputChange("nome", e.target.value)}
                        className="mt-1"
                      />
                    ) : (
                      <p className="mt-1 text-sm text-muted-foreground">{userData.nome}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="cpf">CPF</Label>
                    {isEditing ? (
                      <Input
                        id="cpf"
                        value={userData.cpf}
                        onChange={(e) => handleInputChange("cpf", e.target.value)}
                        className="mt-1"
                      />
                    ) : (
                      <p className="mt-1 text-sm text-muted-foreground">{userData.cpf}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="dataNascimento">Data de Nascimento</Label>
                    {isEditing ? (
                      <Input
                        id="dataNascimento"
                        type="date"
                        value={userData.dataNascimento}
                        onChange={(e) => handleInputChange("dataNascimento", e.target.value)}
                        className="mt-1"
                      />
                    ) : (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {new Date(userData.dataNascimento).toLocaleDateString("pt-BR")}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="cartaoSus">Cartão SUS</Label>
                    {isEditing ? (
                      <Input
                        id="cartaoSus"
                        value={userData.cartaoSus}
                        onChange={(e) => handleInputChange("cartaoSus", e.target.value)}
                        className="mt-1"
                      />
                    ) : (
                      <p className="mt-1 text-sm text-muted-foreground">{userData.cartaoSus}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="tipoSanguineo">Tipo Sanguíneo</Label>
                    {isEditing ? (
                      <select
                        id="tipoSanguineo"
                        value={userData.tipoSanguineo}
                        onChange={(e) => handleInputChange("tipoSanguineo", e.target.value)}
                        className="mt-1 w-full px-3 py-2 border border-input bg-background rounded-md text-sm ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2"
                      >
                        <option value="">Selecione o tipo sanguíneo</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                      </select>
                    ) : (
                      <p className="mt-1 text-sm text-muted-foreground">{userData.tipoSanguineo || "Não informado"}</p>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-primary" />
                <span>Informações de Contato</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">E-mail</Label>
                  {isEditing ? (
                    <Input
                      id="email"
                      type="email"
                      value={userData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className="mt-1"
                    />
                  ) : (
                    <p className="mt-1 text-sm text-muted-foreground">{userData.email}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="telefone">Telefone</Label>
                  {isEditing ? (
                    <Input
                      id="telefone"
                      value={userData.telefone}
                      onChange={(e) => handleInputChange("telefone", e.target.value)}
                      className="mt-1"
                    />
                  ) : (
                    <p className="mt-1 text-sm text-muted-foreground">{userData.telefone}</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-primary" />
                <span>Endereço</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <Label htmlFor="endereco">Endereço</Label>
                  {isEditing ? (
                    <Input
                      id="endereco"
                      value={userData.endereco}
                      onChange={(e) => handleInputChange("endereco", e.target.value)}
                      className="mt-1"
                    />
                  ) : (
                    <p className="mt-1 text-sm text-muted-foreground">{userData.endereco}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="cidade">Cidade</Label>
                  {isEditing ? (
                    <Input
                      id="cidade"
                      value={userData.cidade}
                      onChange={(e) => handleInputChange("cidade", e.target.value)}
                      className="mt-1"
                    />
                  ) : (
                    <p className="mt-1 text-sm text-muted-foreground">{userData.cidade}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="cep">CEP</Label>
                  {isEditing ? (
                    <Input
                      id="cep"
                      value={userData.cep}
                      onChange={(e) => handleInputChange("cep", e.target.value)}
                      className="mt-1"
                    />
                  ) : (
                    <p className="mt-1 text-sm text-muted-foreground">{userData.cep}</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-primary" />
                <span>Observações Médicas</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div>
                <Label htmlFor="observacoes">Alergias, condições médicas e outras observações</Label>
                {isEditing ? (
                  <Textarea
                    id="observacoes"
                    value={userData.observacoes}
                    onChange={(e) => handleInputChange("observacoes", e.target.value)}
                    className="mt-1"
                    rows={4}
                    placeholder="Descreva alergias, condições médicas importantes, medicamentos em uso contínuo, etc."
                  />
                ) : (
                  <p className="mt-1 text-sm text-muted-foreground">{userData.observacoes}</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
