// The three teacher sections (navigation map D01), shared by the side navigation (laptops)
// and the top navigation (phones and tablets) so both always list the same places.
import { FileText, PencilLine, UsersRound } from "lucide-react";

export const TEACHER_SECTIONS = [
  { label: "Students", to: "/students", icon: UsersRound },
  { label: "Create", to: "/create", icon: PencilLine },
  { label: "Reports", to: "/reports", icon: FileText },
];
