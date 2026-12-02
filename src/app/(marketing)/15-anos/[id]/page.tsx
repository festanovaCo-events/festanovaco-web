import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FifteenTemplateDetail } from "@/features/fifteen/components/fifteen-template-detail";
import {
  getAllFifteenTemplateIds,
  getFifteenTemplateById,
  getFifteenTemplates,
} from "@/features/fifteen/data/fifteen-templates-data";
import { getFifteenDemoHrefs } from "@/shared/config/env";

interface FifteenDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return getAllFifteenTemplateIds().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: FifteenDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const template = getFifteenTemplateById(id, getFifteenDemoHrefs());

  if (!template) {
    return {
      title: "Modelo de 15 Años no encontrado",
    };
  }

  return {
    title: `Modelo ${template.number}: ${template.name} | FestanovaCo 15 Años`,
    description: template.description,
  };
}

export default async function FifteenTemplateDetailPage({
  params,
}: FifteenDetailPageProps) {
  const { id } = await params;
  const demoHrefs = getFifteenDemoHrefs();
  const allTemplates = getFifteenTemplates(demoHrefs);
  const template = allTemplates.find((item) => item.id === id);

  if (!template) {
    notFound();
  }

  return (
    <FifteenTemplateDetail template={template} allTemplates={allTemplates} />
  );
}
