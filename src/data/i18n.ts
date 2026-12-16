// Diccionario único de i18n para el portafolio.
// El HTML se sirve en español (sin JS) y el cliente aplica inglés al instante.
export type Lang = "es" | "en";

export const es = {
  // Meta / SEO
  "meta.home.title": "Juan Samayoa | QA Automation Engineer",
  "meta.home.description":
    "QA Automation Engineer en Guatemala. Automatizo pruebas, valido APIs y datos para entregas sin regresiones.",
  "meta.blog.title": "Blog | Juan Samayoa",
  "meta.blog.description":
    "Notas técnicas sobre arquitectura, automatización QA, bases de datos y decisiones que sobreviven a las mediciones.",
  "meta.toolkit.title": "SQL Validation Playground | Juan Samayoa — QA Toolkit",
  "meta.toolkit.description":
    "Ejemplos interactivos de SQL para validar datos: CTEs, subconsultas y window functions aplicadas a QA.",
  "meta.thanks.title": "¡Gracias por contactarme! — Juan Samayoa",
  "meta.thanks.description":
    "Mensaje enviado correctamente. Respondo en un plazo estimado de 24 a 72 horas.",
  "meta.notFound.title": "Página no encontrada | 404 — Juan Samayoa",
  "meta.notFound.description":
    "La página que buscas no existe o fue movida. Regresa al inicio para encontrarla.",
  "meta.ogAlt": "Vista previa del portafolio de Juan Samayoa",

  // Accesibilidad y navegación
  "a11y.skip": "Saltar al contenido principal",
  "nav.aria": "Navegación principal",
  "nav.logoAria": "Ir al inicio",
  "nav.menuOpen": "Abrir menú de navegación",
  "nav.menuClose": "Cerrar menú de navegación",
  "nav.langGroup": "Idioma del sitio",
  "nav.impacto": "impacto",
  "nav.servicios": "servicios",
  "nav.casos": "casos",
  "nav.sobre": "sobre",
  "nav.experiencia": "experiencia",
  "nav.proyectos": "proyectos",
  "nav.stack": "stack",
  "nav.certs": "certs",
  "nav.blog": "blog",
  "nav.contacto": "contacto ->",

  // Footer
  "footer.aria": "Pie de página",
  "footer.copyright": "© 2026 Juan Samayoa · Ciudad de Guatemala",
  "footer.built":
    'hecho con <span>Astro</span> · desplegado en <span>GitHub Pages</span>',

  // Hero
  "hero.available": "disponible para colaboración",
  "hero.titleMain": "QA Automation Engineer",
  "hero.titleAccent": "Software Quality Specialist",
  "hero.subtitle": "PLAYWRIGHT · JAVA · PYTHON · CIUDAD DE GUATEMALA",
  "hero.desc":
    "QA Engineer especializado en automatización, pruebas funcionales y validación de datos. Combino criterio QA con base de desarrollo para entregar cobertura real, trazable y útil.",
  "hero.langLabel": "Idiomas",
  "hero.langEs": "Español nativo",
  "hero.langEn": "Inglés profesional",
  "hero.ctaProjects": "ver proyectos ->",
  "hero.ctaContact": "contáctame",
  "hero.response": "Respondo en menos de 24 h · GMT-6",
  "hero.cardAria": "Resumen técnico",
  "hero.avatarAlt": "Foto de perfil de Juan Samayoa",
  "hero.cardRole": "QA AUTOMATION ENGINEER · GMT-6",
  "hero.metricYears": "años QA",
  "hero.metricTests": "tests automatizados",
  "hero.metricTimezone": "zona horaria",

  // Impacto
  "impact.tag": "resultados obtenidos",
  "impact.title": "Impacto medible en QA",
  "impact.desc":
    "Indicadores de eficiencia, automatización y cobertura aplicados en procesos reales de calidad de software.",
  "impact.0": "Reducción de tiempo en ejecución de pruebas",
  "impact.1": "Automatización implementada en procesos QA",
  "impact.2": "Automatización de flujo crítico con Postman",
  "impact.3": "Años de experiencia en QA",

  // Servicios
  "services.tag": "servicios profesionales",
  "services.title": "Especialidades QA para equipos de producto",
  "services.0.title": "QA Manual",
  "services.0.desc":
    "Diseño y ejecución de casos funcionales, regresión, smoke testing y reporte de defectos con evidencia clara para negocio y desarrollo.",
  "services.1.title": "QA Automation",
  "services.1.desc":
    "Automatización de flujos repetitivos y críticos con enfoque en mantenibilidad, cobertura útil y ejecución continua.",
  "services.2.title": "Testing de APIs",
  "services.2.desc":
    "Validación de endpoints, contratos, respuestas, autenticación y escenarios negativos usando Postman y criterios de integración.",
  "services.3.title": "Validación SQL",
  "services.3.desc":
    "Revisión de integridad de datos, resultados de procesos, consistencia entre sistemas y evidencias mediante consultas SQL.",

  // Casos
  "cases.tag": "casos de éxito",
  "cases.title": "Evidencia aplicada en QA",
  "cases.desc":
    "Ejemplos concretos de problemas resueltos con automatización, validación y criterio de calidad.",
  "cases.problem": "Problema",
  "cases.solution": "Solución",
  "cases.result": "Resultado",
  "cases.0.label": "Caso de éxito #1",
  "cases.0.title": "Automatización de Dashboard QA",
  "cases.0.desc":
    "Optimización de un proceso operativo de validación que dependía de ejecución manual y consumo repetitivo de tiempo.",
  "cases.0.problem": "El proceso manual consumía varias horas.",
  "cases.0.solution": "Java + Selenium.",
  "cases.0.result": "30 % menos tiempo operativo.",
  "cases.1.label": "Caso de éxito #2",
  "cases.1.title": "Pruebas de flujo backend",
  "cases.1.desc":
    "Optimización del proceso de prueba mediante la automatización de endpoints con Postman Flows.",
  "cases.1.problem": "El proceso manual requería probar una API a la vez.",
  "cases.1.solution":
    "Postman + Postman Flows. Variables globales y scripts pre y post-request.",
  "cases.1.result": "60 % menos tiempo utilizado en pruebas.",

  // Sobre mí
  "about.tag": "sobre mí",
  "about.title":
    "Criterio QA<br />con mentalidad<br />de developer",
  "about.p1":
    "Ingeniero de pruebas con experiencia en banca, servicios y automatización. Trabajo con pruebas funcionales, Playwright, Java, Postman y SQL para validar flujos críticos de negocio.",
  "about.p2":
    "Mi objetivo en cada proyecto: menos reprocesos, cobertura real donde importa y visibilidad del estado de calidad para QA, desarrollo y negocio.",
  "about.value.0": "Calidad",
  "about.value.1": "Responsabilidad",
  "about.value.2": "Comunicación",
  "about.value.3": "Mejora continua",
  "about.value.4": "Aprendizaje rápido",
  "about.availTitle": "Disponibilidad actual",
  "about.avail.0": "Remoto",
  "about.avail.1": "Híbrido (Guatemala)",
  "about.avail.2": "Freelance",
  "about.howTag": "cómo trabajo",
  "about.processTitle": "Mi proceso QA",
  "about.step.0.title": "Analizo objetivo, alcance y riesgo",
  "about.step.0.desc":
    "Priorizo pruebas donde existe más impacto funcional y técnico.",
  "about.step.1.title": "Diseño escenarios trazables",
  "about.step.1.desc": "Casos revisables por QA, desarrollo y negocio.",
  "about.step.2.title": "Ejecuto y automatizo donde conviene",
  "about.step.2.desc":
    "Combino pruebas manuales con automatización de flujos repetitivos.",
  "about.step.3.title": "Reporto con contexto",
  "about.step.3.desc":
    "Documento evidencia, severidad e impacto para decisiones oportunas.",

  // Experiencia
  "exp.tag": "experiencia",
  "exp.title": "Trayectoria profesional",
  "exp.0.date": "marzo 2026 -> actualmente",
  "exp.0.company":
    "Business Development Group, S.A. (Asignado a Banrural) · remoto · Guatemala",
  "exp.0.role": "QA Automation Engineer",
  "exp.0.desc":
    "QA principalmente manual con pruebas de humo, regresión, aceptación, validación funcional y pruebas de usuario sobre Banca Virtual e iniciativas de mejora. Elaboración de scripts y guiones de prueba, registro y seguimiento de incidentes en Azure DevOps, revisión de logs, pruebas de APIs generales, validación visual y apoyo en Sybase para comprobar datos y resultados de negocio.",
  "exp.1.date": "octubre 2024 -> marzo 2026",
  "exp.1.company":
    "Conduent Business Services de Guatemala · remoto · Estados Unidos",
  "exp.1.role": "IT Testing Engineer",
  "exp.1.desc":
    "Elaboración de guiones de prueba y ejecución de QA manual para clientes farmacéuticos y dashboards de Power BI. Validación de datos con SQL en Oracle, construcción de CTEs, subconsultas y consultas avanzadas para contrastar resultados, revisión de incidentes en Azure DevOps y apoyo con scripts en Python para automatizar consultas de base de datos. Mejoras en tiempos de entrega de QA de entre 15 % y 20 %.",
  "exp.2.date": "julio 2022 -> octubre 2024",
  "exp.2.company":
    "Banco Industrial, S.A. · Zona 4, Ciudad de Guatemala",
  "exp.2.role": "Analista QA Especializado",
  "exp.2.desc":
    "QA manual para el proyecto de Agentes Bancarios, con elaboración de scripts de prueba como base para automatización posterior. Ejecución de pruebas funcionales y de humo, primera automatización backend con Postman Flows y flujo E2E inicial del producto. Reducción de tiempos de QA de hasta 35 %.",
  "exp.3.date": "mayo 2022 -> julio 2022",
  "exp.3.company":
    "Alorica Comunicaciones Limitada · remoto · Estados Unidos",
  "exp.3.role": "Asociado de soporte de Operaciones (T-Mobile)",
  "exp.3.desc":
    "Soporte al frontline de operaciones con resolución de bloqueos de teléfonos, escalaciones de agentes, accesos, métricas de rendimiento y apoyo general al negocio. Trabajo con herramientas internas, knowledge base, Citrix, Power BI, Excel y Slack.",
  "exp.4.date": "abril 2021 -> mayo 2022",
  "exp.4.company":
    "Alorica Comunicaciones Limitada · remoto · Estados Unidos",
  "exp.4.role": "Representante de servicio al cliente (T-Mobile)",
  "exp.4.desc":
    "Atención al cliente para resolución de cuentas, pagos, políticas de uso, ventas de productos y servicios, y gestión de casos con enfoque en satisfacción y resolución en la primera llamada. Uso de C2, sistemas internos, Citrix y Slack para seguimiento operativo.",

  // Proyectos
  "projects.tag": "proyectos",
  "projects.title": "Proyectos",
  "projects.github": "ver GitHub ->",
  "projects.badgeFeatured": "destacado",
  "projects.badgeGithub": "github",
  "projects.badgeProfessional": "profesional",
  "projects.viewCode": "ver código ->",
  "projects.private": "código privado",
  "projects.demo": "ver demo ->",
  "projects.alt": "Vista previa de {title}",
  "projects.0.title": "Plataforma de bodas (Frontend)",
  "projects.0.desc":
    "Plataforma con frontend, backend y base de datos para visualizar el evento, confirmar asistencia, enviar mensajes y consultar el mapa del lugar.",
  "projects.1.title": "Sistema de Recursos Humanos (Desktop)",
  "projects.1.desc":
    "Aplicación de escritorio para gestionar empleados, vacaciones, solicitudes, permisos especiales, licencias de ley y reportes con control de perfiles.",
  "projects.2.title": "Plataforma de bodas (Backend)",
  "projects.2.desc":
    "Aplicación backend desarrollada en Next.js con PostgreSQL, autenticación y autorización de usuarios, y un sistema de roles para gestionar permisos.",
  "projects.3.title": "Frontend de Gestión de Agentes",
  "projects.3.desc":
    "Interfaz desarrollada en Angular para la gestión interna de agentes bancarios, venta de productos, emisión de tarjetas de débito, visualización de comisiones y módulo administrativo.",
  "projects.4.title": "Proyecto musical con Java",
  "projects.4.desc":
    "Proyecto musical que utiliza autómatas finitos, expresiones regulares y gramáticas para generar melodías y ritmos de forma programática.",
  "projects.5.title": "Lumen",
  "projects.5.desc":
    "Reproductor web minimalista 100 % cliente para listas M3U/M3U8, streams HLS con guía EPG y archivos locales. Incluye soporte PiP, subtítulos SRT/VTT, búsqueda difusa, temas claro/oscuro, PWA offline y respaldo JSON.",
  "projects.6.title": "MoneyTrack",
  "projects.6.desc":
    "Aplicación web offline-first para control de finanzas personales con CRUD de movimientos, presupuestos mensuales con alertas, metas de ahorro, estadísticas interactivas con Chart.js, movimientos recurrentes e importación/exportación CSV y JSON.",

  // Skills
  "skills.tag": "mi stack profesional",
  "skills.title": "Cómo construyo calidad",
  "skills.desc":
    "Herramientas y entornos que uso para QA manual, validación de datos, revisión de APIs, seguimiento de incidentes y soporte operativo.",
  "skills.0.title": "QA Manual",
  "skills.1.title": "Datos",
  "skills.2.title": "APIs e Integraciones",
  "skills.3.title": "Soporte y Plataformas",

  // Toolkit
  "toolkit.tag": "recursos",
  "toolkit.title": "Toolkit para QA y automatización",
  "toolkit.0.title": "QA Test Plan Template",
  "toolkit.0.desc":
    "Plantilla profesional para documentar estrategia de pruebas, alcance, criterios de aceptación y trazabilidad. Útil para proyectos regulados y entregas de negocio.",
  "toolkit.0.format": "Google Sheets",
  "toolkit.0.cta": "descargar →",
  "toolkit.0.aria": "Descargar QA Test Plan Template",
  "toolkit.1.title": "Playwright Quick Start",
  "toolkit.1.desc":
    "Guía base para estructurar una suite con Playwright y Java, page objects y ejecución continua con CI/CD.",
  "toolkit.1.format": "Repositorio",
  "toolkit.1.cta": "ver repositorio →",
  "toolkit.1.aria": "Ver repositorio Playwright Quick Start",
  "toolkit.2.title": "SQL Validation Playground",
  "toolkit.2.desc":
    "Playground interactivo con ejemplos de CTEs, subconsultas, window functions y validación de datos. Código listo para copiar o descargar.",
  "toolkit.2.format": "SQL · Interactivo",
  "toolkit.2.cta": "explorar →",
  "toolkit.2.aria": "Explorar SQL Validation Playground",
  "toolkit.3.title": "Test Strategy Framework",
  "toolkit.3.desc":
    "Marco para definir qué, cómo y cuándo probar, con matriz de riesgos y cobertura útil para smoke y regresión.",
  "toolkit.3.format": "Excel + Docs",
  "toolkit.3.cta": "descargar →",
  "toolkit.3.aria": "Descargar Test Strategy Framework",

  // FAQ
  "faq.tag": "preguntas frecuentes",
  "faq.title": "FAQ",
  "faq.intro":
    "Respuestas directas a lo que reclutadores, managers y clientes preguntan con más frecuencia.",
  "faq.q.0": "¿Cuándo automatizar y cuándo probar manualmente?",
  "faq.a.0":
    "Automatizo flujos repetitivos, smoke tests, regresión, validación de datos críticos y escenarios frecuentes. Las pruebas manuales son mejores para casos nuevos, exploración, UX y cambios de negocio.",
  "faq.q.1": "¿Trabajas con proyectos regulados?",
  "faq.a.1":
    "Sí. Tengo experiencia en proyectos farmacéuticos y bancarios, donde la trazabilidad, la documentación y la precisión en la validación son obligatorias.",
  "faq.q.2": "¿Cuál es tu disponibilidad y zona horaria?",
  "faq.a.2":
    "Trabajo remoto, híbrido o freelance. Mi zona horaria es GMT-6 y puedo coordinar con equipos de Estados Unidos sin problema.",
  "faq.q.3": "¿Qué diferencia hay entre tu enfoque QA y otros?",
  "faq.a.3":
    "Tengo formación en desarrollo, así que entiendo mejor el código, la trazabilidad y la comunicación con el equipo técnico. No solo reporto bugs: busco la causa y la forma de evitar que se repitan.",
  "faq.q.4": "¿Cuál es tu stack actual y por qué?",
  "faq.a.4":
    "Principalmente QA manual, SQL para validación de datos, Azure DevOps para seguimiento de incidentes, Postman y SOAP UI para APIs, y herramientas operativas como Sybase, Power BI, Citrix y Slack.",
  "faq.q.5": "¿Cómo reportas defectos y progreso?",
  "faq.a.5":
    "Cada defecto lleva pasos claros, resultado esperado frente a actual, evidencia y severidad. El progreso lo mantengo visible con estatus de ejecución y bloqueos para que el equipo tenga contexto real.",
  "faq.q.6": "¿Qué tipo de contrato prefieres?",
  "faq.a.6":
    "Flexible: tiempo completo remoto, contrato por proyecto o freelance. Lo importante es que haya claridad de alcance, prioridades y expectativas desde el inicio.",

  // Certificaciones
  "certs.tag": "certificaciones",
  "certs.title": "Formación continua",
  "certs.total":
    "{n} certificaciones en total, con las más relevantes visibles primero.",
  "certs.verify": "verificar ->",
  "certs.noLink": "sin link público",
  "certs.alt": "Certificación {title}",
  "certs.viewAria": "Ver certificación: {title}",
  "certs.moreSummary": "ver más certificaciones",
  "certs.additional": "{n} adicionales",
  "certs.featured.0.title": "Desarrollador Back-end",
  "certs.featured.1.title": "Scrum Foundations Professional Certificate",
  "certs.featured.2.title": "Entrenamiento Desarrollo Seguro",
  "certs.featured.3.title":
    "Google Cloud Big Data and Machine Learning Fundamentals",
  "certs.featured.4.title": "Introduction to Software Development de Amazon",
  "certs.featured.5.title": "Programming with Java de Amazon",
  "certs.featured.6.title": "Desarrollador Front-end",
  "certs.featured.7.title": "Diplomado en Fundamentos de Full Stack",
  "certs.featured.8.title":
    "International Software Testing Qualifications Board (ISTQB) Foundation Level",
  "certs.additional.0.title": "Inglés Nivel 12 (requisito técnico)",
  "certs.additional.1.title": "Introducción a la Programación",
  "certs.additional.2.title": "Programador orientado a objetos",
  "certs.additional.3.title": "Programador en C#",
  "certs.additional.4.title": "Administrador de Servidores",
  "certs.additional.5.title": "Cómputo básico",
  "certs.additional.6.title": "Control de versiones (Git)",
  "certs.additional.7.title": "Desarrollador de interfaces gráficas",
  "certs.additional.8.title": "Desarrollador de sitios web responsivos",
  "certs.additional.9.title": "Diseñador de experiencia de usuario (UX)",
  "certs.additional.10.title": "Postprocesadores de estilos",
  "certs.additional.11.title": "Preprocesadores de estilos",
  "certs.additional.12.title": "Desarrollo de Software Asistido por IA",
  "certs.modal.close": "Cerrar modal",
  "certs.modal.verify": "Verificar certificación →",
  "certs.modal.noLink": "Sin enlace de verificación público",

  // Contacto
  "contact.title": "Trabajemos<br /><span>juntos.</span>",
  "contact.desc":
    "Abierto a roles QA manual y automation, consultoría o proyectos freelance. Respondo en menos de 24 horas.",
  "contact.status": "Respuesta usual: &lt;24 h · GMT-6",
  "contact.cv": "descargar CV ->",
  "contact.form.name": "nombre",
  "contact.form.namePlaceholder": "Tu nombre",
  "contact.form.email": "email",
  "contact.form.emailPlaceholder": "tu@email.com",
  "contact.form.subject": "asunto",
  "contact.form.subjectPlaceholder": "¿Sobre qué quieres hablar?",
  "contact.form.message": "mensaje",
  "contact.form.messagePlaceholder": "Cuéntame más sobre tu proyecto...",
  "contact.form.submit": "enviar mensaje ->",

  // Blog
  "blog.breadcrumbHome": "Inicio",
  "blog.kicker": "Notas técnicas",
  "blog.title": "Blog",
  "blog.description":
    "Notas técnicas sobre arquitectura, automatización QA, bases de datos y decisiones que sobreviven a las mediciones.",
  "blog.counter": "{n} artículos",
  "blog.articlesAria": "Artículos",
  "blog.readTime": "{n} min de lectura",
  "blog.breadcrumbAria": "Ruta de navegación",
  "article.updated": "Actualizado:",
  "article.original": "Publicado originalmente:",
  "article.published": "Publicado:",
  "article.reading": "Lectura:",
  "article.readingTime": "{n} min de lectura",
  "article.tags": "Tags:",
  "article.toc": "Tabla de contenidos",
  "article.copyLink": "copiar enlace del artículo",
  "article.backToBlog": "← volver al blog",
  "article.related": "Artículos relacionados ({n})",
  "article.noRelated": "Sin artículos relacionados",
  "article.copyCode": "Copiar código",
  "article.copied": "✓ Copiado",
  "article.copyFailed": "No se pudo copiar",
  "article.codeCopiedAria": "Código copiado",
  "article.relatedAria": "Artículos relacionados",

  // Toolkit SQL
  "sql.back": "← volver al toolkit",
  "sql.tag": "toolkit qa",
  "sql.title": "SQL Validation Playground",
  "sql.subtitle":
    "Colección de consultas SQL para validación de datos, CTEs, subconsultas y window functions. Ideales para QA y testing de datos.",
  "sql.downloadAll": "descargar todo como .sql →",
  "sql.stats": "5 ejemplos · SQL Server / T-SQL",
  "sql.copy": "copiar →",
  "sql.copied": "✓ copiado",
  "sql.showResult": "ver resultado de ejemplo →",
  "sql.resultLabel": "resultado",
  "sql.cta":
    "Estas consultas son ejemplos prácticos para validación de datos en QA. Adáptalas a tu esquema de base de datos y necesidades de negocio.",
  "sql.downloadCollection": "descargar colección completa →",
  "sql.example.0.title": "CTE — Common Table Expression",
  "sql.example.0.desc":
    "Las CTEs permiten crear consultas temporales con nombre dentro de una sentencia SQL. Ideales para validar datos paso a paso en QA.",
  "sql.example.1.title": "Subconsulta — Validación de integridad",
  "sql.example.1.desc":
    "Las subconsultas permiten validar consistencia entre tablas. Este ejemplo encuentra registros huérfanos o no referenciados.",
  "sql.example.2.title": "Window Function — Ranking de calidad",
  "sql.example.2.desc":
    "Las funciones de ventana permiten rankear, acumular y comparar datos sin perder el detalle fila por fila. Excelentes para detectar anomalías.",
  "sql.example.3.title": "Inline Query — Validación rápida de datos",
  "sql.example.3.desc":
    "Consultas inline para validaciones rápidas en consola SQL o scripts ad-hoc. Ideales para verificar datos en ambientes de QA.",
  "sql.example.4.title": "Validación de Integridad Referencial",
  "sql.example.4.desc":
    "Consulta que verifica la integridad referencial entre tablas. Detecta registros en una tabla hija sin correspondencia en la tabla padre.",

  // 404 y gracias
  "nf.title": "Página no encontrada",
  "nf.desc":
    "La página que buscas no existe, fue movida o el enlace está incorrecto. Revisa la URL o vuelve al inicio.",
  "nf.terminalComment": "# Prueba con la página principal:",
  "nf.terminalResponse": "> La ruta solicitada no existe en este servidor.",
  "nf.home": "← volver al inicio",
  "nf.homeAria": "Volver al inicio",
  "thanks.title": "¡Mensaje recibido!",
  "thanks.body":
    "Gracias por ponerte en contacto. Tu mensaje se envió correctamente y responderé en un plazo estimado de <strong>24 a 72 horas</strong>.",
  "thanks.back": "← Volver al inicio",
} as const;

export type I18nKey = keyof typeof es;

export const en: Record<I18nKey, string> = {
  "meta.home.title": "Juan Samayoa | QA Automation Engineer",
  "meta.home.description":
    "QA Automation Engineer in Guatemala. I automate tests and validate APIs and data for zero-regression releases.",
  "meta.blog.title": "Blog | Juan Samayoa",
  "meta.blog.description":
    "Technical notes on architecture, QA automation, databases and decisions that survive real-world measurement.",
  "meta.toolkit.title": "SQL Validation Playground | Juan Samayoa — QA Toolkit",
  "meta.toolkit.description":
    "Interactive SQL examples for data validation: CTEs, subqueries and window functions for QA work.",
  "meta.thanks.title": "Thank you for contacting me! — Juan Samayoa",
  "meta.thanks.description":
    "Message sent successfully. I reply within an estimated 24 to 72 hours.",
  "meta.notFound.title": "Page not found | 404 — Juan Samayoa",
  "meta.notFound.description":
    "The page you are looking for does not exist or was moved. Go back home to find it.",
  "meta.ogAlt": "Preview of Juan Samayoa Portfolio",

  "a11y.skip": "Skip to main content",
  "nav.aria": "Main navigation",
  "nav.logoAria": "Go to home",
  "nav.menuOpen": "Open navigation menu",
  "nav.menuClose": "Close navigation menu",
  "nav.langGroup": "Site language",
  "nav.impacto": "impact",
  "nav.servicios": "services",
  "nav.casos": "cases",
  "nav.sobre": "about",
  "nav.experiencia": "experience",
  "nav.proyectos": "projects",
  "nav.stack": "stack",
  "nav.certs": "certs",
  "nav.blog": "blog",
  "nav.contacto": "contact ->",

  "footer.aria": "Footer",
  "footer.copyright": "© 2026 Juan Samayoa · Guatemala City",
  "footer.built":
    'built with <span>Astro</span> · deployed on <span>GitHub Pages</span>',

  "hero.available": "available for collaboration",
  "hero.titleMain": "QA Automation Engineer",
  "hero.titleAccent": "Software Quality Specialist",
  "hero.subtitle": "PLAYWRIGHT · JAVA · PYTHON · GUATEMALA CITY",
  "hero.desc":
    "QA Engineer specialized in automation, functional testing and data validation. I combine QA judgment with a development background to deliver reliable, traceable and useful test coverage.",
  "hero.langLabel": "Languages",
  "hero.langEs": "Native Spanish",
  "hero.langEn": "Professional English",
  "hero.ctaProjects": "view projects ->",
  "hero.ctaContact": "contact me",
  "hero.response": "I reply within 24 hours · GMT-6",
  "hero.cardAria": "Technical summary",
  "hero.avatarAlt": "Photo of Juan Samayoa",
  "hero.cardRole": "QA AUTOMATION ENGINEER · GMT-6",
  "hero.metricYears": "years in QA",
  "hero.metricTests": "automated tests",
  "hero.metricTimezone": "timezone",

  "impact.tag": "measurable results",
  "impact.title": "Measurable QA impact",
  "impact.desc":
    "Efficiency, automation and coverage indicators applied to real software quality processes.",
  "impact.0": "Reduction in test execution time",
  "impact.1": "Automation implemented in QA processes",
  "impact.2": "Critical flow automation with Postman",
  "impact.3": "Years of QA experience",

  "services.tag": "professional services",
  "services.title": "QA specialties for product teams",
  "services.0.title": "Manual QA",
  "services.0.desc":
    "Design and execution of functional, regression and smoke test cases, plus clear defect reports for business and development teams.",
  "services.1.title": "QA Automation",
  "services.1.desc":
    "Automation of repetitive and critical flows with a focus on maintainability, useful coverage and continuous execution.",
  "services.2.title": "API Testing",
  "services.2.desc":
    "Validation of endpoints, contracts, responses, authentication and negative scenarios using Postman and integration criteria.",
  "services.3.title": "SQL Validation",
  "services.3.desc":
    "Review of data integrity, process outcomes and cross-system consistency with evidence gathered through SQL queries.",

  "cases.tag": "success stories",
  "cases.title": "Applied QA evidence",
  "cases.desc":
    "Concrete examples of problems solved with automation, validation and quality judgment.",
  "cases.problem": "Problem",
  "cases.solution": "Solution",
  "cases.result": "Outcome",
  "cases.0.label": "Success story #1",
  "cases.0.title": "QA Dashboard Automation",
  "cases.0.desc":
    "Optimization of a manual validation process that consumed several hours of repetitive work.",
  "cases.0.problem": "The manual process took several hours.",
  "cases.0.solution": "Java + Selenium.",
  "cases.0.result": "30% less operational time.",
  "cases.1.label": "Success story #2",
  "cases.1.title": "Backend flow testing",
  "cases.1.desc":
    "Testing process optimization through endpoint automation with Postman Flows.",
  "cases.1.problem": "The manual process required testing one API at a time.",
  "cases.1.solution":
    "Postman + Postman Flows. Global variables and pre/post-request scripts.",
  "cases.1.result": "60% less time spent on testing.",

  "about.tag": "about me",
  "about.title": "QA judgment<br />with a developer's<br />mindset",
  "about.p1":
    "Test engineer with experience in banking, services and automation. I work with functional testing, Playwright, Java, Postman and SQL to validate critical business flows.",
  "about.p2":
    "My goal on every project: fewer reworks, real coverage where it matters and clear quality visibility for QA, development and business teams.",
  "about.value.0": "Quality",
  "about.value.1": "Ownership",
  "about.value.2": "Communication",
  "about.value.3": "Continuous improvement",
  "about.value.4": "Fast learner",
  "about.availTitle": "Current availability",
  "about.avail.0": "Remote",
  "about.avail.1": "Hybrid (Guatemala)",
  "about.avail.2": "Freelance",
  "about.howTag": "how I work",
  "about.processTitle": "My QA process",
  "about.step.0.title": "I analyze goal, scope and risk",
  "about.step.0.desc":
    "I prioritize testing where functional and technical impact is highest.",
  "about.step.1.title": "I design traceable scenarios",
  "about.step.1.desc": "Cases that QA, development and business can review.",
  "about.step.2.title": "I execute and automate where it pays off",
  "about.step.2.desc":
    "I combine manual testing with automation of repetitive flows.",
  "about.step.3.title": "I report with context",
  "about.step.3.desc":
    "I document evidence, severity and impact for timely decisions.",

  "exp.tag": "experience",
  "exp.title": "Professional experience",
  "exp.0.date": "March 2026 -> present",
  "exp.0.company":
    "Business Development Group, S.A. (Assigned to Banrural) · remote · Guatemala",
  "exp.0.role": "QA Automation Engineer",
  "exp.0.desc":
    "Mostly manual QA with smoke, regression, acceptance, functional and user testing on Virtual Banking and improvement initiatives. Created test scripts and cases, logged and tracked incidents in Azure DevOps, reviewed logs, tested general APIs, performed visual validation and used Sybase to verify data and business outcomes.",
  "exp.1.date": "October 2024 -> March 2026",
  "exp.1.company":
    "Conduent Business Services de Guatemala · remote · United States",
  "exp.1.role": "IT Testing Engineer",
  "exp.1.desc":
    "Created test cases and executed manual QA for pharmaceutical clients and Power BI dashboards. Validated data with Oracle SQL, built CTEs, subqueries and advanced queries to compare results, reviewed incidents in Azure DevOps and supported Python scripts to automate database queries. Improved QA delivery times by 15% to 20%.",
  "exp.2.date": "July 2022 -> October 2024",
  "exp.2.company": "Banco Industrial, S.A. · Zone 4, Guatemala City",
  "exp.2.role": "Specialized QA Analyst",
  "exp.2.desc":
    "Manual QA for the Banking Agents project, creating test scripts as a basis for later automation. Executed functional and smoke tests, delivered the first backend automation with Postman Flows and the initial E2E flow of the product. Reduced QA times by up to 35%.",
  "exp.3.date": "May 2022 -> July 2022",
  "exp.3.company":
    "Alorica Comunicaciones Limitada · remote · United States",
  "exp.3.role": "Operations Support Associate (T-Mobile)",
  "exp.3.desc":
    "Supported the operations frontline with phone unblocking, agent escalations, access requests, performance metrics and general business support. Worked with internal tools, knowledge base, Citrix, Power BI, Excel and Slack.",
  "exp.4.date": "April 2021 -> May 2022",
  "exp.4.company":
    "Alorica Comunicaciones Limitada · remote · United States",
  "exp.4.role": "Customer Service Representative (T-Mobile)",
  "exp.4.desc":
    "Customer support for account resolution, payments, usage policies, product and service sales, and case management with a focus on satisfaction and first-call resolution. Used C2, internal systems, Citrix and Slack for operational follow-up.",

  "projects.tag": "projects",
  "projects.title": "Projects",
  "projects.github": "view GitHub ->",
  "projects.badgeFeatured": "featured",
  "projects.badgeGithub": "github",
  "projects.badgeProfessional": "professional",
  "projects.viewCode": "view code ->",
  "projects.private": "private code",
  "projects.demo": "view demo ->",
  "projects.alt": "Preview of {title}",
  "projects.0.title": "Wedding Platform (Frontend)",
  "projects.0.desc":
    "Platform with frontend, backend and database to view the event, confirm attendance, send messages and check the venue map.",
  "projects.1.title": "Human Resources System (Desktop)",
  "projects.1.desc":
    "Desktop application to manage employees, vacation requests, special permits, legal leave and reports with role-based profiles.",
  "projects.2.title": "Wedding Platform (Backend)",
  "projects.2.desc":
    "Backend application built with Next.js and PostgreSQL, with authentication, authorization and a role system for permission management.",
  "projects.3.title": "Agent Management Frontend",
  "projects.3.desc":
    "Angular interface for internal management of banking agents, product sales, debit card issuance, commission tracking and an admin module.",
  "projects.4.title": "Music Project with Java",
  "projects.4.desc":
    "Music project that uses finite automata, regular expressions and grammars to generate melodies and rhythms programmatically.",
  "projects.5.title": "Lumen",
  "projects.5.desc":
    "100% client-side minimalist web player for M3U/M3U8 playlists, HLS streams with EPG guide, and local videos. Features PiP, SRT/VTT subtitles, fuzzy search, light/dark themes, offline PWA support, and JSON backups.",
  "projects.6.title": "MoneyTrack",
  "projects.6.desc":
    "Offline-first personal finance web app featuring transaction CRUD, monthly budgets with alerts, savings goals, interactive Chart.js analytics, recurring entries, and CSV/JSON import and export.",

  "skills.tag": "my professional stack",
  "skills.title": "How I build quality",
  "skills.desc":
    "Tools and environments I use for manual QA, data validation, API reviews, incident tracking and operational support.",
  "skills.0.title": "Manual QA",
  "skills.1.title": "Data",
  "skills.2.title": "APIs & Integrations",
  "skills.3.title": "Support & Platforms",

  "toolkit.tag": "resources",
  "toolkit.title": "QA & automation toolkit",
  "toolkit.0.title": "QA Test Plan Template",
  "toolkit.0.desc":
    "Professional template to document test strategy, scope, acceptance criteria and traceability. Useful for regulated projects and business deliveries.",
  "toolkit.0.format": "Google Sheets",
  "toolkit.0.cta": "download →",
  "toolkit.0.aria": "Download QA Test Plan Template",
  "toolkit.1.title": "Playwright Quick Start",
  "toolkit.1.desc":
    "Starter guide to structure a suite with Playwright and Java, page objects and continuous execution with CI/CD.",
  "toolkit.1.format": "Repository",
  "toolkit.1.cta": "view repository →",
  "toolkit.1.aria": "View Playwright Quick Start repository",
  "toolkit.2.title": "SQL Validation Playground",
  "toolkit.2.desc":
    "Interactive playground with CTEs, subqueries, window functions and data validation examples. Code ready to copy or download.",
  "toolkit.2.format": "SQL · Interactive",
  "toolkit.2.cta": "explore →",
  "toolkit.2.aria": "Explore SQL Validation Playground",
  "toolkit.3.title": "Test Strategy Framework",
  "toolkit.3.desc":
    "Framework to define what, how and when to test, with a risk matrix and useful coverage for smoke and regression testing.",
  "toolkit.3.format": "Excel + Docs",
  "toolkit.3.cta": "download →",
  "toolkit.3.aria": "Download Test Strategy Framework",

  "faq.tag": "frequently asked questions",
  "faq.title": "FAQ",
  "faq.intro":
    "Direct answers to the questions recruiters, managers and clients ask most often.",
  "faq.q.0": "When should I automate and when should I test manually?",
  "faq.a.0":
    "I automate repetitive flows, smoke tests, regression, critical data validation and frequent scenarios. Manual testing is better for new cases, exploration, UX and business changes.",
  "faq.q.1": "Do you work on regulated projects?",
  "faq.a.1":
    "Yes. I have experience in pharmaceutical and banking projects, where traceability, documentation and validation accuracy are mandatory.",
  "faq.q.2": "What is your availability and time zone?",
  "faq.a.2":
    "I work remotely, hybrid or freelance. My time zone is GMT-6 and I can coordinate with teams in the United States without issues.",
  "faq.q.3": "What makes your QA approach different?",
  "faq.a.3":
    "I have a development background, so I better understand code, traceability and communication with technical teams. I don't just report bugs: I look for the root cause and how to prevent them from recurring.",
  "faq.q.4": "What is your current stack and why?",
  "faq.a.4":
    "Mainly manual QA, SQL for data validation, Azure DevOps for incident tracking, Postman and SOAP UI for APIs, and operational tools such as Sybase, Power BI, Citrix and Slack.",
  "faq.q.5": "How do you report defects and progress?",
  "faq.a.5":
    "Each defect includes clear steps, expected vs. actual results, evidence and severity. I keep progress visible with execution status and blockers so the team has real context.",
  "faq.q.6": "What type of contract do you prefer?",
  "faq.a.6":
    "Flexible: full-time remote, project-based contract or freelance. What matters is clear scope, priorities and expectations from the start.",

  "certs.tag": "certifications",
  "certs.title": "Continuous learning",
  "certs.total":
    "{n} certifications in total, with the most relevant ones shown first.",
  "certs.verify": "verify ->",
  "certs.noLink": "no public link",
  "certs.alt": "Certification {title}",
  "certs.viewAria": "View certification: {title}",
  "certs.moreSummary": "view more certifications",
  "certs.additional": "{n} additional",
  "certs.featured.0.title": "Back-end Developer",
  "certs.featured.1.title": "Scrum Foundations Professional Certificate",
  "certs.featured.2.title": "Secure Development Training",
  "certs.featured.3.title":
    "Google Cloud Big Data and Machine Learning Fundamentals",
  "certs.featured.4.title": "Introduction to Software Development by Amazon",
  "certs.featured.5.title": "Programming with Java by Amazon",
  "certs.featured.6.title": "Front-end Developer",
  "certs.featured.7.title": "Full Stack Fundamentals Diploma",
  "certs.featured.8.title":
    "International Software Testing Qualifications Board (ISTQB) Foundation Level",
  "certs.additional.0.title": "English Level 12 (technical requirement)",
  "certs.additional.1.title": "Introduction to Programming",
  "certs.additional.2.title": "Object-Oriented Programmer",
  "certs.additional.3.title": "C# Programmer",
  "certs.additional.4.title": "Server Administrator",
  "certs.additional.5.title": "Basic Computing",
  "certs.additional.6.title": "Version control (Git)",
  "certs.additional.7.title": "Graphic Interface Developer",
  "certs.additional.8.title": "Responsive Website Developer",
  "certs.additional.9.title": "User Experience (UX) Designer",
  "certs.additional.10.title": "Style Postprocessors",
  "certs.additional.11.title": "Style Preprocessors",
  "certs.additional.12.title": "AI-Assisted Software Development",
  "certs.modal.close": "Close modal",
  "certs.modal.verify": "Verify certification →",
  "certs.modal.noLink": "No public verification link",

  "contact.title": "Let's work<br /><span>together.</span>",
  "contact.desc":
    "Open to manual QA and automation roles, consulting or freelance projects. I reply within 24 hours.",
  "contact.status": "Typical response: &lt;24 h · GMT-6",
  "contact.cv": "download CV ->",
  "contact.form.name": "name",
  "contact.form.namePlaceholder": "Your name",
  "contact.form.email": "email",
  "contact.form.emailPlaceholder": "you@email.com",
  "contact.form.subject": "subject",
  "contact.form.subjectPlaceholder": "What would you like to talk about?",
  "contact.form.message": "message",
  "contact.form.messagePlaceholder": "Tell me more about your project...",
  "contact.form.submit": "send message ->",

  "blog.breadcrumbHome": "Home",
  "blog.kicker": "Technical notes",
  "blog.title": "Blog",
  "blog.description":
    "Technical notes on architecture, QA automation, databases and decisions that survive real-world measurement.",
  "blog.counter": "{n} articles",
  "blog.articlesAria": "Articles",
  "blog.readTime": "{n} min read",
  "blog.breadcrumbAria": "Breadcrumb",
  "article.updated": "Updated:",
  "article.original": "Originally published:",
  "article.published": "Published:",
  "article.reading": "Reading time:",
  "article.readingTime": "{n} min read",
  "article.tags": "Tags:",
  "article.toc": "Table of contents",
  "article.copyLink": "copy article link",
  "article.backToBlog": "← back to blog",
  "article.related": "Related posts ({n})",
  "article.noRelated": "No related posts yet",
  "article.copyCode": "Copy code",
  "article.copied": "✓ Copied",
  "article.copyFailed": "Copy failed",
  "article.codeCopiedAria": "Code copied",
  "article.relatedAria": "Related posts",

  "sql.back": "← back to toolkit",
  "sql.tag": "qa toolkit",
  "sql.title": "SQL Validation Playground",
  "sql.subtitle":
    "Collection of SQL queries for data validation, CTEs, subqueries and window functions. Ideal for QA and data testing.",
  "sql.downloadAll": "download all as .sql →",
  "sql.stats": "5 examples · SQL Server / T-SQL",
  "sql.copy": "copy →",
  "sql.copied": "✓ copied",
  "sql.showResult": "view sample result →",
  "sql.resultLabel": "result",
  "sql.cta":
    "These queries are practical examples for data validation in QA. Adapt them to your database schema and business needs.",
  "sql.downloadCollection": "download full collection →",
  "sql.example.0.title": "CTE — Common Table Expression",
  "sql.example.0.desc":
    "CTEs create named temporary queries inside a SQL statement. Ideal for validating data step by step in QA.",
  "sql.example.1.title": "Subquery — Integrity validation",
  "sql.example.1.desc":
    "Subqueries validate consistency across tables. This example finds orphaned or unreferenced records.",
  "sql.example.2.title": "Window Function — Quality ranking",
  "sql.example.2.desc":
    "Window functions rank, accumulate and compare data without losing row-level detail. Great for spotting anomalies.",
  "sql.example.3.title": "Inline Query — Quick data validation",
  "sql.example.3.desc":
    "Inline queries for quick validation in a SQL console or ad-hoc scripts. Ideal for checking data in QA environments.",
  "sql.example.4.title": "Referential Integrity Validation",
  "sql.example.4.desc":
    "Query that checks referential integrity across tables. Detects child-table records without a matching parent record.",

  "nf.title": "Page not found",
  "nf.desc":
    "The page you are looking for does not exist, was moved or the link is incorrect. Check the URL or go back home.",
  "nf.terminalComment": "# Try the home page:",
  "nf.terminalResponse": "> The requested path does not exist on this server.",
  "nf.home": "← back to home",
  "nf.homeAria": "Go back home",
  "thanks.title": "Message received!",
  "thanks.body":
    "Thank you for reaching out. Your message was sent successfully and I will reply within an estimated <strong>24 to 72 hours</strong>.",
  "thanks.back": "← Back to home",
};

export const dictionaries: Record<Lang, Record<I18nKey, string>> = { es, en };

export function t(key: I18nKey, lang: Lang = "es"): string {
  return dictionaries[lang][key];
}
