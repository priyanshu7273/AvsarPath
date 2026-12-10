import { Suspense } from "react";
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";

import { EmptyState } from "@/components/empty-state";
import { OpportunityCard } from "@/components/opportunity-card";
import { OpportunityFilters } from "@/components/opportunity-filters";
import { Pagination } from "@/components/pagination";
import { isSupabaseConfigured } from "@/lib/env";
import {
  FIELD_DESCRIPTIONS,
  FIELD_LABELS,
  opportunitiesHref,
  parseOpportunityFilters,
  type OpportunityFilters as OpportunityFilterSet,
} from "@/lib/opportunities";
import {
  getFilterOptions,
  getOpportunities,
  requestToday,
} from "@/lib/opportunities.server";

export const metadata: Metadata = {
  title: "Opportunities",
  description:
    "Search and filter verified Indian government jobs and exams by qualification, region, department, type and status.",
};

export default function Page({ searchParams }: PageProps<"/opportunities">) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Opportunities
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Search and filter verified central-government and Bihar listings by
          qualification, region, department, type and status. Every listing links
          to its official source — always confirm details there before applying.
        </p>
      </header>

      <Suspense fallback={<ResultsSkeleton />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Results({ searchParams }: Pick<PageProps<"/opportunities">, "searchParams">) {
  // Reading the URL's filters is request-time; the rendered results for a given
  // filter set and day are cached (keyed by `filters` and `today`) in
  // ResultsList below, so statuses change at midnight (Indian time).
  const filters = parseOpportunityFilters(await searchParams);
  return <ResultsList filters={filters} today={await requestToday()} />;
}

async function ResultsList({
  filters,
  today,
}: {
  filters: OpportunityFilterSet;
  today: string;
}) {
  "use cache";
  cacheLife("hours");
  cacheTag("opportunities");

  if (!isSupabaseConfigured) {
    return (
      <EmptyState message="Opportunity listings are being set up. Please check back soon." />
    );
  }

  const options = await getFilterOptions();
  const { rows, total, hiddenClosed } = await getOpportunities(filters, options, today);

  return (
    <div className="space-y-6">
      {filters.field ? (
        <section aria-labelledby="field-heading">
          <h2 id="field-heading" className="text-lg font-semibold text-foreground">
            {FIELD_LABELS[filters.field]}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{FIELD_DESCRIPTIONS[filters.field]}</p>
        </section>
      ) : null}

      {/* Keyed by the URL's filters: a new URL always starts the form from it,
          never from state kept over from an earlier visit. */}
      <OpportunityFilters
        key={opportunitiesHref(filters)}
        options={options}
        current={filters}
        total={total}
        hiddenClosed={hiddenClosed}
      />

      {rows.length === 0 ? (
        <EmptyState
          message={
            hiddenClosed > 0
              ? `No open or upcoming listings match right now. ${hiddenClosed.toLocaleString("en-IN")} closed ${hiddenClosed === 1 ? "listing is" : "listings are"} hidden — choose “All, incl. closed” under Status to see ${hiddenClosed === 1 ? "it" : "them"}.`
              : "No opportunities match these filters yet. Try widening or clearing them — new verified listings are added regularly."
          }
        />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {rows.map((opp) => (
            <OpportunityCard key={opp.id} opp={opp} />
          ))}
        </ul>
      )}

      <Pagination filters={filters} total={total} />
    </div>
  );
}

function ResultsSkeleton() {
  return (
    <div className="space-y-6" aria-hidden>
      <div className="h-40 rounded-xl border border-border bg-muted/40" />
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-44 rounded-xl border border-border bg-muted/30" />
        ))}
      </div>
    </div>
  );
}
