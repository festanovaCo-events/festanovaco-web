import type { BirthdayTemplate } from "../types/birthday-templates.types";

export function getBirthdayTemplates(demoHrefs: string[]): BirthdayTemplate[] {
  const demoHref01 = demoHrefs[0];

  return [
    {
      id: "carta-azul",
      number: "01",
      name: "Carta Azul",
      celebrantName: "Katherina",
      dateExample: "26.03.2027",
      locationExample: "Recepción · 9:30 p. m.",
      styleTag: "Azul & Formal",
      category: "formal",
      description:
        "Carta azul para los 20 años de Katherina: apertura con música, calendario, recepción, cuenta regresiva, vestimenta, regalo y confirmación.",
      isAvailable: Boolean(demoHref01),
      badge: demoHref01 ? "Demo en Vivo" : "Próximamente",
      previewImage: "/images/templates/birthday-m01-preview.jpg",
      theme: {
        accent: "#5B7C99",
        accentGradient: "from-[#8AA4BB] via-[#5B7C99] to-[#3D5870]",
        glowColor: "rgba(91, 124, 153, 0.35)",
        pillBg: "bg-[#5B7C99] text-white",
        borderHover: "hover:border-accent",
      },
      features: [
        "Apertura con música",
        "Calendario y cuenta regresiva",
        "Recepción con mapa",
        "Confirmación",
      ],
      demoHref: demoHref01,
      whatsappMessage:
        "Hola FestanovaCo, me encanta el modelo 'Carta Azul (Katherina)' y quisiera recibir asesoría y cotización para un cumpleaños.",
      story:
        "Carta en azul para los 20 años de Katherina, el 26 de marzo de 2027. La invitación se abre eligiendo si entra la música. Luego presenta el mensaje de bienvenida, el calendario del gran día, la recepción de 9:30 p. m. a 5:00 a. m., la cuenta regresiva, la etiqueta formal, la sugerencia de regalo y la confirmación.",
      colors: [
        { name: "Azul", hex: "#5B7C99", role: "Color principal, títulos y botones" },
        { name: "Azul Suave", hex: "#8AA4BB", role: "Fondos y acentos claros" },
        { name: "Azul Profundo", hex: "#3D5870", role: "Contraste y estados oscuros" },
        { name: "Tinta", hex: "#3A4A58", role: "Texto de lectura" },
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
          { count: 1, label: "Retrato" },
          { count: 1, label: "Portada" },
          { count: 1, label: "Cierre" },
        ],
        description:
          "Un retrato de la festejada en la portada. El calendario, la recepción y la cuenta regresiva no llevan fotos.",
      },
      includedModules: [
        {
          title: "Apertura con música",
          description: "La invitación se abre y deja elegir si entra la música de fondo.",
          tag: "Portada",
        },
        {
          title: "Portada y mensaje",
          description: "Nombre de Katherina, los veinte años y la frase de bienvenida.",
          tag: "Bienvenida",
        },
        {
          title: "Calendario y recepción",
          description: "Viernes 26 de marzo de 2027, recepción a las 9:30 p. m., con mapa y agenda.",
          tag: "Mapas",
        },
        {
          title: "Cuenta regresiva",
          description: "El tiempo que falta para el 26 de marzo de 2027.",
          tag: "Tiempo",
        },
        {
          title: "Código de vestimenta",
          description: "Etiqueta formal elegante para la noche.",
          tag: "Etiqueta",
        },
        {
          title: "Regalo y confirmación",
          description: "La presencia es lo principal, con datos para un presente, y el botón para confirmar antes del 12 de marzo.",
          tag: "RSVP",
        },
      ],
      customizationNotes: [
        "Nombre, fecha, horario y lugar se cambian con los datos de la celebración.",
        "La música de fondo se sustituye por el archivo de la fiesta.",
        "El retrato, el mensaje de regalo y la fecha límite de confirmación se reemplazan.",
        "La paleta activa es azul: principal, suave, profundo y tinta.",
      ],
    },
  ];
}

export function getBirthdayTemplateById(
  id: string,
  demoHrefs: string[],
): BirthdayTemplate | undefined {
  return getBirthdayTemplates(demoHrefs).find((template) => template.id === id);
}

export function getAllBirthdayTemplateIds(): string[] {
  return getBirthdayTemplates([]).map((template) => template.id);
}
