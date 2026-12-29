import { CONTACT_EMAIL, whatsappUrl } from "@/shared/config/contact";
import { ROUTES } from "@/shared/config/routes";
import type { ContactPanelProps } from "@/shared/types/contact-panel.types";

const BIRTHDAY_WHATSAPP_MESSAGE =
  "Hola FestanovaCo, quiero una invitación digital para un cumpleaños";

export const birthdayContactPanel: ContactPanelProps = {
  title: "¿Quieres un modelo a tu medida?",
  description:
    "Si tienes colores o quieres adaptar un modelo de la colección, escríbenos y lo armamos para tu cumpleaños.",
  whatsappHref: whatsappUrl(BIRTHDAY_WHATSAPP_MESSAGE),
  whatsappLabel: "Escríbenos por WhatsApp",
  secondaryHref: `mailto:${CONTACT_EMAIL}`,
  secondaryLabel: "Escríbenos por correo",
  footnote: "FestanovaCo · Invitaciones de cumpleaños",
};

export function modelContactPanel(
  modelName: string,
  whatsappHref: string,
): ContactPanelProps {
  return {
    title: `¿Te gustó el modelo ${modelName}?`,
    description:
      "Escríbenos por WhatsApp o por correo. Te decimos plazo, precio y cómo lo adaptamos a tu cumpleaños.",
    whatsappHref,
    whatsappLabel: "Pedir este modelo",
    secondaryHref: ROUTES.birthdayCatalog,
    secondaryLabel: "Ver otros modelos",
    footnote: "FestanovaCo · Invitaciones de cumpleaños",
  };
}
