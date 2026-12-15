// Teacher top navigation: three sections, active one underlined and marked for screen readers
// (four golden rules of navigation: "Where am I?", "What can I do?").
import { Link, NavLink } from "react-router-dom";
import { Columns2, UserRound } from "lucide-react";
import LogoMark from "../common/LogoMark";

const SECTIONS = [
  { label: "Students", to: "/students" },
  { label: "Create", to: "/create" },
  { label: "Reports", to: "/reports" },
];

export default function TopNavigation() {
  return (
    <header className="border-b border-divider bg-surface">
      <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center gap-x-8 gap-y-2 px-6">
        <Link to="/students" className="flex min-h-11 items-center gap-3 text-xl font-bold text-ink">
          <LogoMark />
          GenRole+
        </Link>

        <nav aria-label="Main sections" className="flex gap-2">
          {SECTIONS.map((section) => (
            <NavLink
              key={section.to}
              to={section.to}
              className={({ isActive }) =>
                `inline-flex min-h-11 items-center border-b-4 px-4 text-base ${
                  isActive
                    ? "border-primary font-bold text-ink"
                    : "border-transparent text-ink-muted hover:text-ink"
                }`
              }
            >
              {section.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-4">
          <NavLink
            to="/compare"
            className={({ isActive }) =>
              `inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm ${
                isActive ? "bg-primary-soft font-bold text-primary-soft-ink" : "text-ink-muted hover:bg-primary-soft"
              }`
            }
          >
            <Columns2 aria-hidden="true" className="size-4" />
            Before vs After
          </NavLink>
          <span className="flex items-center gap-2 text-base text-ink-muted">
            <UserRound aria-hidden="true" className="size-5" />
            Ms. Sana
          </span>
        </div>
      </div>
    </header>
  );
}
