// Entry point for /create. "Create role play" on a student card passes ?student=<id>, which
// starts a fresh draft for that child; otherwise the teacher continues where they left off.
import { useEffect } from "react";
import { Navigate, useSearchParams } from "react-router-dom";
import { useCreateWizard } from "../../../state/useCreateWizard";

export default function CreateStartRedirect() {
  const [searchParams] = useSearchParams();
  const { draft, resetDraft } = useCreateWizard();
  const requestedStudentId = searchParams.get("student");
  const needsFreshDraft = Boolean(requestedStudentId && (draft.studentId !== requestedStudentId || draft.rolePlay));

  useEffect(() => {
    if (needsFreshDraft) resetDraft({ studentId: requestedStudentId });
  }, [needsFreshDraft, requestedStudentId, resetDraft]);

  if (needsFreshDraft) return null;
  return <Navigate to="/create/skill" replace />;
}
