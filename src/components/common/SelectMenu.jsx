// Drop-down in the app's colours (D3.11). The browser's own drop-down list cannot be styled, so
// this follows the WAI-ARIA "select-only combobox" pattern instead: the button keeps focus,
// up/down arrows, Home and End move through the options, Enter or Space picks one, Escape closes
// without changing anything, Tab picks the highlighted option and moves on, and typing letters
// jumps to the first matching option. Clicking outside closes the list.
import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

const TYPE_AHEAD_RESET_MS = 500;

export default function SelectMenu({ label, options, value, onChange, error, errorId }) {
  const labelId = useId();
  const buttonId = useId();
  const listId = useId();
  const containerRef = useRef(null);
  const optionRefs = useRef([]);
  const typedTextRef = useRef("");
  const typeAheadTimerRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const selectedIndex = options.findIndex((option) => option.value === value);
  const selectedOption = options[selectedIndex] ?? options[0];

  // Close when the teacher clicks anywhere outside the drop-down.
  useEffect(() => {
    if (!isOpen) return undefined;
    function handlePointerDown(pointerEvent) {
      if (!containerRef.current?.contains(pointerEvent.target)) setIsOpen(false);
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  // Keep the highlighted option in view when the list scrolls.
  useEffect(() => {
    if (isOpen) optionRefs.current[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [isOpen, activeIndex]);

  useEffect(() => () => window.clearTimeout(typeAheadTimerRef.current), []);

  function openList(startIndex) {
    setActiveIndex(startIndex);
    setIsOpen(true);
  }

  function pickOption(optionIndex) {
    setIsOpen(false);
    const pickedOption = options[optionIndex];
    if (pickedOption && pickedOption.value !== value) onChange(pickedOption.value);
  }

  function jumpToTypedText(typedCharacter) {
    window.clearTimeout(typeAheadTimerRef.current);
    typedTextRef.current += typedCharacter.toLowerCase();
    typeAheadTimerRef.current = window.setTimeout(() => {
      typedTextRef.current = "";
    }, TYPE_AHEAD_RESET_MS);
    const matchingIndex = options.findIndex((option) => option.label.toLowerCase().startsWith(typedTextRef.current));
    if (matchingIndex === -1) return;
    if (isOpen) setActiveIndex(matchingIndex);
    else pickOption(matchingIndex);
  }

  function handleKeyDown(keyEvent) {
    const lastIndex = options.length - 1;
    const startIndex = Math.max(selectedIndex, 0);

    if (!isOpen) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(keyEvent.key)) {
        keyEvent.preventDefault();
        openList(startIndex);
      } else if (keyEvent.key === "Home" || keyEvent.key === "End") {
        keyEvent.preventDefault();
        openList(keyEvent.key === "Home" ? 0 : lastIndex);
      } else if (keyEvent.key.length === 1 && !keyEvent.ctrlKey && !keyEvent.metaKey && !keyEvent.altKey) {
        jumpToTypedText(keyEvent.key);
      }
      return;
    }

    const nextIndexByKey = {
      ArrowDown: Math.min(activeIndex + 1, lastIndex),
      ArrowUp: Math.max(activeIndex - 1, 0),
      Home: 0,
      End: lastIndex,
      PageDown: Math.min(activeIndex + 10, lastIndex),
      PageUp: Math.max(activeIndex - 10, 0),
    };
    if (keyEvent.key in nextIndexByKey) {
      keyEvent.preventDefault();
      setActiveIndex(nextIndexByKey[keyEvent.key]);
    } else if (keyEvent.key === "Enter" || keyEvent.key === " ") {
      keyEvent.preventDefault();
      pickOption(activeIndex);
    } else if (keyEvent.key === "Escape") {
      keyEvent.preventDefault();
      setIsOpen(false);
    } else if (keyEvent.key === "Tab") {
      pickOption(activeIndex);
    } else if (keyEvent.key.length === 1 && !keyEvent.ctrlKey && !keyEvent.metaKey && !keyEvent.altKey) {
      jumpToTypedText(keyEvent.key);
    }
  }

  const hasValue = value !== "";

  return (
    <div ref={containerRef} className="relative">
      <span id={labelId} className="mb-1 block text-base font-bold">
        {label}
      </span>
      <button
        id={buttonId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-labelledby={`${labelId} ${buttonId}`}
        aria-activedescendant={isOpen ? `${listId}-option-${activeIndex}` : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onClick={() => (isOpen ? setIsOpen(false) : openList(Math.max(selectedIndex, 0)))}
        onKeyDown={handleKeyDown}
        className={`flex min-h-12 w-full items-center rounded-lg border-2 bg-surface pr-10 pl-4 text-left text-base ${
          hasValue ? "text-ink" : "text-ink-muted"
        } ${error ? "border-turn-ink" : isOpen ? "border-primary" : "border-control-border"} hover:bg-primary-soft`}
      >
        {selectedOption.label}
      </button>
      <ChevronDown
        aria-hidden="true"
        className={`pointer-events-none absolute right-3 bottom-3.5 size-5 text-ink-muted ${isOpen ? "rotate-180" : ""}`}
      />

      <ul
        id={listId}
        role="listbox"
        aria-labelledby={labelId}
        tabIndex={-1}
        hidden={!isOpen}
        className="absolute z-30 mt-1 max-h-72 w-full overflow-auto rounded-lg border-2 border-control-border bg-surface py-1 shadow-lg"
      >
        {options.map((option, optionIndex) => {
          const isSelected = optionIndex === selectedIndex;
          const isActive = optionIndex === activeIndex;
          return (
            <li
              key={option.value}
              ref={(optionElement) => {
                optionRefs.current[optionIndex] = optionElement;
              }}
              id={`${listId}-option-${optionIndex}`}
              role="option"
              aria-selected={isSelected}
              // Keep focus on the button so the keyboard keeps working after a mouse click.
              onPointerDown={(pointerEvent) => pointerEvent.preventDefault()}
              onClick={() => pickOption(optionIndex)}
              onPointerMove={() => setActiveIndex(optionIndex)}
              className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 px-4 text-base ${
                isActive ? "bg-primary-soft text-primary-soft-ink" : option.value === "" ? "text-ink-muted" : "text-ink"
              } ${isSelected ? "font-bold" : ""}`}
            >
              {option.label}
              {isSelected && option.value !== "" && <Check aria-hidden="true" className="size-5 shrink-0 text-primary" />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
