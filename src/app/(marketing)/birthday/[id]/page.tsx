import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BirthdayTemplateDetail } from "@/features/birthday/components/birthday-template-detail";
import {
  getAllBirthdayTemplateIds,
  getBirthdayTemplateById,
  getBirthdayTemplates,
} from "@/features/birthday/data/birthday-templates-data";
import { getBirthdayDemoHrefs } from "@/shared/config/env";

interface BirthdayDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return getAllBirthdayTemplateIds().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: BirthdayDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const template = getBirthdayTemplateById(id, getBirthdayDemoHrefs());

  if (!template) {
    return {
      title: "Modelo de Cumpleaños no encontrado",
    };
  }

  return {
    title: `Modelo ${template.number}: ${template.name} | FestanovaCo Cumpleaños`,
    description: template.description,
  };
}

export default async function BirthdayTemplateDetailPage({
  params,
}: BirthdayDetailPageProps) {
  const { id } = await params;
  const demoHrefs = getBirthdayDemoHrefs();
  const allTemplates = getBirthdayTemplates(demoHrefs);
  const template = allTemplates.find((item) => item.id === id);

  if (!template) {
    notFound();
  }

  return (
    <BirthdayTemplateDetail template={template} allTemplates={allTemplates} />
  );
}
