export const CONTACT_EMAIL = "London@inaviatorcompliance.com";
export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
export const SUBMIT_TIMEOUT_MS = 15_000;

export type GapAuditSubmission = {
  companyName: string;
  certificateDesignator: string;
  fleetSize: string;
  role: string;
  workEmail: string;
  smsStatus: string;
  notes: string;
  website: string;
  botcheck: boolean;
  readinessScore: number | null;
  readinessNotes: string;
};

export function gapAuditSubject(companyName: string): string {
  return `New SMS Gap Audit request: ${companyName.trim()}`;
}

export function gapAuditFields(submission: GapAuditSubmission): Record<string, string> {
  return {
    "Operator / Company Name": submission.companyName.trim(),
    "Certificate Designator": submission.certificateDesignator.trim() || "Not provided",
    "Fleet Size": submission.fleetSize,
    Role: submission.role,
    "Work Email": submission.workEmail.trim(),
    "Current SMS Status": submission.smsStatus,
    Notes: submission.notes.trim() || "None",
    "Readiness Score":
      submission.readinessScore === null ? "Not completed" : `${submission.readinessScore} of 5`,
    "Readiness Answers": submission.readinessNotes.trim() || "Not completed",
  };
}

export function gapAuditMailto(submission: GapAuditSubmission): string {
  const fields = gapAuditFields(submission);
  const body = Object.entries(fields)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");
  const subject = encodeURIComponent(gapAuditSubject(submission.companyName));
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${encodeURIComponent(body)}`;
}

export function isWeb3FormsSuccess(payload: unknown): boolean {
  if (!payload || typeof payload !== "object") return false;
  return (payload as { success?: unknown }).success === true;
}

export function web3formsPayload(accessKey: string, submission: GapAuditSubmission) {
  return {
    access_key: accessKey,
    subject: gapAuditSubject(submission.companyName),
    from_name: submission.companyName.trim(),
    email: submission.workEmail.trim(),
    replyto: submission.workEmail.trim(),
    botcheck: submission.botcheck,
    ...gapAuditFields(submission),
  };
}
