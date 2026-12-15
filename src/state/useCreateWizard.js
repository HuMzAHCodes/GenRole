// Hook for the wizard steps to read and change the draft role play.
import { useContext } from "react";
import { CreateWizardContext } from "./contexts";

export function useCreateWizard() {
  const contextValue = useContext(CreateWizardContext);
  if (!contextValue) {
    throw new Error("useCreateWizard must be used inside CreateWizardProvider");
  }
  return contextValue;
}
