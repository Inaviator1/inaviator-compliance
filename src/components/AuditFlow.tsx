"use client";

import {
  FormEvent,
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  FLEET_SIZES,
  READINESS_QUESTIONS,
  ROLES,
  SMS_STATUSES,
  formatReadinessNotes,
  readinessSummary,
  type ReadinessAnswers,
  type ReadinessId,
} from "@/lib/intake";
import {
  CONTACT_EMAIL,
  SUBMIT_TIMEOUT_MS,
  WEB3FORMS_ENDPOINT,
  gapAuditMailto,
  isWeb3FormsSuccess,
  web3formsPayload,
  type GapAuditSubmission,
} from "@/lib/web3forms";

const EMPTY_ANSWERS: Record<ReadinessId, boolean | null> = {
  authorizedBefore2024: null,
  writtenManual: null,
  hazardReporting: null,
  accountableExecutive: null,
  internalAudit: null,
};

type FormState = {
  companyName: string;
  certificateDesignator: string;
  fleetSize: string;
  role: string;
  workEmail: string;
  smsStatus: string;
  notes: string;
  website: string;
  botcheck: boolean;
};

const EMPTY_FORM: FormState = {
  companyName: "",
  certificateDesignator: "",
  fleetSize: "",
  role: "",
  workEmail: "",
  smsStatus: "",
  notes: "",
  website: "",
  botcheck: false,
};

type AuditContextValue = {
  answers: Record<ReadinessId, boolean | null>;
  setAnswer: (id: ReadinessId, value: boolean) => void;
  finished: ReadinessAnswers | null;
  applyReadiness: () => void;
  form: FormState;
  setForm: (next: FormState) => void;
  error: string;
  mailtoHref: string;
  pending: boolean;
  submitted: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
};

const AuditContext = createContext<AuditContextValue | null>(null);

function completeAnswers(answers: Record<ReadinessId, boolean | null>): ReadinessAnswers | null {
  if (READINESS_QUESTIONS.some((question) => answers[question.id] === null)) {
    return null;
  }
  return {
    authorizedBefore2024: answers.authorizedBefore2024 === true,
    writtenManual: answers.writtenManual === true,
    hazardReporting: answers.hazardReporting === true,
    accountableExecutive: answers.accountableExecutive === true,
    internalAudit: answers.internalAudit === true,
  };
}

export function AuditProvider({ children }: { children: ReactNode }) {
  const [answers, setAnswers] = useState(EMPTY_ANSWERS);
  const [applied, setApplied] = useState<ReadinessAnswers | null>(null);
  const [form, setFormState] = useState<FormState>(EMPTY_FORM);
  const [error, setError] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");
  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const finished = useMemo(() => completeAnswers(answers), [answers]);

  function setForm(next: FormState) {
    setError("");
    setMailtoHref("");
    setFormState(next);
  }

  function submissionFromForm(): GapAuditSubmission {
    return {
      companyName: form.companyName,
      certificateDesignator: form.certificateDesignator,
      fleetSize: form.fleetSize,
      role: form.role,
      workEmail: form.workEmail,
      smsStatus: form.smsStatus,
      notes: form.notes,
      website: form.website,
      botcheck: form.botcheck,
      readinessScore: applied ? readinessSummary(applied).score : null,
      readinessNotes: applied ? formatReadinessNotes(applied) : "",
    };
  }

  function showSubmitFailure(submission: GapAuditSubmission, message: string) {
    setError(message);
    setMailtoHref(gapAuditMailto(submission));
  }

  function setAnswer(id: ReadinessId, value: boolean) {
    setAnswers((current) => ({ ...current, [id]: value }));
  }

  function applyReadiness() {
    if (!finished) return;
    setApplied(finished);
    setFormState((current) => ({
      ...current,
      notes: formatReadinessNotes(finished),
      smsStatus:
        current.smsStatus ||
        (finished.writtenManual ? "Part 5 SMS in progress" : "No written SMS yet"),
    }));
    document.getElementById("audit")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMailtoHref("");
    if (form.companyName.trim().length < 2) {
      setError("Enter the operator or company name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.workEmail.trim())) {
      setError("Enter a valid work email.");
      return;
    }
    if (!form.fleetSize || !form.role || !form.smsStatus) {
      setError("Select fleet size, role, and current SMS status.");
      return;
    }
    const submission = submissionFromForm();
    if (submission.website.trim() !== "" || submission.botcheck) {
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ?? "";
    if (accessKey === "") {
      showSubmitFailure(
        submission,
        "The request could not be sent. Email the details below and we will reply.",
      );
      return;
    }

    setPending(true);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "application/json",
        },
        body: JSON.stringify(web3formsPayload(accessKey, submission)),
        signal: controller.signal,
      });
      const data: unknown = await response.json().catch(() => null);
      if (!isWeb3FormsSuccess(data)) {
        showSubmitFailure(
          submission,
          "The request could not be sent. Email the details below and we will reply.",
        );
        return;
      }
      setSubmitted(true);
    } catch (caught) {
      const timedOut = caught instanceof DOMException && caught.name === "AbortError";
      showSubmitFailure(
        submission,
        timedOut
          ? "The request timed out. Email the details below and we will reply."
          : "The request could not be sent. Email the details below and we will reply.",
      );
    } finally {
      window.clearTimeout(timeout);
      setPending(false);
    }
  }

  return (
    <AuditContext.Provider
      value={{
        answers,
        setAnswer,
        finished,
        applyReadiness,
        form,
        setForm,
        error,
        mailtoHref,
        pending,
        submitted,
        onSubmit,
      }}
    >
      {children}
    </AuditContext.Provider>
  );
}

function useAudit() {
  const value = useContext(AuditContext);
  if (!value) {
    throw new Error("Audit sections must be rendered inside AuditProvider.");
  }
  return value;
}

export function ReadinessSection() {
  const { answers, setAnswer, finished, applyReadiness } = useAudit();
  const summary = finished ? readinessSummary(finished) : null;

  return (
    <section className="section" id="readiness">
      <div className="wrap">
        <p className="eyebrow">60-second check</p>
        <h2>Part 5 readiness, scored in plain language</h2>
        <p className="lede">
          Five yes-or-no questions. You get a readiness score, a working timeline, and a note you can send with the free gap audit.
        </p>
        <div className="readiness-card">
          <ol className="question-list">
            {READINESS_QUESTIONS.map((question, index) => (
              <li key={question.id}>
                <p>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {question.prompt}
                </p>
                <div className="toggle-row" role="radiogroup" aria-label={question.prompt}>
                  <button
                    type="button"
                    className={answers[question.id] === true ? "toggle on" : "toggle"}
                    aria-pressed={answers[question.id] === true}
                    onClick={() => setAnswer(question.id, true)}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    className={answers[question.id] === false ? "toggle on" : "toggle"}
                    aria-pressed={answers[question.id] === false}
                    onClick={() => setAnswer(question.id, false)}
                  >
                    No
                  </button>
                </div>
              </li>
            ))}
          </ol>
          <div className="score-panel" aria-live="polite">
            {summary ? (
              <>
                <p className="score-kicker">Readiness score</p>
                <p className="score-value">
                  {summary.score}
                  <span>/ 5</span>
                </p>
                <p className="score-band">{summary.band}</p>
                <p className="score-timeline">{summary.timeline}</p>
                <p>{summary.detail}</p>
                <button className="button" type="button" onClick={applyReadiness}>
                  Send these answers with the Gap Audit
                </button>
              </>
            ) : (
              <p className="score-wait">Answer all five questions to see the score and estimated timeline.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function IntakeSection() {
  const { form, setForm, error, mailtoHref, pending, submitted, onSubmit } = useAudit();

  return (
    <section className="section section-audit" id="audit">
      <div className="wrap audit-grid">
        <div>
          <p className="eyebrow">Free 15-minute SMS Gap Audit</p>
          <h2>Tell us where the operation stands</h2>
          <p className="lede">This is an async intake. We review the answers and reply by email.</p>
          <p>
            Email{" "}
            <a href="mailto:London@inaviatorcompliance.com">London@inaviatorcompliance.com</a>
          </p>
          <ul className="audit-points">
            <li>We map the current GOM and OpSpecs against the four Part 5 pillars.</li>
            <li>You receive a written gap list and a recommended documentation path.</li>
            <li>The Accountable Executive keeps final review and sign-off.</li>
          </ul>
        </div>

        {submitted ? (
          <div className="confirm-card" role="status">
            <p className="eyebrow">Request received</p>
            <h3>Gap audit request sent</h3>
            <p>
              The gap audit request was emailed. We will reply to the work email you entered.
            </p>
            <a className="button button-ghost" href={`mailto:${CONTACT_EMAIL}`}>
              Email {CONTACT_EMAIL}
            </a>
          </div>
        ) : (
          <form className="audit-form" onSubmit={onSubmit} noValidate>
            <label>
              <span className="field-label">Operator / Company Name</span>
              <input
                name="companyName"
                required
                maxLength={160}
                autoComplete="organization"
                value={form.companyName}
                aria-invalid={error === "Enter the operator or company name."}
                onChange={(event) => setForm({ ...form, companyName: event.target.value })}
              />
            </label>
            <label>
              <span className="field-label">Certificate Designator <em>(optional)</em></span>
              <input
                name="certificateDesignator"
                maxLength={12}
                value={form.certificateDesignator}
                onChange={(event) => setForm({ ...form, certificateDesignator: event.target.value })}
              />
            </label>
            <label>
              <span className="field-label">Fleet Size</span>
              <select
                name="fleetSize"
                required
                value={form.fleetSize}
                onChange={(event) => setForm({ ...form, fleetSize: event.target.value })}
              >
                <option value="">Select fleet size</option>
                {FLEET_SIZES.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="field-label">Role</span>
              <select
                name="role"
                required
                value={form.role}
                onChange={(event) => setForm({ ...form, role: event.target.value })}
              >
                <option value="">Select your role</option>
                {ROLES.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="field-label">Work Email</span>
              <input
                name="workEmail"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                value={form.workEmail}
                aria-invalid={error === "Enter a valid work email."}
                onChange={(event) => setForm({ ...form, workEmail: event.target.value })}
              />
            </label>
            <label>
              <span className="field-label">Current SMS Status</span>
              <select
                name="smsStatus"
                required
                value={form.smsStatus}
                onChange={(event) => setForm({ ...form, smsStatus: event.target.value })}
              >
                <option value="">Select current status</option>
                {SMS_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>
            <label className="full">
              <span className="field-label">Notes</span>
              <textarea
                name="notes"
                rows={9}
                maxLength={4000}
                value={form.notes}
                onChange={(event) => setForm({ ...form, notes: event.target.value })}
                placeholder="Fleet, GOM status, or anything the readiness check did not cover."
              />
            </label>
            <label className="honeypot" aria-hidden="true">
              Website
              <input
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(event) => setForm({ ...form, website: event.target.value })}
              />
            </label>
            <input
              type="checkbox"
              name="botcheck"
              className="honeypot"
              tabIndex={-1}
              autoComplete="off"
              checked={form.botcheck}
              onChange={(event) => setForm({ ...form, botcheck: event.target.checked })}
              style={{ display: "none" }}
            />
            {error ? (
              <p className="form-error" role="alert">
                {error}
                {mailtoHref ? (
                  <>
                    {" "}
                    <a href={mailtoHref}>Email {CONTACT_EMAIL}</a>
                  </>
                ) : null}
              </p>
            ) : null}
            <button className="button" type="submit" disabled={pending}>
              {pending ? "Sending request…" : "Request Free SMS Gap Audit"}
            </button>
            <p className="form-fine">
              Your request is emailed so we can reply. We do not sell operator information.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
