import lawReportData from "@/data/law-report-data.json";
import type { LawQuestion } from "@/components/research/law-report-explorers";

// The capture recorded this firm as "Lawrence Stephens", while the Legal 500
// comparison row uses "Lawrence Stephens Solicitors". These reviewed counts
// restore the five exact-name recommendations that the original merge omitted.
export const lawrenceStephensRecommendationCounts: Record<string, number> = {
  "LAW-SPT-01": 2,
  "LAW-SPT-02": 2,
  "LAW-SPT-03": 1
};

function withLawrenceStephensRecommendations(source: LawQuestion[]): LawQuestion[] {
  return source.map((question) => {
    const count = lawrenceStephensRecommendationCounts[question.id];
    if (!count) return question;

    const named = question.named.some((firm) => firm.name === "Lawrence Stephens")
      ? question.named
      : [...question.named, { name: "Lawrence Stephens", count }]
          .sort((left, right) => right.count - left.count || left.name.localeCompare(right.name, "en-GB"));
    const firms = question.firms.some((firm) => firm.name === "Lawrence Stephens")
      ? question.firms
      : [
          ...question.firms,
          {
            name: "Lawrence Stephens",
            namedAnswers: count,
            citedAnswers: 0,
            citationInstances: 0,
            pages: []
          }
        ];

    return { ...question, named, firms };
  });
}

// Full question records, with the reviewed Lawrence Stephens counts applied. The page ships
// summaries; the drawer detail route serves firms and sources per question.
export const lawQuestions = withLawrenceStephensRecommendations(lawReportData.questions as LawQuestion[]);
