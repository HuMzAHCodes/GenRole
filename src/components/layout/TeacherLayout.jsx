// Frame for every teacher screen: skip link, top navigation, page content and a small footer.
import { Outlet } from "react-router-dom";
import TopNavigation from "./TopNavigation";
import { useAppState } from "../../state/useAppState";
import { useToast } from "../../state/useToast";

export default function TeacherLayout() {
  const { actions } = useAppState();
  const { showToast } = useToast();

  function handleResetDemoData() {
    const confirmed = window.confirm("Reset all demo data? Comfort Profiles, role plays and reports return to the starting example.");
    if (confirmed) {
      actions.resetDemoData();
      showToast("Demo data reset");
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to main content
      </a>
      <TopNavigation />
      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
        <Outlet />
      </main>
      <footer className="border-t border-divider bg-surface">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-6 py-3 text-sm text-ink-muted">
          <p>GenRole+ prototype (CS-261 HCI). Demo data is stored only in this browser.</p>
          <button type="button" onClick={handleResetDemoData} className="min-h-11 rounded-lg px-3 underline underline-offset-2 hover:bg-primary-soft">
            Reset demo data
          </button>
        </div>
      </footer>
    </div>
  );
}
