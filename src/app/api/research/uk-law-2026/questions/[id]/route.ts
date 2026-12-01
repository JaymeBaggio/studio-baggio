import type { LawQuestionDetail } from "@/components/research/law-report-explorers";
import { lawQuestions } from "@/lib/law-report-questions";

// Per-question drawer detail for /research/uk-law-2026, built once as static JSON.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return lawQuestions.map((question) => ({ id: question.id }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const question = lawQuestions.find((item) => item.id === id);
  if (!question) return new Response("Not found", { status: 404 });
  const detail: LawQuestionDetail = { firms: question.firms, topSources: question.topSources };
  return Response.json(detail, { headers: { "X-Robots-Tag": "noindex" } });
}
