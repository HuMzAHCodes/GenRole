// Routes for the whole app (navigation map D01). Teacher screens share TeacherLayout;
// the child session (added in chunk C) uses its own full-screen layout.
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
      {
        path: "/session/:rolePlayId",
        element: <ComingSoonPage title="Child session" description="The child's role-play screens arrive in the next build." />,
      },
      {
        path: "/reports/*",
        element: <ComingSoonPage title="Reports" description="Session reports arrive once the child session is built." />,
      },
      {
        path: "/compare",
        element: <ComingSoonPage title="Before vs After" description="The comparison with the original GenRole arrives in the final build." />,
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
