import { CONTACT_EMAIL, whatsappUrl } from "@/shared/config/contact";
import type { ContactPanelProps } from "@/shared/types/contact-panel.types";

const HOME_WHATSAPP_MESSAGE =
  "Hola FestanovaCo, quiero una invitación digital";

export const homeContactPanel: ContactPanelProps = {
  title: "¿Quieres que armemos tu invitación?",
  description:
    "Escríbenos por WhatsApp o por correo. Te decimos modelo, precio y plazo.",
  whatsappHref: whatsappUrl(HOME_WHATSAPP_MESSAGE),
  whatsappLabel: "Escríbenos por WhatsApp",
  secondaryHref: `mailto:${CONTACT_EMAIL}`,
  secondaryLabel: "Escríbenos por correo",
  footnote: "Trabajamos en línea, estés donde estés. La entrega es digital.",
};
