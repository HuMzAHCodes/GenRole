// Teacher side navigation for laptop screens (D3.8): logo, the three sections, then the demo
// comparison, "Reset demo data" (D3.12) and the signed-in teacher at the bottom. The active
// section is filled and bold ("Where am I?"); every item has a word next to its icon
// (recognition over recall). The white column runs the full page height and its contents stay
// in view while the page scrolls. Phones and tablets use TopNavigation instead.
import { Link, NavLink } from "react-router-dom";
import { Columns2, RotateCcw, UserRound } from "lucide-react";
import LogoMark from "../common/LogoMark";
import { TEACHER_SECTIONS } from "./navigationSections";

function sideLinkClassName({ isActive }) {
  return `flex min-h-12 items-center gap-3 rounded-lg px-4 text-base ${
    isActive ? "bg-primary-soft font-bold text-primary-soft-ink" : "text-ink-muted hover:bg-primary-soft hover:text-ink"
  }`;
}

export default function SideNavigation({ onResetDemoData }) {
  return (
    <aside className="hidden w-60 shrink-0 border-r border-divider bg-surface lg:block">
      <div className="sticky top-0 flex h-screen flex-col">
        <Link to="/students" className="mx-3 mt-5 mb-6 flex min-h-11 items-center gap-3 px-3 text-xl font-bold text-ink">
          <LogoMark />
          GenRole+
        </Link>

        <nav aria-label="Main sections" className="flex flex-col gap-1 px-3">
          {TEACHER_SECTIONS.map((section) => (
            <NavLink key={section.to} to={section.to} className={sideLinkClassName}>
              <section.icon aria-hidden="true" className="size-5 shrink-0" />
              {section.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-1 border-t border-divider px-3 py-4">
          <NavLink to="/compare" className={sideLinkClassName}>
            <Columns2 aria-hidden="true" className="size-5 shrink-0" />
            Before vs After
          </NavLink>
          <button
            type="button"
            onClick={onResetDemoData}
            className="flex min-h-12 items-center gap-3 rounded-lg px-4 text-left text-base text-ink-muted hover:bg-primary-soft hover:text-ink"
          >
            <RotateCcw aria-hidden="true" className="size-5 shrink-0" />
            Reset demo data
          </button>
          <p className="flex min-h-12 items-center gap-3 px-4 text-base text-ink-muted">
            <UserRound aria-hidden="true" className="size-5 shrink-0" />
            Ms. Sana
          </p>
        </div>
      </div>
    </aside>
  );
}
