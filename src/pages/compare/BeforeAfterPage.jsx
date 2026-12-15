// W15 Before vs After: each problem found in GenRole next to the GenRole+ screen that fixes it,
// for the demo and the report. The selected problem is kept in the address (?item=u9) so a
// comparison can be linked directly.
import { useSearchParams } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import Button from "../../components/common/Button";
import Chip from "../../components/common/Chip";
import ComparisonTabs from "../../components/compare/ComparisonTabs";
import BeforePanel from "../../components/compare/BeforePanel";
import AfterPanel from "../../components/compare/AfterPanel";
import { COMPARISONS, PAPER_CITATION, PAPER_DOI_URL, PAPER_LICENSE_URL, findComparison } from "../../data/comparisons";

const PANEL_ID = "comparison-panel";

export default function BeforeAfterPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const comparison = findComparison(searchParams.get("item"));
  const comparisonIndex = COMPARISONS.indexOf(comparison);
  const previousComparison = COMPARISONS[comparisonIndex - 1];
  const nextComparison = COMPARISONS[comparisonIndex + 1];

  function selectComparison(comparisonId) {
    setSearchParams({ item: comparisonId }, { replace: true });
  }

  return (
    <>
      <PageHeader title="Before vs After" subtitle="How GenRole+ fixes the problems found in GenRole (Li et al., 2026)." />
      <ComparisonTabs comparisons={COMPARISONS} selectedId={comparison.id} onSelect={selectComparison} panelId={PANEL_ID} />

      <div id={PANEL_ID} role="tabpanel" aria-labelledby={`comparison-tab-${comparison.id}`} className="mt-5 flex flex-col gap-5">
        <h2 className="text-2xl font-bold">
          {comparison.tabLabel}: {comparison.title}
        </h2>
        <div className="grid gap-6 lg:grid-cols-2">
          <BeforePanel before={comparison.before} severity={comparison.severity} />
          <AfterPanel after={comparison.after} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold">Requirements met:</span>
            {comparison.requirements.map((requirementLabel) => (
              <Chip key={requirementLabel}>{requirementLabel}</Chip>
            ))}
          </div>
          <div className="flex gap-3">
            <Button icon={ChevronLeft} disabled={!previousComparison} onClick={() => selectComparison(previousComparison.id)} className="disabled:cursor-not-allowed disabled:opacity-50">
              Previous
            </Button>
            <Button disabled={!nextComparison} onClick={() => selectComparison(nextComparison.id)} className="disabled:cursor-not-allowed disabled:opacity-50">
              Next
              <ChevronRight aria-hidden="true" className="size-5" />
            </Button>
          </div>
        </div>
      </div>

      <footer className="mt-8 border-t border-divider pt-4 text-sm text-ink-muted">
        <p>
          Source of the "Before" screenshots: {PAPER_CITATION}{" "}
          <a href={PAPER_DOI_URL} className="underline underline-offset-2 hover:text-primary">
            {PAPER_DOI_URL}
          </a>
          . Used under the{" "}
          <a href={PAPER_LICENSE_URL} className="underline underline-offset-2 hover:text-primary">
            CC BY-NC-ND 4.0 licence
          </a>
          , unchanged, for non-commercial coursework.
        </p>
      </footer>
    </>
  );
}
