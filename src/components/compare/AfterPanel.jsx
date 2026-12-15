// Right side of a comparison: the matching GenRole+ screen, what changed, and a link to try it.
import { CircleCheck, ExternalLink } from "lucide-react";
import Button from "../common/Button";

export default function AfterPanel({ after }) {
  return (
    <section aria-labelledby="after-title" className="flex flex-col gap-3 rounded-xl border-2 border-primary bg-surface p-5">
      <h2 id="after-title" className="text-lg font-bold">
        After: GenRole+
      </h2>
      <img src={after.image} alt={after.alt} className="block w-full rounded-lg border border-divider" />
      <ul className="flex flex-col gap-2">
        {after.fixes.map((fixText) => (
          <li key={fixText} className="flex gap-3">
            <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
            <span>{fixText}</span>
          </li>
        ))}
      </ul>
      <Button to={after.route} icon={ExternalLink} className="mt-auto self-start">
        Open this screen
      </Button>
    </section>
  );
}
