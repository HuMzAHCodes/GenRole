// Small form to add a child. New children start with the calm preset (good defaults).
import { useState } from "react";
import ModalDialog from "../common/ModalDialog";
import TextField from "../common/TextField";
import Button from "../common/Button";

const EMPTY_FORM = { name: "", age: "", goal: "" };

function validateForm(formValues) {
  const errors = {};
  if (!formValues.name.trim()) errors.name = "Enter the child's first name.";
  const ageNumber = Number(formValues.age);
  if (!formValues.age || !Number.isInteger(ageNumber) || ageNumber < 3 || ageNumber > 18) {
    errors.age = "Enter an age between 3 and 18.";
  }
  if (!formValues.goal.trim()) errors.goal = "Enter one social skill goal, for example \"Ask for help\".";
  return errors;
}

export default function AddStudentDialog({ isOpen, onClose, onAddStudent }) {
  const [formValues, setFormValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  function updateField(fieldName, fieldValue) {
    setFormValues((previousValues) => ({ ...previousValues, [fieldName]: fieldValue }));
    setErrors((previousErrors) => ({ ...previousErrors, [fieldName]: undefined }));
  }

  function closeAndReset() {
    setFormValues(EMPTY_FORM);
    setErrors({});
    onClose();
  }

  function handleSubmit(event) {
    event.preventDefault();
    const formErrors = validateForm(formValues);
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }
    onAddStudent({ name: formValues.name, age: Number(formValues.age), goal: formValues.goal });
    closeAndReset();
  }

  return (
    <ModalDialog isOpen={isOpen} title="Add a student" onClose={closeAndReset}>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <TextField label="First name" value={formValues.name} onChange={(value) => updateField("name", value)} error={errors.name} required autoComplete="off" />
        <TextField label="Age" type="number" inputMode="numeric" value={formValues.age} onChange={(value) => updateField("age", value)} error={errors.age} required />
        <TextField
          label="Social skill goal"
          hint="You can change this later."
          value={formValues.goal}
          onChange={(value) => updateField("goal", value)}
          error={errors.goal}
          required
        />
        <p className="rounded-lg bg-primary-soft px-4 py-3 text-sm text-primary-soft-ink">
          New students start with the calm preset: sound off and no movement.
        </p>
        <div className="flex justify-end gap-3">
          <Button onClick={closeAndReset}>Cancel</Button>
          <Button type="submit" variant="primary">
            Add student
          </Button>
        </div>
      </form>
    </ModalDialog>
  );
}
