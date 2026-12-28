export const FLEET_SIZES = [
  "1 aircraft (Single-Pilot)",
  "2–5 aircraft",
  "6–10 aircraft",
  "11+ aircraft",
] as const;

export const ROLES = [
  "Owner / Accountable Executive",
  "Director of Operations",
  "Chief Pilot",
  "Director of Safety / Other",
] as const;

export const SMS_STATUSES = [
  "No written SMS yet",
  "SMS manual drafted, not yet implemented",
  "SMS Voluntary Program letter on file",
  "Part 5 SMS in progress",
  "Other / not sure",
] as const;

export const READINESS_QUESTIONS = [
  {
    id: "authorizedBefore2024",
    prompt:
      "Was your Part 135 certificate issued before May 28, 2024?",
  },
  {
    id: "writtenManual",
    prompt: "Do you have a written SMS manual aligned to 14 CFR Part 5?",
  },
  {
    id: "hazardReporting",
    prompt: "Do crews have an active hazard reporting form they actually use?",
  },
  {
    id: "accountableExecutive",
    prompt: "Has the operator designated an Accountable Executive for the SMS?",
  },
  {
    id: "internalAudit",
    prompt: "Do you run an internal safety audit or corrective-action process?",
  },
] as const;

export type ReadinessId = (typeof READINESS_QUESTIONS)[number]["id"];
export type ReadinessAnswers = Record<ReadinessId, boolean>;

export function scoreReadiness(answers: ReadinessAnswers): number {
  return READINESS_QUESTIONS.reduce((total, question) => total + (answers[question.id] ? 1 : 0), 0);
}

export function readinessSummary(answers: ReadinessAnswers): {
  score: number;
  band: string;
  timeline: string;
  detail: string;
} {
  const score = scoreReadiness(answers);
  const existingHolder = answers.authorizedBefore2024;

  if (!existingHolder) {
    return {
      score,
      band: score >= 4 ? "Certification path, documentation close" : "Certification path",
      timeline: "SMS is required as part of certification",
      detail:
        "Operators authorized on or after May 28, 2024 generally need a Part 5 SMS before the FAA issues the certificate or LOA. The May 28, 2027 declaration date is the window for operators authorized before that rule date. A gap audit confirms which path applies.",
    };
  }

  if (score === 5) {
    return {
      score,
      band: "Close to declaration readiness",
      timeline: "About 2–4 weeks to a declaration package, if the SMS is already in use",
      detail:
        "The written pieces appear to be in place. The remaining work is usually aligning the manual to the GOM, confirming the Accountable Executive package, and assembling the Declaration of Compliance readiness file.",
    };
  }

  if (score >= 3) {
    return {
      score,
      band: "Partial SMS in place",
      timeline: "About 4–8 weeks to a usable Part 5 package",
      detail:
        "Several Part 5 elements are started. The gap is usually a tailored manual, a working hazard and risk process, or an audit trail the Accountable Executive can stand behind.",
    };
  }

  if (score >= 1) {
    return {
      score,
      band: "Early stage",
      timeline: "About 8–12 weeks if work starts now",
      detail:
        "Most of the Part 5 system still needs to be written and put into use before May 28, 2027. Starting with a gap audit keeps the manual tied to the current GOM and OpSpecs.",
    };
  }

  return {
    score,
    band: "Not started",
    timeline: "Plan on a full documentation cycle before the deadline",
    detail:
      "No Part 5 building blocks were marked complete. Existing Part 135 certificate holders authorized before May 28, 2024 must implement the SMS and submit the declaration no later than May 28, 2027.",
  };
}

export function formatReadinessNotes(answers: ReadinessAnswers): string {
  const summary = readinessSummary(answers);
  const lines = [
    "60-second Part 5 readiness check",
    `Score: ${summary.score} of 5 — ${summary.band}`,
    `Estimated timeline: ${summary.timeline}`,
    "",
    ...READINESS_QUESTIONS.map(
      (question) => `${answers[question.id] ? "Yes" : "No"} — ${question.prompt}`,
    ),
  ];
  return lines.join("\n");
}
