// Row of tabs, one per problem (U1-U10, Gap 1, Gap 2). Follows the ARIA tabs pattern: arrow keys,
// Home and End move between tabs, and only the selected tab is in the Tab order.
import { useRef } from "react";

export default function ComparisonTabs({ comparisons, selectedId, onSelect, panelId }) {
  const tabRefs = useRef({});

  function handleKeyDown(keyEvent, currentIndex) {
    const lastIndex = comparisons.length - 1;
    const nextIndexByKey = {
      ArrowRight: currentIndex === lastIndex ? 0 : currentIndex + 1,
      ArrowLeft: currentIndex === 0 ? lastIndex : currentIndex - 1,
      Home: 0,
      End: lastIndex,
    };
    const nextIndex = nextIndexByKey[keyEvent.key];
    if (nextIndex === undefined) return;
    keyEvent.preventDefault();
    const nextComparison = comparisons[nextIndex];
    onSelect(nextComparison.id);
    tabRefs.current[nextComparison.id]?.focus();
  }

  return (
    <div role="tablist" aria-label="Problems found in GenRole" className="flex flex-wrap gap-2">
      {comparisons.map((comparison, comparisonIndex) => {
        const isSelected = comparison.id === selectedId;
        return (
          <button
            key={comparison.id}
            ref={(tabElement) => {
              tabRefs.current[comparison.id] = tabElement;
            }}
            type="button"
            role="tab"
            id={`comparison-tab-${comparison.id}`}
            aria-selected={isSelected}
            aria-controls={panelId}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onSelect(comparison.id)}
            onKeyDown={(keyEvent) => handleKeyDown(keyEvent, comparisonIndex)}
            title={comparison.title}
            className={`min-h-11 min-w-14 rounded-full border-2 px-4 text-sm ${
              isSelected ? "border-primary bg-primary font-bold text-on-primary" : "border-control-border bg-surface text-ink hover:bg-primary-soft"
            }`}
          >
            {comparison.tabLabel}
          </button>
        );
      })}
    </div>
  );
}
