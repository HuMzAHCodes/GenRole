// Frame for the Create wizard: keeps the draft (CreateWizardProvider), shows the page title and
// the step bar for steps 1-4, with "Step X of 4" on the same line as the title to save height.
// The approved screen (W07) has no step bar.
import { Outlet, useLocation } from "react-router-dom";
import PageHeader from "../../../components/common/PageHeader";
import StepBar from "../../../components/wizard/StepBar";
import { WIZARD_STEPS } from "../../../data/wizard";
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
          <PageHeader
            title="Create a role play"
            actions={
              <p className="text-base font-bold text-ink-muted">
                Step {currentStep} of {WIZARD_STEPS.length}
              </p>
            }
          />
          <StepBar currentStep={currentStep} />
        </>
      )}
      <Outlet />
    </CreateWizardProvider>
  );
}
