// Feelings check-in at the end of a session (FR4): four picture faces with a word each.
export const CHECK_IN_OPTIONS = [
  { value: "happy", label: "Happy" },
  { value: "okay", label: "Okay" },
  { value: "worried", label: "Worried" },
  { value: "upset", label: "Upset" },
];

export function findCheckInLabel(checkInValue) {
  return CHECK_IN_OPTIONS.find((option) => option.value === checkInValue)?.label ?? "Skipped";
}
