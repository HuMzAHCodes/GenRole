// Lets the teacher describe a skill that is not in the list (GenRole's "Type More" box, made visible).
import { useState } from "react";
import ModalDialog from "../common/ModalDialog";
import TextField from "../common/TextField";
import Button from "../common/Button";

export default function AddOwnSkillDialog({ isOpen, onClose, onAddSkill }) {
  const [skillText, setSkillText] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function closeAndReset() {
    setSkillText("");
    setErrorMessage("");
    onClose();
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (skillText.trim().length < 3) {
      setErrorMessage("Describe the skill in a few words, for example \"Ask to borrow a pencil\".");
      return;
    }
    onAddSkill(skillText.trim());
    closeAndReset();
  }

  return (
    <ModalDialog isOpen={isOpen} title="Add your own skill" onClose={closeAndReset}>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <TextField
          label="Skill"
          hint="Short and specific works best."
          value={skillText}
          onChange={(value) => {
            setSkillText(value);
            setErrorMessage("");
          }}
          error={errorMessage}
          required
          autoComplete="off"
        />
        <div className="flex justify-end gap-3">
          <Button onClick={closeAndReset}>Cancel</Button>
          <Button type="submit" variant="primary">
            Use this skill
          </Button>
        </div>
      </form>
    </ModalDialog>
  );
}
