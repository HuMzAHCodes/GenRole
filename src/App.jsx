// Routes for the whole app (navigation map D01). Teacher screens share TeacherLayout;
// the child session (added in chunk C) uses its own full-screen layout.
import { Navigate, RouterProvider, createBrowserRouter, useParams } from "react-router-dom";
import TeacherLayout from "./components/layout/TeacherLayout";
import StudentListPage from "./pages/teacher/StudentListPage";
import StudentProfilePage from "./pages/teacher/StudentProfilePage";
import ComingSoonPage from "./pages/shared/ComingSoonPage";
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
        path: "/create/*",
        element: <ComingSoonPage title="Create a role play" description="The 4-step creation wizard arrives in the next build." />,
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
