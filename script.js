// Sistema de navegação e interações
class FocuMediPI {
  constructor() {
    this.notifications = [
      {
        id: 1,
        type: "medication",
        title: "Lembrete de Medicação",
        message: "Hora de tomar Losartana 50mg",
        time: "Agora",
        unread: true,
        icon: "💊",
      },
      {
        id: 2,
        type: "vaccination",
        title: "Vacinação Pendente",
        message: "Retornar à UBS para 2ª dose da vacina",
        time: "Em 2 dias",
        unread: true,
        icon: "💉",
      },
      {
        id: 3,
        type: "appointment",
        title: "Consulta Agendada",
        message: "Dr. Silva - Cardiologia",
        time: "Amanhã às 14h",
        unread: true,
        icon: "👨‍⚕️",
      },
    ]

    this.init()
  }

  init() {
    this.setupEventListeners()
    this.updateNotificationBadge()
    this.setupCardNavigation()
    this.setupMedicationReminders()
    this.setupVaccinationReminders()
  }

  setupEventListeners() {
    // Toggle dropdown de notificações
    const notificationBtn = document.getElementById("notificationBtn")
    const notificationDropdown = document.getElementById("notificationDropdown")

    if (notificationBtn && notificationDropdown) {
      notificationBtn.addEventListener("click", (e) => {
        e.stopPropagation()
        notificationDropdown.classList.toggle("show")
      })
    }

    // Toggle dropdown do usuário
    const userAvatar = document.getElementById("userAvatar")
    const userDropdown = document.getElementById("userDropdown")

    if (userAvatar && userDropdown) {
      userAvatar.addEventListener("click", (e) => {
        e.stopPropagation()
        userDropdown.classList.toggle("show")
      })
    }

    // Fechar dropdowns ao clicar fora
    document.addEventListener("click", () => {
      if (notificationDropdown) notificationDropdown.classList.remove("show")
      if (userDropdown) userDropdown.classList.remove("show")
    })

    // Marcar todas as notificações como lidas
    const markAllRead = document.getElementById("markAllRead")
    if (markAllRead) {
      markAllRead.addEventListener("click", () => {
        this.markAllNotificationsAsRead()
      })
    }

    // Botão de logout
    const logoutBtn = document.getElementById("logoutBtn")
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        this.logout()
      })
    }
  }

  setupCardNavigation() {
    const cards = document.querySelectorAll(".card[data-page]")
    cards.forEach((card) => {
      card.addEventListener("click", () => {
        const page = card.getAttribute("data-page")
        if (page) {
          window.location.href = page
        }
      })

      // Adicionar suporte para navegação por teclado
      card.setAttribute("tabindex", "0")
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          const page = card.getAttribute("data-page")
          if (page) {
            window.location.href = page
          }
        }
      })
    })
  }

  updateNotificationBadge() {
    const badge = document.getElementById("notificationBadge")
    const unreadCount = this.notifications.filter((n) => n.unread).length

    if (badge) {
      badge.textContent = unreadCount
      badge.style.display = unreadCount > 0 ? "block" : "none"
    }
  }

  markAllNotificationsAsRead() {
    this.notifications.forEach((notification) => {
      notification.unread = false
    })

    this.updateNotificationBadge()
    this.renderNotifications()

    // Mostrar feedback visual
    this.showToast("Todas as notificações foram marcadas como lidas", "success")
  }

  renderNotifications() {
    const notificationList = document.getElementById("notificationList")
    if (!notificationList) return

    notificationList.innerHTML = this.notifications
      .map(
        (notification) => `
      <div class="notification-item ${notification.unread ? "unread" : ""}">
        <div class="notification-icon ${notification.type}">
          ${notification.icon}
        </div>
        <div class="notification-content">
          <p><strong>${notification.title}</strong></p>
          <p>${notification.message}</p>
          <span class="notification-time">${notification.time}</span>
        </div>
      </div>
    `,
      )
      .join("")
  }

  setupMedicationReminders() {
    // Simular lembretes de medicação
    const medicationTimes = [
      { time: "08:00", medication: "Losartana 50mg" },
      { time: "14:00", medication: "Metformina 850mg" },
      { time: "20:00", medication: "Sinvastatina 20mg" },
    ]

    medicationTimes.forEach((med) => {
      this.scheduleNotification(med.time, "medication", {
        title: "Lembrete de Medicação",
        message: `Hora de tomar ${med.medication}`,
        icon: "💊",
      })
    })
  }

  setupVaccinationReminders() {
    // Simular lembretes de vacinação
    const vaccinationReminders = [
      {
        date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // Em 2 dias
        message: "Retornar à UBS para 2ª dose da vacina COVID-19",
      },
      {
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Em 1 semana
        message: "Vacina da gripe disponível na UBS",
      },
    ]

    vaccinationReminders.forEach((reminder) => {
      this.scheduleVaccinationReminder(reminder.date, reminder.message)
    })
  }

  scheduleNotification(time, type, notification) {
    const now = new Date()
    const [hours, minutes] = time.split(":").map(Number)
    const scheduledTime = new Date(now)
    scheduledTime.setHours(hours, minutes, 0, 0)

    // Se o horário já passou hoje, agendar para amanhã
    if (scheduledTime <= now) {
      scheduledTime.setDate(scheduledTime.getDate() + 1)
    }

    const timeUntilNotification = scheduledTime.getTime() - now.getTime()

    setTimeout(() => {
      this.showNotification(notification)
      // Reagendar para o próximo dia
      this.scheduleNotification(time, type, notification)
    }, timeUntilNotification)
  }

  scheduleVaccinationReminder(date, message) {
    const now = new Date()
    const timeUntilReminder = date.getTime() - now.getTime()

    if (timeUntilReminder > 0) {
      setTimeout(() => {
        this.showNotification({
          title: "Lembrete de Vacinação",
          message: message,
          icon: "💉",
        })
      }, timeUntilReminder)
    }
  }

  showNotification(notification) {
    // Adicionar à lista de notificações
    const newNotification = {
      id: Date.now(),
      type: notification.type || "general",
      title: notification.title,
      message: notification.message,
      time: "Agora",
      unread: true,
      icon: notification.icon,
    }

    this.notifications.unshift(newNotification)
    this.updateNotificationBadge()
    this.renderNotifications()

    // Mostrar notificação do navegador se permitido
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification(notification.title, {
        body: notification.message,
        icon: "/health-notification-icon.png",
      })
    }

    // Mostrar toast
    this.showToast(notification.message, "info")
  }

  showToast(message, type = "info") {
    // Criar elemento de toast se não existir
    let toastContainer = document.getElementById("toast-container")
    if (!toastContainer) {
      toastContainer = document.createElement("div")
      toastContainer.id = "toast-container"
      toastContainer.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 10000;
        display: flex;
        flex-direction: column;
        gap: 10px;
      `
      document.body.appendChild(toastContainer)
    }

    const toast = document.createElement("div")
    toast.style.cssText = `
      background: ${type === "success" ? "var(--success)" : type === "error" ? "var(--error)" : "var(--info)"};
      color: white;
      padding: 12px 16px;
      border-radius: var(--radius);
      box-shadow: var(--shadow-lg);
      max-width: 300px;
      animation: slideIn 0.3s ease-out;
    `
    toast.textContent = message

    // Adicionar animação CSS
    if (!document.getElementById("toast-styles")) {
      const style = document.createElement("style")
      style.id = "toast-styles"
      style.textContent = `
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes slideOut {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(100%);
            opacity: 0;
          }
        }
      `
      document.head.appendChild(style)
    }

    toastContainer.appendChild(toast)

    // Remover toast após 5 segundos
    setTimeout(() => {
      toast.style.animation = "slideOut 0.3s ease-out"
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast)
        }
      }, 300)
    }, 5000)
  }

  logout() {
    // Limpar dados do usuário (localStorage, sessionStorage, etc.)
    localStorage.clear()
    sessionStorage.clear()

    // Mostrar mensagem de confirmação
    if (confirm("Tem certeza que deseja sair?")) {
      // Redirecionar para página de login
      window.location.href = "login.html"
    }
  }

  // Solicitar permissão para notificações
  requestNotificationPermission() {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().then((permission) => {
        if (permission === "granted") {
          this.showToast("Notificações ativadas com sucesso!", "success")
        }
      })
    }
  }
}

// Inicializar aplicação quando o DOM estiver carregado
document.addEventListener("DOMContentLoaded", () => {
  const app = new FocuMediPI()

  // Solicitar permissão para notificações após 3 segundos
  setTimeout(() => {
    app.requestNotificationPermission()
  }, 3000)
})

// Função utilitária para navegação
function navigateTo(page) {
  window.location.href = page
}

// Função para voltar à página inicial
function goHome() {
  window.location.href = "index.html"
}

// Exportar para uso global
window.FocuMediPI = FocuMediPI
