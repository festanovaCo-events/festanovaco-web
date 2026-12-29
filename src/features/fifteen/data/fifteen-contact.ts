import { CONTACT_EMAIL, whatsappUrl } from "@/shared/config/contact";
import { ROUTES } from "@/shared/config/routes";
import type { ContactPanelProps } from "@/shared/types/contact-panel.types";

const FIFTEEN_WHATSAPP_MESSAGE =
  "Hola FestanovaCo, quiero una invitación digital para unos quince años";

export const fifteenContactPanel: ContactPanelProps = {
  title: "¿Quieres un modelo a tu medida?",
  description:
    "Si tienes colores o quieres adaptar un modelo de la colección, escríbenos y lo armamos para tus quince.",
  whatsappHref: whatsappUrl(FIFTEEN_WHATSAPP_MESSAGE),
  whatsappLabel: "Escríbenos por WhatsApp",
  secondaryHref: `mailto:${CONTACT_EMAIL}`,
  secondaryLabel: "Escríbenos por correo",
  footnote: "FestanovaCo · Invitaciones de quince",
};

export function modelContactPanel(
  modelName: string,
  whatsappHref: string,
): ContactPanelProps {
  return {
    title: `¿Te gustó el modelo ${modelName}?`,
    description:
      "Escríbenos por WhatsApp o por correo. Te decimos plazo, precio y cómo lo adaptamos a tus quince.",
    whatsappHref,
    whatsappLabel: "Pedir este modelo",
    secondaryHref: ROUTES.fifteenCatalog,
    secondaryLabel: "Ver otros modelos",
    footnote: "FestanovaCo · Invitaciones de quince",
  };
}
