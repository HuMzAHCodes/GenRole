// W01 Students: search and pick a child, or add one (FR6, task T1 starts here).
import { useState } from "react";
import { UserPlus } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import SearchInput from "../../components/common/SearchInput";
import Button from "../../components/common/Button";
import StudentCard from "../../components/teacher/StudentCard";
import AddStudentDialog from "../../components/teacher/AddStudentDialog";
import { useAppState } from "../../state/useAppState";
import { useToast } from "../../state/useToast";

function matchesSearch(student, searchText) {
  const normalisedSearch = searchText.trim().toLowerCase();
  if (!normalisedSearch) return true;
  return student.name.toLowerCase().includes(normalisedSearch) || student.goal.toLowerCase().includes(normalisedSearch);
}

export default function StudentListPage() {
  const { state, actions } = useAppState();
  const { showToast } = useToast();
  const [searchText, setSearchText] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const visibleStudents = state.students.filter((student) => matchesSearch(student, searchText));

  function handleAddStudent(newStudentDetails) {
    actions.addStudent(newStudentDetails);
    showToast(`${newStudentDetails.name.trim()} added`);
  }

  return (
    <>
      <PageHeader
        title="Students"
        subtitle="Pick a child to set comfort settings or create a role play."
        actions={
          <Button icon={UserPlus} onClick={() => setIsAddDialogOpen(true)}>
            Add student
          </Button>
        }
      />

      <SearchInput
        label="Search students by name or goal"
        placeholder="Search by name or goal"
        value={searchText}
        onChange={setSearchText}
        className="mb-6 max-w-md"
      />

      <p className="sr-only" aria-live="polite">
        {visibleStudents.length} students shown
      </p>

      {visibleStudents.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visibleStudents.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border-2 border-dashed border-control-border bg-surface p-10 text-center">
          <p className="text-lg font-semibold">No students match "{searchText}".</p>
          <p className="text-ink-muted">Check the spelling or clear the search.</p>
          <Button className="mt-4" onClick={() => setSearchText("")}>
            Clear search
          </Button>
        </div>
      )}

      <AddStudentDialog isOpen={isAddDialogOpen} onClose={() => setIsAddDialogOpen(false)} onAddStudent={handleAddStudent} />
    </>
  );
}
