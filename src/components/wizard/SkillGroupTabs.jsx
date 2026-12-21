// Vertical list of the six skill groups (W03, D3.10). Only the chosen group's skills are shown
// beside it, so the teacher sees five cards instead of thirty, while every group name stays
// visible (unlike GenRole's collapsed groups, U2). Follows the ARIA tabs pattern: up and down
// arrows, Home and End move between groups, and only the chosen group is in the Tab order.
import { useRef } from "react";
import { Check } from "lucide-react";

export default function SkillGroupTabs({ skillGroups, selectedGroupId, groupIdWithChosenSkill, onSelect, panelId }) {
  const tabRefs = useRef({});

  function handleKeyDown(keyEvent, currentIndex) {
    const lastIndex = skillGroups.length - 1;
    const nextIndexByKey = {
      ArrowDown: currentIndex === lastIndex ? 0 : currentIndex + 1,
      ArrowUp: currentIndex === 0 ? lastIndex : currentIndex - 1,
      Home: 0,
      End: lastIndex,
    };
    const nextIndex = nextIndexByKey[keyEvent.key];
    if (nextIndex === undefined) return;
    keyEvent.preventDefault();
    const nextGroup = skillGroups[nextIndex];
    onSelect(nextGroup.id);
    tabRefs.current[nextGroup.id]?.focus();
  }

  return (
    <div role="tablist" aria-label="Skill groups" aria-orientation="vertical" className="flex flex-col">
      {skillGroups.map((skillGroup, groupIndex) => {
        const isSelected = skillGroup.id === selectedGroupId;
        const holdsChosenSkill = skillGroup.id === groupIdWithChosenSkill;
        return (
          <button
            key={skillGroup.id}
            ref={(tabElement) => {
              tabRefs.current[skillGroup.id] = tabElement;
            }}
            type="button"
            role="tab"
            id={`skill-group-tab-${skillGroup.id}`}
            aria-selected={isSelected}
            aria-controls={panelId}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onSelect(skillGroup.id)}
            onKeyDown={(keyEvent) => handleKeyDown(keyEvent, groupIndex)}
            className={`flex min-h-11 items-center gap-2 rounded-lg border-l-4 px-4 text-left text-base ${
              isSelected ? "border-primary bg-primary-soft font-bold text-primary-soft-ink" : "border-transparent text-ink hover:bg-primary-soft"
            }`}
          >
            <span className="flex-1">{skillGroup.label}</span>
            {holdsChosenSkill && (
              <>
                <Check aria-hidden="true" className="size-4 shrink-0 text-primary" />
                <span className="sr-only">(holds the chosen skill)</span>
              </>
            )}
            <span className="text-sm font-normal text-ink-muted">{skillGroup.skills.length}</span>
          </button>
        );
      })}
    </div>
  );
}
