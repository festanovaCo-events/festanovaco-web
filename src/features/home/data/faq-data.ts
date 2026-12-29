import type { FaqIntro, FaqItem } from "@/features/home/types/faq.types";

export const faqIntro: FaqIntro = {
  title: "Preguntas",
  description: "Lo que más nos preguntan antes de pedir una invitación.",
};

export const faqs: FaqItem[] = [
  {
    question: "¿Cómo confirman asistencia mis invitados?",
    answer:
      "Tus invitados escriben su nombre y confirman si van. Pueden anotar acompañantes o restricciones de comida. Las respuestas te llegan ordenadas.",
  },
  {
    question: "¿Pueden abrir la ubicación en Google Maps y Waze?",
    answer:
      "Sí. Hay botones para abrir Waze o Google Maps y llegar a la iglesia, la hacienda o el salón.",
  },
  {
    question: "¿Se puede incluir música y fotos?",
    answer:
      "Sí. Puedes poner la canción que quieras y una galería de fotos de la pareja o de quien celebra.",
  },
  {
    question: "¿Cuánto tarda la entrega?",
    answer:
      "Cuando recibimos tus datos y fotos, te mandamos la primera versión en 24 a 48 horas hábiles.",
  },
  {
    question: "¿Qué pasa si cambia el horario o el lugar?",
    answer:
      "Como es un enlace, actualizamos la información y tus invitados ven el cambio sin que reenvíes nada.",
  },
  {
    question: "¿Se abre en cualquier celular o computador?",
    answer:
      "Sí. Se abre en iPhone, Android o computador, sin instalar ninguna aplicación.",
  },
];
