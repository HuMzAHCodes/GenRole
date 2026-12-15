// Shown for unknown addresses or missing records, with a clear way back.
import Button from "../../components/common/Button";

export default function NotFoundPage({ message = "This page doesn't exist." }) {
  return (
    <div className="mx-auto max-w-lg rounded-xl border border-control-border bg-surface p-10 text-center">
      <h1 className="mb-2 text-2xl font-bold">Page not found</h1>
      <p className="mb-6 text-ink-muted">{message}</p>
      <Button to="/students" variant="primary">
        Go to students
      </Button>
    </div>
  );
}
