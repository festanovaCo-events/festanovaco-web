import type {
  HowItWorksIntro,
  HowItWorksStep,
} from "@/features/home/types/how-it-works.types";

export const howItWorksIntro: HowItWorksIntro = {
  title: "Cómo pedir tu invitación",
  description:
    "Eliges el modelo, nos pasas los datos y recibes el enlace para enviar.",
};

export const howItWorksSteps: HowItWorksStep[] = [
  {
    number: "01",
    title: "Elige el modelo",
    description:
      "Mira las invitaciones de boda, quince o cumpleaños y quédate con el estilo que te guste.",
  },
  {
    number: "02",
    title: "Nos pasas los datos",
    description:
      "Fecha, fotos, música, itinerario, vestimenta y el lugar de la celebración.",
  },
  {
    number: "03",
    title: "Envías el enlace",
    description:
      "Te llega la invitación lista para WhatsApp. Tus invitados confirman desde ahí.",
  },
];
