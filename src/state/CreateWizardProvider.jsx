// Holds the role play being created across the four wizard steps (W03-W06).
// The draft is kept in sessionStorage so a refresh or a quick visit to the Comfort Profile
// does not lose the teacher's work.
import { useCallback, useEffect, useMemo, useState } from "react";
import { CreateWizardContext } from "./contexts";
import { EMPTY_DRAFT } from "../data/wizard";

const DRAFT_STORAGE_KEY = "genrole-plus-create-draft-v1";

function loadDraft() {
  try {
    const savedText = window.sessionStorage.getItem(DRAFT_STORAGE_KEY);
    return savedText ? { ...EMPTY_DRAFT, ...JSON.parse(savedText) } : EMPTY_DRAFT;
  } catch {
    return EMPTY_DRAFT;
  }
}

export function CreateWizardProvider({ children }) {
  const [draft, setDraft] = useState(loadDraft);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Keeping the draft is a convenience only.
    }
  }, [draft]);

  const updateDraft = useCallback((changes) => setDraft((previousDraft) => ({ ...previousDraft, ...changes })), []);
  const resetDraft = useCallback((startingValues = {}) => setDraft({ ...EMPTY_DRAFT, ...startingValues }), []);

  const contextValue = useMemo(() => ({ draft, updateDraft, resetDraft }), [draft, updateDraft, resetDraft]);
  return <CreateWizardContext.Provider value={contextValue}>{children}</CreateWizardContext.Provider>;
}
