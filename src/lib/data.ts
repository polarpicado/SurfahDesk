import type { User, Ticket, KnowledgeBaseArticle, Comment } from "@/lib/types";

export const users: User[] = [
  {
    id: "USR-001",
    firstName: "Admin",
    lastName: "User",
    area: "IT",
    position: "System Administrator",
    email: "admin@surfahdesk.com",
    avatarUrl: "https://picsum.photos/seed/admin/40/40",
    role: "admin",
    mustChangePassword: false,
    password: "contra",
  },
  {
    id: "USR-002",
    firstName: "Alice",
    lastName: "Johnson",
    area: "Support",
    position: "IT Specialist",
    email: "specialist@surfahdesk.com",
    avatarUrl: "https://picsum.photos/seed/alice/40/40",
    role: "specialist",
    mustChangePassword: false,
    password: "contra",
  },
  {
    id: "USR-003",
    firstName: "Bob",
    lastName: "Williams",
    area: "Support",
    position: "IT Specialist",
    email: "bob@surfahdesk.com",
    avatarUrl: "https://picsum.photos/seed/bob/40/40",
    role: "specialist",
    mustChangePassword: false,
    password: "contra",
  },
  {
    id: "USR-004",
    firstName: "Charlie",
    lastName: "Brown",
    area: "Sales",
    position: "Sales Representative",
    email: "client@surfahdesk.com",
    avatarUrl: "https://picsum.photos/seed/charlie/40/40",
    role: "client",
    mustChangePassword: false,
    password: "contra",
  },
  {
    id: "USR-005",
    firstName: "Diana",
    lastName: "Prince",
    area: "Marketing",
    position: "Marketing Manager",
    email: "diana@example.com",
    avatarUrl: "https://picsum.photos/seed/diana/40/40",
    role: "client",
    mustChangePassword: false,
    password: "contra",
  },
  {
    id: 'USR-006',
    email: "clientenuevo@surfahdesk.com",
    firstName: "",
    lastName: "",
    role: "client" as const,
    avatarUrl: `https://picsum.photos/seed/clientenuevo@surfahdesk.com/40/40`,
    area: "",
    position: "",
    mustChangePassword: true,
    password: "contra",
  }
];

const comments_es: Comment[] = [
    {
      id: "CMT-001",
      author: users[3], // Charlie Brown (Client)
      content: "Solo para confirmar, ya intenté reiniciar mi computadora. ¿Alguna otra idea?",
      createdAt: "2024-07-20T10:05:00Z",
      updatedAt: "2024-07-20T10:05:00Z",
      isInternal: false,
    },
    {
      id: "CMT-002",
      author: users[1], // Alice Johnson (Specialist)
      content: "Revisando los logs del servidor de autenticación. Parece que la cuenta está bloqueada temporalmente por demasiados intentos fallidos.",
      createdAt: "2024-07-20T10:15:00Z",
      updatedAt: "2024-07-20T10:15:00Z",
      isInternal: true,
    },
    {
      id: "CMT-003",
      author: users[1], // Alice Johnson (Specialist)
      content: "Hola Charlie, he desbloqueado tu cuenta. Por favor, intenta iniciar sesión de nuevo en 5 minutos. Si el problema persiste, avísame.",
      createdAt: "2024-07-20T10:20:00Z",
      updatedAt: "2024-07-20T10:20:00Z",
      isInternal: false,
    },
];

const comments_en: Comment[] = [
    {
      id: "CMT-001",
      author: users[3], // Charlie Brown (Client)
      content: "Just to confirm, I've already tried restarting my computer. Any other ideas?",
      createdAt: "2024-07-20T10:05:00Z",
      updatedAt: "2024-07-20T10:05:00Z",
      isInternal: false,
    },
    {
      id: "CMT-002",
      author: users[1], // Alice Johnson (Specialist)
      content: "Checking the authentication server logs. It seems the account is temporarily locked due to too many failed attempts.",
      createdAt: "2024-07-20T10:15:00Z",
      updatedAt: "2024-07-20T10:15:00Z",
      isInternal: true,
    },
    {
      id: "CMT-003",
      author: users[1], // Alice Johnson (Specialist)
      content: "Hi Charlie, I've unlocked your account. Please try logging in again in 5 minutes. If the issue persists, let me know.",
      createdAt: "2024-07-20T10:20:00Z",
      updatedAt: "2024-07-20T10:20:00Z",
      isInternal: false,
    },
];

const tickets_en: Ticket[] = [
  {
    id: "INC-000001",
    title: "Cannot login to the portal",
    description: "I'm trying to log into the customer portal, but I keep getting an 'Invalid Credentials' error even though I'm sure my password is correct. I have tried resetting my password, but I am not receiving the password reset email. Please help.",
    status: "open",
    priority: "high",
    requester: users[3],
    assignee: users[1],
    createdAt: "2024-07-20T10:00:00Z",
    updatedAt: "2024-07-20T10:00:00Z",
    type: "Incidente",
    category: "Acceso y Autenticación",
    comments: comments_en,
  },
  {
    id: "RQ-000001",
    title: "Billing inquiry",
    description: "I have a question about my latest invoice. There is a charge I don't recognize. Can you please provide details on the 'Service Adjustment' fee?",
    status: "in-progress",
    priority: "medium",
    requester: users[4],
    assignee: users[2],
    createdAt: "2024-07-19T14:30:00Z",
    updatedAt: "2024-07-20T11:00:00Z",
    type: "Requerimiento",
    category: "Consulta General"
  },
  {
    id: "RQ-000002",
    title: "Feature request: Dark mode",
    description: "The application is great, but it would be even better with a dark mode option. It would be easier on the eyes, especially when working at night.",
    status: "open",
    priority: "low",
    requester: users[3],
    createdAt: "2024-07-19T09:00:00Z",
    updatedAt: "2024-07-19T09:00:00Z",
    type: "Requerimiento",
    category: "Requerimiento de Proyectos"
  },
  {
    id: "INC-000002",
    title: "Printer not working",
    description: "The main office printer is not responding. I've tried restarting it and checking the connections, but it still won't print. The error message says 'Toner Low', but we just replaced the toner cartridge yesterday.",
    status: "resolved",
    priority: "high",
    requester: users[4],
    assignee: users[1],
    createdAt: "2024-07-18T11:00:00Z",
    updatedAt: "2024-07-18T16:45:00Z",
    type: "Incidente",
    category: "Problemas de Impresión"
  },
  {
    id: "INC-000003",
    title: "Email sync issues",
    description: "My email client is not syncing new emails from the server. I haven't received any new messages in the last 2 hours. My internet connection is working fine for other applications.",
    status: "closed",
    priority: "urgent",
    requester: users[3],
    assignee: users[2],
    createdAt: "2024-07-17T15:00:00Z",
    updatedAt: "2024-07-17T18:00:00Z",
    type: "Incidente",
    category: "Problema de Correo Electrónico"
  },
];


const tickets_es: Ticket[] = [
    {
      id: "INC-000001",
      title: "No puedo iniciar sesión en el portal",
      description: "Estoy intentando iniciar sesión en el portal de clientes, pero sigo recibiendo un error de 'Credenciales no válidas' aunque estoy seguro de que mi contraseña es correcta. He intentado restablecer mi contraseña, but I am not receiving the password reset email. Please help.",
      status: "open",
      priority: "high",
      requester: users[3],
      assignee: users[1],
      createdAt: "2024-07-20T10:00:00Z",
      updatedAt: "2024-07-20T10:00:00Z",
      type: "Incidente",
      category: "Acceso y Autenticación",
      comments: comments_es,
    },
    {
      id: "RQ-000001",
      title: "Consulta de facturación",
      description: "Tengo una pregunta sobre mi última factura. Hay un cargo que no reconozco. ¿Pueden proporcionar detalles sobre el cargo de 'Ajuste de servicio'?",
      status: "in-progress",
      priority: "medium",
      requester: users[4],
      assignee: users[2],
      createdAt: "2024-07-19T14:30:00Z",
      updatedAt: "2024-07-20T11:00:00Z",
      type: "Requerimiento",
      category: "Consulta General"
    },
    {
      id: "RQ-000002",
      title: "Solicitud de función: Modo oscuro",
      description: "La aplicación es genial, pero sería aún mejor con una opción de modo oscuro. Sería más agradable a la vista, especialmente al trabajar de noche.",
      status: "open",
      priority: "low",
      requester: users[3],
      createdAt: "2024-07-19T09:00:00Z",
      updatedAt: "2024-07-19T09:00:00Z",
      type: "Requerimiento",
      category: "Requerimiento de Proyectos"
    },
    {
      id: "INC-000002",
      title: "La impresora no funciona",
      description: "La impresora principal de la oficina no responde. He intentado reiniciarla y verificar las conexiones, pero sigue sin imprimir. El mensaje de error dice 'Tóner bajo', pero acabamos de reemplazar el cartucho de tóner ayer.",
      status: "resolved",
      priority: "high",
      requester: users[4],
      assignee: users[1],
      createdAt: "2024-07-18T11:00:00Z",
      updatedAt: "2024-07-18T16:45:00Z",
      type: "Incidente",
      category: "Problemas de Impresión"
    },
    {
      id: "INC-000003",
      title: "Problemas de sincronización de correo electrónico",
      description: "Mi cliente de correo electrónico no está sincronizando los correos nuevos del servidor. No he recibido ningún mensaje nuevo en las últimas 2 horas. Mi conexión a internet funciona bien para otras aplicaciones.",
      status: "closed",
      priority: "urgent",
      requester: users[3],
      assignee: users[2],
      createdAt: "2024-07-17T15:00:00Z",
      updatedAt: "2024-07-17T18:00:00Z",
      type: "Incidente",
      category: "Problema de Correo Electrónico"
    },
  ];

export const tickets = (locale: string) => locale === 'es' ? tickets_es : tickets_en;


const knowledgeBaseArticles_en: KnowledgeBaseArticle[] = [
    {
      id: "KB-001",
      title: "How to Reset Your Password",
      content: "If you've forgotten your password, you can reset it by clicking the 'Forgot Password' link on the login page. You will receive an email with instructions on how to create a new password.",
      category: "Account Management",
    },
    {
      id: "KB-002",
      title: "Understanding Your Invoice",
      content: "This article explains the different sections of your invoice, including service charges, adjustments, and taxes. If you have specific questions, please contact our billing department.",
      category: "Billing",
    },
    {
      id: "KB-003",
      title: "Troubleshooting Printer Connection Issues",
      content: "If your printer is not responding, first check that it is powered on and connected to the network. Restarting both your computer and the printer can often resolve the issue. Also, ensure the correct printer driver is installed.",
      category: "Hardware",
    },
    {
      id: "KB-004",
      title: "Fixing Email Sync Problems",
      content: "Common causes for email sync issues include incorrect server settings, outdated client software, or network firewalls. Check your account settings (IMAP/POP3) and ensure your email client is up to date.",
      category: "Software",
    },
     {
      id: "KB-005",
      title: "Password Reset Email Not Arriving",
      content: "If you are not receiving the password reset email, please check your spam or junk folder. Also, ensure that you have entered the correct email address associated with your account. It may take a few minutes for the email to arrive.",
      category: "Account Management",
    },
  ];

const knowledgeBaseArticles_es: KnowledgeBaseArticle[] = [
    {
        id: "KB-001",
        title: "Cómo restablecer su contraseña",
        content: "Si ha olvidado su contraseña, puede restablecerla haciendo clic en el enlace 'Olvidé mi contraseña' en la página de inicio de sesión. Recibirá un correo electrónico con instrucciones sobre cómo crear una nueva contraseña.",
        category: "Gestión de cuentas",
    },
    {
        id: "KB-002",
        title: "Entender su factura",
        content: "Este artículo explica las diferentes secciones de su factura, incluidos los cargos por servicio, ajustes e impuestos. Si tiene preguntas específicas, comuníquese con nuestro departamento de facturación.",
        category: "Facturación",
    },
    {
        id: "KB-003",
        title: "Solución de problemas de conexión de la impresora",
        content: "Si su impresora no responde, primero verifique que esté encendida y conectada a la red. Reiniciar tanto su computadora como la impresora a menudo puede resolver el problema. Además, asegúrese de que esté instalado el controlador de impresora correcto.",
        category: "Hardware",
    },
    {
        id: "KB-004",
        title: "Solución de problemas de sincronización de correo electrónico",
        content: "Las causas comunes de los problemas de sincronización de correo electrónico incluyen una configuración incorrecta del servidor, software de cliente desactualizado o cortafuegos de red. Verifique la configuración de su cuenta (IMAP/POP3) y asegúrese de que su cliente de correo electrónico esté actualizado.",
        category: "Software",
    },
    {
        id: "KB-005",
        title: "El correo electrónico de restablecimiento de contraseña no llega",
        content: "Si no recibe el correo electrónico de restablecimiento de contraseña, revise su carpeta de correo no deseado o spam. Además, asegúrese de haber ingresado la dirección de correo electrónico correcta asociada con su cuenta. El correo electrónico puede tardar unos minutos en llegar.",
        category: "Gestión de cuentas",
    },
];

export const knowledgeBaseArticles = (locale: string) => locale === 'es' ? knowledgeBaseArticles_es : knowledgeBaseArticles_en;


export const ticketCategories = {
    "Requerimiento": {
        "Gestión de Cuentas/Accesos": [
            "Solicitud de nuevo usuario",
            "Restablecimiento de contraseña",
            "Modificación de permisos"
        ],
        "Solicitud de Hardware": [
            "Computadora/Portátil",
            "Periféricos (Monitor, teclado, mouse)",
            "Dispositivo móvil"
        ],
        "Solicitud de Software": [
            "Instalación de aplicación",
            "Acceso a licencia",
            "Actualización/Parche"
        ],
        "Telefonía y Comunicaciones": [
            "Solicitud de extensión (Línea nueva)",
            "Configuración de buzón de voz",
            "Teléfono de conferencia (Reserva/Configuración)"
        ],
        "Servicios de Red": [
            "Solicitud de Acceso VPN",
            "Configuración de red (Puerto de red, IP estática)",
            "Acceso a Carpeta Compartida"
        ],
        "Soporte de Impresión": [
            "Nueva impresora (Configuración/Instalación)",
            "Suministros (Tóner, papel)",
            "Configuración en PC"
        ],
        "Solicitud de Capacitación": [
            "Curso/Taller sobre Sistema",
            "Sesión individual (Asesoría)",
            "Material de ayuda (Guía, manual)"
        ],
        "Gestión de Información": [
            "Solicitud de Informe o Data",
            "Exportación de datos",
            "Acceso a Base de Datos (Consulta específica)"
        ],
        "Correo Electrónico": [
            "Creación/Modificación de Buzón compartido",
            "Configuración en dispositivo móvil",
            "Consulta de Reglas/Filtros"
        ],
        "Servicios de Oficina": [
            "Solicitud de Mobiliario",
            "Suministros de Oficina",
            "Reserva de Sala de Reuniones"
        ],
        "Bajas y Desvinculaciones": [
            "Baja de usuario (Terminación de cuenta)",
            "Retiro de activos (Recolección de equipo)",
            "Transferencia de información"
        ],
        "Administración de Servidores/Cloud": [
            "Solicitud de Espacio de almacenamiento",
            "Creación de máquina virtual (VM)",
            "Ajuste de recursos (CPU/RAM)"
        ],
        "Consulta General": [
            "Pregunta sobre política",
            "Solicitud de estado (de otro ticket/proyecto)",
            "Asesoramiento técnico"
        ],
        "Requerimiento de Proyectos": [
            "Nueva funcionalidad (Sistema existente)",
            "Implementación de software (Pequeña escala)",
            "Análisis de viabilidad"
        ],
        "Seguridad de la Información": [
            "Solicitud de Revisión de vulnerabilidad",
            "Reporte de Phishing (Para análisis)",
            "Dudas de política de seguridad"
        ]
    },
    "Incidente": {
        "Fallo de Conexión de Red": [
            "Fallo de Internet (General)",
            "Red Local (Cableado/WiFi)",
            "Conexión VPN (Problemas de acceso)"
        ],
        "Fallo de Aplicación Crítica": [
            "Sistema ERP/CRM caído",
            "Error al ingresar",
            "Funcionalidad clave (Módulo específico no funciona)"
        ],
        "Problema de Correo Electrónico": [
            "No puedo enviar/recibir",
            "Correo lleno",
            "Bandeja de entrada no carga"
        ],
        "Problemas de Hardware": [
            "Computadora no enciende",
            "Rendimiento Lento (PC/Laptop)",
            "Fallo de componentes (Disco duro, memoria)"
        ],
        "Problemas de Impresión": [
            "Impresora no imprime (Bloqueada/Fuera de línea)",
            "Calidad de impresión",
            "Scanner no funciona"
        ],
        "Fallo de Periféricos": [
            "Monitor sin imagen",
            "Teclado/Mouse no responde",
            "Auriculares/Webcam (Problemas de conexión)"
        ],
        "Incidentes de Seguridad": [
            "Detección de Virus/Malware",
            "Cuenta Bloqueada (Por intentos fallidos)",
            "Alerta de Seguridad (Recibida por el usuario)"
        ],
        "Problemas de Sistema Operativo": [
            "Pantalla azul (BSOD)",
            "No carga (Se queda en logo)",
            "Error al iniciar sesión (Local)"
        ],
        "Problemas de Teléfono Fijo/IP": [
            "No hay tono",
            "Llamadas caídas",
            "Funcionalidades (Transferencia, desvío) no funcionan"
        ],
        "Fallo de Aplicación de Productividad": [
            "Microsoft Office/Google Workspace (Error, se cierra)",
            "Software de diseño (Bloqueo o lentitud)",
            "Navegador (Crasheo o error)"
        ],
        "Incidente de Servidor/Cloud": [
            "Servidor de Archivos no disponible",
            "Servicio en la nube caído",
            "Error de conexión con el servidor"
        ],
        "Acceso y Autenticación": [
            "Bloqueo de Cuenta (En cualquier sistema)",
            "Fallo en Doble Factor (2FA)",
            "Problema con Certificado Digital"
        ],
        "Fallo en Herramientas Colaborativas": [
            "Videoconferencia (Zoom, Teams, Meet) no funciona",
            "Chat/Mensajería no disponible",
            "Compartir pantalla fallido"
        ],
        "Problemas en Puntos de Venta (POS)": [
            "Terminal de pago no funciona",
            "Caja registradora con error",
            "Impresora de tickets fallida"
        ],
        "Incidentes Recurrentes": [
            "Problema que ya se reportó (Reapertura)",
            "Problema intermitente (No constante)",
            "Problema conocido (En espera de solución permanente)"
        ]
    }
};
