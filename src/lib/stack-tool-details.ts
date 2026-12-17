export const stackToolDetails: Record<
  string,
  { es: { concept: string; use: string }; en: { concept: string; use: string } }
> = {
  HTML5: {
    es: {
      concept:
        "Lenguaje estándar con el que se arma la estructura de una página web: títulos, textos, imágenes, formularios y secciones.",
      use: "Es la base de todo sitio o aplicación web. Una estructura bien armada ayuda a que la página sea accesible y a que los buscadores la entiendan.",
    },
    en: {
      concept:
        "The standard language used to build the structure of a web page: headings, text, images, forms and sections.",
      use: "It is the foundation of every website and web application. A well-built structure helps make a page accessible and understandable to search engines.",
    },
  },
  CSS: {
    es: {
      concept:
        "Lenguaje que define el aspecto de una página web: colores, tipografías, espacios y cómo se acomoda el contenido en cada pantalla.",
      use: "Permite que un sitio se vea bien tanto en celular como en computadora y que mantenga una identidad visual consistente.",
    },
    en: {
      concept:
        "The language that defines how a web page looks: colors, fonts, spacing and how content is arranged on each screen.",
      use: "Lets a site look good on both phones and computers and keep a consistent visual identity.",
    },
  },
  JavaScript: {
    es: {
      concept:
        "Lenguaje de programación de la web. Corre en el navegador y también en servidores, y es lo que hace que una página reaccione a lo que hace el usuario.",
      use: "Se usa para menús, formularios, paneles interactivos y para conectar la página con servicios y datos.",
    },
    en: {
      concept:
        "The programming language of the web. It runs in the browser and on servers, and it is what makes a page respond to what the user does.",
      use: "Used for menus, forms, interactive dashboards and connecting a page with services and data.",
    },
  },
  TypeScript: {
    es: {
      concept:
        "JavaScript con tipos: obliga a declarar qué clase de dato maneja cada parte del código. Lo mantiene Microsoft y se convierte en JavaScript antes de ejecutarse.",
      use: "Ayuda a detectar errores antes de publicar y vuelve más seguro modificar sistemas que crecen con el tiempo.",
    },
    en: {
      concept:
        "JavaScript with types: it requires declaring what kind of data each part of the code handles. Maintained by Microsoft, it is converted to JavaScript before running.",
      use: "Helps catch errors before release and makes systems that grow over time safer to change.",
    },
  },
  React: {
    es: {
      concept:
        "Biblioteca de JavaScript creada por Meta para armar pantallas a partir de piezas reutilizables llamadas componentes.",
      use: "Se usa en aplicaciones web con mucha interacción, donde la pantalla cambia según los datos, como paneles y sistemas de gestión.",
    },
    en: {
      concept:
        "A JavaScript library created by Meta for building screens out of reusable pieces called components.",
      use: "Used in highly interactive web applications where the screen changes with the data, such as dashboards and management systems.",
    },
  },
  "Next.js": {
    es: {
      concept:
        "Framework basado en React, desarrollado por Vercel, que agrega rutas, generación de páginas en el servidor y herramientas para publicar.",
      use: "Sirve para sitios y aplicaciones web que necesitan cargar rápido y aparecer bien en buscadores.",
    },
    en: {
      concept:
        "A React-based framework, developed by Vercel, that adds routing, server-side page generation and publishing tools.",
      use: "Suited to websites and web applications that need to load fast and rank well in search engines.",
    },
  },
  "Vue.js": {
    es: {
      concept:
        "Framework de JavaScript para armar interfaces con componentes. Se destaca por su curva de aprendizaje suave.",
      use: "Se usa en aplicaciones web y paneles de gestión, y es una opción frecuente para sumar interactividad a sistemas existentes.",
    },
    en: {
      concept:
        "A JavaScript framework for building interfaces from components. It is known for its gentle learning curve.",
      use: "Used in web applications and dashboards, and a common choice for adding interactivity to existing systems.",
    },
  },
  Nuxt: {
    es: {
      concept:
        "Framework construido sobre Vue.js que agrega rutas por archivos, generación de páginas en el servidor y herramientas para publicar.",
      use: "Sirve para sitios y aplicaciones con Vue que necesitan buena visibilidad en buscadores y carga rápida.",
    },
    en: {
      concept:
        "A framework built on Vue.js that adds file-based routing, server-side page generation and publishing tools.",
      use: "Suited to Vue sites and applications that need good search visibility and fast loading.",
    },
  },
  Angular: {
    es: {
      concept:
        "Framework de Google para aplicaciones web, escrito en TypeScript. Trae incluidos rutas, formularios y una estructura de proyecto definida.",
      use: "Se usa en sistemas grandes y de larga vida, donde varios equipos trabajan con las mismas reglas de organización.",
    },
    en: {
      concept:
        "Google's framework for web applications, written in TypeScript. It includes routing, forms and a defined project structure.",
      use: "Used in large, long-lived systems where several teams work under the same organizational rules.",
    },
  },
  Svelte: {
    es: {
      concept:
        "Framework de interfaces que convierte los componentes en código JavaScript liviano al compilar, en vez de interpretarlos en el navegador.",
      use: "Sirve para páginas y aplicaciones que tienen que cargar rápido incluso en conexiones o equipos modestos.",
    },
    en: {
      concept:
        "An interface framework that turns components into lightweight JavaScript at build time instead of interpreting them in the browser.",
      use: "Suited to pages and applications that must load fast even on modest connections or devices.",
    },
  },
  "Tailwind CSS": {
    es: {
      concept:
        "Framework de CSS que da clases cortas, cada una con un estilo puntual, para diseñar directamente sobre el código de la pantalla.",
      use: "Acelera el armado de pantallas adaptables a celular y escritorio y ayuda a mantener un diseño consistente.",
    },
    en: {
      concept:
        "A CSS framework that provides short classes, each with a single style, to design directly in the screen's code.",
      use: "Speeds up building screens that adapt to phone and desktop and helps keep a design consistent.",
    },
  },
  Bootstrap: {
    es: {
      concept:
        "Framework de CSS con una grilla adaptable y componentes ya diseñados: botones, formularios, menús y ventanas emergentes.",
      use: "Sirve para armar rápido paneles administrativos y prototipos con un aspecto prolijo.",
    },
    en: {
      concept:
        "A CSS framework with a responsive grid and ready-made components: buttons, forms, menus and pop-up windows.",
      use: "Suited to quickly building admin panels and prototypes with a tidy look.",
    },
  },
  Sass: {
    es: {
      concept:
        "Extensión de CSS que permite usar variables, reglas anidadas y bloques reutilizables. Se convierte en CSS común antes de publicarse.",
      use: "Ayuda a ordenar hojas de estilo grandes y a cambiar colores o medidas de todo un sitio desde un solo lugar.",
    },
    en: {
      concept:
        "An extension of CSS that allows variables, nested rules and reusable blocks. It is converted to plain CSS before publishing.",
      use: "Helps organize large stylesheets and change a whole site's colors or sizes from one place.",
    },
  },
  Vite: {
    es: {
      concept:
        "Herramienta que sirve el proyecto mientras se desarrolla y lo empaqueta en archivos optimizados para publicar.",
      use: "Permite ver los cambios al instante durante el desarrollo y generar versiones livianas para producción.",
    },
    en: {
      concept:
        "A tool that serves the project during development and bundles it into optimized files for publishing.",
      use: "Lets developers see changes instantly while building and produce lightweight production versions.",
    },
  },
  Redux: {
    es: {
      concept:
        "Librería para React que guarda en un único lugar los datos que comparten varias pantallas y define cómo pueden cambiar.",
      use: "Se usa en aplicaciones grandes donde muchas partes necesitan los mismos datos y los cambios deben poder seguirse y depurarse.",
    },
    en: {
      concept:
        "A library for React that keeps the data shared by several screens in a single place and defines how it can change.",
      use: "Used in large applications where many parts need the same data and changes must be traceable and debuggable.",
    },
  },
  "TanStack Start": {
    es: {
      concept:
        "Framework de React del proyecto TanStack. Combina rutas con tipos, generación de páginas en el servidor y funciones que corren en el servidor.",
      use: "Sirve para armar sitios y aplicaciones web completas con React que cargan rápido y aparecen bien en buscadores.",
    },
    en: {
      concept:
        "A React framework from the TanStack project. It combines typed routing, server-side page generation and functions that run on the server.",
      use: "Suited to building complete React websites and applications that load fast and rank well in search engines.",
    },
  },
  "TanStack Router": {
    es: {
      concept:
        "Librería de React que decide qué pantalla mostrar según la dirección web. Las rutas y sus parámetros están verificados por tipos.",
      use: "Evita enlaces rotos y errores de navegación, y permite guardar filtros en la dirección para poder compartir una vista.",
    },
    en: {
      concept:
        "A React library that decides which screen to show based on the web address. Routes and their parameters are checked by types.",
      use: "Prevents broken links and navigation errors, and lets filters live in the address so a view can be shared.",
    },
  },
  "TanStack Query": {
    es: {
      concept:
        "Librería de React para pedir datos a un servidor, guardarlos temporalmente y mantenerlos actualizados.",
      use: "Evita pedidos repetidos, maneja los estados de carga y error y mantiene la pantalla al día con la información del servidor.",
    },
    en: {
      concept:
        "A React library for requesting data from a server, storing it temporarily and keeping it up to date.",
      use: "Avoids repeated requests, handles loading and error states and keeps the screen in sync with server data.",
    },
  },
  "shadcn/ui": {
    es: {
      concept:
        "Colección de componentes de interfaz (botones, formularios, ventanas) cuyo código se copia al proyecto en vez de instalarse como paquete. Se apoya en Radix UI y Tailwind CSS.",
      use: "Da una base accesible y ya resuelta que se puede modificar a gusto para respetar la identidad visual de cada producto.",
    },
    en: {
      concept:
        "A collection of interface components (buttons, forms, dialogs) whose code is copied into the project rather than installed as a package. It builds on Radix UI and Tailwind CSS.",
      use: "Gives an accessible, ready-made base that can be freely modified to match each product's visual identity.",
    },
  },
  "Radix UI": {
    es: {
      concept:
        "Librería de piezas de interfaz sin estilo propio (menús, ventanas, pestañas) que ya resuelven el teclado, el foco y la accesibilidad.",
      use: "Sirve de base para componentes accesibles a los que después se les aplica el diseño del producto.",
    },
    en: {
      concept:
        "A library of unstyled interface pieces (menus, dialogs, tabs) that already handle keyboard use, focus and accessibility.",
      use: "Serves as the base for accessible components that then receive the product's design.",
    },
  },
  "React Native": {
    es: {
      concept:
        "Framework de Meta para crear aplicaciones móviles reales para Android y iOS usando React y JavaScript o TypeScript.",
      use: "Permite publicar la misma app en ambas plataformas con una sola base de código, lo que reduce tiempo y costo de mantenimiento.",
    },
    en: {
      concept:
        "Meta's framework for building real mobile apps for Android and iOS using React and JavaScript or TypeScript.",
      use: "Lets a team publish the same app on both platforms from one codebase, reducing development time and maintenance effort.",
    },
  },
  Expo: {
    es: {
      concept:
        "Conjunto de herramientas y servicios construido sobre React Native que simplifica la configuración, las pruebas en celulares reales y la publicación en las tiendas.",
      use: "Acelera el desarrollo de apps móviles y facilita usar funciones del teléfono como cámara, notificaciones y ubicación.",
    },
    en: {
      concept:
        "A set of tools and services built on React Native that simplifies setup, testing on real phones and publishing to the stores.",
      use: "Speeds up mobile app development and makes it easier to use phone features such as camera, notifications and location.",
    },
  },
  Flutter: {
    es: {
      concept:
        "Framework de Google para crear apps con un mismo código para Android, iOS, web y escritorio. Dibuja su propia interfaz y usa el lenguaje Dart.",
      use: "Sirve para apps con un diseño idéntico en todas las plataformas y animaciones fluidas.",
    },
    en: {
      concept:
        "Google's framework for building apps from one codebase for Android, iOS, web and desktop. It draws its own interface and uses the Dart language.",
      use: "Suited to apps that look identical across platforms and need smooth animations.",
    },
  },
  Dart: {
    es: {
      concept:
        "Lenguaje de programación de Google, con tipos, pensado para armar interfaces. Es el lenguaje con el que se programa en Flutter.",
      use: "Se usa para escribir la lógica y las pantallas de las aplicaciones hechas con Flutter.",
    },
    en: {
      concept:
        "A typed programming language from Google designed for building interfaces. It is the language used to program in Flutter.",
      use: "Used to write the logic and screens of applications built with Flutter.",
    },
  },
  Kotlin: {
    es: {
      concept:
        "Lenguaje de programación moderno de JetBrains, y el que Google recomienda para desarrollar apps Android.",
      use: "Sirve para aplicaciones Android nativas que aprovechan al máximo las funciones del teléfono.",
    },
    en: {
      concept:
        "A modern programming language from JetBrains, and the one Google recommends for developing Android apps.",
      use: "Suited to native Android applications that make full use of the phone's features.",
    },
  },
  Android: {
    es: {
      concept:
        "Sistema operativo móvil de Google, usado en la mayoría de los celulares del mundo. Las apps se distribuyen principalmente por Google Play.",
      use: "Se desarrolla para Android cuando el producto tiene que llegar a la mayor cantidad de usuarios de celulares.",
    },
    en: {
      concept:
        "Google's mobile operating system, used on most phones worldwide. Apps are mainly distributed through Google Play.",
      use: "Developing for Android makes sense when a product has to reach the largest number of phone users.",
    },
  },
  Swift: {
    es: {
      concept:
        "Lenguaje de programación de Apple para crear apps para iPhone, iPad, Mac y otros dispositivos de la marca.",
      use: "Sirve para aplicaciones nativas del ecosistema Apple que usan a fondo las funciones del dispositivo.",
    },
    en: {
      concept:
        "Apple's programming language for creating apps for iPhone, iPad, Mac and other Apple devices.",
      use: "Suited to native Apple-ecosystem applications that make deep use of device features.",
    },
  },
  iOS: {
    es: {
      concept:
        "Sistema operativo del iPhone, creado por Apple. Las apps se programan con sus herramientas oficiales y se publican en la App Store tras una revisión de Apple.",
      use: "Se desarrolla para iOS cuando el producto tiene que llegar a usuarios de iPhone.",
    },
    en: {
      concept:
        "The iPhone's operating system, created by Apple. Apps are built with its official tools and published on the App Store after an Apple review.",
      use: "Developing for iOS makes sense when a product has to reach iPhone users.",
    },
  },
  Ionic: {
    es: {
      concept:
        "Framework de componentes de interfaz móvil hechos con tecnologías web (HTML, CSS y JavaScript). Funciona con Angular, React o Vue.",
      use: "Permite crear apps móviles a partir de un equipo y un código de desarrollo web.",
    },
    en: {
      concept:
        "A framework of mobile interface components built with web technologies (HTML, CSS and JavaScript). It works with Angular, React or Vue.",
      use: "Lets a web development team and codebase produce mobile apps.",
    },
  },
  Capacitor: {
    es: {
      concept:
        "Herramienta que empaqueta una aplicación web dentro de una app instalable para Android e iOS y le da acceso a la cámara, los archivos y otras funciones del teléfono. La creó el equipo de Ionic.",
      use: "Sirve para llevar un sistema web existente a las tiendas de aplicaciones sin rehacerlo desde cero.",
    },
    en: {
      concept:
        "A tool that packages a web application inside an installable Android and iOS app and gives it access to the camera, files and other phone features. It was created by the Ionic team.",
      use: "Suited to bringing an existing web system to app stores without rebuilding it from scratch.",
    },
  },
  "Node.js": {
    es: {
      concept: "Entorno que permite ejecutar JavaScript en un servidor, fuera del navegador.",
      use: "Se usa para crear APIs (los servicios que conectan una app con sus datos), herramientas de automatización y aplicaciones en tiempo real.",
    },
    en: {
      concept: "An environment that lets JavaScript run on a server, outside the browser.",
      use: "Used to create APIs (the services that connect an app to its data), automation tools and real-time applications.",
    },
  },
  Express: {
    es: {
      concept:
        "Framework mínimo para Node.js que recibe pedidos web y devuelve respuestas. Deja la organización del proyecto en manos del equipo.",
      use: "Sirve para APIs y servicios pequeños o medianos que se quieren armar con pocas piezas.",
    },
    en: {
      concept:
        "A minimal Node.js framework that receives web requests and sends back responses. It leaves project organization to the team.",
      use: "Suited to small and mid-sized APIs and services built with few pieces.",
    },
  },
  NestJS: {
    es: {
      concept:
        "Framework de Node.js escrito en TypeScript que impone una organización por módulos, inspirada en Angular.",
      use: "Sirve para APIs y sistemas que van a crecer y a ser mantenidos por varias personas.",
    },
    en: {
      concept:
        "A Node.js framework written in TypeScript that enforces a modular organization inspired by Angular.",
      use: "Suited to APIs and systems that will grow and be maintained by several people.",
    },
  },
  Python: {
    es: {
      concept:
        "Lenguaje de programación de lectura clara, usado en desarrollo web, análisis de datos, automatización e inteligencia artificial.",
      use: "Se usa para sistemas web, procesamiento de datos y tareas automáticas.",
    },
    en: {
      concept:
        "A programming language known for readable code, used in web development, data analysis, automation and artificial intelligence.",
      use: "Used for web systems, data processing and automated tasks.",
    },
  },
  Django: {
    es: {
      concept:
        "Framework web de Python que trae incluidos acceso a la base de datos, usuarios, permisos y un panel de administración.",
      use: "Sirve para sistemas completos con gestión de usuarios y datos, donde se quiere llegar rápido a una base funcional y segura.",
    },
    en: {
      concept:
        "A Python web framework that includes database access, users, permissions and an admin panel.",
      use: "Suited to complete systems with user and data management, where a working and secure base is needed quickly.",
    },
  },
  FastAPI: {
    es: {
      concept:
        "Framework de Python para crear APIs. Valida los datos recibidos y genera automáticamente la documentación del servicio.",
      use: "Sirve para servicios rápidos de desarrollar y fáciles de probar y de integrar con otros sistemas.",
    },
    en: {
      concept:
        "A Python framework for creating APIs. It validates incoming data and automatically generates the service's documentation.",
      use: "Suited to services that are quick to develop and easy to test and integrate with other systems.",
    },
  },
  Flask: {
    es: {
      concept:
        "Framework web de Python pequeño y flexible. Trae lo básico y el resto se agrega según lo que haga falta.",
      use: "Sirve para APIs y aplicaciones chicas o medianas, y para prototipos.",
    },
    en: {
      concept:
        "A small, flexible Python web framework. It provides the basics and everything else is added as needed.",
      use: "Suited to small and mid-sized APIs and applications, and to prototypes.",
    },
  },
  Java: {
    es: {
      concept:
        "Lenguaje de programación muy usado en sistemas empresariales. Se ejecuta sobre una máquina virtual y funciona en distintos sistemas operativos.",
      use: "Se usa en sistemas corporativos de larga duración y en aplicaciones Android.",
    },
    en: {
      concept:
        "A programming language widely used in enterprise systems. It runs on a virtual machine and works across operating systems.",
      use: "Used in long-lived corporate systems and Android applications.",
    },
  },
  Spring: {
    es: {
      concept:
        "Framework de Java para sistemas empresariales. Su variante Spring Boot simplifica la configuración y el arranque de servicios.",
      use: "Sirve para APIs y sistemas con reglas de negocio complejas, seguridad y conexión a bases de datos.",
    },
    en: {
      concept:
        "A Java framework for enterprise systems. Its Spring Boot variant simplifies configuring and starting services.",
      use: "Suited to APIs and systems with complex business rules, security and database connections.",
    },
  },
  PHP: {
    es: {
      concept:
        "Lenguaje de programación para servidores web, muy extendido y compatible con casi cualquier servicio de hosting.",
      use: "Se usa para sitios dinámicos, sistemas a medida y para mantener aplicaciones ya existentes.",
    },
    en: {
      concept:
        "A server-side programming language for the web, widely deployed and supported by almost any hosting service.",
      use: "Used for dynamic sites, custom systems and maintaining existing applications.",
    },
  },
  Laravel: {
    es: {
      concept:
        "Framework de PHP que incluye acceso a la base de datos, usuarios, tareas en segundo plano y plantillas de páginas.",
      use: "Sirve para sistemas web y APIs con una estructura ordenada y herramientas para las tareas más comunes.",
    },
    en: {
      concept:
        "A PHP framework that includes database access, users, background jobs and page templates.",
      use: "Suited to web systems and APIs with an orderly structure and tools for the most common tasks.",
    },
  },
  "C# / .NET": {
    es: {
      concept:
        "C# es un lenguaje de programación de Microsoft y .NET es la plataforma donde se ejecuta. Sirve para web, servicios, escritorio y nube.",
      use: "Se usa en sistemas empresariales, APIs con ASP.NET y aplicaciones que se integran con el entorno Microsoft.",
    },
    en: {
      concept:
        "C# is a Microsoft programming language and .NET is the platform it runs on. It covers web, services, desktop and cloud.",
      use: "Used in enterprise systems, ASP.NET APIs and applications that integrate with the Microsoft environment.",
    },
  },
  Go: {
    es: {
      concept:
        "Lenguaje de programación de Google, simple y compilado, pensado para hacer varias tareas a la vez. Genera programas que se publican como un solo archivo.",
      use: "Sirve para servicios que atienden muchos pedidos al mismo tiempo y para herramientas de infraestructura.",
    },
    en: {
      concept:
        "A simple, compiled programming language from Google designed to do many tasks at once. It produces programs that ship as a single file.",
      use: "Suited to services that handle many requests at the same time and to infrastructure tools.",
    },
  },
  GraphQL: {
    es: {
      concept:
        "Lenguaje para consultar APIs en el que quien pide los datos indica exactamente qué campos necesita. Lo creó Meta.",
      use: "Sirve cuando varias pantallas o aplicaciones usan el mismo servicio y cada una necesita datos distintos.",
    },
    en: {
      concept:
        "A language for querying APIs in which the requester states exactly which fields it needs. It was created by Meta.",
      use: "Suited to cases where several screens or applications use the same service and each needs different data.",
    },
  },
  Nitro: {
    es: {
      concept:
        "Motor de servidor que forma parte del ecosistema Nuxt. Prepara la aplicación para publicarla en distintos servicios de hosting.",
      use: "Permite llevar una misma aplicación a distintas plataformas de publicación sin reescribirla.",
    },
    en: {
      concept:
        "A server engine that is part of the Nuxt ecosystem. It prepares an application to be published on different hosting services.",
      use: "Lets the same application be deployed to different platforms without rewriting it.",
    },
  },
  "Oracle APEX / ORDS": {
    es: {
      concept:
        "APEX es una plataforma de Oracle para crear aplicaciones web con poco código sobre una base de datos Oracle. ORDS es el componente que publica esa base de datos como servicios REST.",
      use: "Sirve para sistemas internos sobre datos Oracle existentes y para que otras aplicaciones accedan a esos datos mediante una API.",
    },
    en: {
      concept:
        "APEX is an Oracle platform for building web applications with little code on top of an Oracle database. ORDS is the component that publishes that database as REST services.",
      use: "Suited to internal systems on existing Oracle data and to letting other applications access that data through an API.",
    },
  },
  PostgreSQL: {
    es: {
      concept:
        "Base de datos relacional de código abierto, que guarda la información en tablas relacionadas entre sí y se consulta con SQL.",
      use: "Se usa para sistemas que necesitan datos consistentes y consultas complejas, como gestión, facturación y reportes.",
    },
    en: {
      concept:
        "An open-source relational database that stores information in related tables and is queried with SQL.",
      use: "Used for systems that need consistent data and complex queries, such as management, invoicing and reports.",
    },
  },
  MySQL: {
    es: {
      concept:
        "Base de datos relacional muy difundida, que guarda la información en tablas y se consulta con SQL. Pertenece a Oracle.",
      use: "Se usa en sitios y aplicaciones web que necesitan guardar datos ordenados y relacionados.",
    },
    en: {
      concept:
        "A widely used relational database that stores information in tables and is queried with SQL. It is owned by Oracle.",
      use: "Used in websites and web applications that need to store organized, related data.",
    },
  },
  MariaDB: {
    es: {
      concept:
        "Base de datos relacional de código abierto, creada a partir de MySQL y compatible con él.",
      use: "Se usa como alternativa libre a MySQL en aplicaciones web y sistemas de gestión.",
    },
    en: {
      concept:
        "An open-source relational database created as a fork of MySQL and compatible with it.",
      use: "Used as a free alternative to MySQL in web applications and management systems.",
    },
  },
  Oracle: {
    es: {
      concept:
        "Base de datos relacional comercial de Oracle, muy usada en grandes empresas por su manejo de volúmenes altos de información.",
      use: "Se usa en sistemas corporativos existentes y para conectarlos con aplicaciones nuevas.",
    },
    en: {
      concept:
        "Oracle's commercial relational database, widely used in large companies for handling high volumes of information.",
      use: "Used in existing corporate systems and to connect them with new applications.",
    },
  },
  "SQL Server": {
    es: {
      concept:
        "Base de datos relacional comercial de Microsoft, con herramientas propias para reportes y análisis.",
      use: "Se usa en sistemas corporativos, sobre todo en empresas que ya trabajan con tecnología Microsoft.",
    },
    en: {
      concept:
        "Microsoft's commercial relational database, with its own tools for reporting and analysis.",
      use: "Used in corporate systems, especially in companies that already work with Microsoft technology.",
    },
  },
  SQLite: {
    es: {
      concept:
        "Base de datos relacional liviana que vive dentro de un único archivo y no necesita un servidor aparte.",
      use: "Se usa para guardar datos dentro de apps móviles, en pruebas y en herramientas pequeñas.",
    },
    en: {
      concept:
        "A lightweight relational database that lives in a single file and needs no separate server.",
      use: "Used to store data inside mobile apps, in tests and in small tools.",
    },
  },
  MongoDB: {
    es: {
      concept:
        "Base de datos NoSQL que guarda la información como documentos flexibles, parecidos a JSON, en lugar de tablas fijas.",
      use: "Se usa cuando los datos tienen formas variables o cambian seguido.",
    },
    en: {
      concept:
        "A NoSQL database that stores information as flexible, JSON-like documents instead of fixed tables.",
      use: "Used when data has varying shapes or changes often.",
    },
  },
  Redis: {
    es: {
      concept:
        "Base de datos que guarda la información en la memoria del servidor, por lo que responde muy rápido.",
      use: "Se usa para acelerar consultas frecuentes, guardar sesiones de usuarios y manejar colas de tareas.",
    },
    en: {
      concept:
        "A database that keeps information in the server's memory, so it responds very quickly.",
      use: "Used to speed up frequent queries, store user sessions and manage task queues.",
    },
  },
  Firebase: {
    es: {
      concept:
        "Plataforma de Google que ofrece base de datos, inicio de sesión, almacenamiento de archivos y notificaciones listos para usar.",
      use: "Sirve para lanzar apps móviles y web sin tener que armar ni administrar un servidor propio.",
    },
    en: {
      concept:
        "A Google platform that offers a database, sign-in, file storage and notifications ready to use.",
      use: "Suited to launching mobile and web apps without building or managing your own server.",
    },
  },
  Supabase: {
    es: {
      concept:
        "Plataforma de código abierto que ofrece una base de datos PostgreSQL con inicio de sesión, almacenamiento de archivos y API ya incluidos.",
      use: "Sirve para lanzar un producto con una base relacional sin armar toda la infraestructura desde cero.",
    },
    en: {
      concept:
        "An open-source platform that offers a PostgreSQL database with sign-in, file storage and an API included.",
      use: "Suited to launching a product on a relational database without building all the infrastructure from scratch.",
    },
  },
  Prisma: {
    es: {
      concept:
        "ORM para Node.js y TypeScript: una herramienta que permite leer y escribir en la base de datos usando código en lugar de SQL a mano.",
      use: "Sirve para trabajar con bases como PostgreSQL o MySQL con menos errores y para llevar el control de los cambios en su estructura.",
    },
    en: {
      concept:
        "An ORM for Node.js and TypeScript: a tool that lets code read from and write to the database instead of hand-written SQL.",
      use: "Suited to working with databases such as PostgreSQL or MySQL with fewer errors and to tracking changes to their structure.",
    },
  },
  Neon: {
    es: {
      concept:
        "Servicio en la nube que ofrece bases de datos PostgreSQL administradas, con ramas de una base para probar cambios sin afectar los datos reales.",
      use: "Sirve para no tener que instalar ni mantener PostgreSQL propio y para probar cambios en un entorno separado.",
    },
    en: {
      concept:
        "A cloud service that offers managed PostgreSQL databases, with database branches for testing changes without affecting real data.",
      use: "Suited to avoiding installing and maintaining your own PostgreSQL and to testing changes in a separate environment.",
    },
  },
  AWS: {
    es: {
      concept:
        "Plataforma de servicios en la nube de Amazon: servidores, almacenamiento, bases de datos y redes que se alquilan según el uso.",
      use: "Se usa para publicar sistemas, guardar archivos y ampliar recursos cuando crece la demanda.",
    },
    en: {
      concept:
        "Amazon's cloud services platform: servers, storage, databases and networks rented according to use.",
      use: "Used to host systems, store files and add resources when demand grows.",
    },
  },
  "Google Cloud": {
    es: {
      concept:
        "Plataforma de servicios en la nube de Google: servidores, almacenamiento, bases de datos y herramientas de análisis e inteligencia artificial.",
      use: "Se usa para publicar sistemas, procesar datos y aprovechar servicios de Google en una misma cuenta.",
    },
    en: {
      concept:
        "Google's cloud services platform: servers, storage, databases and analytics and artificial intelligence tools.",
      use: "Used to host systems, process data and use Google services under one account.",
    },
  },
  Azure: {
    es: {
      concept:
        "Plataforma de servicios en la nube de Microsoft: servidores, bases de datos, identidad de usuarios y herramientas de despliegue.",
      use: "Se usa para publicar sistemas, sobre todo en empresas que ya trabajan con tecnología Microsoft.",
    },
    en: {
      concept:
        "Microsoft's cloud services platform: servers, databases, user identity and deployment tools.",
      use: "Used to host systems, especially in companies that already work with Microsoft technology.",
    },
  },
  Vercel: {
    es: {
      concept:
        "Servicio para publicar sitios y aplicaciones web desde un repositorio de código. Lo desarrolla la misma empresa que creó Next.js.",
      use: "Sirve para publicar frontends con una dirección de prueba para cada cambio antes de salir a producción.",
    },
    en: {
      concept:
        "A service for publishing websites and web applications from a code repository. It is built by the company that created Next.js.",
      use: "Suited to publishing frontends with a preview address for each change before going to production.",
    },
  },
  Netlify: {
    es: {
      concept:
        "Servicio para publicar sitios y aplicaciones web desde un repositorio de código, con funciones de servidor y formularios incluidos.",
      use: "Sirve para alojar sitios estáticos y frontends con una versión de prueba por cada cambio.",
    },
    en: {
      concept:
        "A service for publishing websites and web applications from a code repository, with server functions and forms included.",
      use: "Suited to hosting static sites and frontends with a preview version for each change.",
    },
  },
  Cloudflare: {
    es: {
      concept:
        "Empresa de infraestructura de internet que ofrece gestión de dominios (DNS), una red que acerca el contenido a los usuarios (CDN) y protección contra ataques.",
      use: "Se usa para acelerar y proteger sitios, administrar dominios y ejecutar pequeñas funciones cerca del usuario.",
    },
    en: {
      concept:
        "An internet infrastructure company offering domain management (DNS), a network that brings content closer to users (CDN) and attack protection.",
      use: "Used to speed up and protect sites, manage domains and run small functions close to the user.",
    },
  },
  Docker: {
    es: {
      concept:
        "Herramienta que empaqueta una aplicación con todo lo que necesita para funcionar en una unidad llamada contenedor.",
      use: "Sirve para que el sistema se ejecute igual en la computadora del desarrollador, en pruebas y en el servidor.",
    },
    en: {
      concept:
        "A tool that packages an application with everything it needs to run into a unit called a container.",
      use: "Ensures the system runs the same on the developer's computer, in testing and on the server.",
    },
  },
  Kubernetes: {
    es: {
      concept:
        "Sistema de código abierto, creado por Google, que organiza muchos contenedores en varios servidores: los inicia, los reparte y los reemplaza si fallan.",
      use: "Se usa en sistemas grandes que tienen que seguir funcionando aunque falle un servidor y escalar según la demanda.",
    },
    en: {
      concept:
        "An open-source system, created by Google, that manages many containers across several servers: it starts them, distributes them and replaces them if they fail.",
      use: "Used in large systems that must keep running when a server fails and scale with demand.",
    },
  },
  "GitHub Actions": {
    es: {
      concept:
        "Servicio de GitHub que ejecuta tareas automáticas cada vez que ocurre algo en un repositorio, como subir un cambio.",
      use: "Sirve para correr pruebas, revisar el código y publicar versiones automáticamente en cada cambio.",
    },
    en: {
      concept:
        "A GitHub service that runs automatic tasks whenever something happens in a repository, such as pushing a change.",
      use: "Suited to running tests, checking code and publishing releases automatically on each change.",
    },
  },
  "GitHub Pages": {
    es: {
      concept:
        "Servicio de GitHub que publica sitios web estáticos directamente desde un repositorio, con opción de dominio propio.",
      use: "Sirve para alojar sitios informativos y documentación sin contratar un servidor.",
    },
    en: {
      concept:
        "A GitHub service that publishes static websites directly from a repository, with an optional custom domain.",
      use: "Suited to hosting informational sites and documentation without renting a server.",
    },
  },
  Nginx: {
    es: {
      concept:
        "Programa que funciona como servidor web y como intermediario (proxy inverso): recibe las visitas y las reparte hacia las aplicaciones.",
      use: "Se usa para servir sitios, repartir el tráfico entre servicios y manejar las conexiones seguras (HTTPS).",
    },
    en: {
      concept:
        "A program that works as a web server and as an intermediary (reverse proxy): it receives visits and routes them to applications.",
      use: "Used to serve sites, distribute traffic between services and handle secure (HTTPS) connections.",
    },
  },
  Linux: {
    es: {
      concept:
        "Sistema operativo de código abierto que corre en la gran mayoría de los servidores del mundo.",
      use: "Se usa para alojar aplicaciones y bases de datos, y para automatizar tareas de administración.",
    },
    en: {
      concept:
        "An open-source operating system that runs on the vast majority of the world's servers.",
      use: "Used to host applications and databases and to automate administration tasks.",
    },
  },
  Cloudinary: {
    es: {
      concept:
        "Servicio en la nube para guardar imágenes y videos, adaptarlos (tamaño, formato, calidad) y entregarlos rápido.",
      use: "Sirve para sitios y apps con muchas imágenes, para que se vean bien y carguen rápido en cualquier dispositivo.",
    },
    en: {
      concept:
        "A cloud service for storing images and videos, adapting them (size, format, quality) and delivering them quickly.",
      use: "Suited to sites and apps with many images, so they look good and load fast on any device.",
    },
  },
  Render: {
    es: {
      concept:
        "Servicio en la nube para publicar aplicaciones, APIs, sitios estáticos y bases de datos sin administrar servidores propios.",
      use: "Sirve para poner en línea servicios de backend y sitios, con despliegue automático desde el repositorio.",
    },
    en: {
      concept:
        "A cloud service for publishing applications, APIs, static sites and databases without managing your own servers.",
      use: "Suited to putting backend services and sites online, with automatic deployment from the repository.",
    },
  },
  Git: {
    es: {
      concept:
        "Sistema de control de versiones: guarda el historial de todos los cambios del código y permite que varias personas trabajen en paralelo.",
      use: "Se usa para volver a una versión anterior si algo sale mal, revisar quién cambió qué y combinar el trabajo del equipo.",
    },
    en: {
      concept:
        "A version control system: it keeps the history of all code changes and lets several people work in parallel.",
      use: "Used to go back to an earlier version if something goes wrong, see who changed what and merge the team's work.",
    },
  },
  GitHub: {
    es: {
      concept:
        "Plataforma web, propiedad de Microsoft, para alojar repositorios Git y trabajar en equipo con revisiones de código y seguimiento de tareas.",
      use: "Se usa para guardar el código en la nube, revisar cambios antes de aceptarlos y organizar el trabajo.",
    },
    en: {
      concept:
        "A web platform, owned by Microsoft, for hosting Git repositories and working as a team with code reviews and task tracking.",
      use: "Used to store code in the cloud, review changes before accepting them and organize work.",
    },
  },
  GitLab: {
    es: {
      concept:
        "Plataforma para alojar repositorios Git con revisión de código, seguimiento de tareas y automatización de pruebas y publicación. Puede instalarse en servidores propios.",
      use: "Se usa para organizar el desarrollo y automatizar el recorrido del código hasta producción.",
    },
    en: {
      concept:
        "A platform for hosting Git repositories with code review, task tracking and automation of testing and publishing. It can be installed on your own servers.",
      use: "Used to organize development and automate the path of code to production.",
    },
  },
  Figma: {
    es: {
      concept:
        "Herramienta de diseño que funciona en el navegador, donde se dibujan pantallas y se arman prototipos navegables entre varias personas a la vez.",
      use: "Sirve para definir y validar cómo se verá una aplicación o sitio antes de programarlo.",
    },
    en: {
      concept:
        "A browser-based design tool where screens are drawn and clickable prototypes are built by several people at once.",
      use: "Suited to defining and validating how an application or site will look before it is programmed.",
    },
  },
  Postman: {
    es: {
      concept:
        "Herramienta para enviar pedidos a una API, ver las respuestas y organizar y documentar esas pruebas.",
      use: "Sirve para comprobar que un servicio funciona como se espera y para compartir su documentación con el equipo.",
    },
    en: {
      concept:
        "A tool for sending requests to an API, viewing the responses and organizing and documenting those tests.",
      use: "Suited to checking that a service works as expected and sharing its documentation with the team.",
    },
  },
  Jira: {
    es: {
      concept:
        "Herramienta de Atlassian para organizar tareas, errores y proyectos en tableros con estados configurables.",
      use: "Se usa para planificar entregas, priorizar el trabajo y ver el avance de cada tarea.",
    },
    en: {
      concept:
        "An Atlassian tool for organizing tasks, bugs and projects on boards with configurable statuses.",
      use: "Used to plan deliveries, prioritize work and see the progress of each task.",
    },
  },
  Vitest: {
    es: {
      concept:
        "Herramienta que ejecuta pruebas automáticas del código: pequeños programas que verifican que cada parte hace lo esperado. Está pensada para proyectos con Vite.",
      use: "Sirve para detectar errores antes de publicar cada cambio.",
    },
    en: {
      concept:
        "A tool that runs automated code tests: small programs that check each part does what is expected. It is designed for projects built with Vite.",
      use: "Suited to catching errors before each change is published.",
    },
  },
  Jest: {
    es: {
      concept:
        "Herramienta que ejecuta pruebas automáticas de código JavaScript y TypeScript. La creó Meta.",
      use: "Sirve para verificar funciones y componentes cada vez que se modifica el código.",
    },
    en: {
      concept:
        "A tool that runs automated tests for JavaScript and TypeScript code. It was created by Meta.",
      use: "Suited to checking functions and components every time code changes.",
    },
  },
  Cypress: {
    es: {
      concept:
        "Herramienta de pruebas automáticas que abre la aplicación en un navegador y repite lo que haría un usuario, mostrando cada paso.",
      use: "Sirve para comprobar recorridos completos, como iniciar sesión o enviar un formulario, y detectar fallas antes de publicar.",
    },
    en: {
      concept:
        "An automated testing tool that opens the application in a browser and repeats what a user would do, showing each step.",
      use: "Suited to checking complete journeys, such as signing in or submitting a form, and catching failures before release.",
    },
  },
  Playwright: {
    es: {
      concept:
        "Herramienta de Microsoft de pruebas automáticas que maneja navegadores reales (Chrome, Firefox, Safari) y repite lo que haría un usuario.",
      use: "Sirve para comprobar recorridos completos y verificar que el sitio funciona igual en distintos navegadores.",
    },
    en: {
      concept:
        "A Microsoft automated testing tool that drives real browsers (Chrome, Firefox, Safari) and repeats what a user would do.",
      use: "Suited to checking complete journeys and verifying that a site works the same across browsers.",
    },
  },
  ESLint: {
    es: {
      concept:
        "Herramienta que revisa el código JavaScript y TypeScript con reglas configurables y avisa de errores y malas prácticas.",
      use: "Sirve para mantener un código consistente y prevenir fallas comunes antes de publicar.",
    },
    en: {
      concept:
        "A tool that checks JavaScript and TypeScript code against configurable rules and flags errors and bad practices.",
      use: "Suited to keeping code consistent and preventing common failures before release.",
    },
  },
  Prettier: {
    es: {
      concept:
        "Herramienta que da formato al código de manera automática, con las mismas reglas para todo el equipo.",
      use: "Sirve para que el código se lea igual sin importar quién lo escribió y para que las revisiones se centren en la lógica.",
    },
    en: {
      concept: "A tool that formats code automatically, with the same rules for the whole team.",
      use: "Suited to keeping code reading the same no matter who wrote it and keeping reviews focused on logic.",
    },
  },
  "Visual Studio Code": {
    es: {
      concept:
        "Editor de código gratuito de Microsoft, con terminal, depuración y extensiones para casi cualquier lenguaje.",
      use: "Sirve para escribir, navegar y probar código de proyectos de distintos lenguajes en una misma herramienta.",
    },
    en: {
      concept:
        "A free code editor from Microsoft, with a terminal, debugging and extensions for almost any language.",
      use: "Suited to writing, navigating and testing code from projects in different languages in a single tool.",
    },
  },
  Cursor: {
    es: {
      concept:
        "Editor de código con inteligencia artificial integrada, que puede explicar, escribir y modificar código teniendo en cuenta el proyecto completo.",
      use: "Sirve para agilizar tareas repetitivas y entender código existente. Los cambios los revisa una persona.",
    },
    en: {
      concept:
        "A code editor with built-in artificial intelligence that can explain, write and modify code with the whole project in view.",
      use: "Suited to speeding up repetitive tasks and understanding existing code. A person reviews the changes.",
    },
  },
  ChatGPT: {
    es: {
      concept:
        "Asistente de inteligencia artificial de OpenAI con el que se conversa para obtener textos, resúmenes, explicaciones y ayuda con código.",
      use: "Sirve para redactar borradores, resolver dudas y probar ideas. Sus respuestas se revisan antes de usarlas.",
    },
    en: {
      concept:
        "An artificial intelligence assistant from OpenAI that you chat with to get text, summaries, explanations and coding help.",
      use: "Suited to drafting, answering questions and testing ideas. Its answers are reviewed before use.",
    },
  },
  Claude: {
    es: {
      concept:
        "Asistente de inteligencia artificial desarrollado por Anthropic, que conversa, analiza documentos y ayuda con código.",
      use: "Sirve para analizar textos extensos, resumir información y apoyar tareas de programación. Sus respuestas se revisan antes de usarlas.",
    },
    en: {
      concept:
        "An artificial intelligence assistant developed by Anthropic that chats, analyzes documents and helps with code.",
      use: "Suited to analyzing long texts, summarizing information and supporting programming tasks. Its answers are reviewed before use.",
    },
  },
  Gemini: {
    es: {
      concept:
        "Asistente y familia de modelos de inteligencia artificial de Google, que trabajan con texto, imágenes, audio y código.",
      use: "Sirve para analizar información de distintos formatos y generar contenido. Sus respuestas se revisan antes de usarlas.",
    },
    en: {
      concept:
        "Google's artificial intelligence assistant and model family, working with text, images, audio and code.",
      use: "Suited to analyzing information in different formats and generating content. Its answers are reviewed before use.",
    },
  },
  "GitHub Copilot": {
    es: {
      concept:
        "Asistente de inteligencia artificial de GitHub y Microsoft que sugiere código mientras se programa, dentro del editor.",
      use: "Sirve para completar código, generar pruebas y explicar fragmentos. Las sugerencias las revisa una persona.",
    },
    en: {
      concept:
        "An artificial intelligence assistant from GitHub and Microsoft that suggests code as you program, inside the editor.",
      use: "Suited to completing code, generating tests and explaining snippets. A person reviews the suggestions.",
    },
  },
  Perplexity: {
    es: {
      concept:
        "Buscador con inteligencia artificial que responde preguntas y muestra las fuentes de donde sale cada dato.",
      use: "Sirve para investigar temas y comparar información, verificando las fuentes citadas.",
    },
    en: {
      concept:
        "An AI-powered search engine that answers questions and shows the sources behind each piece of information.",
      use: "Suited to researching topics and comparing information, checking the cited sources.",
    },
  },
  DeepSeek: {
    es: {
      concept:
        "Asistente y familia de modelos de inteligencia artificial de la empresa china DeepSeek, con foco en razonamiento y código.",
      use: "Sirve para analizar problemas y apoyar tareas de programación. Sus respuestas se revisan antes de usarlas.",
    },
    en: {
      concept:
        "An assistant and family of artificial intelligence models from the Chinese company DeepSeek, focused on reasoning and code.",
      use: "Suited to analyzing problems and supporting programming tasks. Its answers are reviewed before use.",
    },
  },
  Grok: {
    es: {
      concept: "Asistente de inteligencia artificial de xAI, integrado en la red social X.",
      use: "Sirve para consultas generales y para consultar temas de actualidad. Sus respuestas se revisan antes de usarlas.",
    },
    en: {
      concept:
        "An artificial intelligence assistant from xAI, integrated into the social network X.",
      use: "Suited to general questions and checking current topics. Its answers are reviewed before use.",
    },
  },
};
