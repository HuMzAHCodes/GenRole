// React context objects, kept apart from the provider components so hot reload works cleanly.
import { createContext } from "react";

export const AppStateContext = createContext(null);
export const ToastContext = createContext(null);
export const CreateWizardContext = createContext(null);
export const SessionRunContext = createContext(null);
