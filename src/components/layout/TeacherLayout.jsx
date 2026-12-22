// Frame for every teacher screen (dashboard layout, D3.8): skip link, side navigation on laptops
// or top navigation on phones and tablets, then the page content. There is no footer (D3.12):
// "Reset demo data" sits in the navigation.
import { Outlet } from "react-router-dom";
import SideNavigation from "./SideNavigation";
import TopNavigation from "./TopNavigation";
import { useAppState } from "../../state/useAppState";
import { useToast } from "../../state/useToast";

export default function TeacherLayout() {
  const { actions } = useAppState();
  const { showToast } = useToast();

  function handleResetDemoData() {
    const confirmed = window.confirm(
      "Reset all demo data? Comfort Profiles, role plays and reports return to the starting example. (Demo data is stored only in this browser.)",
    );
    if (confirmed) {
      actions.resetDemoData();
      showToast("Demo data reset");
    }
  }

  return (
    <div className="flex min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to main content
      </a>
      <SideNavigation onResetDemoData={handleResetDemoData} />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopNavigation onResetDemoData={handleResetDemoData} />
        <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-6 py-8 lg:px-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
