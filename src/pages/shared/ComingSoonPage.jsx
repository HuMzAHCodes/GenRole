// Temporary page for sections that are built in a later chunk of Phase 2.
import PageHeader from "../../components/common/PageHeader";
import Button from "../../components/common/Button";

export default function ComingSoonPage({ title, description }) {
  return (
    <>
      <PageHeader title={title} />
      <div className="rounded-xl border-2 border-dashed border-control-border bg-surface p-10 text-center">
        <p className="mb-2 text-lg font-semibold">This screen is being built next.</p>
        <p className="mb-6 text-ink-muted">{description}</p>
        <Button to="/students">Back to students</Button>
      </div>
    </>
  );
}
