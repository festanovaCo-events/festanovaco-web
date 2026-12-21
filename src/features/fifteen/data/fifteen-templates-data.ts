import type { FifteenTemplate } from "../types/fifteen-templates.types";

export function getFifteenTemplates(demoHrefs: string[]): FifteenTemplate[] {
  const demoHref01 = demoHrefs[0];
  const demoHref02 = demoHrefs[1];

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
    {
      id: "sello-dorado",
      number: "02",
      name: "Sello Dorado",
      celebrantName: "Ximena",
      dateExample: "29.12.2026",
      locationExample: "Parroquia de San Judas Tadeo · Hacienda Santa Fe",
      styleTag: "Oro & Jardín",
      category: "garden",
      description:
        "Carta dorada para los XV de Ximena: sello de lacre, padres, ceremonia, recepción, vals, cuenta regresiva y confirmación.",
      isAvailable: Boolean(demoHref02),
      badge: demoHref02 ? "Demo en Vivo" : "Próximamente",
      previewImage: "/images/templates/xv-m02-preview.jpg",
      theme: {
        accent: "#C4A15A",
        accentGradient: "from-[#E0C27A] via-[#C4A15A] to-[#A6853D]",
        glowColor: "rgba(196, 161, 90, 0.35)",
        pillBg: "bg-[#C4A15A] text-white",
        borderHover: "hover:border-accent",
      },
      features: [
        "Sello de lacre",
        "Itinerario con vals",
        "Cuenta regresiva",
        "Confirmación",
      ],
      demoHref: demoHref02,
      whatsappMessage:
        "Hola FestanovaCo, me encanta el modelo 'Sello Dorado (Ximena)' y quisiera recibir asesoría y cotización para unos quince años.",
      story:
        "Carta en oro para los XV de Ximena, el 29 de diciembre de 2026. La invitación se abre con un sello de lacre. Luego presenta a sus padres Maria González y Juan Pérez, la ceremonia en la Parroquia de San Judas Tadeo, la recepción en Hacienda Santa Fe, el vals, la cuenta regresiva y la confirmación.",
      colors: [
        { name: "Oro", hex: "#C4A15A", role: "Color principal, títulos y botones" },
        { name: "Oro Profundo", hex: "#A6853D", role: "Contraste y estados oscuros" },
        { name: "Papel", hex: "#FBF8F3", role: "Fondo de la carta" },
        { name: "Tinta", hex: "#5E554E", role: "Texto de lectura" },
      ],
      music: {
        title: "Música de fondo",
        artist: "Se carga por invitación",
        genre: "Ambiente",
        vibe: "El sello se abre y el invitado elige si la visita suena con música.",
        playback: "Entra con o sin música",
      },
      photoCapacity: {
        stats: [
          { count: 3, label: "Retratos" },
          { count: 1, label: "Portada" },
          { count: 1, label: "Sello" },
        ],
        description:
          "Tres retratos de la quinceañera: portada, sentada y de pie entre flores. El sello de lacre y las florituras son ilustración.",
      },
      includedModules: [
        {
          title: "Apertura con sello de lacre",
          description: "La carta se abre al tocar el sello y deja elegir si entra la música.",
          tag: "Portada",
        },
        {
          title: "Portada y padres",
          description: "Nombre de Ximena, la bendición y sus padres Maria González y Juan Pérez.",
          tag: "Familia",
        },
        {
          title: "Ceremonia, recepción y vals",
          description: "Parroquia de San Judas Tadeo a las 5:00 p. m., Hacienda Santa Fe a las 7:00 p. m. y vals a las 9:00 p. m., con mapa.",
          tag: "Mapas",
        },
        {
          title: "Código de vestimenta",
          description: "Etiqueta formal, con el rosa reservado para la quinceañera.",
          tag: "Etiqueta",
        },
        {
          title: "Cuenta regresiva y retratos",
          description: "La frase de Ximena, dos retratos y el tiempo que falta para el 29 de diciembre de 2026.",
          tag: "Tiempo",
        },
        {
          title: "Regalo y confirmación",
          description: "Tu presencia es suficiente, con la opción de un sobre el día del evento, y el botón para confirmar.",
          tag: "RSVP",
        },
      ],
      customizationNotes: [
        "Nombre, padres, fecha y lugares se cambian con los datos de la celebración.",
        "La música de fondo se sustituye por el archivo de la quinceañera.",
        "Los tres retratos, el sello y el mensaje de regalo se reemplazan.",
        "La paleta activa es oro: principal, profundo, papel y tinta.",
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
