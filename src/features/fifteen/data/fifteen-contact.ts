import { CONTACT_EMAIL, whatsappUrl } from "@/shared/config/contact";
import { ROUTES } from "@/shared/config/routes";
import type { ContactPanelProps } from "@/shared/types/contact-panel.types";

const FIFTEEN_WHATSAPP_MESSAGE =
  "Hola FestanovaCo, quisiera asesoría para las invitaciones digitales de unos quince años";

export const fifteenContactPanel: ContactPanelProps = {
  badge: "Atención Personalizada para Quinceañeras",
  title: "¿Deseas una invitación 100% personalizada?",
  description:
    "Si tienes una paleta de color específica o quieres adaptar el modelo de la colección, escríbenos y creamos la invitación para tus quince.",
  whatsappHref: whatsappUrl(FIFTEEN_WHATSAPP_MESSAGE),
  whatsappLabel: "Hablar con un asesor por WhatsApp",
  secondaryHref: `mailto:${CONTACT_EMAIL}`,
  secondaryLabel: "Escríbenos por Correo",
  footnote: "FestanovaCo • Papelería Digital & Experiencias Web de 15 Años",
};

export function modelContactPanel(
  modelName: string,
  whatsappHref: string,
): ContactPanelProps {
  return {
    badge: "Atención Directa • Respuesta Rápida",
    title: `¿Te gustó el modelo ${modelName}?`,
    description:
      "Escríbenos directamente a WhatsApp o envíanos un correo para consultar fecha de entrega, cotización y opciones de personalización para tus quince.",
    whatsappHref,
    whatsappLabel: "Pedir Asesoría para este Modelo",
    secondaryHref: ROUTES.fifteenCatalog,
    secondaryLabel: "Ver Otros Modelos",
    footnote: "FestanovaCo • Papelería Digital & Experiencias Web de 15 Años",
  };
}
