import sportsReportData from "@/data/sports-law-report-data.json";
import type { SportsQuestion, SportsQuestionDetail } from "@/components/research/sports-law-report-explorers";

// Per-question drawer detail for /research/uk-sports-law-2026, built once as static JSON.
export const dynamic = "force-static";
export const dynamicParams = false;

const questions = (sportsReportData as unknown as { questions: SportsQuestion[] }).questions;

export function generateStaticParams() {
  return questions.map((question) => ({ id: question.id }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const question = questions.find((item) => item.id === id);
  if (!question) return new Response("Not found", { status: 404 });
  const detail: SportsQuestionDetail = { samples: question.samples, sources: question.sources };
  return Response.json(detail, { headers: { "X-Robots-Tag": "noindex" } });
}
