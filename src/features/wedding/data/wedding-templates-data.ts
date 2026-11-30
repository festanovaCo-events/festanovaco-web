import type { WeddingTemplate } from "../types/wedding-templates.types";

export function getWeddingTemplates(demoHrefs: string[]): WeddingTemplate[] {
  const demoHref01 = demoHrefs[0];
  const demoHref02 = demoHrefs[1];
  const demoHref03 = demoHrefs[2];
  const demoHref04 = demoHrefs[3];
  const demoHref05 = demoHrefs[4];

  return [
    {
      id: "jorge-yina-signature",
      number: "01",
      name: "Cartagena Romance",
      couplesNames: "Jorge & Yina",
      dateExample: "12.09.2026",
      locationExample: "Cartagena de Indias · Colombia",
      styleTag: "Hojas Forest",
      category: "classic",
      description:
        "Invitación de Jorge y Yina con tema Hojas Forest: portada en video, cuenta regresiva, ceremonia y fiesta en Cartagena, retratos y confirmación.",
      isAvailable: Boolean(demoHref01),
      badge: demoHref01 ? "Demo en Vivo" : "Próximamente",
      previewImage: "/images/templates/wedding-demo-preview.jpg",
      theme: {
        accent: "#4A6360",
        accentGradient: "from-[#BFA880] via-[#4A6360] to-[#2f4643]",
        glowColor: "rgba(74, 99, 96, 0.35)",
        pillBg: "bg-[#4A6360] text-white",
        borderHover: "hover:border-accent",
      },
      features: [
        "Portada con video",
        "Cuenta regresiva",
        "Ceremonia y fiesta",
        "Retratos y confirmación",
      ],
      demoHref: demoHref01,
      whatsappMessage:
        "Hola FestanovaCo, me encanta el modelo 'Cartagena Romance (Jorge & Yina)' y quisiera recibir asesoría y cotización para mi boda.",
      story:
        "Tema Hojas Forest para la boda de Jorge y Yina. La portada une video e imagen, sigue una cuenta regresiva y abre la ceremonia en la Parroquia Cristo Sacerdote y la fiesta en Los Alpes Social Hall, ambas en Cartagena, con mapa y calendario.",
      colors: [
        { name: "Verde Salvia", hex: "#4A6360", role: "Color principal, títulos y botones" },
        { name: "Oro Arena", hex: "#BFA880", role: "Acento de tarjetas y detalles" },
        { name: "Marfil", hex: "#FAF7F3", role: "Fondo de la invitación" },
        { name: "Verde Profundo", hex: "#2F4643", role: "Contraste y estados oscuros" },
      ],
      music: {
        title: "Música de fondo",
        artist: "A elección de la pareja",
        genre: "Ambiente",
        vibe: "Al entrar se elige si suena. En la fiesta el invitado también puede sugerir una canción.",
        playback: "Entra con o sin música",
      },
      photoCapacity: {
        stats: [
          { count: 7, label: "Retratos" },
          { count: 1, label: "Portada" },
          { count: 1, label: "Video" },
        ],
        description:
          "Siete retratos en la galería, una imagen de portada y un video de fondo. Ceremonia y fiesta se muestran como tarjetas, sin fotos en el itinerario.",
      },
      includedModules: [
        {
          title: "Portada con video",
          description: "Imagen y video de fondo con los nombres de Jorge y Yina y la fecha 12.09.2026.",
          tag: "Portada",
        },
        {
          title: "Cuenta regresiva",
          description: "Días, horas, minutos y segundos hasta el sábado 12 de septiembre de 2026.",
          tag: "Tiempo",
        },
        {
          title: "Ceremonia y fiesta",
          description: "Parroquia Cristo Sacerdote a las 16:00 y Los Alpes Social Hall a las 19:30, con mapa y calendario.",
          tag: "Mapas",
        },
        {
          title: "Retratos",
          description: "Galería de siete fotos con vista ampliada.",
          tag: "Galería",
        },
        {
          title: "Vestuario, tips y canción",
          description: "Etiqueta elegante formal, nota sobre el blanco reservado a la novia y opción de sugerir una canción.",
          tag: "Invitados",
        },
        {
          title: "Sobres, Instagram y confirmación",
          description: "Lluvia de sobres, hashtag #Jorge&Yina y confirmación de asistencia con cupos.",
          tag: "RSVP",
        },
      ],
      customizationNotes: [
        "Nombres, fecha, lugares, cita y textos salen de los datos de esta invitación.",
        "La música de fondo se cambia por el archivo de la pareja.",
        "Los siete retratos, el hashtag y el mensaje de lluvia de sobres se reemplazan.",
        "La paleta activa es Hojas Forest: verde salvia, oro arena y marfil.",
      ],
    },
    {
      id: "botanical-serenade",
      number: "02",
      name: "Botanical Serenade",
      couplesNames: "Jorge & Yina",
      dateExample: "12.09.2026",
      locationExample: "Cartagena de Indias · Colombia",
      styleTag: "Botánico & Eucalipto",
      category: "botanical",
      description:
        "La misma boda de Jorge y Yina en Cartagena, compuesta con eucalipto, padres, itinerario, pases reservados y aviso de solo adultos.",
      isAvailable: Boolean(demoHref02),
      badge: demoHref02 ? "Demo en Vivo" : "Próximamente",
      previewImage: "/images/templates/wedding-m02-preview.jpg",
      theme: {
        accent: "#3A4A3E",
        accentGradient: "from-[#4A5D4E] via-[#3A4A3E] to-[#2F3B2F]",
        glowColor: "rgba(58, 74, 62, 0.35)",
        pillBg: "bg-[#3A4A3E] text-white",
        borderHover: "hover:border-accent",
      },
      features: [
        "Ilustraciones de eucalipto",
        "Padres e itinerario",
        "Pases reservados",
        "Solo adultos",
      ],
      demoHref: demoHref02,
      whatsappMessage:
        "Hola FestanovaCo, me gustaría apartar o solicitar información sobre el modelo 'Botanical Serenade' para mi boda.",
      story:
        "Otra lectura de la boda de Jorge y Yina en Cartagena. La página abre con eucalipto, presenta a los padres, cita Colosenses 3:14-15 y recorre ceremonia, recepción, itinerario, pases, lluvia de sobres y el aviso de solo adultos.",
      colors: [
        { name: "Verde Bosque", hex: "#3A4A3E", role: "Títulos, botones y bloques" },
        { name: "Salvia", hex: "#4A5D4E", role: "Acentos y filetes" },
        { name: "Lino", hex: "#ECEBE6", role: "Fondo de la página" },
        { name: "Oro Arena", hex: "#BFA880", role: "Acento del tema Hojas Forest" },
      ],
      music: {
        title: "Música de fondo",
        artist: "A elección de la pareja",
        genre: "Ambiente",
        vibe: "La bienvenida pide elegir si la visita suena con música.",
        playback: "Entra con o sin música",
      },
      photoCapacity: {
        stats: [
          { count: 1, label: "Portada" },
          { count: 1, label: "Cierre" },
          { count: 2, label: "Eucalipto" },
        ],
        description:
          "Una foto de portada, una de cierre y dos ilustraciones de eucalipto. El itinerario es de horarios y no lleva fotos.",
      },
      includedModules: [
        {
          title: "Portada botánica",
          description: "Monograma, foto de la pareja e ilustraciones de eucalipto.",
          tag: "Portada",
        },
        {
          title: "Invitación y padres",
          description: "Cita bíblica, padres de Jorge y de Yina, y la frase de honor para invitar.",
          tag: "Carta",
        },
        {
          title: "Ceremonia y recepción",
          description: "Parroquia Cristo Sacerdote a las 5:00 p. m. y Los Alpes Social Hall a las 7:30 p. m., con mapa.",
          tag: "Mapas",
        },
        {
          title: "Itinerario",
          description: "Iglesia, cóctel, entrada de novios, banquete, fiesta y despedida, de 5:00 p. m. a 3:30 a. m.",
          tag: "Horarios",
        },
        {
          title: "Pases reservados",
          description: "Muestra cuántos lugares quedan apartados para el invitado.",
          tag: "Cupos",
        },
        {
          title: "Regalos, confirmación y solo adultos",
          description: "Lluvia de sobres, confirmación de asistencia y el aviso de celebración solo para adultos.",
          tag: "RSVP",
        },
      ],
      customizationNotes: [
        "Nombres, padres, fecha, lugares y la cita se cambian con los datos de la boda.",
        "La música de fondo se sustituye por el archivo de la pareja.",
        "Las fotos de portada y cierre y las ilustraciones de eucalipto se reemplazan.",
        "El itinerario, los pases y el texto de solo adultos se editan por invitación.",
      ],
    },
    {
      id: "minimalist-couture",
      number: "03",
      name: "Emerald Gold",
      couplesNames: "Sophia & Daniel",
      dateExample: "24.08.2025",
      locationExample: "St. Mary's Church · Botanical Garden",
      styleTag: "Carta & Esmeralda",
      category: "classic",
      description:
        "Carta en inglés para Sophia y Daniel: tema Emerald Gold, ceremonia y recepción, timeline, vestimenta, regalo con QR y datos para el invitado.",
      isAvailable: Boolean(demoHref03),
      badge: demoHref03 ? "Demo en Vivo" : "Próximamente",
      previewImage: "/images/templates/wedding-m03-preview.jpg",
      theme: {
        accent: "#0B2E2A",
        accentGradient: "from-[#C9A84C] via-[#0B2E2A] to-[#071F1C]",
        glowColor: "rgba(11, 46, 42, 0.35)",
        pillBg: "bg-[#0B2E2A] text-white",
        borderHover: "hover:border-accent",
      },
      features: [
        "Apertura en carta",
        "Timeline del día",
        "Dress code",
        "Regalo con QR",
      ],
      demoHref: demoHref03,
      whatsappMessage:
        "Hola FestanovaCo, me interesa el modelo 'Emerald Gold (Sophia & Daniel)' para mi matrimonio.",
      story:
        "Carta en inglés con el tema Emerald Gold. Sophia y Daniel se casan el sábado 24 de agosto de 2025: ceremonia en St. Mary's Catholic Church y recepción en The Botanical Garden. La página sigue con timeline, vestimenta, regalo y datos para quien viaja.",
      colors: [
        { name: "Esmeralda", hex: "#0B2E2A", role: "Títulos, botones y monograma" },
        { name: "Oro", hex: "#C9A84C", role: "Filetes, separador y acentos" },
        { name: "Crema", hex: "#F7F3EB", role: "Fondo de la carta" },
        { name: "Tinta", hex: "#1F2A27", role: "Texto de lectura" },
      ],
      music: {
        title: "Love Me Like You Do",
        artist: "Ellie Goulding",
        genre: "Pop",
        vibe: "La portada invita a dejar el tema sonando durante la visita.",
        playback: "Tema fijo del modelo",
      },
      photoCapacity: {
        stats: [
          { count: 1, label: "Portada" },
          { count: 1, label: "Cierre" },
          { count: 3, label: "Ilustraciones" },
        ],
        description:
          "Una foto de portada, una de cierre, más corona, hoja y floritura. El timeline del día no usa fotografías.",
      },
      includedModules: [
        {
          title: "Apertura en carta",
          description: "La invitación se abre como una carta antes de mostrar la página.",
          tag: "Portada",
        },
        {
          title: "Ceremonia y recepción",
          description: "St. Mary's a las 4:00 p. m. y The Botanical Garden a las 6:00 p. m., con mapa y calendario.",
          tag: "Mapas",
        },
        {
          title: "Timeline",
          description: "Ceremonia, fotos y cóctel, cena, baile y despedida con luces, hasta las 11:00 p. m.",
          tag: "Horarios",
        },
        {
          title: "Código de vestimenta",
          description: "Semi formal, con cinco tonos de referencia para los invitados.",
          tag: "Etiqueta",
        },
        {
          title: "Regalo con QR",
          description: "Mensaje de contribución y código para escanear.",
          tag: "Regalos",
        },
        {
          title: "Invitado y confirmación",
          description: "Transporte, hotel, hashtag #SophiaAndDaniel2025 y RSVP antes del 10 de julio de 2025.",
          tag: "RSVP",
        },
      ],
      customizationNotes: [
        "Nombres, fecha, lugares y textos de la carta se adaptan a la pareja.",
        "El tema musical del modelo es Love Me Like You Do y se puede sustituir.",
        "La paleta Emerald Gold y los cinco tonos del dress code se ajustan a la papelería.",
        "Transporte, hotel, hashtag y el QR del regalo se cargan por invitación.",
      ],
    },
    {
      id: "carta-terracota",
      number: "04",
      name: "Carta Terracota",
      couplesNames: "Carlos & Camila",
      dateExample: "19.12.2026",
      locationExample: "Salón de Eventos Jardín · Coatzacoalcos",
      styleTag: "Boho & Terracota",
      category: "classic",
      description:
        "Carta con sello de lacre para Carlos y Camila: florales, padres, cuenta regresiva, recepción en Coatzacoalcos, itinerario y vestimenta.",
      isAvailable: Boolean(demoHref04),
      badge: demoHref04 ? "Demo en Vivo" : "Próximamente",
      previewImage: "/images/templates/wedding-m04-preview.jpg",
      theme: {
        accent: "#B05E3C",
        accentGradient: "from-[#C4A574] via-[#B05E3C] to-[#8A4A2F]",
        glowColor: "rgba(176, 94, 60, 0.35)",
        pillBg: "bg-[#B05E3C] text-white",
        borderHover: "hover:border-accent",
      },
      features: [
        "Sello de lacre",
        "Florales boho",
        "Cuenta regresiva",
        "Una sola recepción",
      ],
      demoHref: demoHref04,
      whatsappMessage:
        "Hola FestanovaCo, me encanta el modelo 'Carta Terracota (Carlos & Camila)' y quisiera recibir asesoría y cotización para mi boda.",
      story:
        "Carta boho del tema Boho Terracota. Carlos y Camila celebran el 19 de diciembre de 2026 en el Salón de Eventos Jardín, en Coatzacoalcos. La portada reúne cita, padres, monograma y cuenta regresiva; después vienen la recepción, el itinerario y la vestimenta.",
      colors: [
        { name: "Terracota", hex: "#B05E3C", role: "Color principal, botones y acentos" },
        { name: "Oro Arena", hex: "#C4A574", role: "Filetes y detalles suaves" },
        { name: "Café Tinta", hex: "#3D2E26", role: "Títulos y monograma" },
        { name: "Crema Magnolia", hex: "#F7F1E8", role: "Fondo de la carta" },
      ],
      music: {
        title: "Música de fondo",
        artist: "Se carga por invitación",
        genre: "Ambiente",
        vibe: "La carta se abre con el sello y el invitado elige si suena música. Este modelo no trae un tema con nombre.",
        playback: "Sin tema fijo",
      },
      photoCapacity: {
        stats: [
          { count: 1, label: "Portada" },
          { count: 2, label: "Recepción" },
          { count: 1, label: "Cierre" },
        ],
        description:
          "Cuatro fotos de la pareja: portada, recepción, detalle y cierre. El itinerario es de horarios y los florales son ilustración.",
      },
      includedModules: [
        {
          title: "Apertura con sello de lacre",
          description: "La carta se abre al tocar el sello y deja elegir si entra la música.",
          tag: "Portada",
        },
        {
          title: "Portada, padres y cuenta regresiva",
          description: "Cita de Colosenses 3:14, padres de Camila y de Carlos, monograma y reloj hasta la boda.",
          tag: "Carta",
        },
        {
          title: "Recepción e itinerario",
          description: "Salón de Eventos Jardín a las 17:00, con mapa. Luego recepción, entrada, brindis, banquete y fiesta.",
          tag: "Horarios",
        },
        {
          title: "Código de vestimenta",
          description: "Semi formal, con la petición de evitar blanco y beige.",
          tag: "Etiqueta",
        },
        {
          title: "Sobres y transferencia",
          description: "Lluvia de sobres y datos bancarios como sugerencia de regalo.",
          tag: "Regalos",
        },
        {
          title: "Confirmación",
          description: "Pide respuesta antes del 5 de diciembre y cierra con una foto y el agradecimiento.",
          tag: "RSVP",
        },
      ],
      customizationNotes: [
        "Nombres, padres, cita, fecha y el salón se adaptan a la pareja.",
        "El archivo de música se carga en cada invitación; el modelo no fija una canción.",
        "Las cuatro fotos y los florales de magnolia se reemplazan.",
        "Vestimenta, lluvia de sobres y datos de transferencia se editan por boda.",
      ],
    },
    {
      id: "atelier-champagne",
      number: "05",
      name: "Noche Estrellada",
      couplesNames: "Ethan & Olivia",
      dateExample: "18.08.2027",
      locationExample: "Mirador del Observatorio · Bogotá",
      styleTag: "Noche & Observatorio",
      category: "destination",
      description:
        "Invitación de Ethan y Olivia en Bogotá: ceremonia en el observatorio, cena en el Gran Hotel Estelar, historia, galería, cortejo y preguntas.",
      isAvailable: Boolean(demoHref05),
      badge: demoHref05 ? "Demo en Vivo" : "Próximamente",
      previewImage: "/images/templates/wedding-m05-preview.jpg",
      theme: {
        accent: "#1E1B4B",
        accentGradient: "from-[#C9A45C] via-[#1E1B4B] to-[#14122F]",
        glowColor: "rgba(30, 27, 75, 0.35)",
        pillBg: "bg-[#1E1B4B] text-white",
        borderHover: "hover:border-accent",
      },
      features: [
        "Historia en capítulos",
        "Galería",
        "Dos sedes",
        "Cortejo y preguntas",
      ],
      demoHref: demoHref05,
      whatsappMessage:
        "Hola FestanovaCo, me gustaría solicitar informes sobre el modelo 'Noche Estrellada (Ethan & Olivia)'.",
      story:
        "Tema Noche Estrellada para Ethan y Olivia, el 18 de agosto de 2027. La ceremonia es en el Mirador del Observatorio y la cena en el Gran Hotel Estelar, en Bogotá. La página cuenta la historia, muestra la galería, el plan de la noche, el cortejo y las preguntas de los invitados.",
      colors: [
        { name: "Índigo Noche", hex: "#1E1B4B", role: "Color principal, títulos y botones" },
        { name: "Oro Estrella", hex: "#C9A45C", role: "Acentos y separadores" },
        { name: "Marfil", hex: "#F6F1E6", role: "Fondo de la invitación" },
        { name: "Tinta", hex: "#2A2750", role: "Texto de lectura" },
      ],
      music: {
        title: "Música de fondo",
        artist: "Se carga por invitación",
        genre: "Ambiente",
        vibe: "La apertura deja elegir si suena música. El archivo se asigna en cada invitación.",
        playback: "Sin tema fijo",
      },
      photoCapacity: {
        stats: [
          { count: 4, label: "Galería" },
          { count: 1, label: "Portada" },
          { count: 2, label: "Cortejo" },
        ],
        description:
          "Cuatro fotos de galería, una de portada y dos del cortejo. Además hay una en la confirmación y otra en el cierre.",
      },
      includedModules: [
        {
          title: "Apertura y cuenta regresiva",
          description: "La carta se abre al tocarla. Luego vienen la fecha, el calendario y los días que faltan.",
          tag: "Portada",
        },
        {
          title: "Historia en tres capítulos",
          description: "El encuentro en el sendero, el café y la pregunta bajo las estrellas.",
          tag: "Historia",
        },
        {
          title: "Galería",
          description: "Cuatro fotos de la pareja en un recorrido propio.",
          tag: "Galería",
        },
        {
          title: "Plan de la noche y dos sedes",
          description: "Ceremonia, cóctel, transporte, cena y baile, con mapa para el observatorio y el hotel.",
          tag: "Horarios",
        },
        {
          title: "Cortejo",
          description: "Padrinos con nombre, foto y una línea sobre cada uno.",
          tag: "Cortejo",
        },
        {
          title: "Preguntas y confirmación",
          description: "Vestimenta, transporte entre sedes, acompañantes y RSVP antes del 1 de agosto de 2027.",
          tag: "RSVP",
        },
      ],
      customizationNotes: [
        "Nombres, capítulos, fecha y las dos sedes se escriben para cada pareja.",
        "La música se carga por invitación; el modelo no trae una canción fija.",
        "Portada, galería, cortejo, confirmación y cierre usan las fotos de esa boda.",
        "Vestimenta, transporte y el plazo de confirmación se editan en las preguntas.",
      ],
    },
  ];
}

export function getWeddingTemplateById(
  id: string,
  demoHrefs: string[]
): WeddingTemplate | undefined {
  const templates = getWeddingTemplates(demoHrefs);
  return templates.find((template) => template.id === id);
}

export function getAllWeddingTemplateIds(): string[] {
  const templates = getWeddingTemplates([]);
  return templates.map((t) => t.id);
}
