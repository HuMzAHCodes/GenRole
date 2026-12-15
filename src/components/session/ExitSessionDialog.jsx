// Confirmation before leaving a session early, so one stray tap does not end it (error prevention).
import ModalDialog from "../common/ModalDialog";
import Button from "../common/Button";

export default function ExitSessionDialog({ isOpen, onClose, onConfirmExit }) {
  return (
    <ModalDialog isOpen={isOpen} title="End this session?" onClose={onClose}>
      <p>What happened so far is saved to the session report. You can start the role play again later.</p>
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <Button onClick={onClose}>Keep playing</Button>
        <Button variant="primary" onClick={onConfirmExit}>
          End session
        </Button>
      </div>
    </ModalDialog>
  );
}
