// Frame for the Create wizard: keeps the draft (CreateWizardProvider), shows the page title and
// the step bar for steps 1-4. The approved screen (W07) has no step bar.
import { Outlet, useLocation } from "react-router-dom";
import PageHeader from "../../../components/common/PageHeader";
import StepBar from "../../../components/wizard/StepBar";
import { CreateWizardProvider } from "../../../state/CreateWizardProvider";

const STEP_BY_PATH_SEGMENT = { skill: 1, scenes: 2, generating: 3, script: 4 };

export default function CreateLayout() {
  const location = useLocation();
  const pathSegment = location.pathname.split("/")[2] ?? "";
  const currentStep = STEP_BY_PATH_SEGMENT[pathSegment];

  return (
    <CreateWizardProvider>
      {currentStep && (
        <>
          <PageHeader title="Create a role play" />
          <StepBar currentStep={currentStep} />
        </>
      )}
      <Outlet />
    </CreateWizardProvider>
  );
}
