import "server-only";

import { cache } from "react";
import { cacheLife, cacheTag, io } from "next/cache";

import { isSupabaseConfigured } from "@/lib/env";
import { publicClient } from "@/lib/supabase/public";
import {
  ACTIVE_STATUSES,
  CENTRAL_STATE,
  INACTIVE_STATUSES,
  PAGE_SIZE,
  effectiveStatus,
  effectiveStatusFilter,
  emptyFilterOptions,
  searchRelevance,
  statusesFor,
  sumPostVacancies,
  todayInIndia,
  type FilterOptions,
  type LookupOption,
  type OpportunityDetail,
  type OpportunityFilters,
  type OpportunityPost,
  type OpportunityStatus,
  type OpportunitySummary,
  type QualificationOption,
  type StateOption,
} from "@/lib/opportunities";

/**
 * Today's date in India (yyyy-mm-dd) for the current request. `io()` keeps the
 * clock read out of the prerendered shell (it suspends while prerendering), so
 * call this inside a `<Suspense>` boundary and pass the result into cached
 * components, where it becomes part of the cache key.
 */
export async function requestToday(): Promise<string> {
  await io();
  return todayInIndia();
}

/**
 * Fail a query with context. When the framework aborts a render (e.g. while
 * prefetching or prerendering a dynamic route), the in-flight request surfaces
 * here as an abort; re-throw it as a real AbortError so Next treats it as its
 * own control-flow signal rather than a page-level error. Everything else is a
 * genuine failure, surfaced with context.
 */
function throwQueryError(context: string, error: { message?: string } | null): never {
  const message = error?.message ?? "unknown error";
  if (/abort/i.test(message)) throw new DOMException(message, "AbortError");
  throw new Error(`${context}: ${message}`);
}

// Columns selected for a listing row. Each row is an opportunity with its
// required English translation (inner join) plus the relations we display.
// Visibility (published + verified) is enforced by RLS for the anon key, so we
// don't repeat those predicates here.
//
// Every function that returns summaries takes `today` (yyyy-mm-dd, Indian date):
// the shown status comes from the application dates (see `effectiveStatus`),
// and callers inside a cached scope pass `today` in so it is part of the cache
// key and statuses change at midnight, not when the cache entry expires.
const LIST_SELECT = `
  id,
  opportunity_type,
  opportunity_status,
  vacancies,
  application_start_date,
  application_end_date,
  published_at,
  organisation:organisations ( name, slug ),
  category:categories ( name, slug ),
  state:states ( name, code, slug ),
  tr:opportunity_translations!inner ( slug, title, qualification, age_limit ),
  quals:opportunity_qualifications ( qualification:qualifications ( slug, name, rank ) ),
  posts:opportunity_posts ( vacancies )
`;

const DETAIL_SELECT = `
  slug,
  title,
  description,
  qualification,
  eligibility,
  age_limit,
  application_fee,
  salary,
  selection_process,
  application_instructions,
  required_documents,
  opportunity:opportunities!inner (
    id,
    opportunity_type,
    opportunity_status,
    vacancies,
    application_start_date,
    application_end_date,
    publication_date,
    notification_url,
    application_url,
    source_url,
    source_name,
    last_verified_at,
    published_at,
    organisation:organisations ( name, slug, website ),
    category:categories ( name, slug ),
    state:states ( name, code, slug ),
    quals:opportunity_qualifications ( qualification:qualifications ( slug, name, rank ) ),
    posts:opportunity_posts ( id, name, department, vacancies, pay_level, eligibility, age_limit, sort_order ),
    events:exam_events ( event_type, title, event_date, date_status, source_url )
  )
`;

type Rel = { name: string; slug: string } | null;
type QualRel = { qualification: { slug: string; name: string; rank: number } | null };

type RawListRow = {
  id: string;
  opportunity_type: OpportunitySummary["type"];
  opportunity_status: OpportunitySummary["status"];
  vacancies: number | null;
  application_start_date: string | null;
  application_end_date: string | null;
  published_at: string | null;
  organisation: Rel;
  category: Rel;
  state: { name: string; slug: string; code: string } | null;
  tr: { slug: string; title: string; qualification: string | null; age_limit: string | null }[];
  quals: QualRel[];
  posts: { vacancies: number | null }[];
};

function sortedQualifications(
  quals: QualRel[],
): { slug: string; name: string; rank: number }[] {
  return quals
    .map((q) => q.qualification)
    .filter((q): q is { slug: string; name: string; rank: number } => q !== null)
    .sort((a, b) => a.rank - b.rank);
}

function mapSummary(row: RawListRow, today: string): OpportunitySummary {
  const tr = row.tr?.[0];
  const posts = row.posts ?? [];
  // Posts are the source of truth for vacancies; fall back to the opportunity's
  // own count only when it has no post breakdown.
  const vacancies = posts.length > 0 ? sumPostVacancies(posts) : row.vacancies;
  return {
    id: row.id,
    slug: tr?.slug ?? "",
    title: tr?.title ?? "Untitled opportunity",
    type: row.opportunity_type,
    status: effectiveStatus(
      {
        status: row.opportunity_status,
        applicationStartDate: row.application_start_date,
        applicationEndDate: row.application_end_date,
      },
      today,
    ),
    qualificationText: tr?.qualification ?? null,
    ageLimit: tr?.age_limit ?? null,
    vacancies,
    applicationEndDate: row.application_end_date,
    organisation: row.organisation,
    category: row.category,
    state: row.state,
    qualifications: sortedQualifications(row.quals ?? []),
  };
}

/** Reference lists that populate the filter controls. Deduped per request. */
export const getFilterOptions = cache(async (): Promise<FilterOptions> => {
  if (!isSupabaseConfigured) return emptyFilterOptions;

  const sb = publicClient();
  const [categories, states, qualifications, organisations] = await Promise.all([
    sb.from("categories").select("id, slug, name").order("sort_order"),
    sb.from("states").select("id, slug, name, code").order("name"),
    sb.from("qualifications").select("id, slug, name, rank").order("sort_order"),
    sb.from("organisations").select("id, slug, name").order("name"),
  ]);

  return {
    categories: (categories.data ?? []) as LookupOption[],
    states: (states.data ?? []) as StateOption[],
    qualifications: (qualifications.data ?? []) as QualificationOption[],
    organisations: (organisations.data ?? []) as LookupOption[],
  };
});

export type OpportunityListResult = {
  rows: OpportunitySummary[];
  total: number;
  configured: boolean;
  /**
   * Listings showing as closed, expired or cancelled that match the other
   * filters but are hidden by the "open & upcoming" status filter (0 for any
   * other filter).
   */
  hiddenClosed: number;
};

const EMPTY_RESULT = (configured: boolean): OpportunityListResult => ({
  rows: [],
  total: 0,
  configured,
  hiddenClosed: 0,
});

/**
 * Fetch a page of opportunities for the public listing. The many-to-many
 * qualification filter and full-text search are resolved to opportunity ids
 * first, then AND-ed into the main query by id. `options` provides slug -> id
 * lookups so we don't re-query reference tables here. The Status filter matches
 * the status each listing shows on `today`.
 */
export async function getOpportunities(
  filters: OpportunityFilters,
  options: FilterOptions,
  today: string,
): Promise<OpportunityListResult> {
  if (!isSupabaseConfigured) return EMPTY_RESULT(false);

  const sb = publicClient();

  // Resolve slug-based filters to ids; an unknown slug means "no matches".
  const categoryId = filters.category
    ? options.categories.find((c) => c.slug === filters.category)?.id
    : undefined;
  if (filters.category && !categoryId) return EMPTY_RESULT(true);

  const organisationId = filters.department
    ? options.organisations.find((o) => o.slug === filters.department)?.id
    : undefined;
  if (filters.department && !organisationId) return EMPTY_RESULT(true);

  let stateId: string | undefined;
  if (filters.state && filters.state !== CENTRAL_STATE) {
    stateId = options.states.find((s) => s.slug === filters.state)?.id;
    if (!stateId) return EMPTY_RESULT(true);
  }

  // Id-based constraints (search + qualification). Each is AND-ed in.
  const idConstraints: string[][] = [];
  // Search relevance per matching opportunity id (only when searching).
  const relevance = new Map<string, number>();

  if (filters.q) {
    const { data } = await sb
      .from("opportunity_translations")
      .select("opportunity_id, title, description, qualification")
      .eq("locale", "en")
      .textSearch("search_tsv", filters.q, { type: "plain", config: "simple" });
    const matches = (data ?? []) as {
      opportunity_id: string;
      title: string;
      description: string | null;
      qualification: string | null;
    }[];
    for (const m of matches) {
      const body = `${m.description ?? ""} ${m.qualification ?? ""}`;
      relevance.set(m.opportunity_id, searchRelevance(filters.q, m.title, body));
    }
    idConstraints.push(matches.map((m) => m.opportunity_id));
  }

  if (filters.qualification) {
    const { data } = await sb
      .from("opportunity_qualifications")
      .select("opportunity_id, qualifications!inner ( slug )")
      .eq("qualifications.slug", filters.qualification);
    idConstraints.push(((data ?? []) as { opportunity_id: string }[]).map((r) => r.opportunity_id));
  }

  if (idConstraints.some((ids) => ids.length === 0)) return EMPTY_RESULT(true);

  // The listing query with every filter applied; `columns` varies by caller.
  // `statuses` overrides the status filter (used for the hidden-closed count).
  const filtered = (
    columns: string,
    options?: { count: "exact"; head?: boolean },
    statuses: readonly OpportunityStatus[] | null = statusesFor(filters.status),
  ) => {
    let q = sb.from("opportunities").select(columns, options).eq("tr.locale", "en");
    if (categoryId) q = q.eq("category_id", categoryId);
    if (organisationId) q = q.eq("organisation_id", organisationId);
    if (filters.state === CENTRAL_STATE) q = q.is("state_id", null);
    else if (stateId) q = q.eq("state_id", stateId);
    if (filters.type) q = q.eq("opportunity_type", filters.type);
    if (filters.field === "technical") q = q.eq("is_technical", true);
    if (statuses) q = q.or(effectiveStatusFilter(statuses, today));
    for (const ids of idConstraints) q = q.in("id", ids);
    return q;
  };

  // With the default "open & upcoming" filter, count what it hides so the page
  // can say so (nothing should look missing).
  let hiddenClosed = 0;
  if (filters.status === "active") {
    const { count, error } = await filtered(
      "id, tr:opportunity_translations!inner ( locale )",
      { count: "exact", head: true },
      INACTIVE_STATUSES,
    );
    if (error) throwQueryError("Failed to count closed listings", error);
    hiddenClosed = count ?? 0;
  }

  const from = (filters.page - 1) * PAGE_SIZE;

  // Best match first: Postgres can't order by our relevance score, so fetch
  // the (small) set of matching ids, rank them here, then load just this page.
  if (filters.sort === "relevance" && filters.q) {
    const { data, error } = await filtered(
      "id, published_at, tr:opportunity_translations!inner ( locale )",
    );
    if (error) throwQueryError("Failed to rank search results", error);

    const ranked = ((data ?? []) as unknown as { id: string; published_at: string | null }[])
      .sort(
        (a, b) =>
          (relevance.get(b.id) ?? 0) - (relevance.get(a.id) ?? 0) ||
          (b.published_at ?? "").localeCompare(a.published_at ?? ""),
      )
      .map((r) => r.id);
    const pageIds = ranked.slice(from, from + PAGE_SIZE);
    if (pageIds.length === 0) return { rows: [], total: ranked.length, configured: true, hiddenClosed };

    const { data: pageData, error: pageError } = await sb
      .from("opportunities")
      .select(LIST_SELECT)
      .eq("tr.locale", "en")
      .in("id", pageIds);
    if (pageError) throwQueryError("Failed to load opportunities", pageError);

    const byId = new Map(
      ((pageData ?? []) as unknown as RawListRow[]).map((row) => [row.id, mapSummary(row, today)]),
    );
    const rows = pageIds.flatMap((id) => byId.get(id) ?? []);
    return { rows, total: ranked.length, configured: true, hiddenClosed };
  }

  let query = filtered(LIST_SELECT, { count: "exact" });

  if (filters.sort === "deadline") {
    query = query.order("application_end_date", { ascending: true, nullsFirst: false });
  } else {
    query = query.order("published_at", { ascending: false, nullsFirst: false });
  }

  query = query.range(from, from + PAGE_SIZE - 1);

  const { data, count, error } = await query;
  if (error) throwQueryError("Failed to load opportunities", error);

  const rows = ((data ?? []) as unknown as RawListRow[]).map((row) => mapSummary(row, today));
  return { rows, total: count ?? rows.length, configured: true, hiddenClosed };
}

/**
 * The most recently published opportunities, for the homepage. Listings showing
 * as open or upcoming on `today` come first, so closed ones can't crowd them
 * out; closed, expired or cancelled listings only fill any remaining slots.
 */
export async function getLatestOpportunities(
  today: string,
  limit = 4,
): Promise<OpportunitySummary[]> {
  if (!isSupabaseConfigured) return [];

  const sb = publicClient();
  const latest = (statuses: readonly OpportunityStatus[], count: number) =>
    sb
      .from("opportunities")
      .select(LIST_SELECT)
      .eq("tr.locale", "en")
      .or(effectiveStatusFilter(statuses, today))
      .order("published_at", { ascending: false, nullsFirst: false })
      .limit(count);

  const active = await latest(ACTIVE_STATUSES, limit);
  if (active.error) throwQueryError("Failed to load latest opportunities", active.error);
  const rows = (active.data ?? []) as unknown as RawListRow[];

  if (rows.length < limit) {
    const rest = await latest(INACTIVE_STATUSES, limit - rows.length);
    if (rest.error) throwQueryError("Failed to load latest opportunities", rest.error);
    rows.push(...((rest.data ?? []) as unknown as RawListRow[]));
  }

  return rows.map((row) => mapSummary(row, today));
}

/**
 * Opportunities whose last date to apply is on or after `today` (Indian date,
 * yyyy-mm-dd), soonest first; cancelled ones are left out. A `.gte` on a date
 * column also drops NULL deadlines, so every row shows as open or upcoming.
 */
export async function getUpcomingDeadlines(
  today: string,
  limit = 4,
): Promise<OpportunitySummary[]> {
  if (!isSupabaseConfigured) return [];

  const sb = publicClient();
  const { data, error } = await sb
    .from("opportunities")
    .select(LIST_SELECT)
    .eq("tr.locale", "en")
    .neq("opportunity_status", "cancelled")
    .gte("application_end_date", today)
    .order("application_end_date", { ascending: true })
    .limit(limit);

  if (error) throwQueryError("Failed to load upcoming deadlines", error);
  return ((data ?? []) as unknown as RawListRow[]).map((row) => mapSummary(row, today));
}

/** Public opportunity summaries for a set of ids (order not preserved). */
export async function getOpportunitiesByIds(
  ids: string[],
  today: string,
): Promise<OpportunitySummary[]> {
  if (!isSupabaseConfigured || ids.length === 0) return [];

  const sb = publicClient();
  const { data, error } = await sb
    .from("opportunities")
    .select(LIST_SELECT)
    .eq("tr.locale", "en")
    .in("id", ids);

  if (error) throwQueryError("Failed to load opportunities", error);
  return ((data ?? []) as unknown as RawListRow[]).map((row) => mapSummary(row, today));
}

/**
 * English slugs of every publicly visible opportunity (RLS returns only
 * published + verified rows to the anon key), for the sitemap. Cached + tagged
 * so it refreshes when an admin publishes.
 */
export async function getPublishedSlugs(): Promise<{ slug: string; updatedAt: string | null }[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("opportunities");
  if (!isSupabaseConfigured) return [];

  const sb = publicClient();
  const { data, error } = await sb
    .from("opportunity_translations")
    .select("slug, updated_at")
    .eq("locale", "en");

  if (error) throwQueryError("Failed to load sitemap slugs", error);
  return ((data ?? []) as { slug: string; updated_at: string | null }[]).map((r) => ({
    slug: r.slug,
    updatedAt: r.updated_at,
  }));
}

type RawDetailRow = {
  slug: string;
  title: string;
  description: string | null;
  qualification: string | null;
  eligibility: string | null;
  age_limit: string | null;
  application_fee: string | null;
  salary: string | null;
  selection_process: string | null;
  application_instructions: string | null;
  required_documents: string | null;
  opportunity: {
    id: string;
    opportunity_type: OpportunityDetail["type"];
    opportunity_status: OpportunityDetail["status"];
    vacancies: number | null;
    application_start_date: string | null;
    application_end_date: string | null;
    publication_date: string | null;
    notification_url: string | null;
    application_url: string | null;
    source_url: string | null;
    source_name: string | null;
    last_verified_at: string | null;
    published_at: string | null;
    organisation: { name: string; slug: string; website: string | null } | null;
    category: Rel;
    state: { name: string; slug: string; code: string } | null;
    quals: QualRel[];
    posts: {
      id: string;
      name: string;
      department: string | null;
      vacancies: number | null;
      pay_level: string | null;
      eligibility: string | null;
      age_limit: string | null;
      sort_order: number;
    }[];
    events: {
      event_type: string;
      title: string | null;
      event_date: string | null;
      date_status: string;
      source_url: string | null;
    }[];
  };
};

/**
 * Fetch a single opportunity by its English slug (or null if not public).
 * Cached per slug and tagged so `generateMetadata` and the page render share one
 * DB read, and an admin publish/edit can invalidate it via `updateTag`.
 */
export async function getOpportunityBySlug(
  slug: string,
): Promise<OpportunityDetail | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("opportunities", `opportunity:${slug}`);
  if (!isSupabaseConfigured) return null;

    const sb = publicClient();
    const { data, error } = await sb
      .from("opportunity_translations")
      .select(DETAIL_SELECT)
      .eq("locale", "en")
      .eq("slug", slug)
      .maybeSingle();

    if (error) throwQueryError("Failed to load opportunity", error);
    if (!data) return null;

    const row = data as unknown as RawDetailRow;
    const o = row.opportunity;

    const posts: OpportunityPost[] = (o.posts ?? [])
      .slice()
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((p) => ({
        id: p.id,
        name: p.name,
        department: p.department,
        vacancies: p.vacancies,
        payLevel: p.pay_level,
        eligibility: p.eligibility,
        ageLimit: p.age_limit,
      }));
    // Posts are the source of truth; fall back to the opportunity's own count
    // only when there is no post breakdown.
    const totalVacancies = posts.length > 0 ? sumPostVacancies(posts) : o.vacancies;

    return {
      id: o.id,
      slug: row.slug,
      title: row.title,
      description: row.description,
      type: o.opportunity_type,
      status: o.opportunity_status,
      qualificationText: row.qualification,
      eligibility: row.eligibility,
      ageLimit: row.age_limit,
      applicationFee: row.application_fee,
      salary: row.salary,
      selectionProcess: row.selection_process,
      applicationInstructions: row.application_instructions,
      requiredDocuments: row.required_documents,
      vacancies: o.vacancies,
      totalVacancies,
      applicationStartDate: o.application_start_date,
      applicationEndDate: o.application_end_date,
      publicationDate: o.publication_date,
      lastVerifiedAt: o.last_verified_at,
      notificationUrl: o.notification_url,
      applicationUrl: o.application_url,
      sourceUrl: o.source_url,
      sourceName: o.source_name,
      organisation: o.organisation,
      category: o.category,
      state: o.state,
      qualifications: sortedQualifications(o.quals ?? []),
      posts,
      events: (o.events ?? []).map((e) => ({
        eventType: e.event_type,
        title: e.title,
        eventDate: e.event_date,
        dateStatus: e.date_status,
        sourceUrl: e.source_url,
      })),
    };
}
