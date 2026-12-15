// Routes for the whole app (navigation map D01). Teacher screens share TeacherLayout;
// the child session uses its own full-screen layout with no teacher navigation.
import { Navigate, RouterProvider, createBrowserRouter, useParams } from "react-router-dom";
import TeacherLayout from "./components/layout/TeacherLayout";
import StudentListPage from "./pages/teacher/StudentListPage";
import StudentProfilePage from "./pages/teacher/StudentProfilePage";
import ComingSoonPage from "./pages/shared/ComingSoonPage";
import CreateLayout from "./pages/teacher/create/CreateLayout";
import CreateStartRedirect from "./pages/teacher/create/CreateStartRedirect";
import SkillStepPage from "./pages/teacher/create/SkillStepPage";
import ScenesStepPage from "./pages/teacher/create/ScenesStepPage";
import GeneratingStepPage from "./pages/teacher/create/GeneratingStepPage";
import ScriptStepPage from "./pages/teacher/create/ScriptStepPage";
import ApprovedPage from "./pages/teacher/create/ApprovedPage";
import NotFoundPage from "./pages/shared/NotFoundPage";
import ReportListPage from "./pages/teacher/reports/ReportListPage";
import SessionReportPage from "./pages/teacher/reports/SessionReportPage";
import SessionLayout from "./pages/child/SessionLayout";
import ModePickerPage from "./pages/child/ModePickerPage";
import RolePlayPage from "./pages/child/RolePlayPage";
import CheckInPage from "./pages/child/CheckInPage";
import RewardPage from "./pages/child/RewardPage";

// Re-mount the profile page when the teacher switches child, so no draft leaks between children.
function StudentProfileRoute() {
  const { studentId } = useParams();
  return <StudentProfilePage key={studentId} />;
}

const router = createBrowserRouter([
  {
    element: <TeacherLayout />,
    children: [
      { path: "/", element: <Navigate to="/students" replace /> },
      { path: "/students", element: <StudentListPage /> },
      { path: "/students/:studentId", element: <StudentProfileRoute /> },
      {
        path: "/create",
        element: <CreateLayout />,
        children: [
          { index: true, element: <CreateStartRedirect /> },
          { path: "skill", element: <SkillStepPage /> },
          { path: "scenes", element: <ScenesStepPage /> },
          { path: "generating", element: <GeneratingStepPage /> },
          { path: "script", element: <ScriptStepPage /> },
          { path: "approved/:rolePlayId", element: <ApprovedPage /> },
        ],
      },
      { path: "/reports", element: <ReportListPage /> },
      { path: "/reports/:sessionId", element: <SessionReportPage /> },
      {
        path: "/compare",
        element: <ComingSoonPage title="Before vs After" description="The comparison with the original GenRole arrives in the final build." />,
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
  {
    path: "/session/:rolePlayId",
    element: <SessionLayout />,
    children: [
      { index: true, element: <ModePickerPage /> },
      { path: "play", element: <RolePlayPage /> },
      { path: "check-in", element: <CheckInPage /> },
      { path: "reward", element: <RewardPage /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
