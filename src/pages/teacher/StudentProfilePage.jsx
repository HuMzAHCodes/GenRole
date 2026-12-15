// W02 Student profile + Comfort Profile (task T1, FR1).
// Warns before leaving with unsaved changes (error prevention).
import { useState } from "react";
import { useBlocker, useNavigate, useParams } from "react-router-dom";
import PageHeader from "../../components/common/PageHeader";
import ModalDialog from "../../components/common/ModalDialog";
import Button from "../../components/common/Button";
import StudentProfileSummary from "../../components/teacher/StudentProfileSummary";
import ComfortProfileForm from "../../components/teacher/ComfortProfileForm";
import NotFoundPage from "../shared/NotFoundPage";
import { useAppState, useStudent } from "../../state/useAppState";
import { useToast } from "../../state/useToast";

function profilesAreEqual(firstProfile, secondProfile) {
  return Object.keys(firstProfile).every((settingName) => firstProfile[settingName] === secondProfile[settingName]);
}

export default function StudentProfilePage() {
  const { studentId } = useParams();
  const student = useStudent(studentId);
  const { state, actions } = useAppState();
  const { showToast } = useToast();
  const navigate = useNavigate();
  // The route renders this page with key={studentId}, so the draft starts fresh for each child.
  const [draftProfile, setDraftProfile] = useState(student?.comfortProfile ?? null);

  const hasUnsavedChanges = Boolean(student && draftProfile && !profilesAreEqual(draftProfile, student.comfortProfile));
  const navigationBlocker = useBlocker(
    ({ currentLocation, nextLocation }) => hasUnsavedChanges && currentLocation.pathname !== nextLocation.pathname,
  );

  if (!student || !draftProfile) {
    return <NotFoundPage message="We couldn't find that student." />;
  }

  function handleSave() {
    actions.updateComfortProfile(student.id, draftProfile);
    showToast("Comfort Profile saved");
  }

  function handleCancel() {
    if (hasUnsavedChanges) {
      setDraftProfile(student.comfortProfile);
    } else {
      navigate("/students");
    }
  }

  // Role plays made in the wizard can be started from here; the older demo ones are titles only.
  const createdRolePlays = state.rolePlays
    .filter((rolePlay) => rolePlay.studentId === student.id)
    .map((rolePlay) => ({ key: rolePlay.id, title: rolePlay.title, rolePlayId: rolePlay.id }));
  const demoRolePlays = (state.pastRolePlays[student.id] ?? []).map((rolePlayTitle) => ({ key: rolePlayTitle, title: rolePlayTitle, rolePlayId: null }));
  const pastRolePlays = [...createdRolePlays, ...demoRolePlays];

  return (
    <>
      <PageHeader title={student.name} breadcrumbs={[{ label: "Students", to: "/students" }, { label: student.name }]} />

      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <StudentProfileSummary student={student} pastRolePlays={pastRolePlays} />
        <ComfortProfileForm
          childName={student.name}
          draftProfile={draftProfile}
          onDraftChange={setDraftProfile}
          hasUnsavedChanges={hasUnsavedChanges}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      </div>

      <ModalDialog isOpen={navigationBlocker.state === "blocked"} title="Leave without saving?" onClose={() => navigationBlocker.reset?.()}>
        <p className="mb-6">Your changes to {student.name}'s Comfort Profile are not saved yet.</p>
        <div className="flex flex-wrap justify-end gap-3">
          <Button onClick={() => navigationBlocker.proceed?.()}>Leave without saving</Button>
          <Button
            variant="primary"
            onClick={() => {
              actions.updateComfortProfile(student.id, draftProfile);
              showToast("Comfort Profile saved");
              navigationBlocker.proceed?.();
            }}
          >
            Save and leave
          </Button>
        </div>
      </ModalDialog>
    </>
  );
}
