import { CONTACT_EMAIL, whatsappUrl } from "@/shared/config/contact";
import { ROUTES } from "@/shared/config/routes";
import type { ContactPanelProps } from "@/shared/types/contact-panel.types";

const WEDDING_WHATSAPP_MESSAGE =
  "Hola FestanovaCo, quiero una invitación digital para mi boda";

export const weddingContactPanel: ContactPanelProps = {
  title: "¿Quieres un modelo a tu medida?",
  description:
    "Si tienes colores, monograma o quieres adaptar uno de la colección, escríbenos y lo armamos para tu boda.",
  whatsappHref: whatsappUrl(WEDDING_WHATSAPP_MESSAGE),
  whatsappLabel: "Escríbenos por WhatsApp",
  secondaryHref: `mailto:${CONTACT_EMAIL}`,
  secondaryLabel: "Escríbenos por correo",
  footnote: "FestanovaCo · Invitaciones de boda",
};

export function modelContactPanel(
  modelName: string,
  whatsappHref: string,
): ContactPanelProps {
  return {
    title: `¿Te gustó el modelo ${modelName}?`,
    description:
      "Escríbenos por WhatsApp o por correo. Te decimos plazo, precio y cómo lo adaptamos a tu boda.",
    whatsappHref,
    whatsappLabel: "Pedir este modelo",
    secondaryHref: ROUTES.weddingCatalog,
    secondaryLabel: "Ver otros modelos",
    footnote: "FestanovaCo · Invitaciones de boda",
  };
}
