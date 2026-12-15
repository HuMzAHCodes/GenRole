// Top bar of every child session screen: mode or title on the left, scene counter in the middle,
// "Exit session" on the right (user control and freedom). There is no teacher navigation here.
import { LogOut } from "lucide-react";
import Button from "../common/Button";

export default function SessionHeader({ leftContent, centerContent, onExit }) {
  return (
    <header className="grid min-h-16 grid-cols-[1fr_auto_1fr] items-center gap-4 border-b border-divider bg-surface px-4 py-2">
      <div className="justify-self-start">{leftContent}</div>
      <div className="justify-self-center">{centerContent}</div>
      <div className="justify-self-end">
        {onExit && (
          <Button onClick={onExit} icon={LogOut}>
            Exit session
          </Button>
        )}
      </div>
    </header>
  );
}
