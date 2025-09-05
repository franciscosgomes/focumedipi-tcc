"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Eye, EyeOff, Heart, ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"

export default function CadastroPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const [formData, setFormData] = useState({
    // Dados pessoais
    nomeCompleto: "",
    cpf: "",
    dataNascimento: "",
    telefone: "",

    // Endereço
    cep: "",
    endereco: "",
    cidade: "",
    estado: "",

    // Dados de saúde
    cartaoSus: "",
    alergias: "",
    condicoesMedicas: "",

    // Conta
    email: "",
    password: "",
    confirmPassword: "",
    aceitaTermos: false,
    aceitaPrivacidade: false,
  })

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate registration process
    setTimeout(() => {
      console.log("[v0] User registered successfully:", formData)

      // Store user data
      localStorage.setItem("userToken", "mock-jwt-token")
      localStorage.setItem(
        "userData",
        JSON.stringify({
          name: formData.nomeCompleto,
          email: formData.email,
        }),
      )

      // Redirect to dashboard
      router.push("/")
      setIsLoading(false)
    }, 2000)
  }

  const handleGovBRLogin = () => {
    console.log("[v0] GOV.BR login initiated")
    // Simulate GOV.BR authentication
    alert("Redirecionando para autenticação GOV.BR...")
    // In a real implementation, this would redirect to GOV.BR OAuth
    // window.location.href = "https://sso.acesso.gov.br/authorize?..."
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.nomeCompleto && formData.cpf && formData.dataNascimento && formData.telefone
      case 2:
        return formData.cep && formData.endereco && formData.cidade && formData.estado
      case 3:
        return formData.cartaoSus
      case 4:
        return (
          formData.email &&
          formData.password &&
          formData.confirmPassword &&
          formData.password === formData.confirmPassword &&
          formData.aceitaTermos &&
          formData.aceitaPrivacidade
        )
      default:
        return false
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="nomeCompleto">Nome Completo *</Label>
              <Input
                id="nomeCompleto"
                placeholder="Digite seu nome completo"
                value={formData.nomeCompleto}
                onChange={(e) => handleInputChange("nomeCompleto", e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cpf">CPF *</Label>
              <Input
                id="cpf"
                placeholder="000.000.000-00"
                value={formData.cpf}
                onChange={(e) => handleInputChange("cpf", e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dataNascimento">Data de Nascimento *</Label>
              <Input
                id="dataNascimento"
                type="date"
                value={formData.dataNascimento}
                onChange={(e) => handleInputChange("dataNascimento", e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="telefone">Telefone *</Label>
              <Input
                id="telefone"
                placeholder="(11) 99999-9999"
                value={formData.telefone}
                onChange={(e) => handleInputChange("telefone", e.target.value)}
                required
              />
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cep">CEP *</Label>
              <Input
                id="cep"
                placeholder="00000-000"
                value={formData.cep}
                onChange={(e) => handleInputChange("cep", e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="endereco">Endereço *</Label>
              <Input
                id="endereco"
                placeholder="Rua, número, complemento"
                value={formData.endereco}
                onChange={(e) => handleInputChange("endereco", e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="cidade">Cidade *</Label>
                <Input
                  id="cidade"
                  placeholder="Sua cidade"
                  value={formData.cidade}
                  onChange={(e) => handleInputChange("cidade", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="estado">Estado *</Label>
                <Input
                  id="estado"
                  placeholder="SP"
                  value={formData.estado}
                  onChange={(e) => handleInputChange("estado", e.target.value)}
                  required
                />
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cartaoSus">Número do Cartão SUS *</Label>
              <Input
                id="cartaoSus"
                placeholder="000 0000 0000 0000"
                value={formData.cartaoSus}
                onChange={(e) => handleInputChange("cartaoSus", e.target.value)}
                required
              />
              <p className="text-xs text-muted-foreground">
                Encontre o número no seu cartão SUS ou consulte na UBS mais próxima
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="alergias">Alergias (opcional)</Label>
              <Textarea
                id="alergias"
                placeholder="Liste suas alergias conhecidas (medicamentos, alimentos, etc.)"
                value={formData.alergias}
                onChange={(e) => handleInputChange("alergias", e.target.value)}
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="condicoesMedicas">Condições Médicas (opcional)</Label>
              <Textarea
                id="condicoesMedicas"
                placeholder="Condições médicas importantes (diabetes, hipertensão, etc.)"
                value={formData.condicoesMedicas}
                onChange={(e) => handleInputChange("condicoesMedicas", e.target.value)}
                rows={3}
              />
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">E-mail *</Label>
              <Input
                id="email"
                type="email"
                placeholder="seu.email@exemplo.com"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Senha *</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Crie uma senha segura"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  )}
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirmar Senha *</Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirme sua senha"
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  )}
                </Button>
              </div>
              {formData.password !== formData.confirmPassword && formData.confirmPassword && (
                <p className="text-xs text-red-600">As senhas não coincidem</p>
              )}
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="termos"
                  checked={formData.aceitaTermos}
                  onCheckedChange={(checked) => handleInputChange("aceitaTermos", checked as boolean)}
                />
                <Label htmlFor="termos" className="text-sm">
                  Aceito os{" "}
                  <Link href="/termos" className="text-primary hover:underline">
                    Termos de Uso
                  </Link>
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="privacidade"
                  checked={formData.aceitaPrivacidade}
                  onCheckedChange={(checked) => handleInputChange("aceitaPrivacidade", checked as boolean)}
                />
                <Label htmlFor="privacidade" className="text-sm">
                  Aceito a{" "}
                  <Link href="/privacidade" className="text-primary hover:underline">
                    Política de Privacidade
                  </Link>
                </Label>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  const stepTitles = ["Dados Pessoais", "Endereço", "Informações de Saúde", "Criar Conta"]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-primary/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo and Title */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-primary font-serif">FocuMediPI</h1>
          </div>
          <p className="text-muted-foreground">Cadastro no Sistema de Saúde</p>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center justify-between">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step <= currentStep ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                }`}
              >
                {step}
              </div>
              {step < 4 && <div className={`w-8 h-0.5 ${step < currentStep ? "bg-primary" : "bg-muted"}`} />}
            </div>
          ))}
        </div>

        {/* Registration Form */}
        <Card>
          <CardHeader className="space-y-1">
            <CardTitle className="text-xl text-center">{stepTitles[currentStep - 1]}</CardTitle>
            <CardDescription className="text-center">Passo {currentStep} de 4</CardDescription>
          </CardHeader>
          <CardContent>
            {currentStep === 1 && (
              <div className="mb-6">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full mb-4 border-2 border-blue-600 text-blue-600 hover:bg-blue-50 bg-transparent"
                  onClick={handleGovBRLogin}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center">
                      <span className="text-white text-xs font-bold">BR</span>
                    </div>
                    <span>Entrar com o GOV.BR</span>
                  </div>
                </Button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">ou preencha os dados</span>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={currentStep === 4 ? handleSubmit : (e) => e.preventDefault()}>
              {renderStep()}

              <div className="flex justify-between mt-6">
                <Button type="button" variant="outline" onClick={handlePrevStep} disabled={currentStep === 1}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Anterior
                </Button>

                {currentStep < 4 ? (
                  <Button type="button" onClick={handleNextStep} disabled={!isStepValid()}>
                    Próximo
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button type="submit" disabled={!isStepValid() || isLoading}>
                    {isLoading ? "Criando conta..." : "Criar Conta"}
                  </Button>
                )}
              </div>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Já tem uma conta?{" "}
                <Link href="/login" className="text-primary hover:text-primary/80 underline-offset-4 hover:underline">
                  Faça login aqui
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center text-xs text-muted-foreground">
          <p>© 2024 FocuMediPI. Todos os direitos reservados.</p>
          <p className="mt-1">Sistema desenvolvido para o SUS</p>
        </div>
      </div>
    </div>
  )
}
