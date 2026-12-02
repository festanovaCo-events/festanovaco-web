import type { FifteenTemplate } from "../types/fifteen-templates.types";

export function getFifteenTemplates(demoHrefs: string[]): FifteenTemplate[] {
  const demoHref01 = demoHrefs[0];

  return [
    {
      id: "carta-rosa",
      number: "01",
      name: "Carta Rosa",
      celebrantName: "Paola Sofía",
      dateExample: "26.09.2026",
      locationExample: "Atotonilco el Grande · Hidalgo",
      styleTag: "Rosa & Carta",
      category: "romantic",
      description:
        "Carta rosa para los XV de Paola Sofía: misa en Atotonilco el Grande, recepción, itinerario con vals, padres, padrinos y confirmación.",
      isAvailable: Boolean(demoHref01),
      badge: demoHref01 ? "Demo en Vivo" : "Próximamente",
      previewImage: "/images/templates/xv-m01-preview.jpg",
      theme: {
        accent: "#D08B9A",
        accentGradient: "from-[#E7B3C0] via-[#D08B9A] to-[#A86C7C]",
        glowColor: "rgba(208, 139, 154, 0.35)",
        pillBg: "bg-[#D08B9A] text-white",
        borderHover: "hover:border-accent",
      },
      features: [
        "Apertura en carta",
        "Misa y recepción",
        "Itinerario con vals",
        "Mesa de regalos",
      ],
      demoHref: demoHref01,
      whatsappMessage:
        "Hola FestanovaCo, me encanta el modelo 'Carta Rosa (Paola Sofía)' y quisiera recibir asesoría y cotización para unos quince años.",
      story:
        "Carta en rosa para los XV de Paola Sofía, el 26 de septiembre de 2026. La misa es en el Templo y Convento de San Agustín, en Atotonilco el Grande, y la recepción en el Salón & Spa Los Arcos. La página presenta a padres y padrinos, el itinerario de la tarde y la confirmación de asistencia.",
      colors: [
        { name: "Rosa", hex: "#D08B9A", role: "Color principal, títulos y botones" },
        { name: "Rosa Suave", hex: "#E7B3C0", role: "Fondos y acentos claros" },
        { name: "Malva", hex: "#A86C7C", role: "Contraste y estados oscuros" },
        { name: "Tinta", hex: "#4E3B40", role: "Texto de lectura" },
      ],
      music: {
        title: "Música de fondo",
        artist: "Se carga por invitación",
        genre: "Ambiente",
        vibe: "La carta se abre y el invitado elige si la visita suena con música.",
        playback: "Entra con o sin música",
      },
      photoCapacity: {
        stats: [
          { count: 4, label: "Retratos" },
          { count: 1, label: "Portada" },
          { count: 1, label: "Cierre" },
        ],
        description:
          "Cuatro retratos de la quinceañera: de pie, sentada, de espaldas y el retrato de portada. El itinerario es de horarios y no lleva fotos.",
      },
      includedModules: [
        {
          title: "Apertura en carta",
          description: "La invitación se abre como una carta y deja elegir si entra la música.",
          tag: "Portada",
        },
        {
          title: "Portada y cuenta regresiva",
          description: "Nombre de Paola Sofía, la frase de bienvenida y el tiempo que falta para el 26 de septiembre de 2026.",
          tag: "Tiempo",
        },
        {
          title: "Padres y padrinos",
          description: "Sebastian Gonzales Arnez y Nayeli Torrez Claros, con sus padrinos Zinedine Flores Indra y Cindy Lopez Acuña.",
          tag: "Familia",
        },
        {
          title: "Misa y recepción",
          description: "Templo de San Agustín a las 2:00 p. m. y Salón & Spa Los Arcos a las 3:30 p. m., con mapa y calendario.",
          tag: "Mapas",
        },
        {
          title: "Itinerario",
          description: "Celebración religiosa, recepción, comida, vals y baile, de 2:00 p. m. a 8:00 p. m.",
          tag: "Horarios",
        },
        {
          title: "Vestimenta, regalos y confirmación",
          description: "Etiqueta formal, rosa reservado para la quinceañera, mesa en Liverpool y RSVP antes del 20 de septiembre.",
          tag: "RSVP",
        },
      ],
      customizationNotes: [
        "Nombre, padres, padrinos, fecha y lugares se cambian con los datos de la celebración.",
        "La música de fondo se sustituye por el archivo de la quinceañera.",
        "Los retratos, el hashtag y el mensaje de la mesa de regalos se reemplazan.",
        "La paleta activa es rosa: principal, suave, malva y tinta.",
      ],
    },
  ];
}

export function getFifteenTemplateById(
  id: string,
  demoHrefs: string[],
): FifteenTemplate | undefined {
  return getFifteenTemplates(demoHrefs).find((template) => template.id === id);
}

export function getAllFifteenTemplateIds(): string[] {
  return getFifteenTemplates([]).map((template) => template.id);
}
