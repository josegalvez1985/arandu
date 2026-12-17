export const stackToolDetails: Record<
  string,
  { es: { concept: string; use: string }; en: { concept: string; use: string } }
> = {
  React: {
    es: { concept: "Biblioteca de JavaScript para construir interfaces a partir de componentes reutilizables y estado reactivo.", use: "Se usa para crear aplicaciones web interactivas, gestionar vistas y sincronizar la interfaz con datos de APIs." },
    en: { concept: "A JavaScript library for building interfaces from reusable components and reactive state.", use: "Used to create interactive web applications, manage views and keep interfaces synchronized with API data." },
  },
  "Next.js": {
    es: { concept: "Framework React para aplicaciones web con renderizado, rutas, componentes de servidor y optimizaciones de producción.", use: "Permite desarrollar sitios y aplicaciones full stack, mejorar SEO y rendimiento, y organizar rutas y datos." },
    en: { concept: "A React framework for web applications with rendering, routing, server components and production optimizations.", use: "Used to build full-stack sites and applications, improve SEO and performance, and organize routes and data." },
  },
  "Vue.js": {
    es: { concept: "Framework progresivo de JavaScript para construir interfaces declarativas con componentes y reactividad.", use: "Se emplea para crear aplicaciones web de una sola página y interfaces mantenibles con plantillas y estado." },
    en: { concept: "A progressive JavaScript framework for declarative component-based interfaces and reactivity.", use: "Used to build single-page applications and maintainable interfaces with templates and state." },
  },
  Angular: {
    es: { concept: "Framework completo de TypeScript para aplicaciones web con arquitectura modular, rutas y formularios.", use: "Se usa en aplicaciones empresariales extensas que requieren estructura, inyección de dependencias y herramientas integradas." },
    en: { concept: "A complete TypeScript framework for modular web applications with routing and forms.", use: "Used for large enterprise applications that need structure, dependency injection and integrated tooling." },
  },
  Svelte: {
    es: { concept: "Framework compilado que convierte componentes reactivos en código eficiente durante el build.", use: "Permite crear interfaces rápidas con menos lógica de runtime y una sintaxis de componentes sencilla." },
    en: { concept: "A compiled framework that turns reactive components into efficient code at build time.", use: "Used to build fast interfaces with less runtime logic and a concise component syntax." },
  },
  "Tailwind CSS": {
    es: { concept: "Framework CSS utilitario que construye diseños mediante clases pequeñas y composables.", use: "Acelera interfaces responsive y sistemas visuales consistentes sin escribir hojas CSS específicas para cada variante." },
    en: { concept: "A utility-first CSS framework that builds layouts with small, composable classes.", use: "Used to speed up responsive interfaces and consistent visual systems without bespoke CSS for every variant." },
  },
  "Node.js": {
    es: { concept: "Entorno de ejecución de JavaScript en servidor basado en un modelo no bloqueante orientado a eventos.", use: "Se usa para APIs, servicios web, herramientas CLI y aplicaciones en tiempo real." },
    en: { concept: "A server-side JavaScript runtime based on a non-blocking, event-driven model.", use: "Used for APIs, web services, CLI tools and real-time applications." },
  },
  Express: {
    es: { concept: "Framework minimalista de Node.js para manejar rutas HTTP, middleware y respuestas de servidor.", use: "Permite crear APIs y aplicaciones web ligeras con control explícito del ciclo petición-respuesta." },
    en: { concept: "A minimal Node.js framework for HTTP routes, middleware and server responses.", use: "Used to build lightweight APIs and web applications with explicit request-response handling." },
  },
  NestJS: {
    es: { concept: "Framework backend modular de Node.js con arquitectura inspirada en Angular y soporte de TypeScript.", use: "Se usa para APIs y servicios empresariales estructurados con módulos, inyección de dependencias y validación." },
    en: { concept: "A modular Node.js backend framework with Angular-inspired architecture and TypeScript support.", use: "Used for structured APIs and enterprise services with modules, dependency injection and validation." },
  },
  Python: {
    es: { concept: "Lenguaje de programación de sintaxis clara, disponible en muchos ecosistemas y tipos de aplicación.", use: "Se emplea en backend, datos, automatización, inteligencia artificial, scripts y herramientas científicas." },
    en: { concept: "A readable programming language with ecosystems for many application types.", use: "Used for backend development, data, automation, AI, scripting and scientific tooling." },
  },
  Django: {
    es: { concept: "Framework web de Python con ORM, autenticación, administración y convenciones integradas.", use: "Permite crear aplicaciones y APIs completas con seguridad y acceso a datos de forma estructurada." },
    en: { concept: "A Python web framework with ORM, authentication, admin tools and integrated conventions.", use: "Used to build complete applications and APIs with structured security and data access." },
  },
  FastAPI: {
    es: { concept: "Framework Python asíncrono para APIs con tipos, validación automática y documentación OpenAPI.", use: "Se usa para servicios rápidos y APIs tipadas con validación de datos y generación de documentación." },
    en: { concept: "An asynchronous Python framework for typed APIs with automatic validation and OpenAPI docs.", use: "Used for fast typed services with data validation and generated API documentation." },
  },
  Java: {
    es: { concept: "Lenguaje orientado a objetos y plataforma de ejecución usados ampliamente en sistemas empresariales.", use: "Se aplica en APIs, aplicaciones corporativas, servicios distribuidos y sistemas Android." },
    en: { concept: "An object-oriented language and runtime widely used in enterprise systems.", use: "Used for APIs, corporate applications, distributed services and Android systems." },
  },
  Spring: {
    es: { concept: "Framework Java para servicios empresariales, configuración, seguridad y acceso a datos.", use: "Permite construir APIs y sistemas modulares con Spring Boot, transacciones y integración." },
    en: { concept: "A Java framework for enterprise services, configuration, security and data access.", use: "Used to build modular APIs and systems with Spring Boot, transactions and integrations." },
  },
  "C# / .NET": {
    es: { concept: "Lenguaje C# y plataforma .NET para aplicaciones web, servicios, escritorio y nube.", use: "Se usa en APIs ASP.NET, sistemas empresariales, aplicaciones móviles y herramientas Windows." },
    en: { concept: "The C# language and .NET platform for web, service, desktop and cloud applications.", use: "Used for ASP.NET APIs, enterprise systems, mobile applications and Windows tools." },
  },
  PostgreSQL: {
    es: { concept: "Base de datos relacional avanzada con consultas SQL, integridad y extensiones.", use: "Guarda datos estructurados y soporta transacciones, reportes, búsquedas y relaciones complejas." },
    en: { concept: "An advanced relational database with SQL queries, integrity constraints and extensions.", use: "Stores structured data and supports transactions, reports, search and complex relationships." },
  },
  MySQL: {
    es: { concept: "Sistema de gestión de bases de datos relacional basado en SQL.", use: "Se usa en aplicaciones web y servicios que necesitan tablas, relaciones y transacciones." },
    en: { concept: "A SQL-based relational database management system.", use: "Used in web applications and services that need tables, relationships and transactions." },
  },
  Oracle: {
    es: { concept: "Plataforma de base de datos empresarial con SQL, transacciones y herramientas de administración.", use: "Se emplea en sistemas críticos con grandes volúmenes de datos, reglas y procesos corporativos." },
    en: { concept: "An enterprise database platform with SQL, transactions and administration tooling.", use: "Used in critical systems with large data volumes and corporate rules and processes." },
  },
  "SQL Server": {
    es: { concept: "Motor de base de datos relacional de Microsoft integrado con herramientas SQL y BI.", use: "Gestiona datos corporativos, procedimientos, informes y aplicaciones empresariales Windows o multiplataforma." },
    en: { concept: "Microsoft's relational database engine integrated with SQL and BI tooling.", use: "Used for corporate data, procedures, reporting and enterprise applications." },
  },
  MongoDB: {
    es: { concept: "Base de datos NoSQL orientada a documentos JSON y modelos flexibles.", use: "Se usa cuando conviene almacenar entidades con estructuras variables y consultar datos por documentos." },
    en: { concept: "A NoSQL document database for JSON-like, flexible data models.", use: "Used when storing entities with varying structures and querying document-oriented data." },
  },
  Redis: {
    es: { concept: "Almacén en memoria clave-valor usado para caché, colas y datos temporales.", use: "Acelera sesiones, caché, contadores, bloqueos y comunicación de aplicaciones distribuidas." },
    en: { concept: "An in-memory key-value store used for caching, queues and transient data.", use: "Used to accelerate sessions, caching, counters, locks and distributed application communication." },
  },
  AWS: {
    es: { concept: "Plataforma de servicios cloud con cómputo, almacenamiento, bases de datos y redes.", use: "Permite desplegar aplicaciones, escalar recursos, almacenar datos y operar infraestructura administrada." },
    en: { concept: "A cloud platform offering compute, storage, databases and networking.", use: "Used to deploy applications, scale resources, store data and operate managed infrastructure." },
  },
  Azure: {
    es: { concept: "Plataforma cloud de Microsoft para aplicaciones, datos, identidad y DevOps.", use: "Se usa para publicar servicios, integrar identidades, administrar bases de datos y automatizar despliegues." },
    en: { concept: "Microsoft's cloud platform for applications, data, identity and DevOps.", use: "Used to publish services, integrate identity, manage databases and automate deployments." },
  },
  Docker: {
    es: { concept: "Tecnología de contenedores que empaqueta aplicaciones y sus dependencias.", use: "Estandariza entornos de desarrollo, pruebas y despliegue para que una aplicación se ejecute igual en distintos sistemas." },
    en: { concept: "Container technology that packages applications and their dependencies.", use: "Standardizes development, test and deployment environments across systems." },
  },
  Kubernetes: {
    es: { concept: "Plataforma de orquestación para desplegar, escalar y mantener contenedores.", use: "Administra cargas distribuidas, disponibilidad, configuración y escalado en clústeres." },
    en: { concept: "A container orchestration platform for deployment, scaling and operations.", use: "Manages distributed workloads, availability, configuration and scaling across clusters." },
  },
  Git: {
    es: { concept: "Sistema distribuido de control de versiones para cambios y ramas de código.", use: "Permite colaborar, revisar historia, recuperar versiones y integrar cambios." },
    en: { concept: "A distributed version control system for code changes and branches.", use: "Used to collaborate, review history, recover versions and merge changes." },
  },
  GitHub: {
    es: { concept: "Plataforma colaborativa basada en Git para repositorios, revisión y automatización.", use: "Se usa para alojar código, gestionar issues y pull requests y ejecutar workflows." },
    en: { concept: "A Git-based collaboration platform for repositories, review and automation.", use: "Used to host code, manage issues and pull requests, and run workflows." },
  },
  Figma: {
    es: { concept: "Herramienta colaborativa de diseño de interfaces, prototipos y sistemas visuales.", use: "Permite diseñar pantallas, probar flujos y entregar especificaciones a desarrollo." },
    en: { concept: "A collaborative interface design tool for mockups, prototypes and design systems.", use: "Used to design screens, test flows and hand specifications to development." },
  },
  Postman: {
    es: { concept: "Entorno para diseñar, ejecutar y documentar solicitudes a APIs.", use: "Facilita probar endpoints, organizar colecciones, validar respuestas y compartir contratos." },
    en: { concept: "An environment for designing, running and documenting API requests.", use: "Used to test endpoints, organize collections, validate responses and share contracts." },
  },
  Vitest: {
    es: { concept: "Ejecutor de pruebas unitarias y de integración orientado a proyectos Vite.", use: "Permite escribir, ejecutar y observar pruebas rápidas con integración a módulos y TypeScript." },
    en: { concept: "A unit and integration test runner optimized for Vite projects.", use: "Used to write, run and observe fast tests with module and TypeScript integration." },
  },
  Jest: {
    es: { concept: "Framework de pruebas JavaScript con ejecución, mocks y cobertura integrados.", use: "Se usa para verificar componentes, funciones y flujos con casos automatizados." },
    en: { concept: "A JavaScript testing framework with runners, mocks and coverage built in.", use: "Used to verify components, functions and flows with automated cases." },
  },
  Playwright: {
    es: { concept: "Herramienta de automatización para navegar y probar aplicaciones web reales.", use: "Permite crear pruebas end-to-end, pruebas visuales y flujos cross-browser." },
    en: { concept: "A browser automation tool for testing real web applications.", use: "Used for end-to-end tests, visual checks and cross-browser flows." },
  },
  "Visual Studio Code": {
    es: { concept: "Editor de código extensible con depuración, terminal y soporte para múltiples lenguajes.", use: "Es el entorno principal para editar, navegar, depurar y ejecutar proyectos mediante extensiones." },
    en: { concept: "An extensible code editor with debugging, terminal and multi-language support.", use: "Used to edit, navigate, debug and run projects through extensions." },
  },
  Cursor: {
    es: { concept: "Editor de código asistido por IA diseñado para comprender y modificar repositorios.", use: "Ayuda a explicar código, generar cambios, refactorizar y resolver problemas con contexto del proyecto." },
    en: { concept: "An AI-assisted code editor designed to understand and modify repositories.", use: "Used to explain code, generate changes, refactor and resolve issues with project context." },
  },
  ChatGPT: {
    es: { concept: "Asistente conversacional basado en modelos de lenguaje para texto y tareas multimodales.", use: "Se usa para redacción, análisis, programación, aprendizaje y generación de ideas." },
    en: { concept: "A conversational assistant based on language models for text and multimodal tasks.", use: "Used for writing, analysis, programming, learning and idea generation." },
  },
  Claude: {
    es: { concept: "Familia de asistentes de IA enfocada en conversación, razonamiento y trabajo con documentos.", use: "Permite analizar texto, apoyar programación y resumir o transformar información." },
    en: { concept: "A family of AI assistants focused on conversation, reasoning and document work.", use: "Used to analyze text, support programming and summarize or transform information." },
  },
  Gemini: {
    es: { concept: "Familia de modelos multimodales de Google para texto, imágenes, código y otros datos.", use: "Se usa para asistentes, análisis, generación de contenido y automatización de tareas." },
    en: { concept: "Google's multimodal model family for text, images, code and other data.", use: "Used for assistants, analysis, content generation and task automation." },
  },
  "GitHub Copilot": {
    es: { concept: "Asistente de programación integrado con editores y GitHub.", use: "Sugiere código, explica cambios, genera pruebas y ayuda a resolver tareas dentro del contexto del repositorio." },
    en: { concept: "A programming assistant integrated with editors and GitHub.", use: "Suggests code, explains changes, generates tests and helps resolve repository tasks." },
  },
  Perplexity: {
    es: { concept: "Motor de búsqueda conversacional que combina respuestas con fuentes consultadas.", use: "Se usa para investigar temas, comparar información y obtener respuestas con referencias." },
    en: { concept: "A conversational search engine that combines answers with consulted sources.", use: "Used to research topics, compare information and get answers with references." },
  },
  DeepSeek: {
    es: { concept: "Familia de modelos de IA orientada a razonamiento, código y conversación.", use: "Se usa para analizar problemas, asistir programación y redactar o transformar contenido." },
    en: { concept: "An AI model family focused on reasoning, code and conversation.", use: "Used to analyze problems, assist programming and rewrite or transform content." },
  },
  Grok: {
    es: { concept: "Asistente de IA conversacional integrado con productos y datos de X.", use: "Se usa para preguntas, análisis, generación de contenido y apoyo contextual." },
    en: { concept: "A conversational AI assistant integrated with X products and data.", use: "Used for questions, analysis, content generation and contextual assistance." },
  },
  Neon: {
    es: { concept: "Plataforma de PostgreSQL administrado diseñada para bases de datos serverless y ramas.", use: "Permite crear bases separadas por entorno o rama y escalar almacenamiento y cómputo de forma independiente." },
    en: { concept: "A managed serverless PostgreSQL platform with database branching.", use: "Used to create environment or branch databases and scale storage and compute independently." },
  },
  Cloudinary: {
    es: { concept: "Plataforma de gestión y entrega de imágenes y videos.", use: "Optimiza, transforma, almacena y sirve medios responsivos desde una CDN." },
    en: { concept: "A media management and delivery platform for images and video.", use: "Used to optimize, transform, store and deliver responsive media through a CDN." },
  },
  Render: {
    es: { concept: "Plataforma cloud para desplegar aplicaciones, servicios y bases de datos.", use: "Permite publicar web services, sitios estáticos y tareas con configuración y escalado administrados." },
    en: { concept: "A cloud platform for deploying applications, services and databases.", use: "Used to publish web services, static sites and jobs with managed configuration and scaling." },
  },
};
