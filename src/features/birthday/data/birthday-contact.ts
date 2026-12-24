import { CONTACT_EMAIL, whatsappUrl } from "@/shared/config/contact";
import { ROUTES } from "@/shared/config/routes";
import type { ContactPanelProps } from "@/shared/types/contact-panel.types";

const BIRTHDAY_WHATSAPP_MESSAGE =
  "Hola FestanovaCo, quisiera asesoría para las invitaciones digitales de un cumpleaños";

export const birthdayContactPanel: ContactPanelProps = {
  badge: "Atención Personalizada para Celebraciones",
  title: "¿Deseas una invitación 100% personalizada?",
  description:
    "Si tienes una paleta de color específica o quieres adaptar el modelo de la colección, escríbenos y creamos la invitación para tu cumpleaños.",
  whatsappHref: whatsappUrl(BIRTHDAY_WHATSAPP_MESSAGE),
  whatsappLabel: "Hablar con un asesor por WhatsApp",
  secondaryHref: `mailto:${CONTACT_EMAIL}`,
  secondaryLabel: "Escríbenos por Correo",
  footnote: "FestanovaCo • Papelería Digital & Experiencias Web de Cumpleaños",
};

export function modelContactPanel(
  modelName: string,
  whatsappHref: string,
): ContactPanelProps {
  return {
    badge: "Atención Directa • Respuesta Rápida",
    title: `¿Te gustó el modelo ${modelName}?`,
    description:
      "Escríbenos directamente a WhatsApp o envíanos un correo para consultar fecha de entrega, cotización y opciones de personalización para tu cumpleaños.",
    whatsappHref,
    whatsappLabel: "Pedir Asesoría para este Modelo",
    secondaryHref: ROUTES.birthdayCatalog,
    secondaryLabel: "Ver Otros Modelos",
    footnote: "FestanovaCo • Papelería Digital & Experiencias Web de Cumpleaños",
  };
}
