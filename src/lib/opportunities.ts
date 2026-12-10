/**
 * Shared, framework-agnostic types and helpers for opportunities.
 *
 * This module is PURE (no database, no "server-only") so it can be imported by
 * both Server Components and Client Components. The data-fetching functions
 * that talk to Supabase live in `./opportunities.server`.
 */

export const OPPORTUNITY_TYPES = [
  "job",
  "exam",
  "admission",
  "scholarship",
  "apprenticeship",
  "internship",
] as const;

export const OPPORTUNITY_STATUSES = [
  "upcoming",
  "open",
  "closed",
  "expired",
  "cancelled",
] as const;

export type OpportunityType = (typeof OPPORTUNITY_TYPES)[number];
export type OpportunityStatus = (typeof OPPORTUNITY_STATUSES)[number];

export const TYPE_LABELS: Record<OpportunityType, string> = {
  job: "Job",
  exam: "Exam",
  admission: "Admission",
  scholarship: "Scholarship",
  apprenticeship: "Apprenticeship",
  internship: "Internship",
};

export const STATUS_LABELS: Record<OpportunityStatus, string> = {
  upcoming: "Upcoming",
  open: "Open",
  closed: "Closed",
  expired: "Expired",
  cancelled: "Cancelled",
};

export const EVENT_TYPE_LABELS: Record<string, string> = {
  application_start: "Application starts",
  application_end: "Last date to apply",
  exam: "Examination",
  admit_card: "Admit card",
  result: "Result",
  answer_key: "Answer key",
  interview: "Interview",
  notice: "Notice",
  other: "Other",
};

// ---------------------------------------------------------------------------
// Admin-form enums (match the Postgres enum types in the schema). These live in
// this PURE module so both the Server Actions and the client form components can
// import them without pulling in "server-only" code.
// ---------------------------------------------------------------------------

export const VERIFICATION_STATUSES = [
  "pending_verification",
  "verified",
  "needs_review",
  "updated",
  "expired",
  "cancelled",
] as const;

export type VerificationStatus = (typeof VERIFICATION_STATUSES)[number];

export const VERIFICATION_STATUS_LABELS: Record<VerificationStatus, string> = {
  pending_verification: "Pending verification",
  verified: "Verified",
  needs_review: "Needs review",
  updated: "Updated",
  expired: "Expired",
  cancelled: "Cancelled",
};

export const EXAM_EVENT_TYPES = [
  "application_start",
  "application_end",
  "exam",
  "admit_card",
  "result",
  "answer_key",
  "interview",
  "notice",
  "other",
] as const;

export type ExamEventType = (typeof EXAM_EVENT_TYPES)[number];

export const DATE_STATUSES = ["official", "tentative", "expected"] as const;

export type DateStatus = (typeof DATE_STATUSES)[number];

export const DATE_STATUS_LABELS: Record<DateStatus, string> = {
  official: "Official",
  tentative: "Tentative",
  expected: "Expected",
};

export const APPLICATION_STATUSES = [
  "interested",
  "planning_to_apply",
  "applied",
  "admit_card_released",
  "examination_completed",
  "result_declared",
] as const;

export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export const APPLICATION_STATUS_LABELS: Record<ApplicationStatus, string> = {
  interested: "Interested",
  planning_to_apply: "Planning to apply",
  applied: "Applied",
  admit_card_released: "Admit card released",
  examination_completed: "Exam completed",
  result_declared: "Result declared",
};

/** How many results to show per page. */
export const PAGE_SIZE = 12;

export type LookupOption = { id: string; slug: string; name: string };
export type StateOption = LookupOption & { code: string };
export type QualificationOption = LookupOption & { rank: number };

export type FilterOptions = {
  categories: LookupOption[];
  states: StateOption[];
  qualifications: QualificationOption[];
  organisations: LookupOption[];
};

export const emptyFilterOptions: FilterOptions = {
  categories: [],
  states: [],
  qualifications: [],
  organisations: [],
};

/** "relevance" applies only while there is a search term (and is then the default). */
export type OpportunitySort = "relevance" | "newest" | "deadline";

/** The sort used when the URL doesn't name one: best match for a search, else newest. */
export function defaultSort(q: string | undefined): OpportunitySort {
  return q ? "relevance" : "newest";
}

/**
 * Job fields: labels a listing carries alongside its category (categories are by
 * recruiting body, so an RRB JE notice stays under Railways and is also
 * Technical). Only "technical" exists today; it maps to
 * `opportunities.is_technical`. The URL uses `?field=technical`.
 */
export const JOB_FIELDS = ["technical"] as const;
export type JobField = (typeof JOB_FIELDS)[number];

export const FIELD_LABELS: Record<JobField, string> = {
  technical: "Technical jobs",
};

/** One line on what each field covers, shown above its filtered results. */
export const FIELD_DESCRIPTIONS: Record<JobField, string> = {
  technical:
    "JE, AE, technician, ALP and other ITI, diploma or engineering posts, from every recruiting body.",
};

export type OpportunityFilters = {
  q?: string;
  qualification?: string; // qualification slug
  category?: string; // category slug
  state?: string; // state slug, or the sentinel "central"
  department?: string; // organisation slug
  type?: OpportunityType;
  field?: JobField;
  status?: StatusFilter;
  sort: OpportunitySort;
  page: number;
};

/** Statuses people can still act on, and the ones that are over. */
export const ACTIVE_STATUSES = ["open", "upcoming"] as const satisfies readonly OpportunityStatus[];
export const INACTIVE_STATUSES = ["closed", "expired", "cancelled"] as const satisfies readonly OpportunityStatus[];

/**
 * The listing's Status filter: one status, "active" (open + upcoming) or "all".
 * `undefined` means no status restriction (callers that build filters by hand).
 */
export type StatusFilter = OpportunityStatus | "active" | "all";

export const STATUS_FILTER_LABELS: Record<"active" | "all", string> = {
  active: "Open & upcoming",
  all: "All, incl. closed",
};

/**
 * The status filter used when the URL doesn't name one. Browsing shows only
 * open and upcoming listings; a search covers everything, so closed listings
 * still turn up in search results.
 */
export function defaultStatus(q: string | undefined): "active" | "all" {
  return q ? "all" : "active";
}

/** The statuses a filter allows, or null for no restriction. */
export function statusesFor(filter: StatusFilter | undefined): readonly OpportunityStatus[] | null {
  if (!filter || filter === "all") return null;
  if (filter === "active") return ACTIVE_STATUSES;
  return [filter];
}

/** The sentinel used for all-India / central roles (state_id is null). */
export const CENTRAL_STATE = "central";

export type OpportunitySummary = {
  id: string;
  slug: string;
  title: string;
  type: OpportunityType;
  /** The status shown on the day it was read (see `effectiveStatus`). */
  status: OpportunityStatus;
  qualificationText: string | null;
  ageLimit: string | null;
  /**
   * Total vacancies. SOURCE OF TRUTH is the sum of this opportunity's posts; this
   * falls back to `opportunities.vacancies` only when there are no posts. Computed
   * at read time (never cached) so it can't drift. Null when neither is known.
   */
  vacancies: number | null;
  applicationEndDate: string | null;
  organisation: { name: string; slug: string } | null;
  category: { name: string; slug: string } | null;
  state: { name: string; slug: string; code: string } | null;
  qualifications: { slug: string; name: string; rank: number }[];
};

/** One post (role) within an opportunity, with its own vacancy count. */
export type OpportunityPost = {
  id: string;
  name: string;
  department: string | null;
  vacancies: number | null;
  payLevel: string | null;
  eligibility: string | null;
  ageLimit: string | null;
};

/**
 * Total vacancies for a set of posts, or null when none of them specify a count.
 * This is the authoritative vacancy figure whenever an opportunity has posts.
 */
export function sumPostVacancies(posts: { vacancies: number | null }[]): number | null {
  const counts = posts
    .map((p) => p.vacancies)
    .filter((v): v is number => typeof v === "number");
  if (counts.length === 0) return null;
  return counts.reduce((a, b) => a + b, 0);
}

export type ExamEvent = {
  eventType: string;
  title: string | null;
  eventDate: string | null;
  dateStatus: string;
  /** Link to the official notice for this event, if any. */
  sourceUrl: string | null;
};

export type OpportunityDetail = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  type: OpportunityType;
  /** The STORED status; pages show `effectiveStatus(detail, today)`. */
  status: OpportunityStatus;
  qualificationText: string | null;
  eligibility: string | null;
  ageLimit: string | null;
  applicationFee: string | null;
  salary: string | null;
  selectionProcess: string | null;
  applicationInstructions: string | null;
  requiredDocuments: string | null;
  /** Raw opportunity-level vacancy count; a fallback used only when there are no posts. */
  vacancies: number | null;
  /**
   * Authoritative total: sum of post vacancies when the opportunity has posts,
   * else `vacancies`. Computed at read time; null when neither is known.
   */
  totalVacancies: number | null;
  applicationStartDate: string | null;
  applicationEndDate: string | null;
  publicationDate: string | null;
  lastVerifiedAt: string | null;
  notificationUrl: string | null;
  applicationUrl: string | null;
  sourceUrl: string | null;
  sourceName: string | null;
  organisation: { name: string; slug: string; website: string | null } | null;
  category: { name: string; slug: string } | null;
  state: { name: string; slug: string; code: string } | null;
  qualifications: { slug: string; name: string; rank: number }[];
  posts: OpportunityPost[];
  events: ExamEvent[];
};

function firstValue(value: string | string[] | undefined): string | undefined {
  const raw = Array.isArray(value) ? value[0] : value;
  const trimmed = raw?.trim();
  return trimmed ? trimmed : undefined;
}

function parseStatus(raw: string | undefined, q: string | undefined): StatusFilter {
  if (raw === "active" || raw === "all") return raw;
  if ((OPPORTUNITY_STATUSES as readonly string[]).includes(raw ?? "")) return raw as OpportunityStatus;
  return defaultStatus(q);
}

function parseSort(raw: string | undefined, q: string | undefined): OpportunitySort {
  if (raw === "deadline" || raw === "newest") return raw;
  if (raw === "relevance" && q) return raw;
  return defaultSort(q);
}

/** Lowercased words, split like Postgres' 'simple' search config (on non-letters/digits). */
function searchWords(text: string): string[] {
  return text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
}

/**
 * How well a listing matches a search, for ranking results (higher is better).
 * The exact phrase in the title beats everything else; the exact phrase in the
 * body (description + qualification) beats any non-phrase match; below that,
 * each search word found in the title counts double one found only in the body.
 */
export function searchRelevance(query: string, title: string, body: string): number {
  const queryWords = searchWords(query);
  if (queryWords.length === 0) return 0;
  const terms = [...new Set(queryWords)];
  const phrase = ` ${queryWords.join(" ")} `;

  const titleWords = searchWords(title);
  const bodyWords = searchWords(body);
  const coverage = (words: string[]) => {
    const set = new Set(words);
    return terms.filter((t) => set.has(t)).length / terms.length;
  };

  return (
    (` ${titleWords.join(" ")} `.includes(phrase) ? 8 : 0) +
    (` ${bodyWords.join(" ")} `.includes(phrase) ? 4 : 0) +
    2 * coverage(titleWords) +
    coverage(bodyWords)
  );
}

/** Turn raw `searchParams` into a validated, typed filter object. */
export function parseOpportunityFilters(
  searchParams: Record<string, string | string[] | undefined>,
): OpportunityFilters {
  const q = firstValue(searchParams.q);
  const type = firstValue(searchParams.type);
  const field = firstValue(searchParams.field);
  const status = firstValue(searchParams.status);
  const sort = firstValue(searchParams.sort);
  const page = Number.parseInt(firstValue(searchParams.page) ?? "1", 10);

  return {
    q,
    qualification: firstValue(searchParams.qualification),
    category: firstValue(searchParams.category),
    state: firstValue(searchParams.state),
    department: firstValue(searchParams.department),
    type: (OPPORTUNITY_TYPES as readonly string[]).includes(type ?? "")
      ? (type as OpportunityType)
      : undefined,
    field: (JOB_FIELDS as readonly string[]).includes(field ?? "") ? (field as JobField) : undefined,
    status: parseStatus(status, q),
    sort: parseSort(sort, q),
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

/** Build a canonical `/opportunities` URL from a (partial) filter set. */
export function opportunitiesHref(filters: Partial<OpportunityFilters>): string {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.qualification) params.set("qualification", filters.qualification);
  if (filters.category) params.set("category", filters.category);
  if (filters.state) params.set("state", filters.state);
  if (filters.department) params.set("department", filters.department);
  if (filters.type) params.set("type", filters.type);
  if (filters.field) params.set("field", filters.field);
  // Only a non-default status goes in the URL (browse: open & upcoming; search: all).
  if (filters.status && filters.status !== defaultStatus(filters.q)) {
    params.set("status", filters.status);
  }
  // Only a non-default sort goes in the URL; "relevance" means nothing without q.
  if (filters.sort && filters.sort !== defaultSort(filters.q) && (filters.sort !== "relevance" || filters.q)) {
    params.set("sort", filters.sort);
  }
  if (filters.page && filters.page > 1) params.set("page", String(filters.page));
  const query = params.toString();
  return query ? `/opportunities?${query}` : "/opportunities";
}

/** Build an /eligibility URL from the qualification-first filter subset. */
export function eligibilityHref(filters: {
  qualification?: string;
  state?: string;
  category?: string;
}): string {
  const params = new URLSearchParams();
  if (filters.qualification) params.set("qualification", filters.qualification);
  if (filters.state) params.set("state", filters.state);
  if (filters.category) params.set("category", filters.category);
  const query = params.toString();
  return query ? `/eligibility?${query}` : "/eligibility";
}

/** The fields the shown status is worked out from. */
export type StatusInputs = {
  /** The status stored by the admin. */
  status: OpportunityStatus;
  applicationStartDate: string | null;
  applicationEndDate: string | null;
};

/**
 * The status a listing shows on `today` (yyyy-mm-dd, Indian date; see
 * `todayInIndia`). It comes from the application window, so nobody has to
 * update the stored status by hand:
 *  - a stored "cancelled" always wins;
 *  - before the start date it is upcoming, from the start date to the last
 *    date (both inclusive) open, and after the last date closed;
 *  - with only one of the two dates, the missing side sets no limit;
 *  - with no dates at all, the stored status stands.
 * `effectiveStatusFilter` applies exactly this rule in the database; keep the two
 * in step.
 */
export function effectiveStatus(opp: StatusInputs, today: string): OpportunityStatus {
  if (opp.status === "cancelled") return "cancelled";
  const start = opp.applicationStartDate;
  const end = opp.applicationEndDate;
  if (start && today < start) return "upcoming";
  if (end && today > end) return "closed";
  if (start || end) return "open";
  return opp.status;
}

/**
 * A PostgREST `or` filter matching the opportunities whose `effectiveStatus` on
 * `today` is one of `statuses`. Pass it to `.or(...)` on an `opportunities`
 * query.
 */
export function effectiveStatusFilter(
  statuses: readonly OpportunityStatus[],
  today: string,
): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(today)) throw new Error(`Invalid date: ${today}`);
  if (statuses.length === 0) throw new Error("effectiveStatusFilter needs at least one status");
  const t = today;
  const notCancelled = "opportunity_status.neq.cancelled";
  // No dates at all: the stored status stands.
  const stored = (s: OpportunityStatus) =>
    `and(application_start_date.is.null,application_end_date.is.null,opportunity_status.eq.${s})`;
  const clauses: Record<OpportunityStatus, string[]> = {
    upcoming: [`and(${notCancelled},application_start_date.gt.${t})`, stored("upcoming")],
    open: [
      `and(${notCancelled},application_start_date.lte.${t},or(application_end_date.is.null,application_end_date.gte.${t}))`,
      `and(${notCancelled},application_start_date.is.null,application_end_date.gte.${t})`,
      stored("open"),
    ],
    closed: [
      `and(${notCancelled},application_end_date.lt.${t},or(application_start_date.is.null,application_start_date.lte.${t}))`,
      stored("closed"),
    ],
    expired: [stored("expired")],
    cancelled: ["opportunity_status.eq.cancelled"],
  };
  return [...new Set(statuses)].flatMap((s) => clauses[s]).join(",");
}

/**
 * Whether people can still apply, from the shown status: cancelled, closed
 * (closed or expired), or open (open or upcoming).
 */
export type ApplicationState = "open" | "closed" | "cancelled";

export function applicationState(opp: StatusInputs, today: string): ApplicationState {
  const status = effectiveStatus(opp, today);
  if (status === "cancelled") return "cancelled";
  if (status === "closed" || status === "expired") return "closed";
  return "open";
}

/** Today's date in India (Asia/Kolkata) as yyyy-mm-dd. */
export function todayInIndia(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** True when any narrowing filter (not counting sort/page) is active. */
export function hasActiveFilters(filters: OpportunityFilters): boolean {
  return Boolean(
    filters.q ||
      filters.qualification ||
      filters.category ||
      filters.state ||
      filters.department ||
      filters.type ||
      filters.field ||
      (filters.status && filters.status !== defaultStatus(filters.q)),
  );
}

/**
 * Format an ISO date string (yyyy-mm-dd) for display. Parsed at a fixed time
 * of day so it is deterministic and does not read the current clock (which
 * Cache Components would flag during prerendering).
 */
export function formatDate(value: string | null | undefined): string | null {
  if (!value) return null;
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * Turn a title into a URL-safe slug: lowercase, ASCII words joined by hyphens.
 * Used to suggest (not force) a translation slug in the admin form; the admin
 * can edit it, and the DB's unique(locale, slug) constraint is the real guard.
 */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
